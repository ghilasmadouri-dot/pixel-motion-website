// lib/security.ts
// Outils de sécurité partagés par les routes API.

import { getServerSession, type Session } from 'next-auth';
import { NextResponse } from 'next/server';
import { authOptions } from '@/lib/auth';

/** Vrai si la session appartient à un administrateur. */
export function isAdminSession(session: Session | null): boolean {
  return session?.user?.role === 'admin';
}

type AuthError = NextResponse<{ success: false; message: string }>;

/**
 * Vérifie que la requête vient d'un administrateur connecté.
 * Renvoie la session, ou une réponse 401 / 403 à retourner telle quelle.
 *
 *   const auth = await requireAdmin();
 *   if (auth instanceof NextResponse) return auth;
 */
export async function requireAdmin(): Promise<Session | AuthError> {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ success: false as const, message: 'Non autorisé' }, { status: 401 });
  }
  if (!isAdminSession(session)) {
    return NextResponse.json({ success: false as const, message: 'Droits insuffisants' }, { status: 403 });
  }
  return session;
}

/**
 * Échappe une saisie utilisateur avant de l'utiliser dans une expression régulière
 * (évite les recherches piégées qui bloquent le serveur).
 */
export function escapeRegex(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Garde le champ de tri demandé seulement s'il fait partie de la liste autorisée. */
export function safeSortField(requested: string | null, allowed: readonly string[], fallback: string): string {
  return requested && allowed.includes(requested) ? requested : fallback;
}
