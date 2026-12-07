'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { THEME_STORAGE_KEY } from '@/lib/theme'

type Theme = 'light' | 'dark'

function applyTheme(theme: Theme) {
  const root = document.documentElement
  // Transition douce uniquement au moment du changement
  root.classList.add('theme-transition')
  root.classList.toggle('dark', theme === 'dark')
  window.setTimeout(() => root.classList.remove('theme-transition'), 300)
}

interface ThemeToggleProps {
  className?: string
}

/**
 * Bouton de bascule entre le mode jour et le mode nuit.
 * Le choix est mémorisé dans le navigateur.
 */
export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light')
  }, [])

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    applyTheme(next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Stockage indisponible (navigation privée) : le thème reste valable pour la visite
    }
  }

  const isDark = theme === 'dark'
  const label = isDark ? 'Passer en mode jour' : 'Passer en mode nuit'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={theme === null ? undefined : isDark}
      className={`inline-flex items-center rounded-full p-2 text-fg-muted ring-1 ring-inset ring-line transition-colors hover:bg-surface-muted hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${className}`}
    >
      {/* Avant le montage, une icône neutre évite un décalage d'affichage */}
      {theme === null ? (
        <span className="block h-5 w-5" aria-hidden="true" />
      ) : isDark ? (
        <Sun className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  )
}
