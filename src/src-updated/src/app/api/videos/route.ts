// app/api/videos/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import VideoModel, { IVideo } from '@/models/Video';
import { authOptions } from '@/lib/auth';

// Schéma de validation pour la création de vidéo
const createVideoSchema = z.object({
  title: z
    .string()
    .min(1, 'Le titre est requis')
    .max(200, 'Le titre ne peut pas dépasser 200 caractères')
    .trim(),
  description: z
    .string()
    .max(2000, 'La description ne peut pas dépasser 2000 caractères')
    .trim()
    .optional(),
  videoUrl: z
    .string()
    .url('URL de vidéo invalide')
    .trim(),
  thumbnailUrl: z
    .string()
    .url('URL de miniature invalide')
    .trim()
    .optional()
    .or(z.literal('')),
  category: z
    .string()
    .max(100, 'La catégorie ne peut pas dépasser 100 caractères')
    .trim()
    .optional(),
  tags: z
    .array(z.string().trim())
    .max(20, 'Maximum 20 tags autorisés')
    .optional(),
  active: z
    .boolean()
    .default(true),
});

// Interface pour la réponse API
interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: z.ZodError['errors'];
}

// Helper pour créer des réponses d'erreur
function errorResponse(
  message: string, 
  status: number, 
  errors?: z.ZodError['errors']
): NextResponse<ApiResponse> {
  return NextResponse.json(
    { success: false, message, errors },
    { status }
  );
}

// Helper pour créer des réponses de succès
function successResponse<T>(
  data: T, 
  status: number = 200
): NextResponse<ApiResponse<T>> {
  return NextResponse.json(
    { success: true, data },
    { status }
  );
}

/**
 * GET - Récupérer toutes les vidéos
 * Les utilisateurs non authentifiés ne voient que les vidéos actives
 */
export async function GET(
  request: NextRequest
): Promise<NextResponse<ApiResponse<IVideo[]>>> {
  try {
    const session = await getServerSession(authOptions);
    
    await dbConnect();
    
    // Construire la requête selon les permissions
    const query: Record<string, unknown> = {};
    
    // Les utilisateurs non connectés ne voient que les vidéos actives
    if (!session) {
      query.active = true;
    }
    
    // Filtrer par catégorie si spécifié
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    if (category) {
      query.category = category;
    }
    
    // Pagination
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = Math.min(parseInt(searchParams.get('limit') || '50', 10), 100);
    const skip = (page - 1) * limit;
    
    const [videos, total] = await Promise.all([
      VideoModel
        .find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      VideoModel.countDocuments(query),
    ]);
    
    // Ajouter les métadonnées de pagination dans la réponse
    const response = NextResponse.json(
      { 
        success: true, 
        data: videos,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        }
      },
      { status: 200 }
    );
    
    // Cache pour les utilisateurs non authentifiés
    if (!session) {
      response.headers.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    }
    
    return response;
    
  } catch (error) {
    console.error('Erreur GET videos:', error);
    return errorResponse(
      error instanceof Error ? error.message : 'Une erreur est survenue',
      500
    );
  }
}

/**
 * DELETE - Supprimer plusieurs vidéos (bulk delete)
 * Requiert une authentification
 */
export async function DELETE(
  request: NextRequest
): Promise<NextResponse<ApiResponse>> {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return errorResponse('Non autorisé', 401);
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return errorResponse('Corps de requête invalide', 400);
    }

    const { ids } = body as { ids?: string[] };

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return errorResponse('IDs requis pour la suppression', 400);
    }

    await dbConnect();

    const result = await VideoModel.deleteMany({ _id: { $in: ids } });

    return NextResponse.json({
      success: true,
      message: `${result.deletedCount} vidéo(s) supprimée(s)`,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error('Erreur DELETE videos:', error);
    return errorResponse(
      error instanceof Error ? error.message : 'Une erreur est survenue',
      500
    );
  }
}

/**
 * POST - Créer une nouvelle vidéo
 * Requiert une authentification
 */
export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<IVideo>>> {
  try {
    // Vérifier l'authentification
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return errorResponse('Non autorisé', 401);
    }
    
    // Parser le body
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return errorResponse('Corps de requête invalide', 400);
    }
    
    // Valider les données
    const validationResult = createVideoSchema.safeParse(body);
    
    if (!validationResult.success) {
      return errorResponse(
        'Données invalides',
        400,
        validationResult.error.errors
      );
    }
    
    await dbConnect();
    
    // Créer la vidéo
    const video = await VideoModel.create(validationResult.data);
    
    return successResponse(video, 201);
    
  } catch (error) {
    console.error('Erreur POST video:', error);
    return errorResponse(
      error instanceof Error ? error.message : 'Une erreur est survenue',
      400
    );
  }
}
