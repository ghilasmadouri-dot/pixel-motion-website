'use client'
import { useEffect, useState } from 'react'

export default function CameraCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('hoverable')
      ) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    // Hide default cursor
    document.body.style.cursor = 'none'

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.body.style.cursor = 'auto'
    }
  }, [])

  return (
    <>
      {/* Viseur principal */}
      <div
        className="fixed pointer-events-none z-[9999] transition-transform duration-75"
        style={{
          left: position.x,
          top: position.y,
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.8 : isHovering ? 1.5 : 1})`,
        }}
      >
        {/* Cercle extérieur */}
        <div
          className={`relative flex items-center justify-center transition-all duration-200 ${
            isHovering ? 'w-16 h-16' : 'w-10 h-10'
          }`}
        >
          {/* Cadre du viseur */}
          <svg
            viewBox="0 0 100 100"
            className={`absolute inset-0 w-full h-full transition-all duration-200 ${
              isClicking ? 'text-orange-500' : 'text-green-500'
            }`}
          >
            {/* Cercle principal */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={isHovering ? 'opacity-100' : 'opacity-70'}
            />
            {/* Croix centrale */}
            <line x1="50" y1="20" x2="50" y2="35" stroke="currentColor" strokeWidth="2" />
            <line x1="50" y1="65" x2="50" y2="80" stroke="currentColor" strokeWidth="2" />
            <line x1="20" y1="50" x2="35" y2="50" stroke="currentColor" strokeWidth="2" />
            <line x1="65" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="2" />
            {/* Coins du cadre */}
            <path d="M 15,30 L 15,15 L 30,15" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M 70,15 L 85,15 L 85,30" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M 85,70 L 85,85 L 70,85" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M 30,85 L 15,85 L 15,70" fill="none" stroke="currentColor" strokeWidth="3" />
          </svg>
          
          {/* Point central ou Play */}
          {isHovering ? (
            <svg className="w-4 h-4 text-green-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          ) : (
            <div
              className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                isClicking ? 'bg-orange-500 scale-150' : 'bg-green-500'
              }`}
            />
          )}
        </div>
      </div>

      {/* Effet PLAY en mode hover */}
      {isHovering && (
        <div
          className="fixed pointer-events-none z-[9998] flex items-center gap-2 px-3 py-1.5 bg-green-600/90 rounded-full shadow-lg"
          style={{
            left: position.x + 35,
            top: position.y - 25,
          }}
        >
          <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
          <span className="text-xs font-semibold text-white tracking-wide">PLAY</span>
        </div>
      )}
    </>
  )
}