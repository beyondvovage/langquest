"use client"

import { useState, useEffect } from "react"
import { Sparkles, BookOpen, Gamepad2, ArrowRight } from "lucide-react"
import { getTranslation } from "@/lib/i18n"
import type { Language } from "@/lib/i18n"

export function VisionSection() {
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

  const visionPoints = [
    {
      icon: BookOpen,
      title: t.vision.points[0].title,
      description: t.vision.points[0].description,
    },
    {
      icon: Sparkles,
      title: t.vision.points[1].title,
      description: t.vision.points[1].description,
    },
    {
      icon: Gamepad2,
      title: t.vision.points[2].title,
      description: t.vision.points[2].description,
    },
  ]

  return (
    <section id="vision" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl" />

          <div className="relative p-8 md:p-16">
            {/* Section header */}
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-sm font-medium rounded-full mb-4">
                {t.vision.label}
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4 text-balance">
                {t.vision.title}
                <span className="font-serif italic">{t.vision.subtitle}</span>
              </h2>
            </div>

            {/* Vision statement */}
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                {language === "zh"
                  ? "当前，将大语言模型应用于大型多人在线角色扮演游戏（MMORPG）进行二语学习，在学术界和实际应用中都处于起步阶段。我希望通过这个项目，探索沉浸式游戏化学习的无限可能。"
                  : "Currently, applying large language models to MMORPGs for second language learning is in its infancy in both academia and practice. Through this project, I aim to explore the infinite possibilities of immersive game-based learning."}
              </p>
            </div>

            {/* Three pillars */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {visionPoints.map((point, index) => (
                <div key={index} className="text-center p-6">
                  <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <point.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{point.title}</h3>
                  <p className="text-sm text-muted-foreground">{point.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-xl md:text-2xl font-semibold text-foreground mb-6">
                {language === "zh"
                  ? "准备好开始这场与众不同的学习冒险了吗？"
                  : "Ready to start this unique learning adventure?"}
              </p>
              <a
                href="#worlds"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:bg-primary/90 transition-all hover:gap-4"
              >
                {t.header.startAdventure}
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
