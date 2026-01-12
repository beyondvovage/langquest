"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { Users, Eye, Database, Shield, Sparkles, Code, MessageCircle, Zap } from "lucide-react"
import Link from "next/link"
import { getTranslation } from "@/lib/i18n"
import type { Language } from "@/lib/i18n"

export default function MinecraftDetailsPage() {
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
      icon: Users,
      title: t.minecraftDetails.features.npcAlive.title,
      subtitle: t.minecraftDetails.features.npcAlive.subtitle,
      color: "from-blue-500/30 to-blue-600/30",
      accentColor: "text-blue-400",
      bgColor: "bg-blue-500/20",
      description: t.minecraftDetails.features.npcAlive.description,
      details: t.minecraftDetails.features.npcAlive.points,
      image: "/minecraft-npc-character-interaction.jpg",
    },
    {
      icon: Eye,
      title: t.minecraftDetails.features.visibleDialogue.title,
      subtitle: t.minecraftDetails.features.visibleDialogue.subtitle,
      color: "from-emerald-500/30 to-emerald-600/30",
      accentColor: "text-emerald-400",
      bgColor: "bg-emerald-500/20",
      description: t.minecraftDetails.features.visibleDialogue.description,
      details: t.minecraftDetails.features.visibleDialogue.points,
      image: "/minecraft-hologram-text-floating.jpg",
    },
    {
      icon: Database,
      title: t.minecraftDetails.features.personalMemory.title,
      subtitle: t.minecraftDetails.features.personalMemory.subtitle,
      color: "from-purple-500/30 to-purple-600/30",
      accentColor: "text-purple-400",
      bgColor: "bg-purple-500/20",
      description: t.minecraftDetails.features.personalMemory.description,
      details: t.minecraftDetails.features.personalMemory.points,
      image: "/minecraft-dialogue-choice-system.jpg",
    },
    {
      icon: Shield,
      title: t.minecraftDetails.features.antiAddiction.title,
      subtitle: t.minecraftDetails.features.antiAddiction.subtitle,
      color: "from-orange-500/30 to-orange-600/30",
      accentColor: "text-orange-400",
      bgColor: "bg-orange-500/20",
      description: t.minecraftDetails.features.antiAddiction.description,
      details: t.minecraftDetails.features.antiAddiction.points,
      image: "/minecraft-permission-system-management.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero section */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-b from-emerald-500/10 via-background to-background">
          <div className="mx-auto max-w-4xl px-6">
            <div className="inline-block px-4 py-1.5 bg-emerald-500/20 text-emerald-400 text-sm font-medium rounded-full mb-4 border border-emerald-500/30">
              {t.minecraftDetails.badge}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{t.minecraftDetails.title}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">{t.minecraftDetails.subtitle}</p>
          </div>
        </section>

        {/* Project Demo Video section */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-emerald-500/20 text-emerald-400 text-sm font-medium rounded-full mb-4 border border-emerald-500/30">
                {language === "en" ? "Project Demo" : "项目演示"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {language === "en" ? "Project Demo Video" : "项目演示视频"}
              </h2>
            </div>

            {/* Video container with responsive 16:9 aspect ratio */}
            <div className="max-w-4xl mx-auto">
              <div
                className="relative w-full rounded-2xl overflow-hidden shadow-2xl"
                style={{ paddingBottom: "56.25%" }}
              >
                {language === "en" ? (
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/nTjc3PPD0bw"
                    title="EdMinecraft Project Demo"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://player.bilibili.com/player.html?isOutside=true&aid=115750979245400&bvid=BV1LxqzBbEEi&cid=34861354647&p=1"
                    title="EdMinecraft 项目演示"
                    frameBorder="0"
                    scrolling="no"
                    allowFullScreen
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features detailed section */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="space-y-20">
              {features.map((feature, index) => (
                <div key={index} className={index % 2 === 0 ? "" : "lg:flex-row-reverse"}>
                  <div
                    className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "flex flex-row-reverse" : ""}`}
                  >
                    {/* Content */}
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <div className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center`}>
                          <feature.icon className={`w-6 h-6 ${feature.accentColor}`} />
                        </div>
                        <div>
                          <p className={`text-sm font-medium ${feature.accentColor}`}>{feature.subtitle}</p>
                          <h2 className="text-3xl md:text-4xl font-bold text-foreground">{feature.title}</h2>
                        </div>
                      </div>

                      <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{feature.description}</p>

                      <div className="space-y-4 mb-8">
                        <h3 className="font-semibold text-foreground">
                          {language === "zh" ? "核心特点：" : "Key Features:"}
                        </h3>
                        <ul className="space-y-3">
                          {feature.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="flex items-center gap-3 text-foreground">
                              <div className={`w-2 h-2 rounded-full ${feature.accentColor.replace("text-", "bg-")}`} />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Image */}
                    <div
                      className={`relative h-80 rounded-2xl overflow-hidden border border-border bg-gradient-to-br ${feature.color}`}
                    >
                      <img
                        src={feature.image || "/placeholder.svg"}
                        alt={feature.title}
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology stack */}
        <section className="py-24 md:py-32 bg-card/50">
          <div className="mx-auto max-w-4xl px-6">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-emerald-500/20 text-emerald-400 text-sm font-medium rounded-full mb-4 border border-emerald-500/30">
                {t.minecraftDetails.techStack.badge}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {t.minecraftDetails.techStack.title}
              </h2>
              <p className="text-muted-foreground text-lg">{t.minecraftDetails.techStack.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-8 bg-card rounded-xl border border-border hover:border-emerald-500/30 transition-colors">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4">
                  <Code className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="font-semibold text-foreground mb-3">
                  {t.minecraftDetails.techStack.crossVersion.title}
                </h3>
                <p className="text-sm text-muted-foreground">{t.minecraftDetails.techStack.crossVersion.description}</p>
              </div>

              <div className="p-8 bg-card rounded-xl border border-border hover:border-emerald-500/30 transition-colors">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="font-semibold text-foreground mb-3">{t.minecraftDetails.techStack.realAI.title}</h3>
                <p className="text-sm text-muted-foreground">{t.minecraftDetails.techStack.realAI.description}</p>
              </div>

              <div className="p-8 bg-card rounded-xl border border-border hover:border-emerald-500/30 transition-colors">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="font-semibold text-foreground mb-3">{t.minecraftDetails.techStack.lowLatency.title}</h3>
                <p className="text-sm text-muted-foreground">{t.minecraftDetails.techStack.lowLatency.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-4xl px-6">
            <div className="bg-primary/10 border border-primary/30 rounded-2xl p-8 md:p-12">
              <div className="flex items-start gap-4 mb-6">
                <MessageCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                  {t.minecraftDetails.disclaimer.title}
                </h2>
              </div>

              <ul className="space-y-3 text-foreground mb-8">
                {t.minecraftDetails.disclaimer.points.map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-muted-foreground italic">{t.minecraftDetails.disclaimer.note}</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-card/50">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">{t.minecraftDetails.cta.title}</h2>
            <p className="text-lg text-muted-foreground mb-8">{t.minecraftDetails.cta.description}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/join"
                className="px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:bg-primary/90 transition-all hover:scale-105"
              >
                {t.minecraftDetails.cta.primaryButton}
              </Link>
              <Link
                href="/wow"
                className="px-8 py-4 border border-border text-foreground font-medium rounded-full hover:bg-secondary transition-all"
              >
                {t.minecraftDetails.cta.secondaryButton}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
