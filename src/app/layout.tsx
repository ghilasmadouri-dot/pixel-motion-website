import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import type { Metadata } from "next";
import { Inter } from 'next/font/google'
import CookieConsentBanner from '../components/ui/CookieConsentBanner';
import "./globals.css";
import NextAuthSessionProvider from './AuthProvider'
import { themeInitScript } from '@/lib/theme'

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
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Applique le thème jour/nuit avant l'affichage pour éviter un flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${inter.className} bg-canvas text-fg`}>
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