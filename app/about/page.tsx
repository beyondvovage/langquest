"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { GraduationCap, BookOpen, Code, Briefcase, Award, Linkedin } from "lucide-react"
import { getTranslation } from "@/lib/i18n"
import type { Language } from "@/lib/i18n"

export default function AboutPage() {
  const [mounted, setMounted] = useState(false)
  const [language, setLanguage] = useState<Language>("en")
  const t = getTranslation(language)

  useEffect(() => {
    setMounted(true)
    const savedLang = localStorage.getItem("language") as Language | null
    if (savedLang === "en" || savedLang === "zh") {
      setLanguage(savedLang)
    }

    const handleLanguageChange = () => {
      const newLang = localStorage.getItem("language") as Language | null
      if (newLang === "en" || newLang === "zh") {
        setLanguage(newLang)
      }
    }

    window.addEventListener("storage", handleLanguageChange)
    return () => window.removeEventListener("storage", handleLanguageChange)
  }, [])

  if (!mounted) return null

  const experiences = [
    {
      icon: Briefcase,
      title: t.aboutPage.experiences.research.title,
      company: t.aboutPage.experiences.research.company,
      period: t.aboutPage.experiences.research.period,
      description: t.aboutPage.experiences.research.description,
    },
    {
      icon: BookOpen,
      title: t.aboutPage.experiences.alo7.title,
      company: t.aboutPage.experiences.alo7.company,
      period: t.aboutPage.experiences.alo7.period,
      description: t.aboutPage.experiences.alo7.description,
    },
    {
      icon: Award,
      title: t.aboutPage.experiences.vipkid.title,
      company: t.aboutPage.experiences.vipkid.company,
      period: t.aboutPage.experiences.vipkid.period,
      description: t.aboutPage.experiences.vipkid.description,
    },
    {
      icon: Code,
      title: t.aboutPage.experiences.tal.title,
      company: t.aboutPage.experiences.tal.company,
      period: t.aboutPage.experiences.tal.period,
      description: t.aboutPage.experiences.tal.description,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero section */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="mx-auto max-w-4xl px-6">
            <p className="text-xl text-muted-foreground mb-4">{t.aboutPage.subtitle}</p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">{t.aboutPage.intro}</p>
            <div className="flex gap-6 flex-wrap">
              <a
                href="https://linkedin.com/in/desmond-wjq"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium"
              >
                <Linkedin className="w-5 h-5" />
                LinkedIn Profile
              </a>
              <a
                href="https://osf.io/cyvnu/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium"
              >
                <GraduationCap className="w-5 h-5" />
                {t.aboutPage.academicProfile}
              </a>
            </div>
          </div>
        </section>

        {/* Core values */}
        <section className="py-16 md:py-20 bg-card/50">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-3xl font-bold text-foreground mb-12">{t.aboutPage.coreValues}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6 bg-card rounded-xl border border-border">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{t.aboutPage.learnerCentric.title}</h3>
                <p className="text-muted-foreground">{t.aboutPage.learnerCentric.description}</p>
              </div>
              <div className="p-6 bg-card rounded-xl border border-border">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <Code className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{t.aboutPage.techServesEducation.title}</h3>
                <p className="text-muted-foreground">{t.aboutPage.techServesEducation.description}</p>
              </div>
              <div className="p-6 bg-card rounded-xl border border-border">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{t.aboutPage.openAndPublic.title}</h3>
                <p className="text-muted-foreground">{t.aboutPage.openAndPublic.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-3xl font-bold text-foreground mb-12">{t.aboutPage.careerHistory}</h2>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="flex gap-6 pb-8 border-b border-border last:border-0">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                    <exp.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground">{exp.title}</h3>
                    <p className="text-sm text-muted-foreground mb-1">
                      {exp.company} · {exp.period}
                    </p>
                    <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="py-16 md:py-20 bg-card/50">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-3xl font-bold text-foreground mb-8">{t.aboutPage.academicBackground}</h2>
            <div className="space-y-6">
              <div className="flex gap-4 p-6 bg-card rounded-xl border border-border">
                <GraduationCap className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground">{t.aboutPage.education.masters.title}</h3>
                  <p className="text-muted-foreground">{t.aboutPage.education.masters.school}</p>
                </div>
              </div>
              <div className="flex gap-4 p-6 bg-card rounded-xl border border-border">
                <GraduationCap className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground">{t.aboutPage.education.bachelor.title}</h3>
                  <p className="text-muted-foreground">{t.aboutPage.education.bachelor.school}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">{t.aboutPage.readyToExplore}</h2>
            <p className="text-lg text-muted-foreground mb-8">{t.aboutPage.joinLanguageLearning}</p>
            <a
              href="/join"
              className="inline-block px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:bg-primary/90 transition-all hover:scale-105"
            >
              {t.aboutPage.howToJoinLink}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
