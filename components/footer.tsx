"use client"

import { Github, Linkedin, Mail, Heart } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  // footer removed per user request
  return null
}

function SocialLink({ 
  href, 
  label, 
  children 
}: { 
  href: string
  label: string
  children: React.ReactNode 
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group relative p-3 bg-secondary border border-border text-muted-foreground transition-all duration-300 hover:border-primary hover:text-primary"
    >
      <span className="relative">{children}</span>
    </a>
  )
}
