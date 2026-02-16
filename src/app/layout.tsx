import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import type { Metadata } from "next";
import { Inter } from 'next/font/google'
import CookieConsentBanner from '../components/ui/CookieConsentBanner';
import "./globals.css";
import NextAuthSessionProvider from './AuthProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    template: '%s | Pixel Motion',
    default: 'Pixel Motion - Ghilas Madouri',
  },
  description: 'Studio de création numérique spécialisé dans le motion design, l\'animation et le montage vidéo.',
  keywords: ['Motion Design', 'Pixel Motion', 'Ghilas Madouri', 'Studio créatif', 'Montage vidéo'],
  authors: [{ name: 'Ghilas Madouri' }],
  creator: 'Pixel Motion',
  publisher: 'Pixel Motion',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  }
};

export default function RootLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  return (
    <html lang="fr" className="bg-gray-50">
      <body className={inter.className}>
        <NextAuthSessionProvider>
          {children}
          <CookieConsentBanner />
          <Analytics />
          <SpeedInsights />
        </NextAuthSessionProvider>
      </body>
    </html>
  )
}