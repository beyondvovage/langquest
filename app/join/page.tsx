"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { Mail, AlertCircle, Clock, Users } from "lucide-react"
import { getTranslation } from "@/lib/i18n"
import type { Language } from "@/lib/i18n"

export default function JoinPage() {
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

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero section */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="mx-auto max-w-4xl px-6">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{t.joinPage.title}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">{t.joinPage.intro}</p>
          </div>
        </section>

        {/* Application requirements */}
        <section className="py-16 md:py-20 bg-card/50">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-3xl font-bold text-foreground mb-12">{t.joinPage.requirements}</h2>
            <div className="space-y-6">
              <div className="flex gap-4 p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-colors">
                <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{t.joinPage.sendEmail}</h3>
                  <p className="text-muted-foreground mb-3">
                    {t.joinPage.emailDescription}
                    <a href="mailto:181197242@qq.com" className="text-primary hover:text-primary/80 font-medium ml-1">
                      {t.joinPage.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-colors">
                <Users className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{t.joinPage.specifyInfo}</h3>
                  <ul className="text-muted-foreground space-y-1 text-sm">
                    {t.joinPage.specifyList.map((item, index) => (
                      <li key={index}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-colors">
                <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{t.joinPage.waitForReply}</h3>
                  <p className="text-muted-foreground">{t.joinPage.replyDescription}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Important notes */}
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-3xl font-bold text-foreground mb-8">{t.joinPage.importantNotes}</h2>

            <div className="bg-primary/10 border border-primary/30 rounded-xl p-8 mb-6">
              <div className="flex gap-4 mb-4">
                <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <h3 className="font-semibold text-foreground text-lg">{t.joinPage.learningNotEntertainment}</h3>
              </div>
              <p className="text-foreground mb-4">{t.joinPage.learningDescription}</p>
              <ul className="space-y-2 text-foreground">
                {t.joinPage.learningList.map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-secondary/10 border border-secondary/30 rounded-xl p-8">
              <h3 className="font-semibold text-foreground mb-4">{t.joinPage.readyToStart}</h3>
              <p className="text-muted-foreground mb-6">{t.joinPage.readyDescription}</p>
              <a
                href="mailto:181197242@qq.com?subject=LangQuest%20Application&body=Hello!%20I%20would%20like%20to%20apply%20to%20join%20LangQuest."
                className="inline-block px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:bg-primary/90 transition-all hover:scale-105"
              >
                {t.joinPage.sendApplicationEmail}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
