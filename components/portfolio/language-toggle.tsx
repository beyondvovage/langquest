"use client"

import { useEffect, useState } from "react"

interface LanguageToggleProps {
  language: string
  onLanguageChange: (lang: string) => void
}

export function LanguageToggle({ language, onLanguageChange }: LanguageToggleProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <button
      onClick={() => onLanguageChange(language === "en" ? "zh" : "en")}
      className="fixed top-6 right-6 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-colors duration-300 font-medium text-sm"
      aria-label="Toggle language"
    >
      {language === "en" ? "中文" : "EN"}
    </button>
  )
}
