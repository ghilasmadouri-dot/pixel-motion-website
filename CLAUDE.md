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
- Sanity est installé mais pas utilisé : le blog passe par MongoDB.
