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
    <section className="relative w-full bg-white pt-32 md:pt-48 pb-12 overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-6 md:px-12">
        <div className="flex flex-col items-center text-center space-y-12">
          <h3 className="text-4xl md:text-6xl lg:text-[72px] font-medium tracking-tight text-gray-400 leading-[1.1] max-w-5xl mx-auto">
            Work seamlessly with a creative team that's built to match your pace and <span className="text-gray-900">exceed your expectations.</span>
          </h3>

          <div className="flex flex-col items-center gap-4">
            <a 
              href="mailto:hello@statelayer.ai" 
              className="group relative flex items-center gap-3 bg-[#1a1a1a] rounded-full pl-1.5 pr-6 py-1.5 transition-transform hover:scale-105"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10">
                <img 
                  src="https://avatar.vercel.sh/statelayer" 
                  alt="Founder" 
                  className="w-full h-full object-cover grayscale"
                />
              </div>
              <div className="flex flex-col items-start leading-tight">
                <span className="text-white text-sm font-medium flex items-center gap-1">
                  Book a Call <span className="text-gray-400 group-hover:translate-x-0.5 transition-transform">→</span>
                </span>
                <span className="text-gray-500 text-[10px]">Let's talk about your project</span>
              </div>
            </a>
          </div>
        </div>

        <div className="relative mt-32 md:mt-48 select-none pointer-events-none">
          <h2 className="text-[20vw] md:text-[22vw] font-bold tracking-tighter text-center leading-none bg-gradient-to-b from-gray-200 to-white bg-clip-text text-transparent">
            StateLayer
          </h2>
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-gray-400 font-normal">
          <span>&copy; {year} STATELAYER. All rights reserved.</span>
          <div className="flex items-center gap-8 text-gray-900">
            <a href="/terms" className="hover:opacity-60 transition-opacity">Terms of Service</a>
            <a href="/privacy" className="hover:opacity-60 transition-opacity">Privacy Policy</a>
            <a href="/cookies" className="hover:opacity-60 transition-opacity">Cookie Policy</a>
          </div>
        </div>
      </div>
    </section>
  );
}

