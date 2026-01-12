"use client"

import { useState, useEffect } from "react"
import { Mail } from "lucide-react"
import { getTranslation } from "@/lib/i18n"
import type { Language } from "@/lib/i18n"

export function Footer() {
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
    <footer className="py-12 border-t border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="text-xl font-semibold tracking-tight text-foreground">LangQuest</div>

          {/* Links */}
          <nav className="flex items-center gap-6">
            <a href="/#worlds" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.header.languageWorlds}
            </a>
            <a href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.header.aboutMe}
            </a>
            <a href="/join" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.header.howToJoin}
            </a>
            <a href="/#vision" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.header.projectVision}
            </a>
            <a
              href="https://linkedin.com/in/desmond-wjq"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.footer.linkedin}
            </a>
          </nav>

          {/* Contact */}
          <a
            href="mailto:181197242@qq.com"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>
            {language === "zh"
              ? "这是一个公益教育项目，旨在探索游戏化语言学习的可能性。"
              : "This is a non-profit educational project aimed at exploring the possibilities of game-based language learning."}
          </p>
        </div>
      </div>
    </footer>
  )
}
