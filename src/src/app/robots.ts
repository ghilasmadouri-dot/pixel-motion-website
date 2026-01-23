// app/robots.ts
import { MetadataRoute } from 'next';

/**
 * Génère le fichier robots.txt
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXTAUTH_URL || 'https://gaia.movie';
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',           // Routes API
          '/admin/',         // Zone admin
          '/login',          // Page de connexion
          '/logout',         // Page de déconnexion
          '/_next/',         // Fichiers Next.js internes
          '/studio/',        // Sanity Studio
        ],
      },
      {
        // Règles spécifiques pour Googlebot
        userAgent: 'Googlebot',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/login',
          '/logout',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
