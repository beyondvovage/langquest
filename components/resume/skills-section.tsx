import { Mic, MessageCircle, Monitor } from "lucide-react"

const skillCategories = [
  {
    title: "Facilitation & Public Engagement",
    icon: Mic,
    skills: ["Informal learning sessions", "Workshop delivery", "Audience engagement", "Training facilitation"],
  },
  {
    title: "Communication",
    icon: MessageCircle,
    skills: ["Standard English fluency", "Mandarin fluency", "Clear speaking voice", "Cross-cultural communication"],
  },
  {
    title: "Tech & Media",
    icon: Monitor,
    skills: ["LMS platforms", "Virtual classroom platforms", "Video library management", "Server management"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Skills">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">Skills</h2>
      </div>
      <div className="space-y-8">
        {skillCategories.map((category, index) => (
          <div
            key={index}
            className="group relative rounded-lg border border-border/50 bg-card/30 p-6 transition-all hover:border-primary/30 hover:bg-secondary/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <category.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-medium text-foreground">{category.title}</h3>
            </div>
            <ul className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li key={skill}>
                  <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
