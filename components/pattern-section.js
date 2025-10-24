"use client"

import ScrollReveal from "@/components/scroll-reveal"

export default function PatternSection() {
  return (
    <section id="performance" className="relative min-h-screen flex items-center justify-center bg-secondary py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <ScrollReveal>
          <div className="space-y-6 mb-16">
            <p className="text-sm font-medium text-muted-foreground tracking-wider uppercase">Various Patterns</p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight text-balance leading-[1.1] max-w-4xl mx-auto">
              Table Tops to Suit Every Style
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Choose from a variety of table top materials and finishes, including natural wood, laminate, and bamboo, to perfectly match your workspace aesthetic.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="relative max-w-5xl mx-auto mb-16">
            <img src="/Table4.png" alt="Pattern" className="w-full h-auto rounded-3xl" />
          </div>
        </ScrollReveal>

        {/* <ScrollReveal delay={400}>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="space-y-2">
              <p className="text-4xl font-bold text-foreground">20%</p>
              <p className="text-sm text-muted-foreground">Faster GPU</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-bold text-foreground">2x</p>
              <p className="text-sm text-muted-foreground">Faster ray tracing</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-bold text-foreground">10%</p>
              <p className="text-sm text-muted-foreground">Faster CPU</p>
            </div>
          </div>
        </ScrollReveal> */}
      </div>
    </section>
  )
}
