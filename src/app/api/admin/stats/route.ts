/**
 * Chemin: src/app/api/admin/stats/route.ts
 */

import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Video from '@/models/Video';
import Article from '@/models/Article';
import Category from '@/models/Category';

export async function GET() {
  try {
    await dbConnect();

    // Statistiques des vidéos
    const [
      totalVideos,
      publishedVideos,
      draftVideos,
      archivedVideos,
      totalViewsResult,
    ] = await Promise.all([
      Video.countDocuments(),
      Video.countDocuments({ status: 'published' }),
      Video.countDocuments({ status: 'draft' }),
      Video.countDocuments({ status: 'archived' }),
      Video.aggregate([
        { $group: { _id: null, total: { $sum: '$views' } } },
      ]),
    ]);

    const totalViews = totalViewsResult[0]?.total || 0;

    // Statistiques des articles
    const [totalArticles, publishedArticles, draftArticles, archivedArticles] =
      await Promise.all([
        Article.countDocuments(),
        Article.countDocuments({ status: 'published' }),
        Article.countDocuments({ status: 'draft' }),
        Article.countDocuments({ status: 'archived' }),
      ]);

    // Statistiques des catégories
    const [totalCategories, activeCategories] = await Promise.all([
      Category.countDocuments(),
      Category.countDocuments({ isActive: true }),
    ]);

    // Catégories les plus utilisées
    const categoryUsage = await Video.aggregate([
      { $match: { category: { $ne: null, $ne: '' } } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    // Récupérer les détails des catégories (couleur)
    const categoryNames = categoryUsage.map((item) => item._id);
    const categoryDetails = await Category.find({
      name: { $in: categoryNames },
    }).lean();

    const mostUsedCategories = categoryUsage.map((item) => {
      const details = categoryDetails.find((cat) => cat.name === item._id);
      return {
        name: item._id,
        count: item.count,
        color: details?.color || '#10b981',
      };
    });

    // Activité récente (derniers éléments créés/modifiés)
    const [recentVideos, recentArticles, recentCategories] = await Promise.all([
      Video.find()
        .sort({ updatedAt: -1 })
        .limit(3)
        .select('title updatedAt createdAt')
        .lean(),
      Article.find()
        .sort({ updatedAt: -1 })
        .limit(3)
        .select('title updatedAt createdAt')
        .lean(),
      Category.find()
        .sort({ updatedAt: -1 })
        .limit(2)
        .select('name updatedAt createdAt')
        .lean(),
    ]);

    // Combiner et trier l'activité récente
    const recentActivity = [
      ...recentVideos.map((v) => ({
        type: 'video' as const,
        title: v.title,
        action: (v.updatedAt.getTime() > v.createdAt.getTime() + 1000
          ? 'updated'
          : 'created') as 'created' | 'updated',
        date: v.updatedAt.toISOString(),
      })),
      ...recentArticles.map((a) => ({
        type: 'article' as const,
        title: a.title,
        action: (a.updatedAt.getTime() > a.createdAt.getTime() + 1000
          ? 'updated'
          : 'created') as 'created' | 'updated',
        date: a.updatedAt.toISOString(),
      })),
      ...recentCategories.map((c) => ({
        type: 'category' as const,
        title: c.name,
        action: (c.updatedAt.getTime() > c.createdAt.getTime() + 1000
          ? 'updated'
          : 'created') as 'created' | 'updated',
        date: c.updatedAt.toISOString(),
      })),
    ]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 8);

    const stats = {
      videos: {
        total: totalVideos,
        published: publishedVideos,
        draft: draftVideos,
        archived: archivedVideos,
        totalViews,
      },
      articles: {
        total: totalArticles,
        published: publishedArticles,
        draft: draftArticles,
        archived: archivedArticles,
      },
      categories: {
        total: totalCategories,
        active: activeCategories,
        inactive: totalCategories - activeCategories,
        mostUsed: mostUsedCategories,
      },
      recentActivity,
    };

    return NextResponse.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error('GET /api/admin/stats error:', error);
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : 'Erreur lors de la récupération des statistiques',
      },
      { status: 500 }
    );
  }
}
