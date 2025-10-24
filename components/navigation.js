"use client"

import { useState, useEffect } from "react"

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <a href="/" className="text-xl font-semibold text-foreground">
              Table Pro Gear
            </a>
            {/* <div className="hidden md:flex items-center gap-6">
              <a href="#camera" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Section 1
              </a>
              <a href="#display" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Section 2
              </a>
              <a href="#performance" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Section 3
              </a>
              <a href="#specs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Section 4
              </a>
            </div> */}
          </div>
          <a href="#contact" className="px-5 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
            Contact
          </a>
        </div>
      </div>
    </nav>
  )
}
