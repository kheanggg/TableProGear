"use client"

import { useEffect, useRef } from "react"
import ScrollReveal from "@/components/scroll-reveal"

export default function Hero() {
  const imageRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const scrollY = window.scrollY
        const scale = 1 + scrollY * 0.0002
        imageRef.current.style.transform = `scale(${Math.min(scale, 1.15)})`
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 text-center">
        <ScrollReveal>
          <div className="space-y-6 mb-12">
            <p className="text-sm font-medium text-muted-foreground tracking-wider uppercase">New</p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground tracking-tight text-balance leading-[1.1]">
              Standing Desk
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Strong. Stylish. Sustainable.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a href="#contact" className="px-8 py-3 bg-primary text-primary-foreground rounded-full text-base font-medium hover:bg-primary/90 transition-all hover:scale-105">
              Buy now
            </a>
            <a href="#contact" className="px-8 py-3 border border-border text-foreground rounded-full text-base font-medium hover:bg-secondary transition-all hover:scale-105">
              Learn more
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <div className="relative max-w-4xl mx-auto">
            <div ref={imageRef} className="transition-transform duration-100 ease-out">
              <img src="/Table1.png" alt="Phone 17 Pro" className="w-full h-auto" />
            </div>
          </div>
        </ScrollReveal>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-muted-foreground"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  )
}
