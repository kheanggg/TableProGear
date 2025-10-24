"use client"

import ScrollReveal from "@/components/scroll-reveal"

export default function WoodSection() {
  return (
    <section id="camera" className="relative min-h-screen flex items-center justify-center bg-secondary py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <ScrollReveal>
            <div className="space-y-6">
              <p className="text-sm font-medium text-muted-foreground tracking-wider uppercase">Material Quality</p>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight text-balance leading-[1.1]">
                Premium Wood Quality
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Our standing desks are crafted from the finest sustainably sourced wood, ensuring durability and a natural aesthetic that enhances any workspace.
              </p>
              {/* <div className="grid grid-cols-3 gap-6 pt-6">
                <div>
                  <p className="text-3xl font-bold text-foreground">48MP</p>
                  <p className="text-sm text-muted-foreground mt-1">Main Camera</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">12MP</p>
                  <p className="text-sm text-muted-foreground mt-1">Ultra Wide</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">5x</p>
                  <p className="text-sm text-muted-foreground mt-1">Telephoto</p>
                </div>
              </div> */}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative">
              <img src="/Table2.png" alt="Wood" className="w-full h-auto rounded-3xl" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
