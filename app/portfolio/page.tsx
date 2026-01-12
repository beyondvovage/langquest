"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/portfolio/navbar"
import { HeroSection } from "@/components/portfolio/hero-section"
import { AboutSection } from "@/components/portfolio/about-section"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { FooterSection } from "@/components/portfolio/footer-section"
import { LanguageToggle } from "@/components/portfolio/language-toggle"

export default function PortfolioPage() {
  const [language, setLanguage] = useState<string>("en")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Get language from localStorage or default to English
    const saved = localStorage.getItem("portfolio-language") || "en"
    setLanguage(saved)
    setMounted(true)
  }, [])

  const handleLanguageChange = (newLang: string) => {
    setLanguage(newLang)
    localStorage.setItem("portfolio-language", newLang)
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LanguageToggle language={language} onLanguageChange={handleLanguageChange} />
      <Navbar language={language} />
      <main>
        <HeroSection language={language} />
        <AboutSection language={language} />
        <ProjectsSection language={language} />
      </main>
      <FooterSection language={language} />
    </div>
  )
}
