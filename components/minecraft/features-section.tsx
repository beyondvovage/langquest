"use client"

import { Users, Eye, Database, Shield } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const features = [
  {
    icon: Users,
    title: "NPC 活过来了",
    titleEn: "NPCs Come Alive",
    subtitle: "Powered by Citizens",
    description:
      '以前的村民是木头人，现在的村民是你的"私教"。我把 AI 大模型塞进了游戏人物里。无论是守卫、国王还是普通的农夫，你都可以直接跟他们打字聊天。你可以设定一个 NPC 是"暴躁的中世纪农民"，另一个是"耐心的语言助教"。通过 System Prompt（系统提示词）的调教，他们会有完全不同的性格和记忆。',
    descriptionEn:
      'Village NPCs were once wooden puppets, but now they are your "private tutors." I integrated AI language models into game characters. Whether guards, kings, or ordinary farmers, you can chat with them directly through text. You can set one NPC as a "grumpy medieval farmer" and another as a "patient language teaching assistant." Through System Prompt tuning, they have completely different personalities and memories.',
  },
  {
    icon: Eye,
    title: "看得见的对话",
    titleEn: "Visible Dialogues",
    subtitle: "Hologram Visuals",
    description:
      "为了方便大家阅读，我集成了 DecentHolograms 功能。NPC 跟你说的话，不再只是一行行闪过去的聊天记录，而是会一个词一个词地（Token per token）悬浮显示在他们头顶。这就像看电影字幕一样，视觉冲击力更强，让你在沉浸式体验中不知不觉读完长难句。",
    descriptionEn:
      "To facilitate reading, I integrated DecentHolograms functionality. What NPCs say to you is no longer just fleeting chat records, but displays token by token, floating above their heads. Like watching movie subtitles, the visual impact is stronger, allowing you to unconsciously read long and complex sentences in an immersive experience.",
  },
  {
    icon: Database,
    title: "因人而异的记忆",
    titleEn: "Personalized Memory",
    subtitle: "Contextual Memory",
    description:
      '最厉害的是，这个 AI 分得清谁是谁。共享模式（Shared）：大家围着村长聊天，村长记得所有人说过的话，就像开班会。私聊模式（Personal）：你跟你的 AI 导师说的悄悄话，它只记得和你有关的内容。它会记得你的学习进度，下次见面直接接着聊，不会"脸盲"。',
    descriptionEn:
      'The most powerful feature is that this AI can distinguish between different people. Shared mode: Everyone gathers around the village chief, and the chief remembers what everyone said, like a class meeting. Personal mode: Your private conversation with your AI tutor, which only remembers content related to you. It remembers your learning progress and continues the conversation next time without "face blindness."',
  },
  {
    icon: Shield,
    title: "科学的防沉迷与限制",
    titleEn: "Smart Usage Control",
    subtitle: "LuckPerms Integration",
    description:
      '为了防止大家（或者熊孩子）滥用 AI 刷屏，也为了控制 API 成本，我接入了 LuckPerms 权限系统。普通学生每天有一定的对话额度，VIP 或老师有更多额度。如果对话超标了，NPC 会礼貌地告诉你："抱歉，我今天累了，明天再聊吧。"',
    descriptionEn:
      "To prevent AI spam abuse and control API costs, I integrated the LuckPerms permission system. Regular students have daily dialogue quotas, while VIPs or teachers have higher limits. If the quota is exceeded, NPCs politely say: \"Sorry, I'm tired today, let's chat tomorrow.\"",
  },
]

export function MinecraftFeaturesSection() {
  const { language, t } = useLanguage()

  return (
    <section className="py-24 md:py-32 bg-card/30">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-emerald-500/20 text-emerald-400 text-sm font-medium rounded-full mb-4 border border-emerald-500/30">
            {language === "en" ? "Core Features" : "核心功能"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            {language === "en" ? "What Did I Modify?" : "我具体改了什么？"}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === "en"
              ? "To help everyone learn while mining and building, I enhanced the following core features"
              : "为了让大家在挖矿盖房子的同时还能学到东西，我魔改了以下几个核心功能"}
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-8 bg-card/50 backdrop-blur-sm rounded-2xl border border-border hover:border-emerald-500/50 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center group-hover:bg-emerald-500/30 transition-colors">
                    <Icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <span className="text-sm text-emerald-400 font-medium">{feature.subtitle}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {language === "en" ? feature.titleEn : feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {language === "en" ? feature.descriptionEn : feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
