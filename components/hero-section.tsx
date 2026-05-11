"use client"

import { useState, useEffect } from "react"
import { Mail, Github, Linkedin, ArrowDown } from "lucide-react"

export function HeroSection() {

  const fullText = "welcome to my portfolio"
  const [text, setText] = useState("")
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText[index])
        setIndex(index + 1)
      }, 80)

      return () => clearTimeout(timeout)
    }
  }, [index])

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 100, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 100, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,255,100,0.05)_0%,transparent_70%)]" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl w-full text-center">

        {/* Terminal typing line */}
        <div className="font-mono text-sm sm:text-base mb-8 flex justify-center gap-2 text-primary">
          <span>$</span>
          <span>{text}</span>
          <span className="cursor">█</span>
        </div>

        {/* Name */}
        <h1
          className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-6 tracking-tight animate-fade-in-up"
          style={{ animationDelay: "0.1s", fontFamily: "var(--font-display)" }}
        >
          <span className="text-foreground">Sarthak </span>
          <span className="text-primary">Kar</span>
        </h1>

        {/* Role */}
        <p
          className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground mb-4 animate-fade-in-up"
          style={{ animationDelay: "0.2s", fontFamily: "var(--font-display)" }}
        >
          Software Developer | AI &amp; Full Stack
        </p>


        {/* Contact links */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          <ContactLink
            href="mailto:sarthak.kar270501@gmail.com"
            icon={<Mail className="w-5 h-5" />}
            label="Contact"
            primary
          />

          <ContactLink
            href="https://github.com/Kar-Sarthak"
            icon={<Github className="w-5 h-5" />}
            label="GitHub"
          />

          <ContactLink
            href="https://www.linkedin.com/in/sarthak-kar-977562233"
            icon={<Linkedin className="w-5 h-5" />}
            label="LinkedIn"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToProjects}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
        aria-label="Scroll to projects"
      >
        <span className="text-xs font-mono uppercase tracking-widest">
          Scroll
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </button>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-primary/30" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-primary/30" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-primary/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-primary/30" />
    </section>
  )
}

function ContactLink({
  href,
  icon,
  label,
  primary = false
}: {
  href: string
  icon: React.ReactNode
  label: string
  primary?: boolean
}) {

  if (primary) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-3 px-6 py-3 bg-primary text-primary-foreground font-medium text-sm rounded-md transition-all duration-300 hover:bg-primary/90 hover:shadow-[0_0_8px_rgba(0,255,100,0.6)]"
      >
        <span>{icon}</span>
        <span>{label}</span>
      </a>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 px-6 py-3 bg-secondary/50 border border-border/50 text-foreground font-medium text-sm rounded-md transition-all duration-300 hover:border-primary/50 hover:text-primary hover:shadow-[0_0_8px_rgba(0,255,100,0.5)]"
    >
      <span className="group-hover:text-primary transition-colors duration-300">
        {icon}
      </span>
      <span>{label}</span>
    </a>
  )
}