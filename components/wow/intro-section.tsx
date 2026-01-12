"use client"

import { Lightbulb, Shield, BookOpen, Clock, Globe } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function WowIntroSection() {
  const { t, language } = useLanguage()

  const reasons = [
    {
      icon: Shield,
      title: t.wowPage.intro.stability.title,
      description: t.wowPage.intro.stability.description,
    },
    {
      icon: BookOpen,
      title: t.wowPage.intro.richContent.title,
      description: t.wowPage.intro.richContent.description,
    },
    {
      icon: Globe,
      title: t.wowPage.intro.community.title,
      description: t.wowPage.intro.community.description,
    },
    {
      icon: Clock,
      title: t.wowPage.intro.pace.title,
      description: t.wowPage.intro.pace.description,
    },
    {
      icon: Lightbulb,
      title: t.wowPage.intro.cultural.title,
      description: t.wowPage.intro.cultural.description,
    },
  ]

  return (
    <section className="py-24 md:py-32 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/world-of-warcraft-classic-ironforge-dwarven-city-i.jpg"
          alt=""
          className="absolute top-0 right-0 w-1/2 h-auto opacity-10"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        {/* Project origin */}
        <div className="max-w-3xl mb-20">
          <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-sm font-medium rounded-full mb-4">
            {t.wowPage.intro.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">
            {t.wowPage.intro.title}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{t.wowPage.intro.description}</p>
        </div>

        {/* Why 1.12.1 */}
        <div className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            {t.wowPage.intro.whyVersion} <span className="text-amber-400">1.12.1</span> {t.wowPage.intro.versionNote}
          </h3>
          <p className="text-muted-foreground mb-12 max-w-2xl">{t.wowPage.intro.versionReason}</p>
        </div>

        {/* Reasons grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border hover:border-amber-500/50 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-amber-500/30 transition-colors">
                <reason.icon className="w-6 h-6 text-amber-400" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">{reason.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            {t.wowPage.intro.demoVideo}
            <span className="text-amber-400">{t.wowPage.intro.demoHighlight}</span>
          </h3>
          <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden border border-amber-500/30 bg-card/50">
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              {language === "zh" ? (
                <iframe
                  src="https://player.bilibili.com/player.html?isOutside=true&aid=113054377312860&bvid=BV17fndeYEqy&cid=25667439779&p=1&danmaku=0&high_quality=1"
                  className="absolute top-0 left-0 w-full h-full"
                  allowFullScreen
                  title="EdWoW Project Demo - Bilibili"
                  style={{ border: "none" }}
                />
              ) : (
                <iframe
                  src="https://www.youtube.com/embed/B_5qnuuED4Y"
                  className="absolute top-0 left-0 w-full h-full"
                  allowFullScreen
                  title="EdWoW Project Demo - YouTube"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  style={{ border: "none" }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
