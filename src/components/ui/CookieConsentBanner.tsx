'use client'

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { X, Cookie } from 'lucide-react';

const COOKIE_CONSENT_KEY = 'gaia-cookie-consent';

type ConsentStatus = 'pending' | 'accepted' | 'rejected' | 'customized';

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

export default function CookieConsentBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true, // Toujours activé
    analytics: false,
    marketing: false,
  });

  // Vérifier si le consentement a déjà été donné
  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      // Attendre un peu avant d'afficher la bannière
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  // Sauvegarder le consentement
  const saveConsent = (status: ConsentStatus, prefs?: CookiePreferences) => {
    const consentData = {
      status,
      preferences: prefs || preferences,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consentData));
    setIsVisible(false);

    // Déclencher les scripts analytics si accepté
    if (prefs?.analytics || preferences.analytics) {
      // Activer Google Analytics, Vercel Analytics, etc.
      console.log('Analytics activé');
    }
  };

  // Accepter tous les cookies
  const acceptAll = () => {
    const allAccepted: CookiePreferences = {
      necessary: true,
      analytics: true,
      marketing: true,
    };
    setPreferences(allAccepted);
    saveConsent('accepted', allAccepted);
  };

  // Refuser les cookies optionnels
  const rejectOptional = () => {
    const onlyNecessary: CookiePreferences = {
      necessary: true,
      analytics: false,
      marketing: false,
    };
    setPreferences(onlyNecessary);
    saveConsent('rejected', onlyNecessary);
  };

  // Sauvegarder les préférences personnalisées
  const saveCustomPreferences = () => {
    saveConsent('customized', preferences);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-[200] p-4 sm:p-6"
        >
          <div className="mx-auto max-w-4xl">
            <div className="rounded-2xl bg-surface shadow-2xl ring-1 ring-line overflow-hidden">
              {/* En-tête */}
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 p-2 bg-brand-soft rounded-full">
                    <Cookie className="h-6 w-6 text-brand" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-fg">
                      Nous respectons votre vie privée
                    </h3>
                    <p className="mt-2 text-sm text-fg-muted">
                      Nous utilisons des cookies pour améliorer votre expérience sur notre site, 
                      analyser le trafic et personnaliser le contenu. Vous pouvez accepter tous 
                      les cookies ou personnaliser vos préférences.
                    </p>
                    
                    <Link 
                      href="/confidentialite" 
                      className="mt-2 inline-block text-sm text-brand hover:text-brand-hover underline"
                    >
                      En savoir plus sur notre politique de confidentialité
                    </Link>
                  </div>

                  <button
                    onClick={rejectOptional}
                    className="flex-shrink-0 p-1 text-fg-subtle hover:text-fg-muted transition-colors"
                    aria-label="Fermer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Détails des cookies */}
                {showDetails && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 space-y-4 border-t border-line pt-6"
                  >
                    {/* Cookies nécessaires */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-fg">Cookies nécessaires</p>
                        <p className="text-sm text-fg-subtle">
                          Essentiels au fonctionnement du site
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={preferences.necessary}
                        disabled
                        className="h-5 w-5 rounded border-line text-brand cursor-not-allowed opacity-60"
                      />
                    </div>

                    {/* Cookies analytics */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-fg">Cookies analytiques</p>
                        <p className="text-sm text-fg-subtle">
                          Nous aident à comprendre comment vous utilisez le site
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={preferences.analytics}
                        onChange={(e) => setPreferences(p => ({ ...p, analytics: e.target.checked }))}
                        className="h-5 w-5 rounded border-line text-brand focus:ring-brand cursor-pointer"
                      />
                    </div>

                    {/* Cookies marketing */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-fg">Cookies marketing</p>
                        <p className="text-sm text-fg-subtle">
                          Permettent de vous proposer du contenu personnalisé
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={preferences.marketing}
                        onChange={(e) => setPreferences(p => ({ ...p, marketing: e.target.checked }))}
                        className="h-5 w-5 rounded border-line text-brand focus:ring-brand cursor-pointer"
                      />
                    </div>
                  </motion.div>
                )}

                {/* Boutons d'action */}
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={acceptAll}
                    className="flex-1 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-on-brand shadow-sm hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 transition-colors"
                  >
                    Accepter tout
                  </button>
                  
                  {showDetails ? (
                    <button
                      onClick={saveCustomPreferences}
                      className="flex-1 rounded-lg bg-surface-muted px-4 py-2.5 text-sm font-semibold text-fg hover:bg-line focus:outline-none focus:ring-2 focus:ring-line focus:ring-offset-2 transition-colors"
                    >
                      Sauvegarder mes choix
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowDetails(true)}
                      className="flex-1 rounded-lg bg-surface-muted px-4 py-2.5 text-sm font-semibold text-fg hover:bg-line focus:outline-none focus:ring-2 focus:ring-line focus:ring-offset-2 transition-colors"
                    >
                      Personnaliser
                    </button>
                  )}
                  
                  <button
                    onClick={rejectOptional}
                    className="flex-1 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-fg-muted hover:bg-surface-muted focus:outline-none focus:ring-2 focus:ring-line focus:ring-offset-2 transition-colors"
                  >
                    Refuser les optionnels
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
