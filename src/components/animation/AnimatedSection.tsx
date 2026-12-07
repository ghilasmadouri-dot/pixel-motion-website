'use client'

import { useRef, useEffect, useState, ReactNode, memo } from 'react';
import { motion, useInView, useReducedMotion, Variants } from 'framer-motion';

// Types
export type AnimationType = 'fade' | 'slide' | 'zoom' | 'flip' | 'bounce';
export type AnimationDirection = 'up' | 'down' | 'left' | 'right';

interface AnimatedSectionProps {
  children: ReactNode;
  animation?: AnimationType;
  direction?: AnimationDirection;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  threshold?: number;
}

// Variants d'animation prédéfinis
const createVariants = (
  animation: AnimationType,
  direction: AnimationDirection,
  duration: number
): Variants => {
  const directionOffset = {
    up: { y: 50, x: 0 },
    down: { y: -50, x: 0 },
    left: { x: 50, y: 0 },
    right: { x: -50, y: 0 },
  };

  const baseTransition = {
    duration,
    ease: [0.25, 0.1, 0.25, 1],
  };

  const animations: Record<AnimationType, Variants> = {
    fade: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: baseTransition,
      },
    },
    slide: {
      hidden: {
        opacity: 0,
        ...directionOffset[direction],
      },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: baseTransition,
      },
    },
    zoom: {
      hidden: {
        opacity: 0,
        scale: direction === 'up' || direction === 'left' ? 0.8 : 1.2,
      },
      visible: {
        opacity: 1,
        scale: 1,
        transition: baseTransition,
      },
    },
    flip: {
      hidden: {
        opacity: 0,
        rotateX: direction === 'up' || direction === 'down' ? 90 : 0,
        rotateY: direction === 'left' || direction === 'right' ? 90 : 0,
      },
      visible: {
        opacity: 1,
        rotateX: 0,
        rotateY: 0,
        transition: {
          ...baseTransition,
          type: 'spring',
          stiffness: 100,
        },
      },
    },
    bounce: {
      hidden: {
        opacity: 0,
        ...directionOffset[direction],
      },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
          type: 'spring',
          stiffness: 300,
          damping: 20,
          duration,
        },
      },
    },
  };

  return animations[animation];
};

/**
 * Composant d'animation qui anime ses enfants lorsqu'ils entrent dans le viewport
 * Respecte les préférences de réduction de mouvement de l'utilisateur
 */
export const AnimatedSection = memo(function AnimatedSection({
  children,
  animation = 'fade',
  direction = 'up',
  delay = 0,
  duration = 0.6,
  className = '',
  once = true,
  threshold = 0.1,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: threshold });
  const prefersReducedMotion = useReducedMotion();
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated]);

  const variants = createVariants(animation, direction, duration);

  // Si l'utilisateur préfère moins de mouvement, afficher le contenu tout de suite.
  // On garde le même élément motion.div que le rendu serveur : le remplacer par une
  // simple <div> laissait l'opacité à 0 après l'hydratation (page vide).
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView || prefersReducedMotion ? 'visible' : 'hidden'}
      variants={variants}
      transition={prefersReducedMotion ? { duration: 0 } : { delay }}
      className={className}
      style={{ willChange: 'opacity, transform' }}
    >
      {children}
    </motion.div>
  );
});

// Export nommé pour la compatibilité
export default AnimatedSection;
