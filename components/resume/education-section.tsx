import { GraduationCap } from "lucide-react"

const education = [
  {
    degree: "Master of Education",
    field: "Learning Sciences & Technologies",
    school: "Nanyang Technological University",
    location: "Singapore",
    period: "Expected 2026",
    current: true,
  },
  {
    degree: "Bachelor of Arts",
    field: "English",
    school: "Liaoning University",
    location: "China",
    period: "2007 — 2011",
    current: false,
  },
]

export function EducationSection() {
  return (
    <section id="education" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Education">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">Education</h2>
      </div>
      <div className="space-y-6">
        {education.map((edu, index) => (
          <div
            key={index}
            className="group relative rounded-lg border border-border/50 bg-card/30 p-6 transition-all hover:border-primary/30 hover:bg-secondary/50"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-medium text-foreground">{edu.degree}</h3>
                  {edu.current && (
                    <span className="rounded-full bg-primary/20 px-2 py-0.5 text-xs font-medium text-primary">
                      In Progress
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-primary">{edu.field}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {edu.school}, {edu.location}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{edu.period}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
