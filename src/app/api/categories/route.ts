/**
 * Chemin: src/app/api/categories/route.ts
 */

import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Category from '@/models/Category';
import Video from '@/models/Video';
import { requireAdmin, escapeRegex, safeSortField } from '@/lib/security';

const SORT_FIELDS = ['order', 'name', 'createdAt', 'updatedAt', 'isActive'] as const;

// GET /api/categories - Récupérer toutes les catégories
export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);
    const limit = Math.min(Math.max(1, parseInt(searchParams.get('limit') || '50', 10) || 50), 100);
    const search = searchParams.get('search') || '';
    const sortBy = safeSortField(searchParams.get('sortBy'), SORT_FIELDS, 'order');
    const sortOrder = searchParams.get('sortOrder') === 'asc' ? 1 : -1;
    const isActive = searchParams.get('isActive');

    // Construction de la requête
    const query: Record<string, unknown> = {};

    if (search) {
      query.$or = [
        { name: { $regex: escapeRegex(search), $options: 'i' } },
        { description: { $regex: escapeRegex(search), $options: 'i' } },
      ];
    }

    if (isActive !== null && isActive !== undefined && isActive !== 'all') {
      query.isActive = isActive === 'true';
    }

    // Compter le total
    const total = await Category.countDocuments(query);

    // Récupérer les catégories
    const categories = await Category.find(query)
      .sort({ [sortBy]: sortOrder })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    // Compter le nombre de vidéos par catégorie
    const categoriesWithCount = await Promise.all(
      categories.map(async (category) => {
        const videoCount = await Video.countDocuments({ category: category.name });
        return {
          ...category,
          videoCount,
        };
      })
    );

    return NextResponse.json({
      success: true,
      data: categoriesWithCount,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('GET /api/categories error:', error);
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erreur lors de la récupération des catégories',
      },
      { status: 500 }
    );
  }
}

// POST /api/categories - Créer une nouvelle catégorie
export async function POST(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth instanceof NextResponse) return auth;

  try {
    await dbConnect();

    const body = await request.json();
    const { name, description, color, icon, order, isActive } = body;

    // Validation
    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, message: 'Le nom de la catégorie est requis' },
        { status: 400 }
      );
    }

    // Vérifier si la catégorie existe déjà
    const existingCategory = await Category.findOne({
      name: { $regex: new RegExp(`^${escapeRegex(name.trim())}$`, 'i') },
    });

    if (existingCategory) {
      return NextResponse.json(
        { success: false, message: 'Une catégorie avec ce nom existe déjà' },
        { status: 400 }
      );
    }

    // Créer la catégorie
    const category = await Category.create({
      name: name.trim(),
      description: description?.trim() || '',
      color: color || '#10b981',
      icon: icon || 'Video',
      order: order || 0,
      isActive: isActive !== undefined ? isActive : true,
    });

    return NextResponse.json({
      success: true,
      data: category,
      message: 'Catégorie créée avec succès',
    });
  } catch (error) {
    console.error('POST /api/categories error:', error);
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erreur lors de la création de la catégorie',
      },
      { status: 500 }
    );
  }
}
