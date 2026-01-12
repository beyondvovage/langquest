"use client"

import { portfolioContent } from "@/lib/portfolio-content"
import { useState } from "react"

interface ProjectsSectionProps {
  language: string
}

export function ProjectsSection({ language }: ProjectsSectionProps) {
  const content = portfolioContent[language as keyof typeof portfolioContent]
  const projects = content.projects
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20 lg:px-32">
      <div className="max-w-5xl w-full">
        <div className="mb-16">
          <h2 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">{projects.title}</h2>
          <h3 className="text-4xl lg:text-5xl font-bold text-foreground mb-8">{projects.subtitle}</h3>
          <p className="text-lg text-foreground/70">{projects.description}</p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.worlds.map((world, index) => (
            <div
              key={index}
              className="group relative"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Server Status Indicator */}
              <div className="absolute -top-8 right-0 flex items-center gap-2 text-xs text-green-400 font-medium">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                {projects.serverStatus}
              </div>

              <div className="p-8 border border-primary/20 rounded-lg bg-secondary/10 hover:bg-secondary/20 transition-all duration-300 hover:border-primary/40 h-full">
                <div className="mb-4">
                  <h4 className="text-xl font-bold text-foreground mb-2">{world.name}</h4>
                  <p className="text-sm text-primary font-medium uppercase tracking-widest">{world.game}</p>
                </div>

                <p className="text-foreground/70 mb-6 text-balance leading-relaxed">{world.description}</p>

                <div className="mb-6">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Key Features</p>
                  <ul className="space-y-2">
                    {world.features.map((feature, fIndex) => (
                      <li key={fIndex} className="text-sm text-foreground/60 flex items-start gap-3">
                        <span className="text-primary mt-1">→</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full px-4 py-2 border border-primary/30 text-primary rounded hover:bg-primary/10 transition-colors duration-300 text-sm font-medium">
                  {projects.learnMore}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
