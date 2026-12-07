// lib/theme.ts
// Thème jour / nuit : clé de stockage et script d'initialisation partagés
// entre le layout (serveur) et le bouton ThemeToggle (client).

export const THEME_STORAGE_KEY = 'pm-theme';

/**
 * Script exécuté avant l'affichage de la page (voir layout.tsx) :
 * applique le thème enregistré, ou celui du système à la première visite,
 * pour éviter un flash de la mauvaise couleur au chargement.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}if(t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`;
