import { WowHeroSection } from "@/components/wow/hero-section"
import { WowIntroSection } from "@/components/wow/intro-section"
import { WowFeaturesSection } from "@/components/wow/features-section"
import { WowDisclaimerSection } from "@/components/wow/disclaimer-section"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"

export default function WowPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <WowHeroSection />
      <WowIntroSection />
      <WowFeaturesSection />
      <WowDisclaimerSection />
      <Footer />
    </main>
  )
}
