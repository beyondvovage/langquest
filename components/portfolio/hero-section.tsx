import { portfolioContent } from "@/lib/portfolio-content"

interface HeroSectionProps {
  language: string
}

export function HeroSection({ language }: HeroSectionProps) {
  const content = portfolioContent[language as keyof typeof portfolioContent]
  const hero = content.hero
  const about = content.about

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 lg:pt-0">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url(/desmond-profile.png)",
          backgroundPosition: "center",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      />

      <div className="absolute inset-0 z-1 bg-gradient-to-r from-background/60 via-background/50 to-transparent" />

      {/* Content positioned on top of background */}
      <div className="relative z-10 max-w-2xl px-6 py-12">
        <div className="backdrop-blur-md bg-background/40 border border-border/30 rounded-2xl p-8 shadow-2xl space-y-6">
          {/* Headline */}
          <h1 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight text-balance">{hero.tagline}</h1>

          {/* Sub-headline */}
          <p className="text-xl lg:text-2xl text-muted-foreground text-balance">{hero.specialization}</p>

          {/* About section */}
          <div className="space-y-4 pt-6 border-t border-border/50">
            <p className="text-base lg:text-lg text-foreground leading-relaxed">
              I am a cross-disciplinary innovator currently pursuing an M.A. in Educational Technology at Nanyang
              Technological University (NTU). I bridge the worlds of English Language Teaching (ELT) and Server
              Engineering.
            </p>

            {/* Vision section */}
            <div className="pt-4 space-y-3">
              <h3 className="text-lg font-semibold text-foreground">The Vision</h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                I build 24/7 immersive language labs within World of Warcraft and Minecraft. By integrating AI plugins,
                I transform gaming environments into autonomous learning spaces where AI tutors and language partners
                are available round-the-clock.
              </p>
            </div>
          </div>

          <div className="pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* EdWoW Status Badge */}
              <div className="backdrop-blur-sm bg-background/60 border border-emerald-500/30 rounded-xl p-4 flex items-center gap-3 shadow-lg hover:border-emerald-500/50 transition-colors">
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-3 h-3 bg-emerald-500 rounded-full animate-ping" />
                  <div className="relative w-3 h-3 bg-emerald-500 rounded-full" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-foreground">EdWoW</div>
                  <div className="text-xs text-emerald-400">{language === "en" ? "Online" : "运行中"}</div>
                </div>
              </div>

              {/* EdMinecraft Status Badge */}
              <div className="backdrop-blur-sm bg-background/60 border border-emerald-500/30 rounded-xl p-4 flex items-center gap-3 shadow-lg hover:border-emerald-500/50 transition-colors">
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-3 h-3 bg-emerald-500 rounded-full animate-ping" />
                  <div className="relative w-3 h-3 bg-emerald-500 rounded-full" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-foreground">EdMinecraft</div>
                  <div className="text-xs text-emerald-400">{language === "en" ? "Online" : "运行中"}</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="pt-8">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-300 font-medium">
              {hero.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
