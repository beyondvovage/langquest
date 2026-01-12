import { Linkedin, Mail, Phone } from "lucide-react"

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "lusingrow@gmail.com",
    href: "mailto:lusingrow@gmail.com",
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "+65 8942 0551",
    href: "https://wa.me/6589420551",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/desmond-wjq",
    href: "https://linkedin.com/in/desmond-wjq",
  },
]

export function ContactSection() {
  return (
    <div className="mt-8 lg:mt-0">
      <ul className="flex items-center gap-5" aria-label="Social media">
        {contactLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-muted-foreground transition-colors hover:text-foreground"
              aria-label={`${link.label}: ${link.value}`}
              title={link.value}
            >
              <link.icon className="h-6 w-6" />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-muted-foreground">Singapore · Open to part-time roles</p>
    </div>
  )
}
