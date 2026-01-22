// app/sitemap.ts
import { MetadataRoute } from 'next';

/**
 * Génère le sitemap dynamique du site
 * Les vidéos et articles de blog sont ajoutés dynamiquement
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
      url: `${baseUrl}/services-tarifs`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cv`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/mentions-legales`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/confidentialite`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Pages dynamiques - Articles de blog
  // TODO: Récupérer les articles depuis Sanity
  let blogPages: MetadataRoute.Sitemap = [];
  
  try {
    // Exemple de récupération des articles de blog
    // const posts = await fetchBlogPosts();
    // blogPages = posts.map((post) => ({
    //   url: `${baseUrl}/blog/${post.slug}`,
    //   lastModified: new Date(post.updatedAt),
    //   changeFrequency: 'monthly' as const,
    //   priority: 0.6,
    // }));
  } catch (error) {
    console.error('Erreur lors de la récupération des articles pour le sitemap:', error);
  }

  // Pages dynamiques - Vidéos du portfolio
  // TODO: Récupérer les vidéos depuis MongoDB
  let videoPages: MetadataRoute.Sitemap = [];
  
  try {
    // Exemple de récupération des vidéos
    // const videos = await fetchVideos();
    // videoPages = videos.map((video) => ({
    //   url: `${baseUrl}/videos/${video._id}`,
    //   lastModified: new Date(video.updatedAt),
    //   changeFrequency: 'monthly' as const,
    //   priority: 0.5,
    // }));
  } catch (error) {
    console.error('Erreur lors de la récupération des vidéos pour le sitemap:', error);
  }

  return [...staticPages, ...blogPages, ...videoPages];
}
