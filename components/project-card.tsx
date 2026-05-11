"use client"

import { useRef, useEffect, useState } from 'react'
import { Github } from 'lucide-react'

interface ProjectCardProps {
  title: string
  description: string
  videoSrc: string
  tags?: string[]
  liveUrl?: string
  githubUrl?: string
  reversed?: boolean
  index: number
}

export function ProjectCard({
  title,
  description,
  videoSrc,
  tags = [],
  githubUrl,
  reversed = false,
  index,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1, rootMargin: '100px' }
    )

    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  // Play/pause video based on visibility
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isVisible) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [isVisible])

  return (
    <div
      ref={cardRef}
      className={`
        grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center
        opacity-0 translate-y-8
        transition-all duration-700 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : ''}
      `}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Video section */}
      <div className={`${reversed ? 'lg:order-2' : ''}`}>
        <div className="group relative aspect-video bg-card border border-border/50 rounded-lg overflow-hidden">

          {/* Animated placeholder */}
          <div className="absolute inset-0 bg-gradient-to-br from-card via-secondary to-card flex items-center justify-center z-0">
            <div className="relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full border border-primary/20 animate-ping" style={{ animationDuration: '3s' }} />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border border-primary/30 animate-ping" style={{ animationDuration: '2s', animationDelay: '0.5s' }} />
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/40 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
              </div>
            </div>
          </div>

          {/* Video - only render when visible */}
          {isVisible && (
            <video
              ref={videoRef}
              src={videoSrc}
              muted
              loop
              playsInline
              preload="metadata"
              onCanPlay={() => setIsLoaded(true)}
              className={`absolute inset-0 w-full h-full object-cover z-10 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
            />
          )}

          {/* Loading overlay */}
          {isVisible && !isLoaded && (
            <div className="absolute inset-0 z-20 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
            </div>
          )}
        </div>
      </div>

      {/* Content section */}
      <div className={`${reversed ? 'lg:order-1 lg:text-right' : ''}`}>
        {/* Project number */}
        <span className="text-xs text-primary/70 tracking-widest uppercase mb-3 block font-medium">
          Project {String(index + 1).padStart(2, '0')}
        </span>
        
        {/* Title */}
        <h3 
          className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-foreground"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {title}
        </h3>
        
        {/* Description */}
        <p className="text-muted-foreground leading-relaxed mb-6 text-base sm:text-lg">
          {description}
        </p>
        
        {/* Tags */}
        {tags.length > 0 && (
          <div className={`flex flex-wrap gap-2 mb-8 ${reversed ? 'lg:justify-end' : ''}`}>
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs bg-secondary/50 border border-primary/30 text-muted-foreground rounded-full shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        
        {/* Links */}
        <div className={`flex gap-4 ${reversed ? 'lg:justify-end' : ''}`}>
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-border/50 text-foreground rounded-md hover:border-primary/50 hover:text-primary transition-all duration-300"
            >
              <Github className="w-4 h-4" />
              <span>Source</span>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
