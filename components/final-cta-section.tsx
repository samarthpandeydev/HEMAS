"use client"

import { useEffect, useState } from "react"

export function FinalCtaSection() {
  const year = new Date().getFullYear();
  const [svgContent, setSvgContent] = useState<string>("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const loadSVG = async () => {
      try {
        const svgFile = "/map.svg"
        const response = await fetch(svgFile)
        const svgText = await response.text()
        setSvgContent(svgText)
      } catch (error) {
        console.error("Failed to load SVG:", error)
      }
    }

    if (mounted) {
      loadSVG()
    }
  }, [mounted])

  useEffect(() => {
    if (svgContent) {
      const timer = setTimeout(() => {
        const rects = document.querySelectorAll("#map-svg rect")

        rects.forEach((rect, index) => {
          const duration = Math.random() * 1.5 + 0.5
          const delay = Math.random() * 1

          rect.setAttribute(
            "style",
            `
            animation: glimmer ${duration}s ease-in-out ${delay}s infinite alternate;
          `,
          )
        })

        const style = document.createElement("style")
        style.textContent = `
          @keyframes glimmer {
            0% { opacity: 1; }
            100% { opacity: 0.1; }
          }
        `
        document.head.appendChild(style)
      }, 100)

      return () => clearTimeout(timer)
    }
  }, [svgContent])

  return (
    <section className="relative w-full bg-black py-12 md:py-16 border-t border-white/5 overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40">
          <div className="absolute inset-0">
            {svgContent ? (
              <div
                id="map-svg"
                className="h-full w-full overflow-hidden"
                dangerouslySetInnerHTML={{ __html: svgContent }}
              />
            ) : (
              <div className="h-full w-full bg-gray-900 animate-pulse" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center gap-6 px-6 py-16 md:px-10 md:py-20 text-center">
            <p className="text-[11px] md:text-xs uppercase tracking-[0.3em] text-white/60">
              Global memory fabric
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <a href="/demo" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white text-black px-5 py-2 text-xs md:text-sm font-medium tracking-wide hover:bg-transparent hover:text-white transition-colors">
                Book a demo
              </a>
              <button className="inline-flex items-center justify-center rounded-full border border-white/15 bg-transparent text-xs md:text-sm font-medium text-white/80 px-5 py-2 hover:border-white/40 hover:text-white transition-colors">
                Talk to sales -&gt;
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-12 border-t border-white/10 pt-5 text-xs md:text-sm text-white/40 flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-3">
          <span className="text-center md:text-left">&copy; {year} HEMAS. All rights reserved.</span>
          <div className="flex items-center justify-center gap-4 text-[11px] md:text-xs">
            <a href="/privacy" className="text-white/55 hover:text-white transition-colors">Privacy</a>
            <a href="/terms" className="text-white/55 hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </section>
  );
}

