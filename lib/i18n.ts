export type Language = "en" | "zh"

export const DEFAULT_LANGUAGE: Language = "en"

export const translations = {
  en: {
    // Header
    header: {
      languageWorlds: "Language Worlds",
      aboutMe: "About Me",
      howToJoin: "How to Join",
      projectVision: "Project Vision",
      startAdventure: "Start Adventure",
      chooseYourWorld: "Choose Your World",
    },
    // Hero section
    hero: {
      title1: "In Multiplayer Online Games,",
      title2: "Live a Second Language!",
      introduction1:
        "Welcome to LangQuest. I am Desmond Wang, a cross-disciplinary educator specializing in the intersection of technological innovation, Second Language Acquisition (SLA), and Computer-Assisted Language Learning (CALL). Through LangQuest, I integrate AI chatbots into optimized WoW and Minecraft environments to build 24/7 educational digital ecosystems. My mission is to create spaces where language acquisition happens naturally through deep, interactive immersion.",
      serverStatus: {
        edwow: "EdWoW",
        edminecraft: "EdMinecraft",
        online: "Online",
      },
    },
    // Game worlds section
    gameWorlds: {
      chooseAdventure: "Choose Your Adventure World",
      twoWorlds: "Two Worlds, ",
      infiniteChances: "Infinite Possibilities",
      subtitle:
        "Both games are equipped with AI Chatbots, available 24/7 as your teachers, language partners, and guides.",
      learnMore: "Learn More",
      wow: {
        title: "Educational World of Warcraft",
        subtitle: "Classic Vanilla · Level 60",
        description:
          "Complete quests, explore the vast world of Azeroth, and naturally enhance your language skills by chatting with AI companions.",
        features: [
          "World Chat Bots: Converse anytime in your target language",
          "Quest Voice Packs: Listen to authentic quest text",
          "Multiplayer collaborative learning environment",
        ],
      },
      minecraft: {
        title: "Educational Minecraft",
        subtitle: "Stable Version",
        description:
          "Build, explore, and chat with AI companions in an infinite voxel world. Practice your language anytime, anywhere.",
        features: [
          "World Chat Bots: Your 24/7 AI language partner",
          "Learn while building immersive experience",
          "Collaborative language learning community",
        ],
      },
    },
    // About section
    aboutSection: {
      label: "About Me",
      title: "Your Language Manager and ",
      titleItalic: "Guide",
      intro:
        "Hello! I'm the creator and administrator of this project, a cross-disciplinary practitioner dedicated to merging games with education.",
      description1:
        "Developing a game that's both fun and effective for language learning is extremely difficult. So I chose a more practical approach: redesigning already highly successful games using cutting-edge open-source technology and AI plugins to transform them into powerful learning environments.",
      description2:
        "I spent considerable time researching, debugging, and configuring server parameters and AI plugins, turning academic concepts into experiential services. As an educator, I'll combine Self-Determination Theory (SDT) and collaborative learning principles to provide long-term guidance and community support.",
      learnMore: "Learn more about me →",
      credentials: {
        ntu: {
          title: "Nanyang Technological University",
          description: "Master's in Education Technology, Research Focus: Computer-Assisted Language Learning (CALL)",
        },
        teacher: {
          title: "Language Teacher",
          description: "10+ years of second language teaching experience",
        },
        pm: {
          title: "Educational Product Manager",
          description: "Cross-disciplinary practitioner merging games and education",
        },
      },
      quote:
        '"Technology is just the beginning. What truly matters is helping every learner overcome confusion and make continuous progress."',
    },
    // About page
    aboutPage: {
      title: "Desmond Wang",
      subtitle: "Bilingual Learning Designer | Educational Product Manager | Server Engineer",
      intro:
        "10+ years of second language teaching and digital learning design experience. I'm a cross-disciplinary practitioner passionate about merging games and education, using generative AI to explore the infinite possibilities of immersive language learning.",
      coreValues: "Core Values",
      learnerCentric: {
        title: "Learner-Centered Design",
        description: "Design every feature around real learner needs, not technology itself.",
      },
      techServesEducation: {
        title: "Technology Serves Education",
        description: "Leverage cutting-edge AI and game technology while keeping pedagogical methodology paramount.",
      },
      openAndPublic: {
        title: "Open and Non-Profit",
        description:
          "An educational research project designed to create a low-anxiety learning environment for global learners.",
      },
      careerHistory: "Career History",
      academicBackground: "Academic Background",
      readyToExplore: "Ready to explore?",
      joinLanguageLearning: "Join our language learning world and experience the future of game-based learning.",
      howToJoinLink: "Learn how to join",
      experiences: {
        research: {
          title: "Academic Research Background",
          company: "Nanyang Technological University",
          period: "2025 - 2026",
          description:
            "Master's student in Learning Science and Technologies. Exploring Computer-Assisted Language Learning (CALL) and the application of generative AI in second language acquisition.",
        },
        alo7: {
          title: "Academic Engagement Producer",
          company: "ALO7, Shanghai, China",
          period: "2018 - 2024",
          description:
            "As a core product partner at ALO7, a leading K–12 ELT provider in China, I specialized in translating pedagogical workflows into technical requirements for an in-house virtual classroom platform. I designed comprehensive blended learning journeys—integrating pre-class tasks, live lessons, and post-class reviews—to provide teachers with a structured, digital-first framework for effective instruction. Beyond platform design, I led the development of four gamified adaptive learning applications. These tools prioritized real-time data tracking, empowering teachers to monitor student progress during play and leverage live performance insights to adjust their teaching strategies on the spot.",
        },
        vipkid: {
          title: "Senior Curriculum Designer",
          company: "VIPKID, Beijing, China",
          period: "2016 - 2018",
          description:
            "At VIPKID, the world's largest English learning platform, I spearheaded Social Emotional Learning (SEL) research, establishing a framework of 360 learning objectives and training 50+ designers. This initiative led to the launch of a new video-integrated learning platform that reached over 1 million users and generated $37.8 million in revenue, successfully scaling pedagogical innovation into a high-growth business product. In addition to product strategy, I oversaw the end-to-end development of large-scale educational content, including gamified tools, books, and teaching resources. I ensured the success of major product launches by facilitating comprehensive training for 500+ employees globally, bridging the gap between complex curriculum design and operational execution in a multicultural environment.",
        },
        tal: {
          title: "ESL Teacher & Educational Product Manager",
          company: "TAL Education Group, Beijing, China",
          period: "2012 - 2016",
          description:
            "During my time at TAL, I provided targeted English language training for K–9 learners, building core academic skills and exam readiness through personalized and group-based instruction. This frontline experience allowed me to deeply understand learner needs, which I later translated into large-scale technical solutions. I subsequently led the optimization of the group's LMS and digital infrastructure, overseeing the creation of a centralized Digital Asset Management system. This project supported hundreds of teachers by providing a robust repository of teaching materials and tools, ensuring instructional consistency and high-quality content delivery nationwide.",
        },
      },
      education: {
        masters: {
          title: "Master's in Education Technology",
          school: "Nanyang Technological University (NTU) | Expected completion 2026",
        },
        bachelor: {
          title: "Bachelor's in English",
          school: "Liaoning University | 2007 - 2011",
        },
      },
      academicProfile: "Academic Profile",
    },
    // Join page
    joinPage: {
      title: "How to Join",
      intro:
        "Due to solo operation and maintenance of two worlds, costs are high and capacity is limited. Currently, we're operating at a small scale. If you're interested, please contact me at 181197242@qq.com with your application reason and personal background, and specify which world (World of Warcraft or Minecraft) you'd like to experience. I'll reply as soon as possible to help you join!",
      requirements: "Application Requirements",
      sendEmail: "Send Application Email",
      emailDescription: "Please send your application to:",
      email: "181197242@qq.com",
      specifyInfo: "Specify Your Information",
      specifyList: [
        "Your application reason",
        "Personal background summary",
        "Choose which world: World of Warcraft or Minecraft",
      ],
      waitForReply: "Wait for Reply",
      replyDescription: "I'll reply soon to help you join! Usually within 1-3 business days.",
      importantNotes: "Important Notes",
      learningNotEntertainment: "Learning Environment, Not Entertainment",
      learningDescription: "This is a language learning world, not an entertainment world. Joining requires:",
      learningList: [
        "Configuration of specific plugins for optimal experience",
        "Possible need for remote assistance on first join",
        "Initial setup and familiarization takes approximately 1 hour",
      ],
      readyToStart: "Ready to start?",
      readyDescription: "Send your application email now and join our language learning adventure!",
      sendApplicationEmail: "Send Application Email",
    },
    // Vision section
    vision: {
      label: "Project Vision",
      title: "Redefine Language Learning",
      subtitle: "Through Immersive Gaming",
      points: [
        {
          title: "Low-Anxiety Environment",
          description:
            "Learn in a pressure-free, game-based setting where mistakes are natural learning opportunities.",
        },
        {
          title: "AI-Powered Companions",
          description: "24/7 AI teachers, partners, and guides available in your target language.",
        },
        {
          title: "Community Learning",
          description: "Collaborate with other learners in a supportive, English-immersive environment.",
        },
      ],
    },
    // Footer
    footer: {
      tagline: "Learning a language. Living the adventure.",
      contact: "Contact",
      copyright: "All rights reserved.",
      linkedin: "LinkedIn",
    },
    // Minecraft details page
    minecraftDetails: {
      badge: "Project LLMCraft",
      title: "Minecraft: What Have I Modified?",
      subtitle:
        "To help everyone learn while mining and building, I've enhanced these core features to bring the blocky world truly alive.",
      features: {
        npcAlive: {
          title: "NPCs Come Alive",
          subtitle: "Powered by Citizens",
          description:
            "The old villagers were wooden figures; now they're your personal tutors. I've integrated AI large language models into game characters. Whether it's guards, kings, or ordinary farmers, you can chat with them directly through text.",
          points: [
            "Set different NPC personalities and backgrounds",
            "Personalize through System Prompts",
            "Each NPC has unique teaching styles",
            "Real-time dialogue with zero latency",
          ],
        },
        visibleDialogue: {
          title: "Visible Dialogue",
          subtitle: "Hologram Visuals",
          description:
            "What NPCs say to you is no longer just chat records flashing by, but appears word by word (token per token) floating above their heads.",
          points: [
            "Token-level streaming display effects",
            "3D holographic projection above NPCs",
            "Visual experience like movie subtitles",
            "Supports multiple languages",
          ],
        },
        personalMemory: {
          title: "Personalized Memory",
          subtitle: "Contextual Memory",
          description:
            "Most importantly, this AI can distinguish between individuals. Shared mode and private mode each have their uses, and the AI remembers your learning progress.",
          points: [
            "Shared mode: Group dialogue, shared memory",
            "Private mode: Personalized content, learning records",
            "Cross-session persistent storage",
            "Intelligent context management",
          ],
        },
        antiAddiction: {
          title: "Scientific Usage Limits",
          subtitle: "LuckPerms Integration",
          description:
            "To prevent AI abuse and control costs, I integrated the LuckPerms permission system. Regular students and VIP/teachers have different dialogue quotas.",
          points: [
            "Daily dialogue quota management",
            "Tiered permission system (students/VIP/teachers)",
            "Smart API cost control",
            "Polite reminders when quota is exhausted",
          ],
        },
      },
      techStack: {
        badge: "Technical Architecture",
        title: "Works Across Versions, Powerful Core",
        subtitle: "Spigot + LLMCraft's biggest advantage is strong compatibility and real AI capabilities",
        crossVersion: {
          title: "Cross-era Compatibility",
          description:
            "Perfect support from classic 1.12 to latest 1.20.6 versions. Both veteran and new players can join and learn.",
        },
        realAI: {
          title: "True AI",
          description:
            "Connected to LangChain4J core library, linking OpenAI/Claude and other large models. NPCs have gained a 'brain'.",
        },
        lowLatency: {
          title: "Low-latency Architecture",
          description:
            "After multiple optimizations, ensures fast and smooth dialogue responses for the best gaming experience.",
        },
      },
      disclaimer: {
        title: "Disclaimer",
        points: [
          "This project uses the LLMCraft plugin based on GPL-3.0 open-source license",
          "This server is not an official Mojang or Microsoft product",
          "This is a non-profit educational research project based on open-source community technology",
          "Aimed at exploring 'how generative AI can transform sandbox game experiences'",
          "No commercial profit involved, for your information",
        ],
        note: "This is a non-profit educational research project based on open-source community technology, aimed at exploring 'how generative AI can transform sandbox game experiences', with no commercial profit involved.",
      },
      cta: {
        title: "Ready to Join?",
        description: "Apply now to experience the educational Minecraft and start your AI-powered learning adventure.",
        primaryButton: "Apply to Join",
        secondaryButton: "Explore World of Warcraft",
      },
    },
    // WoW page
    wowPage: {
      hero: {
        badge: "Classic Vanilla · 1.12.1 Version",
        title: "Azeroth",
        subtitle: "Second Language Learning Program",
        description:
          "Embark on an immersive second language learning journey in the classic version of World of Warcraft",
      },
      intro: {
        badge: "Project Origin",
        title: "Inspiration Source",
        description:
          "This project is deeply inspired by Turtle WoW. Since they successfully built a popular entertainment server based on the classic WoW 60s version through modifications, why can't we build an education-focused 'learning version' server? Therefore, I also chose the classic 1.12.1 version (60s era) as the foundation and developed this language learning system around it.",
        whyVersion: "Why Choose",
        versionNote: "Version?",
        versionReason:
          "We chose this specific version not just for nostalgia, but based on these five core considerations:",
        stability: {
          title: "Stability and Completeness",
          description:
            "1.12 is recognized as the most stable and content-complete version of vanilla WoW. It integrates all early content patches, making it ideal as a standard foundation for long-term research.",
        },
        richContent: {
          title: "Rich Language Material",
          description:
            "This version preserves the original quest texts, dialogues, and storylines without later version simplifications. This authentic, narrative-driven language input is ideal material for second language acquisition.",
        },
        community: {
          title: "Community and Technical Support",
          description:
            "The private server community and technical framework for version 1.12 are the most mature, perfectly compatible with the AI bots, voice modifications, and various parameter adjustments we need.",
        },
        pace: {
          title: "Balanced Game Pace",
          description:
            "Compared to later expansions, version 1.12 emphasizes quests, cooperation, and exploration rather than fast-paced leveling. This slower pace gives learners ample time to deeply read and understand in-game texts.",
        },
        cultural: {
          title: "Historical and Cultural Value",
          description:
            "Classic vanilla is an important cultural symbol in online gaming history. Using it for education not only enhances language skills but also helps learners understand relevant digital cultural backgrounds.",
        },
        demoVideo: "Project Demo Video",
      },
      features: {
        badge: "Core Features",
        title: "How to Achieve Immersive Learning",
        subtitle:
          "To transform the game environment into an efficient language learning platform, I made these four key adjustments to the game mechanics",
        worldChatbot: {
          title: "World Chatbot",
          subtitle: "Your AI Language Partner",
          description:
            "Intelligent bots act as your companions, available anytime for conversation and interaction, enabling real-time language practice in any scenario.",
        },
        voiceCoverage: {
          title: "Full Quest Voice Coverage",
          subtitle: "Making WoW No Longer Silent",
          description:
            "Using modern AI technology, the system implements full voice reading for quest descriptions, NPC greetings, and quest completion texts. These areas contain the highest density of second language vocabulary, and now you can hone your listening skills more efficiently through audio-visual synchronization.",
        },
        questOriented: {
          title: "Quest-oriented Leveling",
          subtitle: "Mechanically Encouraging Reading",
          description:
            "I precisely adjusted experience gain parameters: increasing quest completion experience to 1.4x while reducing monster kill experience to 0.6x. This setting aims to change player behavior patterns, guiding learners to efficiently progress through carefully reading storylines and understanding quest guidance, thereby ensuring effective language input.",
        },
        optimization: {
          title: "Gameplay Optimization",
          subtitle: "Focus on Core Content",
          description:
            "To help learners focus on core content, the server unlocks flight points by default. This reduces ineffective travel and waiting time, making every minute count for more valuable quest interactions and language learning.",
        },
      },
      disclaimer: {
        title: "Disclaimer",
        description:
          "Special note: This research utilizes unofficial server software. The author does not hold official authorization from Blizzard Entertainment. The deployment and configuration of this server environment is strictly for non-commercial educational research purposes, aimed at exploring the potential of AI-enhanced gaming in language teaching. This project generates no commercial profit.",
        ctaTitle: "Ready to Start Your Adventure?",
        ctaDescription: "Join us to enhance your language skills in the world of Azeroth",
        ctaButton: "Start Playing Now",
      },
    },
  },
  zh: {
    // Header
    header: {
      languageWorlds: "语言世界",
      aboutMe: "关于我",
      howToJoin: "如何加入",
      projectVision: "项目愿景",
      startAdventure: "开始冒险",
      chooseYourWorld: "选择你的世界",
    },
    // Hero section
    hero: {
      title1: "在多人网络游戏中，",
      title2: "进行第二外语学习！",
      introduction1:
        "欢迎来到 LangQuest。我是 Desmond Wang，一位专注于技术创新、二语习得 (SLA) 及计算机辅助语言学习 (CALL) 交叉领域的跨学科教育者。通过 LangQuest，我将 AI 聊天机器人集成到优化后的《魔兽世界》(WoW) 与《我的世界》(Minecraft) 环境中，构建 24/7 运行的教育数字生态系统。我的使命是创建让语言在深度、互动沉浸中自然习得的空间。",
      serverStatus: {
        edwow: "EdWoW",
        edminecraft: "EdMinecraft",
        online: "运行中",
      },
    },
    // Game worlds section
    gameWorlds: {
      chooseAdventure: "选择你的冒险世界",
      twoWorlds: "两个世界，",
      infiniteChances: "无限可能",
      subtitle: "两个游戏都已配备AI聊天机器人，它们是24小时在线的老师、语伴和向导。",
      learnMore: "了解更多",
      wow: {
        title: "教育版《魔兽世界》",
        subtitle: "经典怀旧服 · 60级版本",
        description: "在艾泽拉斯的广阔世界中，与AI语伴一起完成任务、探索地图，自然而然地提升语言能力。",
        features: ["世界聊天机器人：随时用目标语言对话", "任务语音包：聆听地道的任务文本", "多人合作学习环境"],
      },
      minecraft: {
        title: "教育版《我的世界》",
        subtitle: "稳定版本",
        description: "在无限创造的方块世界里，与AI伙伴一起建造、探索、聊天，随时随地练习语言。",
        features: ["世界陪聊机器人：你的24小时AI语伴", "边建造边学习的沉浸体验", "协作式语言学习社区"],
      },
    },
    // About section
    aboutSection: {
      label: "关于我",
      title: "你的语言管家和",
      titleItalic: "向导",
      intro: "大家好！我是这个项目的创建者与管理员，一个致力于融合游戏与教育的跨界者。",
      description1:
        "开发一款既好玩又能高效学习的游戏极其困难。因此，我选择了一条更务实的路：改造那些本就非常成功的游戏，利用现有的开源技术与AI插件，将其升级为一个强大的学习环境。",
      description2:
        "我花费大量时间研究、调试，配置服务器参数与AI插件，将学术论文中的构想变为可实际体验的服务。作为教育者，我将结合自决理论（SDT）、合作学习等理念，提供长期的学习指导与社区支持。",
      learnMore: "了解完整的关于我 →",
      credentials: {
        ntu: {
          title: "南洋理工大学",
          description: "教育科技硕士学位，研究方向：计算机辅助语言学习（CALL）",
        },
        teacher: {
          title: "语言教师",
          description: "10年以上第二外语教学经验",
        },
        pm: {
          title: "教育产品经理",
          description: "致力于融合游戏与教育的跨界实践者",
        },
      },
      quote: '"技术只是起点。真正重要的是帮助每一位学习者克服迷茫，持续进步。"',
    },
    // About page
    aboutPage: {
      title: "Desmond Wang",
      subtitle: "双语学习设计师 | 教育产品经理 | 服务器工程师",
      intro:
        "拥有10年以上第二外语教学和数字学习设计经验。我是一个跨领域的实践者，热衷于融合游戏与教育，利用生成式AI探索沉浸式语言学习的无限可能。",
      coreValues: "核心价值观",
      learnerCentric: {
        title: "以学习者为中心",
        description: "设计每个功能都围绕真实的学习者需求，而不是技术本身。",
      },
      techServesEducation: {
        title: "技术服务教育",
        description: "利用最新的AI和游戏技术，但始终保持教学方法论的主导地位。",
      },
      openAndPublic: {
        title: "开放与公益",
        description: "这是一个教育研究项目，旨在为全球学习者创造低焦虑的学习环境。",
      },
      careerHistory: "职业经历",
      academicBackground: "教育背景",
      readyToExplore: "准备好探索了吗？",
      joinLanguageLearning: "加入我们的语言学习世界，体验游戏化学习的未来。",
      howToJoinLink: "了解如何加入",
      experiences: {
        research: {
          title: "学术研究背景",
          company: "南洋理工大学",
          period: "2025 - 2026",
          description: "学习科学与技术硕士在读。探索计算机辅助语言学习（CALL）和生成式人工智能在第二语言习得中的应用。",
        },
        alo7: {
          title: "学术参与制作人",
          company: "ALO7，中国上海",
          period: "2018 - 2024",
          description:
            "作为中国领先的K-12英语教学提供商ALO7的核心产品合作伙伴，我专注于将教学工作流程转化为内部虚拟教室平台的技术需求。我设计了全面的混合式学习旅程——整合课前任务、现场课程和课后复习——为教师提供结构化、数字优先的有效教学框架。除平台设计外，我还领导开发了四款游戏化自适应学习应用程序。这些工具优先考虑实时数据跟踪，使教师能够在游戏过程中监控学生进度，并利用实时表现洞察即时调整教学策略。",
        },
        vipkid: {
          title: "高级课程设计师",
          company: "VIPKID，中国北京",
          period: "2016 - 2018",
          description:
            "在全球最大的英语学习平台VIPKID，我领导了社交情感学习（SEL）研究，建立了包含360个学习目标的框架，并培训了50多名设计师。该计划推动了一个新的视频集成学习平台的推出，覆盖超过100万用户，创造了3780万美元的收入，成功地将教学创新扩展为高增长商业产品。除产品战略外，我还监督了大规模教育内容的端到端开发，包括游戏化工具、书籍和教学资源。我通过为全球500多名员工提供全面培训，确保重大产品发布的成功，在多元文化环境中架起复杂课程设计与运营执行之间的桥梁。",
        },
        tal: {
          title: "英语教师 & 教育产品经理",
          company: "好未来教育集团，中国北京",
          period: "2012 - 2016",
          description:
            "在好未来工作期间，我为 K-9 学习者提供有针对性的英语培训，通过个性化和小组教学建立核心学术技能和考试准备能力。这种一线教学经验让我深入理解学习者的需求，并随后将其转化为大规模的技术解决方案。我主导了集团学习管理系统（LMS）和数字基础设施的优化，监督创建了集中式数字资产管理系统。该项目通过提供强大的教学材料和工具库支持数百名教师，确保了全国范围内的教学一致性和高质量内容交付。",
        },
      },
      education: {
        masters: {
          title: "教育科技硕士学位",
          school: "南洋理工大学 (NTU) | 预计2026年完成",
        },
        bachelor: {
          title: "英语学士学位",
          school: "辽宁大学 | 2007 - 2011",
        },
      },
      academicProfile: "学术档案",
    },
    // Join page
    joinPage: {
      title: "如何加入",
      intro:
        "由于我一个人需要运行维护两个世界，成本比较高，因此两个世界的承载量有限，因此目前仅仅可以小范围试运行。如果你感兴趣，请联系我的邮箱181197242@qq.com，注明你的申请理由和个人背景，提供需要体验魔兽世界还是我的世界即可。我会尽快回复，帮你加入！",
      requirements: "申请要求",
      sendEmail: "发送申请邮件",
      emailDescription: "请将申请信息发送至：",
      email: "181197242@qq.com",
      specifyInfo: "注明申请信息",
      specifyList: ["你的申请理由", "个人背景简介", "你想要体验的世界：魔兽世界 或 我的世界"],
      waitForReply: "等待回复",
      replyDescription: "我会尽快回复，帮你加入！通常会在1-3个工作日内回复。",
      importantNotes: "重要说明",
      learningNotEntertainment: "学习环境，非娱乐环境",
      learningDescription: "这是一个语言学习的世界，并不是一个娱乐的世界。进入这个世界需要：",
      learningList: [
        "需要配置特定的插件才能完美体验",
        "第一次加入，可能需要我的远程协助",
        "初次配置和熟悉大约需要一个小时",
      ],
      readyToStart: "准备好开始了吗？",
      readyDescription: "现在就发送你的申请邮件，加入我们的语言学习冒险吧！",
      sendApplicationEmail: "发送申请邮件",
    },
    // Vision section
    vision: {
      label: "项目愿景",
      title: "重新定义语言学习",
      subtitle: "通过沉浸式游戏",
      points: [
        {
          title: "低焦虑学习环境",
          description: "在无压力的游戏化环境中学习，错误是自然的学习机会。",
        },
        {
          title: "AI驱动的伙伴",
          description: "24小时可用的AI教师、语伴和向导，使用你的目标语言。",
        },
        {
          title: "社区学习",
          description: "与其他学习者合作，在支持性的、英语沉浸式环境中学习。",
        },
      ],
    },
    // Footer
    footer: {
      tagline: "学习语言。体验冒险。",
      contact: "联系",
      copyright: "版权所有。",
      linkedin: "LinkedIn",
    },
    // Minecraft details page
    minecraftDetails: {
      badge: "Project LLMCraft",
      title: "我的世界：我具体改了什么？",
      subtitle: "为了让大家在挖矿盖房子的同时还能学到东西，我魔改了以下几个核心功能，让方块世界真正活起来。",
      features: {
        npcAlive: {
          title: "NPC 活过来了",
          subtitle: "Powered by Citizens",
          description:
            "以前的村民是木头人，现在的村民是你的私教。我把 AI 大模型塞进了游戏人物里。无论是守卫、国王还是普通的农夫，你都可以直接跟他们打字聊天。",
          points: [
            "设定不同的 NPC 性格和背景",
            "通过 System Prompt 进行个性化定制",
            "每个 NPC 都有独特的教学风格",
            "实时对话，零延迟交互",
          ],
        },
        visibleDialogue: {
          title: "看得见的对话",
          subtitle: "Hologram Visuals",
          description:
            "NPC 跟你说的话，不再只是一行行闪过去的聊天记录，而是会一个词一个词地（Token per token）悬浮显示在他们头顶。",
          points: [
            "Token 级别的流式显示效果",
            "3D 全息投影在 NPC 头顶",
            "像看电影字幕一样的视觉体验",
            "支持多种语言显示",
          ],
        },
        personalMemory: {
          title: "因人而异的记忆",
          subtitle: "Contextual Memory",
          description: "最厉害的是，这个 AI 分得清谁是谁。共享模式和私聊模式各有用处，AI 会记得你的学习进度。",
          points: [
            "共享模式：集体对话，共同记忆",
            "私聊模式：个人化内容，学习记录",
            "跨会话持久化存储",
            "智能上下文管理",
          ],
        },
        antiAddiction: {
          title: "科学的防沉迷与限制",
          subtitle: "LuckPerms Integration",
          description: "为了防止滥用 AI 和控制成本，我接入了 LuckPerms 权限系统。普通学生和 VIP/老师有不同的对话额度。",
          points: ["每日对话额度管理", "分级权限系统（学生/VIP/老师）", "API 成本智能控制", "额度用尽后的礼貌提示"],
        },
      },
      techStack: {
        badge: "技术架构",
        title: "新旧通吃，内核强大",
        subtitle: "Spigot + LLMCraft 最大的特点就是兼容性强、AI 能力真实",
        crossVersion: {
          title: "跨时代兼容",
          description: "完美支持从经典的 1.12 到最新的 1.20.6 版本。老玩家和新玩家都能进来学。",
        },
        realAI: {
          title: "真·人工智能",
          description: "接入了 LangChain4J 核心库，连通 OpenAI/Claude 等大模型。NPC 拥有了大脑。",
        },
        lowLatency: {
          title: "低延迟架构",
          description: "经过多次优化，确保对话响应快速流畅，提供最佳游戏体验。",
        },
      },
      disclaimer: {
        title: "免责声明",
        points: [
          "本项目使用的 LLMCraft 插件基于 GPL-3.0 开源协议",
          "本服务器非 Mojang 或 Microsoft 官方产品",
          "这是一个基于开源社区技术的非盈利教育研究项目",
          "旨在探索'生成式 AI 如何改变沙盒游戏体验'",
          "不涉及商业盈利，大家知悉",
        ],
        note: "这就是个基于开源社区技术的非盈利教育研究项目，旨在探索'生成式 AI 如何改变沙盒游戏体验'，不涉及商业盈利，大家知悉。",
      },
      cta: {
        title: "准备好加入了吗？",
        description: "现在就申请体验教育版我的世界，开启你的 AI 驱动学习冒险。",
        primaryButton: "申请加入",
        secondaryButton: "了解魔兽世界",
      },
    },
    // WoW page
    wowPage: {
      hero: {
        badge: "经典怀旧服 · 1.12.1 版本",
        title: "艾泽拉斯",
        subtitle: "第二外语学习计划",
        description: "在魔兽世界的经典版本中，开启沉浸式第二外语学习之旅",
      },
      intro: {
        badge: "项目初衷",
        title: "灵感来源",
        description:
          "本项目深受乌龟服 (Turtle WoW) 的启发。既然他们能基于经典的魔兽世界 60 年代版本，通过成功的修改打造出目前广受欢迎的娱乐服务器，那么我们为何不尝试构建一个专注于教育的学习版服务器呢？因此，我也选择了基于 60 年代经典的 1.12.1 版本作为基础，并以此为核心开发了这套语言学习系统。",
        whyVersion: "为什么选择",
        versionNote: "版本？",
        versionReason: "我们选择这个特定版本并非仅为了怀旧，而是基于以下五点核心考量：",
        stability: {
          title: "稳定与完整性",
          description:
            "1.12 被公认为原版魔兽世界中最稳定、内容最完整的版本。它整合了早期的所有内容补丁，非常适合作为长期研究的标准基础。",
        },
        richContent: {
          title: "丰富的语言素材",
          description:
            "该版本完整保留了原始的任务文本、对话和故事情节，未受后期版本的简化影响。这种原汁原味、叙事驱动的语言输入，是第二语言习得的理想素材。",
        },
        community: {
          title: "社区与技术支持",
          description:
            "针对 1.12 版本的私服社区和技术框架优化得最为成熟，能够完美兼容我们所需的 AI 机器人、语音修改及各类参数调整。",
        },
        pace: {
          title: "平衡的游戏节奏",
          description:
            "相比后续的资料片，1.12 版本更强调任务、合作与探索，而非快餐式的升级体验。这种较慢的节奏让学习者有充裕的时间去深入阅读和理解游戏内的文本。",
        },
        cultural: {
          title: "历史与文化价值",
          description:
            "经典旧世是网游史上的重要文化符号。将其用于教育，不仅能提升语言能力，还能帮助学习者了解相关的数字文化背景。",
        },
        demoVideo: "项目演示视频",
      },
      features: {
        badge: "核心特色",
        title: "如何实现沉浸式学习",
        subtitle: "为了将游戏环境转化为高效的语言学习平台，我对游戏机制进行了以下四项关键调整",
        worldChatbot: {
          title: "世界聊天机器人",
          subtitle: "您的 AI 专属语伴",
          description: "智能机器人将作为您的伙伴，能够随时陪您聊天互动，让您在任何场景下都能进行实时的语言练习。",
        },
        voiceCoverage: {
          title: "全任务语音覆盖",
          subtitle: "让魔兽世界不再是哑巴",
          description:
            "利用现代 AI 技术，系统实现了对任务描述、NPC 问候语及任务完成文本的全语音朗读。这些区域包含了最高密度的第二外语词汇，现在您可以通过视听同步的方式更高效地磨练听力。",
        },
        questOriented: {
          title: "任务导向型升级",
          subtitle: "从机制上鼓励阅读",
          description:
            "我对经验获取参数进行了精确调整：将任务完成经验提升至 1.4 倍，同时将击杀怪物经验降低至 0.6 倍。这一设置旨在改变玩家的行为模式，引导学习者必须通过仔细阅读剧情、理解任务指引来高效推进游戏，从而确保语言输入的有效性。",
        },
        optimization: {
          title: "流程体验优化",
          subtitle: "专注核心内容",
          description:
            "为了让学习者将精力集中在核心内容上，服务器默认解锁了飞行点。这减少了大量无效的跑图和等待时间，让您的每一分钟都花在更有价值的任务交互和语言学习上。",
        },
      },
      disclaimer: {
        title: "免责声明",
        description:
          "需特别说明：本研究利用的是非官方服务器软件。作者未持有暴雪娱乐的官方授权。本服务器环境的部署与配置严格用于非商业性的教育研究目的，旨在探索 AI 增强型游戏在语言教学中的潜力。本项目不产生任何商业利润。",
        ctaTitle: "准备好开始你的冒险了吗？",
        ctaDescription: "加入我们，在艾泽拉斯的世界中提升你的语言能力",
        ctaButton: "立即开始游戏",
      },
    },
  },
}

export function getTranslation(lang: Language) {
  return translations[lang] || translations.en
}
