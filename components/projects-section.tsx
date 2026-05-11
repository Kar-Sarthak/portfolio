"use client"

import { ProjectCard } from './project-card'

const projects = [
  {
    title: "AI Job Application Tracker",
    description: "Developed a system that extracts job details directly from postings, use AI to update application status by analyzing job emails and maintains a centralized dashboard to automate job tracking and management.",
    videoSrc: "/project_1_1.webm",
    tags: ["React", "Langchain", "Python","Google App Scripts"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/Kar-Sarthak/AI-Job-Application-Tracker",
  },
  {
    title: "Chatgpt MiniMap",
    description: "Built a browser extension that creates a minimap-style overview for long ChatGPT conversations, making it easier to navigate, scan, and jump between different parts of a chat quickly.",
    videoSrc: "/minimap.webm",
    tags: ["Javascript"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/Kar-Sarthak/Chatgpt-minimap",
  },
  {
    title: "LeetCode Interviewer",
    description: "Created an AI-powered mock interview platform that asks technical questions, evaluates responses, and generates hints to simulate real interview interactions for practice and preparation.",
    videoSrc: "/leetcode.webm",
    tags: ["Javascript", "Langchain"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/Kar-Sarthak/Leetcode-Interviewer",
  },
  {
    title: "Youtube Timestamper",
    description: "Built a tool that automatically generates topic-based timestamps from YouTube videos using AI. It helps users quickly navigate long videos and jump directly to relevant sections.",
    videoSrc: "/youtube.webm",
    tags: ["Javascript", "Langchain", "AWS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/Kar-Sarthak/AI-Youtube-Timestamper",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-32 px-6">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent to-primary/20" />
        <div className="absolute top-1/4 right-0 w-32 h-px bg-gradient-to-l from-transparent to-primary/10" />
        <div className="absolute bottom-1/4 left-0 w-24 h-px bg-gradient-to-r from-transparent to-primary/10" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-24">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-text-glow">
            <span className="text-foreground">Featured</span>
            <span className="text-primary"> Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-sans text-lg">
            A selection of projects focused on building practical tools—ranging from AI-assisted applications to developer utilities and automation.
          </p>
        </div>

        {/* Projects grid */}
        <div className="space-y-32 lg:space-y-48">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              {...project}
              reversed={index % 2 !== 0}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
