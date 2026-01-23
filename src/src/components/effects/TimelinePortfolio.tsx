'use client'
import { useState, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface Project {
  id: string
  title: string
  thumbnail: string
  category: string
  duration: string
}

interface TimelinePortfolioProps {
  projects: Project[]
}

export default function TimelinePortfolio({ projects }: TimelinePortfolioProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const timelineRef = useRef<HTMLDivElement>(null)

  const scrollTimeline = (direction: 'left' | 'right') => {
    if (!timelineRef.current) return
    const scrollAmount = 300
    timelineRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <div className="w-full bg-gray-900 rounded-2xl p-6 shadow-2xl">
      {/* Header style logiciel */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <span className="text-gray-400 text-sm font-mono">portfolio_timeline.prproj</span>
        </div>
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <span>00:00:00:00</span>
          <span className="text-green-500">▶</span>
          <span>25fps</span>
        </div>
      </div>

      {/* Contrôles de lecture */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <button
          onClick={() => scrollTimeline('left')}
          className="p-2 text-gray-400 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 20L9 12l10-8v16z" />
            <path d="M7 19V5H5v14h2z" />
          </svg>
        </button>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-4 bg-green-600 hover:bg-green-500 rounded-full text-white transition-colors"
        >
          {isPlaying ? (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        <button
          onClick={() => scrollTimeline('right')}
          className="p-2 text-gray-400 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M5 4l10 8-10 8V4z" />
            <path d="M17 5v14h2V5h-2z" />
          </svg>
        </button>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Règle temporelle */}
        <div className="flex items-end h-6 mb-2 border-b border-gray-700">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="flex-1 text-center">
              <div className="h-2 w-px bg-gray-600 mx-auto mb-1" />
              <span className="text-[10px] text-gray-500">{i}s</span>
            </div>
          ))}
        </div>

        {/* Pistes */}
        <div
          ref={timelineRef}
          className="flex gap-2 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800"
          style={{ scrollbarWidth: 'thin' }}
        >
          {projects.map((project, index) => (
            <Link
              key={project.id}
              href={`/portfolio#${project.id}`}
              className={`flex-shrink-0 relative group hoverable transition-all duration-300 ${
                activeIndex === index ? 'scale-105 z-10' : ''
              }`}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {/* Clip */}
              <div className="w-40 h-24 rounded-lg overflow-hidden border-2 border-gray-700 group-hover:border-green-500 transition-colors">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  width={160}
                  height={96}
                  className="w-full h-full object-cover"
                />
                {/* Overlay au survol */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              {/* Info du clip */}
              <div className="mt-2">
                <p className="text-white text-xs font-medium truncate w-40">{project.title}</p>
                <div className="flex justify-between text-[10px] text-gray-500">
                  <span>{project.category}</span>
                  <span>{project.duration}</span>
                </div>
              </div>
              {/* Barre de couleur catégorie */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 rounded-t-lg ${
                  project.category === 'Motion Design'
                    ? 'bg-purple-500'
                    : project.category === 'Montage'
                    ? 'bg-blue-500'
                    : project.category === 'VFX'
                    ? 'bg-orange-500'
                    : 'bg-green-500'
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Curseur de lecture */}
        <div className="absolute top-6 bottom-0 w-0.5 bg-red-500 left-1/4 pointer-events-none">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-red-500 rotate-45" />
        </div>
      </div>

      {/* Légende */}
      <div className="flex justify-center gap-6 mt-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-purple-500" />
          <span className="text-gray-400">Motion Design</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-blue-500" />
          <span className="text-gray-400">Montage</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-orange-500" />
          <span className="text-gray-400">VFX</span>
        </div>
      </div>
    </div>
  )
}