// app/api/articles/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { z } from 'zod';
import mongoose from 'mongoose';
import dbConnect from '@/lib/mongodb';
import ArticleModel, { IArticle } from '@/models/Article';
import { authOptions } from '@/lib/auth';

// Schéma de validation pour la mise à jour
const updateArticleSchema = z.object({
  title: z
    .string()
    .min(1, 'Le titre est requis')
    .max(200, 'Le titre ne peut pas dépasser 200 caractères')
    .trim()
    .optional(),
  slug: z
    .string()
    .max(200, 'Le slug ne peut pas dépasser 200 caractères')
    .trim()
    .optional(),
  excerpt: z
    .string()
    .max(500, "L'extrait ne peut pas dépasser 500 caractères")
    .trim()
    .optional(),
  content: z.string().optional(),
  coverImage: z
    .string()
    .url("URL d'image invalide")
    .trim()
    .optional()
    .or(z.literal('')),
  category: z
    .enum(['actualites', 'tutoriels', 'coulisses', 'tendances', 'techniques', 'conseils', 'autre'])
    .optional(),
  tags: z
    .array(z.string().trim())
    .max(20, 'Maximum 20 tags autorisés')
    .optional(),
  author: z
    .object({
      name: z.string().min(1, "Le nom de l'auteur est requis"),
      image: z.string().url().optional().or(z.literal('')),
    })
    .optional(),
  status: z.enum(['draft', 'published', 'archived']).optional(),
  featured: z.boolean().optional(),
  active: z.boolean().optional(),
  metaTitle: z
    .string()
    .max(70, 'Le meta title ne peut pas dépasser 70 caractères')
    .trim()
    .optional(),
  metaDescription: z
    .string()
    .max(160, 'La meta description ne peut pas dépasser 160 caractères')
    .trim()
    .optional(),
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
 * GET - Récupérer un article par ID ou slug
 */
export async function GET(
  request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse<ApiResponse<IArticle>>> {
  try {
    const { id } = await params;

    await dbConnect();

    let article;

    // Chercher par ID MongoDB ou par slug
    if (isValidObjectId(id)) {
      article = await ArticleModel.findById(id);
    } else {
      article = await ArticleModel.findOne({ slug: id });
    }

    if (!article) {
      return errorResponse('Article non trouvé', 404);
    }

    // Vérifier si l'utilisateur peut voir les articles non publiés
    const session = await getServerSession(authOptions);
    if ((!article.active || article.status !== 'published') && !session) {
      return errorResponse('Article non trouvé', 404);
    }

    // Incrémenter les vues si demandé (côté public)
    const { searchParams } = new URL(request.url);
    if (searchParams.get('incrementViews') === 'true' && !session) {
      await ArticleModel.findByIdAndUpdate(article._id, { $inc: { viewCount: 1 } });
    }

    return NextResponse.json({ success: true, data: article }, { status: 200 });
  } catch (error) {
    console.error('Erreur GET article:', error);
    return errorResponse(
      error instanceof Error ? error.message : 'Une erreur est survenue',
      500
    );
  }
}

/**
 * PUT - Mettre à jour un article
 * Requiert une authentification
 */
export async function PUT(
  request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse<ApiResponse<IArticle>>> {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return errorResponse('Non autorisé', 401);
    }

    const { id } = await params;

    if (!isValidObjectId(id)) {
      return errorResponse('ID invalide', 400);
    }

    // Parser et valider le body
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return errorResponse('Corps de requête invalide', 400);
    }

    const validationResult = updateArticleSchema.safeParse(body);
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

    const data = validationResult.data;

    // Recalculer le temps de lecture si le contenu change
    if (data.content) {
      const wordsPerMinute = 200;
      const words = data.content.trim().split(/\s+/).length;
      (data as Record<string, unknown>).readingTime = Math.max(1, Math.ceil(words / wordsPerMinute));
    }

    // Gérer le passage en published
    if (data.status === 'published') {
      const existingArticle = await ArticleModel.findById(id);
      if (existingArticle && existingArticle.status !== 'published') {
        (data as Record<string, unknown>).publishedAt = new Date();
      }
    }

    const article = await ArticleModel.findByIdAndUpdate(
      id,
      { ...data, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!article) {
      return errorResponse('Article non trouvé', 404);
    }

    return NextResponse.json({ success: true, data: article }, { status: 200 });
  } catch (error: unknown) {
    console.error('Erreur PUT article:', error);

    // Gérer les erreurs de duplication
    if (error instanceof Error && 'code' in error && (error as { code: number }).code === 11000) {
      return errorResponse('Un article avec ce slug existe déjà', 409);
    }

    return errorResponse(
      error instanceof Error ? error.message : 'Une erreur est survenue',
      400
    );
  }
}

/**
 * DELETE - Supprimer un article
 * Requiert une authentification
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

    const { id } = await params;

    if (!isValidObjectId(id)) {
      return errorResponse('ID invalide', 400);
    }

    await dbConnect();

    const article = await ArticleModel.findByIdAndDelete(id);

    if (!article) {
      return errorResponse('Article non trouvé', 404);
    }

    return NextResponse.json(
      { success: true, message: 'Article supprimé avec succès' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Erreur DELETE article:', error);
    return errorResponse(
      error instanceof Error ? error.message : 'Une erreur est survenue',
      500
    );
  }
}
