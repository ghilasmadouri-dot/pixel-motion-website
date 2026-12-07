'use client'
import React from 'react';
import { Suspense } from 'react';
import Link from 'next/link';
import ScrollToTopButton from '@/components/ui/ScrollToTopButton';

// Footer navigation data
const footerNavigation = {
  main: [
    { name: 'À propos', href: '/about' },
    { name: 'Blog', href: '/blog' },
  ],
}

export default function Footer() {
  return (
    <>
    <footer className="mt-16 sm:mt-32 bg-white/70 backdrop-blur-md border-t border-gray-200/50">
      <div className="mx-auto max-w-7xl overflow-hidden px-6 py-20 sm:py-24 lg:px-8">
        <nav aria-label="Footer" className="-mb-6 flex flex-wrap justify-center gap-x-12 gap-y-3 text-sm/6">
          {footerNavigation.main.map((item) => (
            <Link key={item.name} href={item.href} className="text-gray-600 hover:text-green-600 transition-colors">
              {item.name}
            </Link>
          ))}
        </nav>
        <p className="mt-10 text-center text-sm/6 text-gray-500">
          &copy; 2026 - Pixel Motion - Ghilas Madouri. Tous droits réservés.
        </p>
        <p className="mt-2 text-center text-xs text-gray-400">
          Version {process.env.NEXT_PUBLIC_APP_VERSION}
        </p>
      </div>
    </footer>
   
      <Suspense fallback={null}>
        <ScrollToTopButton />
      </Suspense>
    </>
  )
}