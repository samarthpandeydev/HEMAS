"use client"

import Link from "next/link"

const navItems = [
  { label: "Playbooks", href: "#" },
  { label: "Process", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Case Studies", href: "#" },
]

export function TopNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 bg-white/70 backdrop-blur-md border-b border-gray-100/50">
      {/* Logo */}
      <Link href="/" className="flex items-center">
        <span className="text-xl font-light tracking-tight text-gray-900">
          StateLayer
        </span>
      </Link>

      {/* Navigation */}
      <div className="flex items-center gap-6 md:gap-8">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
