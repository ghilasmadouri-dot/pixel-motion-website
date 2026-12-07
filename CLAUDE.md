# Consignes obligatoires

## Langue : toujours le français

- Réponds **toujours en français**, même si la question, le code, les messages d'erreur ou la documentation sont en anglais.
- Cela vaut aussi pour les questions, les résumés, les explications et les messages d'avancement.
- Les termes techniques sans équivalent courant (commit, push, branche, build, etc.) peuvent rester en anglais, mais la phrase autour est en français.
- Les commandes, le code et les noms de fichiers restent tels quels. Les commentaires ajoutés dans le code sont en français.
- Ne passe à une autre langue que sur demande explicite dans le message en cours.

# Projet : Pixel Motion

Site portfolio de Ghilas Madouri (montage vidéo, motion design), avec un espace d'administration.

## Stack

- Next.js 15 (App Router, dossier `src/`), React 19, TypeScript, Tailwind CSS
- MongoDB Atlas via Mongoose (`src/lib/mongodb.ts`, modèles dans `src/models/`)
- Authentification NextAuth (identifiants email + mot de passe, `src/lib/auth.ts`)
- Formulaire de contact via EmailJS (`src/app/contact/page.tsx`)
- Déploiement sur Vercel à chaque push sur `main`

## Commandes

- Installer : `npm install` (Yarn n'est pas installé sur le poste)
- Lancer en local : `npm run dev` puis http://localhost:3000
- Nouvelle version : `npm version patch|minor|major` (le numéro s'affiche dans le pied de page)

## À savoir

- Les variables locales vont dans `.env.local` (ignoré par Git), jamais dans `.env`.
- Le dépôt GitHub est public : ne jamais committer de mot de passe, de clé ou d'URI de base de données.
- Le CV téléchargeable est `public/CV/CV_GHILAS_MADOURI.pdf` : pour le mettre à jour, remplacer le fichier en gardant ce nom.
- Ne pas committer `yarn.lock` s'il a été modifié par `npm install`.
- Sanity est installé mais pas utilisé. Le blog, l'accueil et la page contact ont été supprimés : `/` redirige vers `/portfolio`.

## Charte graphique et thème jour / nuit

- Les couleurs sont définies une seule fois dans `src/app/globals.css` (palette jour dans `:root`, palette nuit dans `.dark`) et exposées dans `tailwind.config.ts`.
- **Toujours utiliser les couleurs de la charte**, jamais les couleurs Tailwind brutes (`gray-600`, `green-800`, `bg-white`...), sur le site comme dans l'admin, sinon le mode nuit casse :
  - fonds : `bg-canvas` (page), `bg-surface` (cartes, menu), `bg-surface-muted` (sections alternées), bordures `border-line` / `ring-line`
  - textes : `text-fg` (principal), `text-fg-muted` (secondaire), `text-fg-subtle` (légendes)
  - vert : `bg-brand` + `text-on-brand` (boutons), `text-brand` (liens), `text-brand-strong` (titres), `bg-brand-soft` + `text-brand-soft-fg` (badges)
  - orange : `text-accent` (sous-titres, puces), `bg-accent-soft`
- Le bouton de thème est `src/components/ui/ThemeToggle.tsx` ; le script qui applique le thème avant l'affichage est dans `src/lib/theme.ts`. Le choix est mémorisé dans le navigateur (`localStorage`, clé `pm-theme`), et suit le réglage du système à la première visite.
- L'espace admin utilise aussi la charte et a son propre bouton de thème dans chaque en-tête. Les couleurs d'état (rouge, bleu, violet) ont une variante `dark:` explicite.
