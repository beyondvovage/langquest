"use client"
import { Globe } from "lucide-react"
import type { Language } from "@/lib/i18n"

interface LanguageSwitcherProps {
  currentLanguage: Language
  onLanguageChange: (lang: Language) => void
}

export function LanguageSwitcher({ currentLanguage, onLanguageChange }: LanguageSwitcherProps) {
  const handleToggle = () => {
    const newLang = currentLanguage === "en" ? "zh" : "en"
    onLanguageChange(newLang)
  }

  return (
    <button
      onClick={handleToggle}
      className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
    >
      <Globe className="w-4 h-4" />
      <span>{currentLanguage === "en" ? "中文" : "English"}</span>
    </button>
  )
}
