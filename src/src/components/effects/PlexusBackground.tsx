'use client'

import { useEffect, useRef, useState } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  connections: number[]
}

interface BackgroundImage {
  src: string
  x: number
  y: number
  scale: number
  rotation: number
  opacity: number
}

export default function PlexusBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [backgroundImages, setBackgroundImages] = useState<BackgroundImage[]>([])
  const [isMobile, setIsMobile] = useState(false)
  const [filmImages, setFilmImages] = useState<string[]>([])
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })

  // Images par défaut (fallback)
  const defaultImages = [
    '/images/bg/clap-reel.png',
    '/images/bg/clap-reels.png',
    '/images/bg/film-strips.png',
    '/images/bg/reel-colorful.png',
    '/images/bg/timeline.png'
  ]

  // Charger dynamiquement les images depuis l'API
  useEffect(() => {
    const loadImages = async () => {
      try {
        console.log('🔄 Chargement des images depuis l\'API...')
        const response = await fetch('/api/bg-images')
        
        console.log('📥 Response status:', response.status)
        console.log('📥 Response headers:', response.headers.get('content-type'))
        
        const text = await response.text()
        console.log('📥 Response brute:', text.substring(0, 200))
        
        const data = JSON.parse(text)
        
        if (data.success && data.images && data.images.length > 0) {
          setFilmImages(data.images)
          console.log('✅ Images chargées depuis l\'API:', data.images.length)
        } else {
          console.warn('⚠️ API réussie mais pas d\'images, utilisation du fallback')
          setFilmImages(defaultImages)
        }
      } catch (error) {
        console.error('❌ Erreur chargement images:', error)
        console.log('🔄 Utilisation des images par défaut')
        setFilmImages(defaultImages)
      }
    }
    
    loadImages()
  }, [])

  useEffect(() => {
    // Attendre que les images soient chargées
    if (filmImages.length === 0) return

    // Détecter si mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)

    // Génération des images - SANS RÉPÉTITION
    const images: BackgroundImage[] = []
    
    // Positions bien espacées - SEULEMENT sur les bords extrêmes
    const positions = isMobile ? [
      // MOBILE - 4 positions
      { x: 2, y: 15 },   // Haut gauche
      { x: 98, y: 20 },  // Haut droite
      { x: 3, y: 80 },   // Bas gauche
      { x: 97, y: 85 },  // Bas droite
    ] : [
      // DESKTOP - jusqu'à 8 positions
      { x: 5, y: 15 },   // Haut gauche
      { x: 8, y: 45 },   // Milieu gauche haut
      { x: 6, y: 70 },   // Bas gauche
      
      { x: 92, y: 20 },  // Haut droite
      { x: 90, y: 50 },  // Milieu droite
      { x: 94, y: 75 },  // Bas droite
      { x: 88, y: 35 },  // Milieu-haut droite
      { x: 95, y: 60 },  // Extra droite
    ]
    
    // Mélanger les images pour un ordre aléatoire
    const shuffledImages = [...filmImages].sort(() => Math.random() - 0.5)
    
    // Utiliser autant d'images que possible (max = nombre de positions)
    const numberOfImages = Math.min(positions.length, shuffledImages.length)
    
    for (let i = 0; i < numberOfImages; i++) {
      const pos = positions[i]
      const imageToUse = shuffledImages[i] // Chaque image une seule fois
      
      images.push({
        src: imageToUse,
        x: pos.x,
        y: pos.y,
        scale: isMobile ? 0.12 : 0.20,
        rotation: Math.random() * 30 - 15,
        opacity: 0.75 + Math.random() * 0.15
      })
    }
    
    console.log('✅ Images générées (sans répétition):', images.length, 'Mobile:', isMobile)
    setBackgroundImages(images)

    // Initialisation des particules
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()

    const particleCount = isMobile ? 40 : 80
    const particles: Particle[] = []
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        connections: []
      })
    }
    particlesRef.current = particles

    let animationFrameId: number

    const animate = () => {
      if (!ctx || !canvas) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach(particle => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        particle.x = Math.max(0, Math.min(canvas.width, particle.x))
        particle.y = Math.max(0, Math.min(canvas.height, particle.y))
      })

      const maxDistance = isMobile ? 100 : 150
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.3
            ctx.strokeStyle = `rgba(34, 197, 94, ${opacity})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        })

        if (!isMobile) {
          const dx = p1.x - mouseRef.current.x
          const dy = p1.y - mouseRef.current.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 200) {
            const opacity = (1 - distance / 200) * 0.5
            ctx.strokeStyle = `rgba(34, 197, 94, ${opacity})`
            ctx.lineWidth = 2
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(mouseRef.current.x, mouseRef.current.y)
            ctx.stroke()
          }
        }
      })

      particles.forEach(particle => {
        ctx.fillStyle = 'rgba(34, 197, 94, 0.7)'
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, isMobile ? 1.5 : 2, 0, Math.PI * 2)
        ctx.fill()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    const handleMouseMove = (e: MouseEvent) => {
      if (!isMobile) {
        mouseRef.current = { x: e.clientX, y: e.clientY }
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', resizeCanvas)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('resize', checkMobile)
    }
  }, [filmImages, isMobile])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {backgroundImages.map((img, index) => (
        <img
          key={index}
          src={img.src}
          alt=""
          className="absolute pointer-events-none"
          style={{
            left: `${img.x}%`,
            top: `${img.y}%`,
            transform: `translate(-50%, -50%) rotate(${img.rotation}deg) scale(${img.scale})`,
            opacity: img.opacity,
            maxWidth: isMobile ? '250px' : '400px',
            height: 'auto',
            filter: 'grayscale(15%) brightness(0.92)',
            zIndex: -1,
            borderRadius: '16px',
          }}
        />
      ))}

      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ mixBlendMode: 'screen' }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/80 pointer-events-none" />
    </div>
  )
}