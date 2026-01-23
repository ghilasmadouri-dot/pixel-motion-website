// app/api/articles/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import ArticleModel, { IArticle } from '@/models/Article';
import { authOptions } from '@/lib/auth';

// Schéma de validation pour la création d'article
const createArticleSchema = z.object({
  title: z
    .string()
    .min(1, 'Le titre est requis')
    .max(200, 'Le titre ne peut pas dépasser 200 caractères')
    .trim(),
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
  content: z
    .string()
    .min(1, 'Le contenu est requis'),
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
  status: z
    .enum(['draft', 'published', 'archived'])
    .default('draft'),
  featured: z
    .boolean()
    .default(false),
  active: z
    .boolean()
    .default(true),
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

// Interface pour la réponse API
interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: z.ZodError['errors'];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Helper pour créer des réponses d'erreur
function errorResponse(
  message: string,
  status: number,
  errors?: z.ZodError['errors']
): NextResponse<ApiResponse> {
  return NextResponse.json({ success: false, message, errors }, { status });
}

// Helper pour créer des réponses de succès
function successResponse<T>(data: T, status: number = 200): NextResponse<ApiResponse<T>> {
  return NextResponse.json({ success: true, data }, { status });
}

/**
 * GET - Récupérer tous les articles
 * Les utilisateurs non authentifiés ne voient que les articles publiés et actifs
 */
export async function GET(
  request: NextRequest
): Promise<NextResponse<ApiResponse<IArticle[]>>> {
  try {
    const session = await getServerSession(authOptions);

    await dbConnect();

    // Construire la requête selon les permissions
    const query: Record<string, unknown> = {};

    const { searchParams } = new URL(request.url);

    // Les utilisateurs non connectés ne voient que les articles publiés et actifs
    if (!session) {
      query.active = true;
      query.status = 'published';
    } else {
      // Pour les admins, filtrer par statut si spécifié
      const status = searchParams.get('status');
      if (status && status !== 'all') {
        query.status = status;
      }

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

    // Filtrer par featured si spécifié
    const featured = searchParams.get('featured');
    if (featured === 'true') {
      query.featured = true;
    }

    // Recherche textuelle
    const search = searchParams.get('search');
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }

    // Pagination
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = Math.min(parseInt(searchParams.get('limit') || '20', 10), 100);
    const skip = (page - 1) * limit;

    // Tri
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') === 'asc' ? 1 : -1;

    const [articles, total] = await Promise.all([
      ArticleModel.find(query)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit)
        .lean(),
      ArticleModel.countDocuments(query),
    ]);

    const response = NextResponse.json(
      {
        success: true,
        data: articles,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
      { status: 200 }
    );

    // Cache pour les utilisateurs non authentifiés
    if (!session) {
      response.headers.set(
        'Cache-Control',
        'public, s-maxage=60, stale-while-revalidate=300'
      );
    }

    return response;
  } catch (error) {
    console.error('Erreur GET articles:', error);
    return errorResponse(
      error instanceof Error ? error.message : 'Une erreur est survenue',
      500
    );
  }
}

/**
 * POST - Créer un nouvel article
 * Requiert une authentification
 */
export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<IArticle>>> {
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
    const validationResult = createArticleSchema.safeParse(body);

    if (!validationResult.success) {
      return errorResponse('Données invalides', 400, validationResult.error.errors);
    }

    await dbConnect();

    const data = validationResult.data;

    // Générer le slug si non fourni
    if (!data.slug && data.title) {
      data.slug = data.title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }

    // Définir l'auteur par défaut
    if (!data.author) {
      data.author = { name: session.user?.name || 'Admin' };
    }

    // Calculer le temps de lecture
    if (data.content) {
      const wordsPerMinute = 200;
      const words = data.content.trim().split(/\s+/).length;
      (data as Record<string, unknown>).readingTime = Math.max(1, Math.ceil(words / wordsPerMinute));
    }

    // Définir publishedAt si publié
    if (data.status === 'published') {
      (data as Record<string, unknown>).publishedAt = new Date();
    }

    // Créer l'article
    const article = await ArticleModel.create(data);

    return successResponse(article, 201);
  } catch (error: unknown) {
    console.error('Erreur POST article:', error);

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
 * DELETE - Supprimer plusieurs articles (bulk delete)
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

    const result = await ArticleModel.deleteMany({ _id: { $in: ids } });

    return NextResponse.json({
      success: true,
      message: `${result.deletedCount} article(s) supprimé(s)`,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error('Erreur DELETE articles:', error);
    return errorResponse(
      error instanceof Error ? error.message : 'Une erreur est survenue',
      500
    );
  }
}
