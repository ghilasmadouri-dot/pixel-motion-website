import type { Config } from "tailwindcss";

/**
 * Couleurs de la charte graphique Pixel Motion.
 * Les valeurs sont définies dans src/app/globals.css (mode jour et mode nuit) :
 * utiliser ces noms plutôt que les couleurs Tailwind brutes (gray-600, green-800...)
 * pour que les pages s'adaptent automatiquement au thème.
 */
const token = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Fonds
        canvas: token("canvas"), // fond de page
        surface: {
          DEFAULT: token("surface"), // cartes, menu, pied de page
          muted: token("surface-muted"), // sections alternées, pastilles neutres
        },
        line: token("line"), // bordures et séparateurs

        // Textes
        fg: {
          DEFAULT: token("fg"), // texte principal
          muted: token("fg-muted"), // texte courant secondaire
          subtle: token("fg-subtle"), // légendes, placeholders
        },

        // Vert de marque
        brand: {
          DEFAULT: token("brand"), // boutons, liens, éléments actifs
          hover: token("brand-hover"), // survol des boutons
          strong: token("brand-strong"), // titres
          soft: token("brand-soft"), // fonds de badges
          "soft-fg": token("brand-soft-fg"), // texte des badges
        },
        "on-brand": token("on-brand"), // texte posé sur un fond vert

        // Orange d'accent
        accent: {
          DEFAULT: token("accent"), // sous-titres, puces, mises en avant
          soft: token("accent-soft"), // fonds teintés
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
