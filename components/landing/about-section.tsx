"use client"

import { useState, useEffect } from "react"
import { GraduationCap, BookOpen, Code, Heart } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function AboutSection() {
  const [mounted, setMounted] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const credentials = [
    {
      icon: GraduationCap,
      title: t.aboutSection.credentials.ntu.title,
      description: t.aboutSection.credentials.ntu.description,
    },
    {
      icon: BookOpen,
      title: t.aboutSection.credentials.teacher.title,
      description: t.aboutSection.credentials.teacher.description,
    },
    {
      icon: Code,
      title: t.aboutSection.credentials.pm.title,
      description: t.aboutSection.credentials.pm.description,
    },
  ]

  return (
    <section id="about" className="py-24 md:py-32 bg-card/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text content */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-sm font-medium rounded-full mb-4">
              {t.aboutSection.label}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
              {t.aboutSection.title}
              <span className="font-bold">{t.aboutSection.titleItalic}</span>
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg">
              <p>{t.aboutSection.intro}</p>
              <p>{t.aboutSection.description1}</p>
              <p>{t.aboutSection.description2}</p>
              <Link href="/about" className="inline-block mt-4 text-primary hover:text-primary/80 font-medium">
                {t.aboutSection.learnMore}
              </Link>
            </div>
          </div>

          {/* Right - Credentials cards */}
          <div className="space-y-4">
            {credentials.map((item, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{item.description}</p>
                </div>
              </div>
            ))}

            <div className="p-6 bg-primary/10 rounded-xl border border-primary/30">
              <Heart className="w-6 h-6 text-primary mb-3" />
              <p className="text-foreground italic">{t.aboutSection.quote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
