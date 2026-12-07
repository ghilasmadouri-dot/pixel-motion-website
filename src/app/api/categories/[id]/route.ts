/**
 * Chemin: src/app/api/categories/[id]/route.ts
 */

import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Category from '@/models/Category';
import Video from '@/models/Video';
import mongoose from 'mongoose';
import { requireAdmin, escapeRegex } from '@/lib/security';

// Next.js 15 : les paramètres de route sont une promesse
type RouteContext = {
  params: Promise<{ id: string }>;
};

// GET /api/categories/[id] - Récupérer une catégorie
export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    await dbConnect();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: 'ID invalide' },
        { status: 400 }
      );
    }

    const category = await Category.findById(id).lean();

    if (!category) {
      return NextResponse.json(
        { success: false, message: 'Catégorie non trouvée' },
        { status: 404 }
      );
    }

    // Compter le nombre de vidéos
    const videoCount = await Video.countDocuments({ category: category.name });

    return NextResponse.json({
      success: true,
      data: { ...category, videoCount },
    });
  } catch (error) {
    console.error('GET /api/categories/[id] error:', error);
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erreur lors de la récupération',
      },
      { status: 500 }
    );
  }
}

// PUT /api/categories/[id] - Mettre à jour une catégorie
export async function PUT(
  request: NextRequest,
  { params }: RouteContext
) {
  const auth = await requireAdmin();
  if (auth instanceof NextResponse) return auth;

  try {
    await dbConnect();

    const { id } = await params;
    const body = await request.json();
    const { name, description, color, icon, order, isActive } = body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: 'ID invalide' },
        { status: 400 }
      );
    }

    // Validation
    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, message: 'Le nom de la catégorie est requis' },
        { status: 400 }
      );
    }

    // Vérifier si une autre catégorie avec ce nom existe
    const existingCategory = await Category.findOne({
      name: { $regex: new RegExp(`^${escapeRegex(name.trim())}$`, 'i') },
      _id: { $ne: id },
    });

    if (existingCategory) {
      return NextResponse.json(
        { success: false, message: 'Une catégorie avec ce nom existe déjà' },
        { status: 400 }
      );
    }

    // Récupérer l'ancien nom pour mettre à jour les vidéos
    const oldCategory = await Category.findById(id);
    if (!oldCategory) {
      return NextResponse.json(
        { success: false, message: 'Catégorie non trouvée' },
        { status: 404 }
      );
    }

    // Mettre à jour la catégorie
    const category = await Category.findByIdAndUpdate(
      id,
      {
        name: name.trim(),
        description: description?.trim() || '',
        color: color || '#10b981',
        icon: icon || 'Video',
        order: order !== undefined ? order : 0,
        isActive: isActive !== undefined ? isActive : true,
      },
      { new: true, runValidators: true }
    );

    // Si le nom a changé, mettre à jour toutes les vidéos associées
    if (oldCategory.name !== name.trim()) {
      await Video.updateMany(
        { category: oldCategory.name },
        { $set: { category: name.trim() } }
      );
    }

    return NextResponse.json({
      success: true,
      data: category,
      message: 'Catégorie mise à jour avec succès',
    });
  } catch (error) {
    console.error('PUT /api/categories/[id] error:', error);
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erreur lors de la mise à jour',
      },
      { status: 500 }
    );
  }
}

// DELETE /api/categories/[id] - Supprimer une catégorie
export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  const auth = await requireAdmin();
  if (auth instanceof NextResponse) return auth;

  try {
    await dbConnect();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: 'ID invalide' },
        { status: 400 }
      );
    }

    const category = await Category.findById(id);

    if (!category) {
      return NextResponse.json(
        { success: false, message: 'Catégorie non trouvée' },
        { status: 404 }
      );
    }

    // Vérifier si des vidéos utilisent cette catégorie
    const videoCount = await Video.countDocuments({ category: category.name });

    if (videoCount > 0) {
      return NextResponse.json(
        {
          success: false,
          message: `Impossible de supprimer : ${videoCount} vidéo(s) utilisent cette catégorie`,
        },
        { status: 400 }
      );
    }

    await Category.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: 'Catégorie supprimée avec succès',
    });
  } catch (error) {
    console.error('DELETE /api/categories/[id] error:', error);
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erreur lors de la suppression',
      },
      { status: 500 }
    );
  }
}
