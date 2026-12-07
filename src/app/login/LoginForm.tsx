'use client'

import { useState, useEffect } from 'react';
import { signIn, useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react';

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useSession();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Récupérer l'URL de callback
  // N'accepter qu'un chemin interne au site (évite les redirections vers un site externe)
  const requestedCallback = searchParams.get('callbackUrl');
  const callbackUrl =
    requestedCallback && requestedCallback.startsWith('/') && !requestedCallback.startsWith('//')
      ? requestedCallback
      : '/admin';
  const errorParam = searchParams.get('error');

  // Rediriger si déjà connecté - dans un useEffect
  useEffect(() => {
    if (status === 'authenticated') {
      router.push('/admin');
    }
  }, [status, router]);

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
        router.push(callbackUrl);
        router.refresh();
      }
    } catch (err) {
      setError('Une erreur inattendue s\'est produite');
      console.error('Erreur de connexion:', err);
    } finally {
      setIsLoading(false);
    }
  };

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
                  className="block w-full rounded-lg border-0 px-4 py-3 text-fg shadow-sm ring-1 ring-inset ring-line placeholder:text-fg-subtle focus:ring-2 focus:ring-inset focus:ring-brand sm:text-sm"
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
                  className="block w-full rounded-lg border-0 px-4 py-3 pr-12 text-fg shadow-sm ring-1 ring-inset ring-line placeholder:text-fg-subtle focus:ring-2 focus:ring-inset focus:ring-brand sm:text-sm"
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