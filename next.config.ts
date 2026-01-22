import { withNextVideo } from 'next-video/process';
const { createProxyMiddleware } = require('http-proxy-middleware');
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
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'tailwindui.com',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        pathname: '**',
      },
      {
      protocol: 'https',
      hostname: 'upload.wikimedia.org',
      pathname: '**',
    },
      {
        protocol: 'https',
        hostname: 'placehold.co', // Ajout pour les placeholders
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
  serverRuntimeConfig: {
    port: 3000,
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