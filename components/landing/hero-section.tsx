"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)
  const { t, language } = useLanguage()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Floating elements with updated colors */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={`absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl transition-all duration-1000 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        />
        <div
          className={`absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/15 rounded-full blur-3xl transition-all duration-1000 delay-300 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        />
        <div
          className={`absolute top-1/2 right-1/3 w-48 h-48 bg-primary/10 rounded-full blur-2xl transition-all duration-1000 delay-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 w-full">
        <div className="flex flex-col items-center gap-4 lg:gap-8">
          {/* Main content container - image and text side by side on larger screens */}
          <div className="flex flex-col items-center justify-center gap-8 w-full">
            <div
              className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 transition-all duration-700 delay-200 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            ></div>

            {/* Image - positioned above text */}
            <div
              className={`relative flex-shrink-0 transition-all duration-700 ${
                mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
            >
              <div className="relative">
                <Image
                  src="/desmond-profile.png"
                  alt="Desmond Wang"
                  width={350}
                  height={450}
                  className="object-contain max-h-[60vh] w-auto relative z-10 drop-shadow-[0_0_30px_rgba(168,85,247,0.4)] mx-auto"
                  priority
                />
              </div>
            </div>

            {/* Text content - positioned below image, full width */}
            <div className="w-full max-w-3xl text-center">
              {/* Main headline */}
              <h1
                className={`text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6 transition-all duration-700 delay-100 ${
                  mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <span className="text-primary text-balance">{t.hero.title1}</span>
                <br />
                <span className="text-balance">{t.hero.title2}</span>
              </h1>

              <div
                className={`space-y-4 text-base md:text-lg text-muted-foreground mb-8 transition-all duration-700 delay-200 ${
                  mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <p className="text-foreground text-lg md:text-xl leading-relaxed">{t.hero.introduction1}</p>
              </div>

              {/* Server status badges - horizontal layout */}
              <div
                className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 transition-all duration-700 delay-300 ${
                  mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                {/* EdWow Server Status */}
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-background/50 backdrop-blur-md border border-border/50">
                  <div className="relative">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <div className="absolute inset-0 w-2 h-2 bg-green-500 rounded-full animate-ping" />
                  </div>
                  <span className="text-sm font-medium">
                    {t.hero.serverStatus.edwow}: <span className="text-green-500">{t.hero.serverStatus.online}</span>
                  </span>
                </div>

                {/* EdMinecraft Server Status */}
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-background/50 backdrop-blur-md border border-border/50">
                  <div className="relative">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <div className="absolute inset-0 w-2 h-2 bg-green-500 rounded-full animate-ping" />
                  </div>
                  <span className="text-sm font-medium">
                    {t.hero.serverStatus.edminecraft}:{" "}
                    <span className="text-green-500">{t.hero.serverStatus.online}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
