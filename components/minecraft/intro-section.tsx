"use client"

import { Layers, Brain } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function MinecraftIntroSection() {
  const { language } = useLanguage()

  return (
    <section className="py-24 md:py-32 relative">
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        {/* Project origin */}
        <div className="max-w-3xl mb-20">
          <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-sm font-medium rounded-full mb-4">
            为什么要做这个？
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">从"哈"到"你好"的进化</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            既然我们能把魔兽世界改造成语言课堂，那 Minecraft（我的世界）作为全球自由度最高的沙盒游戏，潜力更是无限的。
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            以前的 MC
            服务器里，NPC（非玩家角色）只会发出"哈"的一声，或者只会机械地重复一句话。我就在想：如果这个方块世界里的人能真的听懂你说话，还能陪你聊天、教你知识，那会是什么体验？
          </p>
          <p className="text-lg text-foreground leading-relaxed font-medium">
            所以，我基于 Spigot 架构，利用 LLMCraft 技术，打造了这个<span className="text-emerald-400">"会思考"</span>
            的方块世界。
          </p>
        </div>

        {/* Tech stack */}
        <div className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            技术底子：<span className="text-emerald-400">新旧通吃，内核强大</span>
          </h3>
          <p className="text-muted-foreground mb-12 max-w-2xl">
            我们选择的这套方案（Spigot + LLMCraft），最大的特点就是兼容性强、AI 能力真实。
          </p>
        </div>

        {/* Tech features */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="group p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border hover:border-emerald-500/50 transition-all duration-300">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-500/30 transition-colors">
              <Layers className="w-6 h-6 text-emerald-400" />
            </div>
            <h4 className="text-lg font-semibold text-foreground mb-2">跨时代兼容</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              完美支持从经典的 1.12 到最新的 1.20.6
              版本。无论你是配置较低的老玩家，还是喜欢最新特性的新玩家，都能进来学。
            </p>
          </div>

          <div className="group p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border hover:border-emerald-500/50 transition-all duration-300">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-500/30 transition-colors">
              <Brain className="w-6 h-6 text-emerald-400" />
            </div>
            <h4 className="text-lg font-semibold text-foreground mb-2">真·人工智能</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              这不是简单的脚本，而是接入了 LangChain4J 核心库，连通了 OpenAI/Claude 等大模型。这意味着 NPC
              拥有了"大脑"，而不是复读机。
            </p>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            {language === "en" ? "Project Demo Video" : "项目演示视频"}
          </h3>
          <div className="max-w-4xl mx-auto">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-border/50">
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  src={
                    language === "en"
                      ? "https://www.youtube.com/embed/nTjc3PPD0bw"
                      : "https://player.bilibili.com/player.html?isOutside=true&aid=115750979245400&bvid=BV1LxqzBbEEi&cid=34861354647&p=1"
                  }
                  className="absolute top-0 left-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ border: "none" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
