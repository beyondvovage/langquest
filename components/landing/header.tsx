"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/lib/language-context"

export function Header() {
  const { language, setLanguage, t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-tight text-foreground">
          LangQuest
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/wow" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            {language === "zh" ? "魔兽世界（教育版）" : "EdWoW"}
          </Link>
          <Link
            href="/minecraft/details"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {language === "zh" ? "我的世界（教育版）" : "EdMinecraft"}
          </Link>
          <Link href="/join" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            {t.header.howToJoin}
          </Link>
          <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            {t.header.aboutMe}
          </Link>
          <LanguageSwitcher currentLanguage={language} onLanguageChange={setLanguage} />
        </nav>

        {/* Desktop CTA + Mobile Controls */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block md:hidden">
            <LanguageSwitcher currentLanguage={language} onLanguageChange={setLanguage} />
          </div>
          <Link
            href="/join"
            className="hidden sm:block px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-full hover:bg-primary/90 transition-colors"
          >
            {t.header.chooseYourWorld}
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md">
          <nav className="flex flex-col px-4 py-4 gap-1">
            <Link
              href="/wow"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 text-base text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              {language === "zh" ? "魔兽世界（教育版）" : "EdWoW"}
            </Link>
            <Link
              href="/minecraft/details"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 text-base text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              {language === "zh" ? "我的世界（教育版）" : "EdMinecraft"}
            </Link>
            <Link
              href="/join"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 text-base text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              {t.header.howToJoin}
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 text-base text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              {t.header.aboutMe}
            </Link>
            <div className="flex items-center justify-between px-4 py-3 mt-2 border-t border-border">
              <span className="text-sm text-muted-foreground">{language === "zh" ? "语言" : "Language"}</span>
              <LanguageSwitcher currentLanguage={language} onLanguageChange={setLanguage} />
            </div>
            <Link
              href="/join"
              onClick={() => setMobileMenuOpen(false)}
              className="mx-4 mt-3 px-4 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-full hover:bg-primary/90 transition-colors text-center"
            >
              {t.header.chooseYourWorld}
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
