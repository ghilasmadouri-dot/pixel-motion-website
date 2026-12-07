'use client'

import { useState, useEffect } from 'react';
import { signIn, signOut, useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Loader2, AlertCircle, LogOut } from 'lucide-react';

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [justSignedIn, setJustSignedIn] = useState(false);

  // Récupérer l'URL de callback
  // N'accepter qu'un chemin interne au site (évite les redirections vers un site externe)
  const requestedCallback = searchParams.get('callbackUrl');
  const callbackUrl =
    requestedCallback && requestedCallback.startsWith('/') && !requestedCallback.startsWith('//')
      ? requestedCallback
      : '/admin';
  const errorParam = searchParams.get('error');

  const isAdmin = session?.user?.role === 'admin';
  // La protection de l'admin (app/admin/layout.tsx) ajoute callbackUrl quand elle refuse l'accès :
  // dans ce cas, renvoyer vers l'admin ferait une boucle infinie.
  const sentBackByMiddleware = requestedCallback !== null;
  const blockedSession = status === 'authenticated' && !justSignedIn && (!isAdmin || sentBackByMiddleware);

  // Déjà connecté en admin et arrivé ici directement : aller à l'admin
  useEffect(() => {
    if (status === 'authenticated' && isAdmin && !sentBackByMiddleware && !justSignedIn) {
      router.replace('/admin');
    }
  }, [status, isAdmin, sentBackByMiddleware, justSignedIn, router]);

  // Gérer la soumission du formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const result = await signIn('credentials', {
        email: email.toLowerCase().trim(),
        password,
        redirect: false,
        callbackUrl,
      });

      if (result?.error) {
        setError(result.error);
      } else if (result?.ok) {
        setJustSignedIn(true);
        // Rechargement complet : si l'admin refuse la session, la page de
        // connexion repart de zéro et affiche la raison au lieu de tourner sans fin
        window.location.assign(callbackUrl);
      }
    } catch (err) {
      setError('Une erreur inattendue s\'est produite');
      console.error('Erreur de connexion:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Session ouverte mais refusée par l'admin (compte sans droits, ou session
  // qui n'est plus valide) : expliquer et proposer de se déconnecter
  if (blockedSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-muted px-4">
        <div className="w-full max-w-md rounded-2xl bg-surface p-8 text-center shadow-sm ring-1 ring-line">
          <AlertCircle className="mx-auto h-10 w-10 text-accent" />
          <h2 className="mt-4 text-xl font-bold text-fg">Accès à l'administration refusé</h2>
          <p className="mt-3 text-sm text-fg-muted">
            {isAdmin
              ? "Votre session n'est plus reconnue. Déconnectez-vous puis reconnectez-vous."
              : `Vous êtes connecté${session?.user?.email ? ` (${session.user.email})` : ''}, mais ce compte n'a pas les droits d'administration.`}
          </p>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-on-brand hover:bg-brand-hover transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Se déconnecter et changer de compte
          </button>
          <Link href="/" className="mt-4 inline-block text-sm text-fg-muted hover:text-brand-hover">
            ← Retour au site
          </Link>
        </div>
      </div>
    );
  }

  // Afficher un loader pendant la vérification de session ou la redirection
  if (status === 'loading' || status === 'authenticated') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-muted">
        <Loader2 className="h-8 w-8 animate-spin text-brand" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      {/* Panneau gauche - SANS IMAGE */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-brand to-brand-strong">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-on-brand p-8">
            <h1 className="text-4xl font-bold mb-4">Pixel Motion</h1>
            <p className="text-xl opacity-90">
              Espace d'administration
            </p>
          </div>
        </div>
      </div>

      {/* Panneau droit - Formulaire */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-surface-muted">
        <div className="w-full max-w-md space-y-8">
          {/* Logo mobile */}
          <div className="text-center lg:hidden">
            <Link href="/" className="inline-block">
              <span className="text-3xl font-bold text-brand">
                Pixel Motion<span className="text-accent">.</span>
              </span>
            </Link>
          </div>

          {/* En-tête */}
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-fg">
              Connexion
            </h2>
            <p className="mt-2 text-sm text-fg-muted">
              Accédez à votre espace d'administration
            </p>
          </div>

          {/* Message d'erreur de l'URL */}
          {errorParam && (
            <div className="rounded-lg bg-red-50 p-4 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-red-700">
                {errorParam === 'CredentialsSignin' 
                  ? 'Email ou mot de passe incorrect'
                  : 'Une erreur est survenue lors de la connexion'
                }
              </div>
            </div>
          )}

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label 
                htmlFor="email" 
                className="block text-sm font-medium text-fg-muted"
              >
                Adresse email
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full rounded-lg border-0 px-4 py-3 bg-surface text-fg shadow-sm ring-1 ring-inset ring-line placeholder:text-fg-subtle focus:ring-2 focus:ring-inset focus:ring-brand sm:text-sm"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label 
                htmlFor="password" 
                className="block text-sm font-medium text-fg-muted"
              >
                Mot de passe
              </label>
              <div className="mt-1 relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full rounded-lg border-0 px-4 py-3 pr-12 bg-surface text-fg shadow-sm ring-1 ring-inset ring-line placeholder:text-fg-subtle focus:ring-2 focus:ring-inset focus:ring-brand sm:text-sm"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-fg-subtle hover:text-fg-muted"
                  aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Message d'erreur */}
            {error && (
              <div className="rounded-lg bg-red-50 p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-red-700">{error}</div>
              </div>
            )}

            {/* Bouton de connexion */}
            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full justify-center items-center gap-2 rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-on-brand shadow-sm hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Connexion en cours...
                </>
              ) : (
                'Se connecter'
              )}
            </button>
          </form>

          {/* Lien retour */}
          <div className="text-center">
            <Link 
              href="/" 
              className="text-sm text-fg-muted hover:text-brand-hover transition-colors"
            >
              ← Retour au site
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}