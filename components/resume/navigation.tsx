"use client"

import { useEffect, useState } from "react"

const navItems = [
  { id: "about", label: "ABOUT" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "skills", label: "SKILLS" },
  { id: "education", label: "EDUCATION" },
]

export function Navigation() {
  const [activeSection, setActiveSection] = useState("about")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: "-50% 0px -50% 0px" },
    )

    navItems.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const handleClick = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav className="hidden lg:block mt-16" aria-label="In-page navigation">
      <ul className="w-max">
        {navItems.map(({ id, label }) => (
          <li key={id}>
            <button
              onClick={() => handleClick(id)}
              className={`group flex items-center py-3 transition-all duration-200 ${
                activeSection === id ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              <span
                className={`mr-4 h-px transition-all duration-200 ${
                  activeSection === id
                    ? "w-16 bg-foreground"
                    : "w-8 bg-muted-foreground group-hover:w-16 group-hover:bg-foreground"
                }`}
              />
              <span
                className={`text-xs font-bold uppercase tracking-widest transition-colors duration-200 ${
                  activeSection === id ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                }`}
              >
                {label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
