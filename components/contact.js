"use client"

import ScrollReveal from "@/components/scroll-reveal"

export default function ContactSection() {
  return (
    <section id="contact" className="relative flex items-center justify-center max-w-7xl mx-auto px-6 lg:px-8 py-5 lg:py-20">
      <ScrollReveal>
        <div className="grid lg:grid-cols-2 gap-16 items-center text-center lg:text-left">
          {/* Left column - social icons */}
          <div className="flex justify-center lg:justify-end gap-10">
            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform duration-300 hover:scale-110"
            >
              <img
                src="/icons/facebook.webp"
                alt="Facebook"
                className="w-20 h-20 object-contain hover:opacity-80"
              />
            </a>

            {/* Telegram */}
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform duration-300 hover:scale-110"
            >
              <img
                src="/icons/telegram.webp"
                alt="Telegram"
                className="w-20 h-20 object-contain hover:opacity-80"
              />
            </a>
          </div>

          {/* Right column - text below or beside */}
          <div className="flex flex-col items-center lg:items-start gap-4 text-primary=foreground">
            <h1 className="text-3xl font-bold">Connect With Us</h1>
            <p className="text-lg max-w-md">
              Stay in touch through our social channels for updates, community discussions, 
              and support. We’re happy to hear from you anytime!
            </p>
            <button className="mt-4 px-6 py-3 bg-primary text-secondary font-semibold rounded-full hover:bg-gray-200 transition">
              Contact Now
            </button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
