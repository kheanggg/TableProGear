import Hero from "@/components/hero"
import WoodSection from "@/components/wood-section"
import FrameSection from "@/components/frame-section"
import PatterneSection from "@/components/pattern-section"
import Footer from "@/components/footer"
import Navigation from "@/components/navigation"
import SelectionSection from "@/components/selection-section"
import ContactSection from "@/components/contact"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <WoodSection />
      <FrameSection />
      <PatterneSection />
      <SelectionSection />
      {/* <TechSpecs /> */}
      <ContactSection />
      {/* <Footer /> */}
    </main>
  )
}
