// src/middleware.ts
// Protège toutes les pages de l'espace admin : seul un compte « admin » connecté y accède.
// (Le fichier doit être dans src/ : à la racine, Next.js l'ignorait.)
import { NextResponse, type NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

  if (!token || token.role !== 'admin') {
    const url = new URL('/login', request.url);
    url.searchParams.set('callbackUrl', request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  // « /admin/:path* » couvre aussi /admin lui-même
  matcher: ['/admin/:path*'],
};
