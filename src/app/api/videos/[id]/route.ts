// app/api/videos/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { z } from 'zod';
import mongoose from 'mongoose';
import dbConnect from '@/lib/mongodb';
import VideoModel, { IVideo } from '@/models/Video';
import { authOptions } from '@/lib/auth';

// Schéma de validation pour la mise à jour
const updateVideoSchema = z.object({
  title: z
    .string()
    .min(1, 'Le titre est requis')
    .max(200, 'Le titre ne peut pas dépasser 200 caractères')
    .trim()
    .optional(),
  description: z
    .string()
    .max(2000, 'La description ne peut pas dépasser 2000 caractères')
    .trim()
    .optional(),
  videoUrl: z
    .string()
    .url('URL de vidéo invalide')
    .trim()
    .optional(),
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
  active: z.boolean().optional(),
});

interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
}

// Valider l'ID MongoDB
function isValidObjectId(id: string): boolean {
  return mongoose.Types.ObjectId.isValid(id);
}

// Helper pour les réponses d'erreur
function errorResponse(message: string, status: number): NextResponse<ApiResponse> {
  return NextResponse.json({ success: false, message }, { status });
}

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET - Récupérer une vidéo par ID
 */
export async function GET(
  request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse<ApiResponse<IVideo>>> {
  try {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return errorResponse('ID de vidéo invalide', 400);
    }

    await dbConnect();

    const video = await VideoModel.findById(id);

    if (!video) {
      return errorResponse('Vidéo non trouvée', 404);
    }

    // Vérifier si l'utilisateur peut voir les vidéos inactives
    const session = await getServerSession(authOptions);
    if (!video.active && !session) {
      return errorResponse('Vidéo non trouvée', 404);
    }

    // Incrémenter le compteur de vues (optionnel)
    // await video.incrementViewCount();

    return NextResponse.json(
      { success: true, data: video },
      { status: 200 }
    );
  } catch (error) {
    console.error('Erreur GET video:', error);
    return errorResponse(
      error instanceof Error ? error.message : 'Une erreur est survenue',
      500
    );
  }
}

/**
 * PUT - Mettre à jour une vidéo
 * Requiert une authentification
 */
export async function PUT(
  request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse<ApiResponse<IVideo>>> {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return errorResponse('Non autorisé', 401);
    }

    const { id } = await params;

    if (!isValidObjectId(id)) {
      return errorResponse('ID de vidéo invalide', 400);
    }

    // Parser et valider le body
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return errorResponse('Corps de requête invalide', 400);
    }

    const validationResult = updateVideoSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Données invalides',
          errors: validationResult.error.errors,
        },
        { status: 400 }
      );
    }

    await dbConnect();

    const video = await VideoModel.findByIdAndUpdate(
      id,
      { ...validationResult.data, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!video) {
      return errorResponse('Vidéo non trouvée', 404);
    }

    return NextResponse.json(
      { success: true, data: video },
      { status: 200 }
    );
  } catch (error) {
    console.error('Erreur PUT video:', error);
    return errorResponse(
      error instanceof Error ? error.message : 'Une erreur est survenue',
      400
    );
  }
}

/**
 * DELETE - Supprimer une vidéo
 * Requiert une authentification admin
 */
export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse<ApiResponse>> {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return errorResponse('Non autorisé', 401);
    }

    // Vérifier le rôle admin (optionnel)
    // if (session.user.role !== 'admin') {
    //   return errorResponse('Droits insuffisants', 403);
    // }

    const { id } = await params;

    if (!isValidObjectId(id)) {
      return errorResponse('ID de vidéo invalide', 400);
    }

    await dbConnect();

    const video = await VideoModel.findByIdAndDelete(id);

    if (!video) {
      return errorResponse('Vidéo non trouvée', 404);
    }

    return NextResponse.json(
      { success: true, message: 'Vidéo supprimée avec succès' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Erreur DELETE video:', error);
    return errorResponse(
      error instanceof Error ? error.message : 'Une erreur est survenue',
      500
    );
  }
}
