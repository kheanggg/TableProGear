"use client"

import ScrollReveal from "@/components/scroll-reveal"

export default function TechSpecs() {
  const specs = [
    {
      category: "Display",
      items: [
        { label: "Size", value: "6.7-inch Super Retina XDR" },
        { label: "Resolution", value: "2796 x 1290 pixels" },
        { label: "Refresh Rate", value: "ProMotion up to 120Hz" },
        { label: "Brightness", value: "2000 nits peak" },
      ],
    },
    {
      category: "Camera",
      items: [
        { label: "Main", value: "48MP, ƒ/1.78 aperture" },
        { label: "Ultra Wide", value: "12MP, ƒ/2.2 aperture" },
        { label: "Telephoto", value: "12MP, ƒ/2.8 aperture, 5x optical zoom" },
        { label: "Front", value: "12MP TrueDepth camera" },
      ],
    },
    {
      category: "Performance",
      items: [
        { label: "Chip", value: "A17 Pro chip" },
        { label: "CPU", value: "6-core (2 performance, 4 efficiency)" },
        { label: "GPU", value: "6-core graphics" },
        { label: "Neural Engine", value: "16-core" },
      ],
    },
    {
      category: "Battery",
      items: [
        { label: "Video Playback", value: "Up to 29 hours" },
        { label: "Charging", value: "USB-C, MagSafe, Qi wireless" },
        { label: "Fast Charge", value: "50% in 30 minutes" },
        { label: "Capacity", value: "All-day battery life" },
      ],
    },
  ]

  return (
    <section id="specs" className="relative py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Tech Specs</h2>
            <p className="text-lg text-muted-foreground">The details that make the difference.</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {specs.map((section, idx) => (
            <ScrollReveal key={section.category} delay={idx * 100}>
              <div className="bg-card border border-border rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">{section.category}</h3>
                <div className="space-y-4">
                  {section.items.map((item) => (
                    <div
                      key={item.label}
                      className="flex justify-between items-start gap-4 pb-4 border-b border-border last:border-0 last:pb-0"
                    >
                      <span className="text-sm text-muted-foreground">{item.label}</span>
                      <span className="text-sm text-foreground font-medium text-right">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
