"use client"

import ScrollReveal from "@/components/scroll-reveal"

export default function FrameSection() {
  return (
    <section id="frame" className="relative min-h-screen flex items-center justify-center bg-background py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <ScrollReveal>
            <div className="relative order-2 lg:order-1">
              <img src="/Table3.png" alt="Frame" className="w-full h-auto rounded-3xl" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-6 order-1 lg:order-2">
              <p className="text-sm font-medium text-muted-foreground tracking-wider uppercase">
                Desk Frame
              </p>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight text-balance leading-[1.1]">
                Variable Height Adjustment
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Our standing desks feature smooth and precise height adjustment mechanisms, allowing you to easily switch between sitting and standing positions for optimal comfort throughout your workday.
              </p>
              {/* <div className="space-y-4 pt-6">
                <div className="flex items-baseline gap-3">
                  <p className="text-3xl font-bold text-foreground">6.7"</p>
                  <p className="text-sm text-muted-foreground">Super Retina XDR display</p>
                </div>
                <div className="flex items-baseline gap-3">
                  <p className="text-3xl font-bold text-foreground">120Hz</p>
                  <p className="text-sm text-muted-foreground">ProMotion technology</p>
                </div>
                <div className="flex items-baseline gap-3">
                  <p className="text-3xl font-bold text-foreground">2000</p>
                  <p className="text-sm text-muted-foreground">nits peak brightness</p>
                </div>
              </div> */}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
