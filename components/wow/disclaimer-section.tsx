"use client"

import { useState, useEffect } from "react"
import { AlertTriangle } from "lucide-react"
import { getTranslation } from "@/lib/i18n"
import type { Language } from "@/lib/i18n"

export function WowDisclaimerSection() {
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
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-8 md:p-12">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">{t.wowPage.disclaimer.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{t.wowPage.disclaimer.description}</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-foreground mb-4">{t.wowPage.disclaimer.ctaTitle}</h3>
          <p className="text-muted-foreground mb-8">{t.wowPage.disclaimer.ctaDescription}</p>
          <a
            href="/join"
            className="inline-block px-8 py-4 bg-amber-500 text-background font-semibold rounded-full hover:bg-amber-400 transition-colors"
          >
            {t.wowPage.disclaimer.ctaButton}
          </a>
        </div>
      </div>
    </section>
  )
}
