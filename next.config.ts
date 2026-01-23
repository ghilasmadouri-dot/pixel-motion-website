import { withNextVideo } from 'next-video/process';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  
  env: {
    MONGODB_URI: process.env.MONGODB_URI,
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