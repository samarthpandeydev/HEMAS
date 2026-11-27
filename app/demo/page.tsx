"use client"

import { useEffect } from "react"

export default function DemoPage() {
  useEffect(() => {
    // Inject color-scheme meta tag for dark mode support
    const metaTag = document.createElement('meta')
    metaTag.name = 'color-scheme'
    metaTag.content = 'light dark'
    document.head.appendChild(metaTag)

    // Load Calendly widget
    const script = document.createElement("script")
    script.src = "https://assets.calendly.com/assets/external/widget.js"
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.head.removeChild(metaTag)
      document.body.removeChild(script)
    }
  }, [])

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-3xl px-4 py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Book a Demo</h1>
        <p className="text-lg text-white/60 mb-12">
          See StateLayer in action. Schedule a personalized demo with our team.
        </p>
        
        <div 
          className="calendly-inline-widget"
          data-url="https://calendly.com/samarthpan945/hackskool-clone?background_color=0a0a0a&text_color=ffffff&primary_color=ffffff&date_color=ffffff&button_color=ffffff&hide_event_type_details=1&hide_gdpr_banner=1"
          style={{ minWidth: '320px', height: '700px' }}
        />
      </div>
    </div>
  )
}
