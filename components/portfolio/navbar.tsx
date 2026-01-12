interface NavbarProps {
  language: string
}

export function Navbar({ language }: NavbarProps) {
  const navItems = language === "en" ? ["About", "Experience", "Projects"] : ["关于我", "经验", "项目"]

  return (
    <nav className="fixed left-0 top-1/3 -translate-y-1/2 hidden lg:flex flex-col gap-8 px-8">
      {navItems.map((item, index) => (
        <a
          key={index}
          href={`#${item.toLowerCase()}`}
          className="text-muted-foreground hover:text-foreground transition-colors duration-300 text-sm uppercase tracking-widest border-l border-muted pl-4 py-2 hover:border-primary/50"
        >
          {item}
        </a>
      ))}
    </nav>
  )
}
