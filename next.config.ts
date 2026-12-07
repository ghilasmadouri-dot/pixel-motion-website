import { withNextVideo } from 'next-video/process';
import packageJson from './package.json';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  
  env: {
    MONGODB_URI: process.env.MONGODB_URI,
    // Version du site affichée dans le pied de page (source : package.json)
    NEXT_PUBLIC_APP_VERSION: packageJson.version,
  },
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Accepte TOUS les domaines en HTTPS
      },
      {
        protocol: 'http',
        hostname: '**', // Accepte TOUS les domaines en HTTP (optionnel)
      },
    ],
  },
  
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "frame-src 'self' https://www.youtube.com/",
          },
        ],
      },
    ];
  },
  
  // La page d'accueil a été supprimée : l'adresse principale mène au portfolio
  async redirects() {
    return [
      {
        source: '/',
        destination: '/portfolio',
        permanent: false,
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: '/robot.txt',
        destination: '/api/robot',
      },
    ];
  },
  
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default withNextVideo(nextConfig);