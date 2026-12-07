// app/api/videos/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import VideoModel, { IVideo } from '@/models/Video';
import CategoryModel from '@/models/Category'; // AJOUT
import { authOptions } from '@/lib/auth';
import { requireAdmin, isAdminSession, escapeRegex, safeSortField } from '@/lib/security';

const SORT_FIELDS = ['createdAt', 'updatedAt', 'title', 'category', 'viewCount', 'active'] as const;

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
 * Les utilisateurs non authentifiés ne voient que les vidéos actives avec catégories actives
 */
export async function GET(
  request: NextRequest
): Promise<NextResponse<ApiResponse<IVideo[]>>> {
  try {
    const session = await getServerSession(authOptions);
    const isAdmin = isAdminSession(session);
    
    await dbConnect();
    
    // Construire la requête selon les permissions
    const query: Record<string, unknown> = {};
    
    const { searchParams } = new URL(request.url);
    
    // NOUVEAU : Pour les utilisateurs non connectés, filtrer par catégories actives
    if (!isAdmin) {
      query.active = true;
      
      // Récupérer les catégories actives
      const activeCategories = await CategoryModel.find({ isActive: true }).select('name').lean();
      const activeCategoryNames = activeCategories.map(cat => cat.name);
      
      // Filtrer les vidéos pour n'inclure que celles des catégories actives
      if (activeCategoryNames.length > 0) {
        query.category = { $in: activeCategoryNames };
      } else {
        // Si aucune catégorie active, ne retourner aucune vidéo
        query.category = { $in: [] };
      }
    } else {
      // Pour les admins, filtrer par statut actif si spécifié
      const active = searchParams.get('active');
      if (active && active !== 'all') {
        query.active = active === 'true';
      }
    }
    
    // Filtrer par catégorie si spécifié
    const category = searchParams.get('category');
    if (category && category !== 'all') {
      query.category = category;
    }
    
    // Recherche textuelle
    const search = searchParams.get('search');
    if (search && search.trim()) {
      const searchRegex = new RegExp(escapeRegex(search.trim()), 'i');
      query.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { tags: { $in: [searchRegex] } },
      ];
    }
    
    // Pagination
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);
    const limit = Math.min(Math.max(1, parseInt(searchParams.get('limit') || '20', 10) || 20), 100);
    const skip = (page - 1) * limit;
    
    // Tri dynamique
    const sortBy = safeSortField(searchParams.get('sortBy'), SORT_FIELDS, 'createdAt');
    const sortOrder = searchParams.get('sortOrder') === 'asc' ? 1 : -1;
    const sortOptions: Record<string, 1 | -1> = { [sortBy]: sortOrder };
    
    const [videos, total] = await Promise.all([
      VideoModel
        .find(query)
        .sort(sortOptions)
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
    if (!isAdmin) {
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
    const auth = await requireAdmin();
    if (auth instanceof NextResponse) return auth;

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
    // Réservé aux administrateurs
    const auth = await requireAdmin();
    if (auth instanceof NextResponse) return auth;
    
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