'use client'

import { useEffect, useState } from 'react';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogOut, Loader2, CheckCircle } from 'lucide-react';

export default function LogoutPage() {
  const router = useRouter();
  const { status } = useSession();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  // Rediriger si pas connecté
  useEffect(() => {
    if (status === 'unauthenticated' && !isLoggedOut) {
      router.push('/');
    }
  }, [status, router, isLoggedOut]);

  // Gérer la déconnexion
  const handleLogout = async () => {
    setIsLoggingOut(true);
    
    try {
      await signOut({ redirect: false });
      setIsLoggedOut(true);
      
      // Redirection après un court délai
      setTimeout(() => {
        router.push('/');
      }, 2000);
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      setIsLoggingOut(false);
    }
  };

  // Affichage après déconnexion
  if (isLoggedOut) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Déconnexion réussie
          </h1>
          <p className="text-gray-600 mb-6">
            Vous avez été déconnecté avec succès.
          </p>
          <p className="text-sm text-gray-500">
            Redirection vers l'accueil...
          </p>
        </div>
      </div>
    );
  }

  // Affichage de la page de confirmation
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          {/* Icône */}
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-orange-100 mb-6">
            <LogOut className="h-8 w-8 text-orange-600" />
          </div>

          {/* Titre */}
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Déconnexion
          </h1>
          <p className="text-gray-600 mb-8">
            Êtes-vous sûr de vouloir vous déconnecter ?
          </p>

          {/* Boutons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/admin"
              className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors text-center"
            >
              Annuler
            </Link>
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
            >
              {isLoggingOut ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Déconnexion...
                </>
              ) : (
                <>
                  <LogOut className="h-4 w-4" />
                  Se déconnecter
                </>
              )}
            </button>
          </div>
        </div>

        {/* Lien retour */}
        <div className="mt-6 text-center">
          <Link 
            href="/" 
            className="text-sm text-gray-600 hover:text-green-600 transition-colors"
          >
            ← Retour au site
          </Link>
        </div>
      </div>
    </div>
  );
}
