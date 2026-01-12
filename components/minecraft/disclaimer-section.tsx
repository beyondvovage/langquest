"use client"

import { AlertTriangle } from "lucide-react"

export function MinecraftDisclaimerSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-8 md:p-12">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">免责声明</h3>
              <p className="text-muted-foreground leading-relaxed">
                本项目使用的 LLMCraft 插件基于 GPL-3.0 开源协议，但本服务器非 Mojang 或 Microsoft
                官方产品。这是一个基于开源社区技术的非盈利教育研究项目，旨在探索"生成式 AI
                如何改变沙盒游戏体验"，不涉及商业盈利。
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-foreground mb-4">准备好进入方块世界了吗？</h3>
          <p className="text-muted-foreground mb-8">加入我们，在 Minecraft 中体验会思考的 NPC</p>
          <button className="px-8 py-4 bg-emerald-500 text-background font-semibold rounded-full hover:bg-emerald-400 transition-colors">
            立即开始游戏
          </button>
        </div>
      </div>
    </section>
  )
}
