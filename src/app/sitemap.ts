// app/sitemap.ts
import { MetadataRoute } from 'next';
import dbConnect from '@/lib/mongodb';
import VideoModel from '@/models/Video';

/**
 * Génère le sitemap dynamique du site
 * Les vidéos sont récupérées depuis MongoDB
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXTAUTH_URL || 'https://gaia.movie';
  
  // Pages statiques
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cv`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/mentions-legales`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/confidentialite`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.3,
    },
  ];

  // Pages dynamiques - Vidéos du portfolio depuis MongoDB
  let videoPages: MetadataRoute.Sitemap = [];
  
  try {
    await dbConnect();
    const videos = await VideoModel.find({ 
      active: true, 
      status: 'published' 
    }).select('_id updatedAt').lean();
    
    videoPages = videos.map((video) => ({
      url: `${baseUrl}/portfolio/${video._id}`,
      lastModified: new Date(video.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    }));
  } catch (error) {
    console.error('Erreur lors de la récupération des vidéos pour le sitemap:', error);
  }

  return [...staticPages, ...videoPages];
}
