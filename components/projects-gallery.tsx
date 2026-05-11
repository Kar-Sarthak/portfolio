"use client"

import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Github, ExternalLink } from 'lucide-react'

const projects = [
  {
    title: "AI Job Application Tracker",
    description: "Developed a system that extracts job details directly from postings, use AI to update application status by analyzing job emails and maintains a centralized dashboard to automate job tracking and management.",
    videoSrc: "/project_1_1.webm",
    tags: ["React", "TypeScript", "AI/ML", "WebGL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/Kar-Sarthak/AI-Job-Application-Tracker",
  },
  {
    title: "Chatgpt MiniMap",
    description: "Built a browser extension that creates a minimap-style overview for long ChatGPT conversations, making it easier to navigate, scan, and jump between different parts of a chat quickly.",
    videoSrc: "/minimap.webm",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Redis"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/Kar-Sarthak/Chatgpt-minimap",
  },
  {
    title: "LeetCode Interviewer",
    description: "Created an AI-powered mock interview platform that asks technical questions, evaluates responses, and generates hints to simulate real interview interactions for practice and preparation.",
    videoSrc: "/leetcode.webm",
    tags: ["WebRTC", "Node.js", "Socket.io", "Encryption"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/Kar-Sarthak/Leetcode-Interviewer",
  },
  {
    title: "Youtube Timestamper",
    description: "Built a tool that automatically generates topic-based timestamps from YouTube videos using AI. It helps users quickly navigate long videos and jump directly to relevant sections.",
    videoSrc: "/youtube.webm",
    tags: ["WebRTC", "Node.js", "Socket.io", "Encryption"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/Kar-Sarthak/AI-Youtube-Timestamper",
  },
]

export function ProjectsGallery() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const goToProject = (index: number) => {
    if (isTransitioning || index === activeIndex) return
    setIsTransitioning(true)
    setActiveIndex(index)
  }

  const goNext = () => {
    const next = (activeIndex + 1) % projects.length
    goToProject(next)
  }

  const goPrev = () => {
    const prev = (activeIndex - 1 + projects.length) % projects.length
    goToProject(prev)
  }

  useEffect(() => {
    const timer = setTimeout(() => setIsTransitioning(false), 500)
    return () => clearTimeout(timer)
  }, [activeIndex])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex])

  const project = projects[activeIndex]

  return (
    <section id="projects" className="relative py-24 px-6 min-h-screen flex flex-col justify-center">
      {/* Section header */}
      <div className="text-center mb-12">
        <span className="text-xs font-medium text-muted-foreground tracking-widest uppercase mb-4 block">
          Selected Work
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          <span className="text-foreground">Featured </span>
          <span className="gradient-text">Projects</span>
        </h2>
      </div>

      {/* Main gallery card */}
      <div className="max-w-6xl mx-auto w-full">
        <div className="glass rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Video/Preview side */}
            <div className="relative aspect-video lg:aspect-auto lg:min-h-[400px] bg-card/50">
              <video
                key={activeIndex}
                src={project.videoSrc}
                autoPlay
                muted
                loop
                playsInline
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
              />

              {/* Fallback gradient when video loads */}
              <div className="absolute inset-0 bg-gradient-to-br from-card via-secondary/30 to-card" />
            </div>

            {/* Content side */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              {/* Project indicator */}
              <div className="flex items-center gap-2 mb-6">
                {projects.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goToProject(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-8 bg-primary'
                        : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                    }`}
                    aria-label={`Go to project ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Project number */}
              <span className="text-sm text-muted-foreground/60 mb-3 font-medium">
                {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>

              {/* Title */}
              <h3
                className={`text-2xl sm:text-3xl font-bold mb-4 text-foreground transition-all duration-500 ${isTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}
              >
                {project.title}
              </h3>

              {/* Description */}
              <p
                className={`text-muted-foreground leading-relaxed mb-6 transition-all duration-500 delay-100 ${isTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}
              >
                {project.description}
              </p>

              {/* Tags */}
              <div
                className={`flex flex-wrap gap-2 mb-8 transition-all duration-500 delay-200 ${isTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}
              >
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs bg-secondary/60 border border-border/50 text-muted-foreground rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className={`flex gap-4 transition-all duration-500 delay-300 ${isTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-border text-foreground rounded-lg hover:border-primary/50 hover:text-primary transition-all duration-300"
                  >
                    <Github className="w-4 h-4" />
                    <span>Source</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-all duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation arrows */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={goPrev}
            className="p-3 rounded-full bg-secondary/30 border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {projects.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToProject(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'bg-primary w-6'
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                aria-label={`Project ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goNext}
            className="p-3 rounded-full bg-secondary/30 border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300"
            aria-label="Next project"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Keyboard hint */}
        <p className="text-center text-xs text-muted-foreground/40 mt-4">
          Use ← → arrow keys to navigate
        </p>
      </div>
    </section>
  )
}