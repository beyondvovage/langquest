import { portfolioContent } from "@/lib/portfolio-content"

interface FooterSectionProps {
  language: string
}

export function FooterSection({ language }: FooterSectionProps) {
  const content = portfolioContent[language as keyof typeof portfolioContent]
  const footer = content.footer

  return (
    <footer className="border-t border-primary/10 py-16 px-6 lg:px-32">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">{footer.contact}</h3>
            <a
              href={`mailto:${footer.email}`}
              className="text-foreground hover:text-primary transition-colors duration-300 break-all"
            >
              {footer.email}
            </a>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">LinkedIn</h3>
            <a
              href={`https://${footer.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors duration-300 break-all"
            >
              {footer.linkedin}
            </a>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Status</h3>
            <p className="text-foreground flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              {language === "en" ? "Open to opportunities" : "开放机会"}
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-primary/10 text-center text-sm text-muted-foreground">
          <p>
            {language === "en"
              ? "Designed and built with passion for Tech & Education"
              : "用对技术和教育的热情设计和建造"}
          </p>
        </div>
      </div>
    </footer>
  )
}
