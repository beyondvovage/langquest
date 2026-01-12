"use client"

import { useState, useEffect } from "react"
import { Bot, Volume2, BookText, MapPin } from "lucide-react"
import { getTranslation } from "@/lib/i18n"
import type { Language } from "@/lib/i18n"

export function WowFeaturesSection() {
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

  const features = [
    {
      icon: Bot,
      title: t.wowPage.features.worldChatbot.title,
      subtitle: t.wowPage.features.worldChatbot.subtitle,
      description: t.wowPage.features.worldChatbot.description,
      image: "/ai-world-chatbot.png",
    },
    {
      icon: Volume2,
      title: t.wowPage.features.voiceCoverage.title,
      subtitle: t.wowPage.features.voiceCoverage.subtitle,
      description: t.wowPage.features.voiceCoverage.description,
      image: "/quest-voice-coverage.png",
    },
    {
      icon: BookText,
      title: t.wowPage.features.questOriented.title,
      subtitle: t.wowPage.features.questOriented.subtitle,
      description: t.wowPage.features.questOriented.description,
      image: "/world-of-warcraft-classic-player-reading-quest-tex.jpg",
    },
    {
      icon: MapPin,
      title: t.wowPage.features.optimization.title,
      subtitle: t.wowPage.features.optimization.subtitle,
      description: t.wowPage.features.optimization.description,
      image: "/world-of-warcraft-classic-flight-path-gryphon-flyi.jpg",
    },
  ]

  return (
    <section className="py-24 md:py-32 bg-card/30">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-amber-500/20 text-amber-400 text-sm font-medium rounded-full mb-4 border border-amber-500/30">
            {t.wowPage.features.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            {t.wowPage.features.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t.wowPage.features.subtitle}</p>
        </div>

        {/* Features */}
        <div className="space-y-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 lg:gap-16 items-center`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden border border-border group">
                  <img
                    src={feature.image || "/placeholder.svg"}
                    alt={feature.title}
                    className="w-full h-64 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-amber-400" />
                  </div>
                  <span className="text-sm text-muted-foreground">{feature.subtitle}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
