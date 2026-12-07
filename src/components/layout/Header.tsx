'use client'

import { useState } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import ThemeToggle from '@/components/ui/ThemeToggle'

// Navigation items
const navigation = [
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'C.V.', href: '/cv' },
  { name: 'A propos', href: '/about' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="w-full overflow-hidden">
      <header className="fixed inset-x-0 top-0 mb-5 z-50 bg-surface/80 backdrop-blur-md shadow-sm border-b border-line/60">
        <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
          {/* Titre du site */}
          <div className="flex flex-1 justify-center lg:justify-start">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="text-xl sm:text-2xl font-bold text-brand-strong">
               Pixel Motion
              </span>
              <span className="hidden sm:inline text-sm text-fg-subtle ml-2">
                | Ghilas Madouri
              </span>
            </Link>
          </div>
          
          {/* Menu desktop */}
          <div className="hidden lg:flex lg:gap-x-12">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href} className="text-sm/6 font-semibold text-fg hover:text-brand-hover transition-colors">
                {item.name}
              </Link>
            ))}
          </div>
          
          {/* Thème + connexion (desktop uniquement) */}
          <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:gap-x-6">
            <ThemeToggle />
            <Link href="/login" className="text-sm/6 font-semibold text-fg hover:text-brand-hover transition-colors">
              Connexion <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          
          {/* Zone mobile : thème + menu hamburger */}
          <div className="flex items-center justify-end gap-x-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex items-center justify-center rounded-md p-2.5 text-fg-muted"
              aria-expanded={mobileMenuOpen}
            >
              <span className="sr-only">Ouvrir le menu</span>
              <Bars3Icon aria-hidden="true" className="size-6" />
            </button>
          </div>
        </nav>
        
        {/* Menu mobile */}
        <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
          <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm" />
          <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-surface/95 backdrop-blur-md px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-line">
            <div className="flex items-center justify-between">
              <Link href="/" className="-m-1.5 p-1.5" onClick={() => setMobileMenuOpen(false)}>
                <span className="text-xl font-bold text-brand-strong">Pixel Motion</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-fg-muted"
              >
                <span className="sr-only">Fermer menu</span>
                <XMarkIcon aria-hidden="true" className="size-6" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-line">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-fg hover:bg-surface-muted"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                <div className="py-6">
                  <Link
                    href="/login"
                    className="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-fg hover:bg-surface-muted"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Connexion
                  </Link>
                </div>
              </div>
            </div>
          </DialogPanel>
        </Dialog>
      </header>
    </div>
  )
}