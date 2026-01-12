import { portfolioContent } from "@/lib/portfolio-content"

interface AboutSectionProps {
  language: string
}

export function AboutSection({ language }: AboutSectionProps) {
  const content = portfolioContent[language as keyof typeof portfolioContent]
  const about = content.about

  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20 lg:px-32">
      <div className="max-w-4xl w-full">
        <div className="mb-16">
          <h2 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">{about.title}</h2>
          <h3 className="text-4xl lg:text-5xl font-bold text-foreground mb-8">{about.subtitle}</h3>

          <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
            <p>
              <span className="font-medium text-foreground">{about.education}</span>
            </p>

            {/* 4 Core Roles */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-12 p-6 bg-secondary/30 rounded-lg border border-primary/10">
              {about.roles.map((role, index) => (
                <div key={index}>
                  <p className="text-sm uppercase tracking-widest text-muted-foreground mb-2">Role {index + 1}</p>
                  <p className="font-medium text-foreground text-balance">{role}</p>
                </div>
              ))}
            </div>

            <p>{about.description}</p>
          </div>

          {/* Social Links */}
          <div className="flex flex-col gap-4 mt-12 pt-8 border-t border-primary/10">
            <a
              href={`mailto:${content.footer.email}`}
              className="inline-block text-primary hover:text-accent transition-colors duration-300"
            >
              {content.footer.email}
            </a>
            <a
              href={`https://${content.footer.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-primary hover:text-accent transition-colors duration-300"
            >
              {content.footer.linkedin}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
