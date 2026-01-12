"use client"

import { useState, useEffect } from "react"
import { Pickaxe, Bot, Volume2, Users } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function GameWorldsSection() {
  const [mounted, setMounted] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const worlds = [
    {
      id: "wow",
      title: t.gameWorlds.wow.title,
      subtitle: t.gameWorlds.wow.subtitle,
      description: t.gameWorlds.wow.description,
      features: [
        { icon: Bot, text: t.gameWorlds.wow.features[0] },
        { icon: Volume2, text: t.gameWorlds.wow.features[1] },
        { icon: Users, text: t.gameWorlds.wow.features[2] },
      ],
      image: "/world-of-warcraft-fantasy-landscape-with-castle-an.jpg",
      color: "from-amber-500/30 to-orange-600/30",
      href: "/wow",
    },
    {
      id: "minecraft",
      title: t.gameWorlds.minecraft.title,
      subtitle: t.gameWorlds.minecraft.subtitle,
      description: t.gameWorlds.minecraft.description,
      features: [
        { icon: Bot, text: t.gameWorlds.minecraft.features[0] },
        { icon: Pickaxe, text: t.gameWorlds.minecraft.features[1] },
        { icon: Users, text: t.gameWorlds.minecraft.features[2] },
      ],
      image: "/minecraft-style-blocky-landscape-with-trees-and-ho.jpg",
      color: "from-emerald-500/30 to-green-600/30",
      href: "/minecraft/details",
    },
  ]

  return (
    <section id="worlds" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-sm font-medium rounded-full mb-4">
            {t.gameWorlds.chooseAdventure}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4 text-balance">
            {t.gameWorlds.twoWorlds}
            <span className="font-bold">{t.gameWorlds.infiniteChances}</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">{t.gameWorlds.subtitle}</p>
        </div>

        {/* Game cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {worlds.map((world) => (
            <Link href={world.href} key={world.id}>
              <div className="group relative bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 cursor-pointer h-full">
                {/* Image */}
                <div className={`relative h-56 bg-gradient-to-br ${world.color} overflow-hidden`}>
                  <img
                    src={world.image || "/placeholder.svg"}
                    alt={world.title}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>

                {/* Content */}
                <div className="p-8">
                  <span className="text-sm text-muted-foreground">{world.subtitle}</span>
                  <h3 className="text-2xl font-bold text-foreground mt-1 mb-3">{world.title}</h3>
                  <p className="text-muted-foreground mb-6">{world.description}</p>

                  {/* Features */}
                  <ul className="space-y-3">
                    {world.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3 text-sm text-foreground">
                        <feature.icon className="w-5 h-5 text-primary flex-shrink-0" />
                        <span>{feature.text}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 w-full py-3 bg-secondary text-secondary-foreground font-medium rounded-full hover:bg-primary hover:text-primary-foreground transition-colors block text-center">
                    {t.gameWorlds.learnMore}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
