'use client'

import { useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

interface ReadingProgressBarProps {
  color?: string;
  height?: number;
  showPercentage?: boolean;
}

export function ReadingProgressBar({
  color = '#16a34a', // green-600
  height = 4,
  showPercentage = false,
}: ReadingProgressBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  
  // Animation fluide du progress
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Afficher la barre seulement après un certain scroll
  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    setIsVisible(scrollTop > 100);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  if (!isVisible) return null;

  return (
    <>
      {/* Barre de progression */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[100] origin-left"
        style={{
          scaleX,
          height,
          backgroundColor: color,
        }}
      />
      
      {/* Pourcentage optionnel */}
      {showPercentage && (
        <motion.div
          className="fixed top-4 right-4 z-[100] bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium shadow-lg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -20 }}
          style={{ color }}
        >
          <motion.span>
            {/* Le pourcentage est calculé via scrollYProgress */}
          </motion.span>
        </motion.div>
      )}
    </>
  );
}

export default ReadingProgressBar;
