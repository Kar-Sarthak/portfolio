import { ParticleBackground } from '@/components/particle-background'
import { HeroSection } from '@/components/hero-section'
import { ProjectsSection } from '@/components/projects-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Animated particle background */}
      <ParticleBackground />
      
      {/* Vignette overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <Footer />
      </div>
    </main>
  )
}
