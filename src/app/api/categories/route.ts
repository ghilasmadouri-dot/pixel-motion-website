// app/api/categories/route.ts
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import VideoModel from '@/models/Video';

interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
}

/**
 * GET - Récupérer toutes les catégories uniques
 */
export async function GET(
  _request: NextRequest
): Promise<NextResponse<ApiResponse<string[]>>> {
  try {
    await dbConnect();

    // Récupérer les catégories distinctes des vidéos actives
    const categories = await VideoModel.distinct('category', { 
      active: true,
      category: { $exists: true, $ne: '' }
    });

    // Trier alphabétiquement
    const sortedCategories = categories.sort((a, b) => 
      a.localeCompare(b, 'fr', { sensitivity: 'base' })
    );

    const response = NextResponse.json(
      { success: true, data: sortedCategories },
      { status: 200 }
    );

    // Cache de 5 minutes
    response.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');

    return response;
  } catch (error) {
    console.error('Erreur GET categories:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: error instanceof Error ? error.message : 'Une erreur est survenue' 
      },
      { status: 500 }
    );
  }
}
