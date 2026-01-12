import { HeroSection } from "@/components/landing/hero-section"
import { GameWorldsSection } from "@/components/landing/game-worlds-section"
import { AboutSection } from "@/components/landing/about-section"
import { Footer } from "@/components/landing/footer"
import { Header } from "@/components/landing/header"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <GameWorldsSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  )
}
