// app/page.tsx
'use client'
import { useEffect } from 'react';
import Header from '@/components/layout/Header';
import { ReadingProgressBar } from '@/components/ui/ReadingProgressBar';
import { AnimatedSection } from '@/components/animation/AnimatedSection';
import HeroSection from '@/components/sections/HeroSection';
import BlogSection from '@/components/sections/BlogSection';
import Footer from '@/components/layout/Footer';

// Nouveaux effets
import PlexusBackground from '@/components/effects/PlexusBackground';
import CameraCursor from '@/components/effects/CameraCursor';

export default function Home(): JSX.Element {
  useEffect(() => {
    const updateHeaderHeight = (): void => {
      const headerElement = document.querySelector('header');
      if (headerElement) {
        const headerHeight = headerElement.offsetHeight;
        document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
      }
    };
    
    updateHeaderHeight();
    window.addEventListener('resize', updateHeaderHeight);
    
    return () => {
      window.removeEventListener('resize', updateHeaderHeight);
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen">
      {/* Effets globaux */}
      <PlexusBackground />
      <CameraCursor />
      
      <div className="relative z-10">
        <Header />
        <ReadingProgressBar />
        
        <AnimatedSection animation="slide" direction="down" className="my-8">
          <HeroSection />
        </AnimatedSection>
        
        <AnimatedSection animation="flip" direction="right" delay={0.1} className="my-8">
          <BlogSection />
        </AnimatedSection>
        
        <AnimatedSection animation="bounce" direction="up" delay={0.2} className="my-8">
          <Footer />
        </AnimatedSection>
      </div>
    </div>
  );
}