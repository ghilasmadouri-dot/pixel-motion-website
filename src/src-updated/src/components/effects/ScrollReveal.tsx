'use client'
import { useEffect, useRef, useState, ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  effect?: 'fade' | 'slide-up' | 'slide-left' | 'slide-right' | 'zoom' | 'blur'
  delay?: number
  duration?: number
  className?: string
}

export default function ScrollReveal({
  children,
  effect = 'fade',
  delay = 0,
  duration = 600,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  const getInitialStyles = () => {
    switch (effect) {
      case 'slide-up':
        return 'translate-y-20 opacity-0'
      case 'slide-left':
        return 'translate-x-20 opacity-0'
      case 'slide-right':
        return '-translate-x-20 opacity-0'
      case 'zoom':
        return 'scale-90 opacity-0'
      case 'blur':
        return 'blur-sm opacity-0'
      default:
        return 'opacity-0'
    }
  }

  const getVisibleStyles = () => {
    switch (effect) {
      case 'slide-up':
      case 'slide-left':
      case 'slide-right':
        return 'translate-x-0 translate-y-0 opacity-100'
      case 'zoom':
        return 'scale-100 opacity-100'
      case 'blur':
        return 'blur-0 opacity-100'
      default:
        return 'opacity-100'
    }
  }

  return (
    <div
      ref={ref}
      className={`transition-all ${className} ${isVisible ? getVisibleStyles() : getInitialStyles()}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}