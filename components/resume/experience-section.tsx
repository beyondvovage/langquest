import { ArrowUpRight } from "lucide-react"

const experiences = [
  {
    period: "2022 — 2024",
    title: "Founder & Education Facilitator",
    company: "Page & Pour Study Café",
    location: "Dalian, China",
    description:
      "Founded a study café and English-only activity hub, creating a welcoming space for university students and neighbourhood communities to study, converse, and join casual learning sessions.",
    highlights: [
      "Organised multicultural food events showcasing cuisines from different countries, using food as an accessible entry point for conversation and cultural exchange",
      "Built and maintained a 20 TB video library with a custom interface for internal training and language practice",
      "Handled day-to-day operations including space layout, cleanliness, and safety protocols",
    ],
    skills: ["Community Building", "Event Management", "Content Curation", "Operations"],
  },
  {
    period: "2018 — 2021",
    title: "Academic Engagement Producer",
    company: "ALO7 & Only Education Group",
    location: "Shanghai, China",
    description:
      "Reported directly to executives at a leading digital ESL content provider and EdTech company in a fast-paced, cross-functional environment.",
    highlights: [
      "Designed blended learning experiences and digital training materials including workbooks, video scripts, and guides",
      "Collaborated with product and engineering teams to refine an in-house education-focused virtual classroom platform",
      "Delivered customised training for 350+ sales and academic staff in both English and Mandarin",
    ],
    skills: ["Curriculum Design", "Virtual Classroom", "Training Delivery", "Cross-functional Collaboration"],
  },
  {
    period: "2012 — 2018",
    title: "Curriculum & Digital Learning Specialist",
    company: "VIPKID & TAL Education Group",
    location: "Shanghai, China",
    description:
      "Designed multidisciplinary learning units integrating literacy, social-emotional learning, inquiry-based learning, and digital activities for K12 learners.",
    highlights: [
      "Facilitated 500+ virtual and in-person training sessions for teachers and internal teams",
      "Focused on learner engagement, classroom interaction, and clear communication strategies",
      "Developed comprehensive curriculum materials for diverse age groups",
    ],
    skills: ["Curriculum Development", "Teacher Training", "Digital Learning", "K12 Education"],
  },
]

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Work experience"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">Experience</h2>
      </div>
      <div>
        <ol className="group/list">
          {experiences.map((exp, index) => (
            <li key={index} className="mb-12">
              <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-secondary/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />

                <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:col-span-2">
                  {exp.period}
                </header>

                <div className="z-10 sm:col-span-6">
                  <h3 className="font-medium leading-snug text-foreground">
                    <div>
                      <span className="inline-flex items-baseline font-medium leading-tight text-foreground group-hover:text-primary focus-visible:text-primary">
                        <span>{exp.title}</span>
                        <span className="ml-1 inline-block">
                          · {exp.company}
                          <ArrowUpRight className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-focus-visible:-translate-y-1 group-focus-visible:translate-x-1 motion-reduce:transition-none" />
                        </span>
                      </span>
                    </div>
                    <div className="text-muted-foreground text-sm mt-0.5">{exp.location}</div>
                  </h3>

                  <p className="mt-2 text-sm leading-normal text-muted-foreground">{exp.description}</p>

                  <ul className="mt-3 space-y-1.5">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="text-sm leading-normal text-muted-foreground flex">
                        <span className="text-primary mr-2">▹</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                    {exp.skills.map((skill) => (
                      <li key={skill}>
                        <div className="flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium leading-5 text-primary">
                          {skill}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
