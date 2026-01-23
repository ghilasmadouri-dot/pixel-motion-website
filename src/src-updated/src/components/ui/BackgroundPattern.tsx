'use client'

import { memo } from 'react';

interface BackgroundPatternProps {
  patternId?: string;
  className?: string;
  showBlur?: boolean;
  blurColors?: {
    from: string;
    via?: string;
    to: string;
  };
}

/**
 * Composant de fond avec motif de grille et effet de blur
 * Réutilisable sur toutes les pages du site
 */
const BackgroundPattern = memo(function BackgroundPattern({
  patternId = 'grid-pattern',
  className = '',
  showBlur = true,
  blurColors = {
    from: 'from-green-200',
    via: 'via-orange-200',
    to: 'to-green-300',
  },
}: BackgroundPatternProps) {
  return (
    <div className={`fixed inset-0 overflow-hidden pointer-events-none -z-10 ${className}`}>
      {/* Pattern de grille */}
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-full w-full stroke-gray-200 [mask-image:radial-gradient(32rem_32rem_at_center,white,transparent)]"
      >
        <defs>
          <pattern
            x="50%"
            y={-1}
            id={patternId}
            width={200}
            height={200}
            patternUnits="userSpaceOnUse"
          >
            <path d="M.5 200V.5H200" fill="none" />
          </pattern>
        </defs>
        <svg x="50%" y={-1} className="overflow-visible fill-gray-50">
          <path
            d="M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z"
            strokeWidth={0}
          />
        </svg>
        <rect 
          fill={`url(#${patternId})`} 
          width="100%" 
          height="100%" 
          strokeWidth={0} 
        />
      </svg>

      {/* Effet de blur coloré */}
      {showBlur && (
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 left-1/2 -ml-24 transform-gpu overflow-hidden blur-3xl lg:ml-24 xl:ml-48"
        >
          <div
            style={{
              clipPath:
                'polygon(63.1% 29.5%, 100% 17.1%, 76.6% 3%, 48.4% 0%, 44.6% 4.7%, 54.5% 25.3%, 59.8% 49%, 55.2% 57.8%, 44.4% 57.2%, 27.8% 47.9%, 35.1% 81.5%, 0% 97.7%, 39.2% 100%, 35.2% 81.4%, 97.2% 52.8%, 63.1% 29.5%)',
            }}
            className={`aspect-[801/1036] w-[50.0625rem] bg-gradient-to-tr ${blurColors.from} ${blurColors.via || ''} ${blurColors.to} opacity-20`}
          />
        </div>
      )}
    </div>
  );
});

export default BackgroundPattern;
