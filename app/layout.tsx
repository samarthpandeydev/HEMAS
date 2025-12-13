import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { TopLogo } from "@/components/top-logo"
import { BottomNav } from "@/components/bottom-nav"

export const metadata: Metadata = {
  title: "HEMAS - AI Memory OS",
  description: "A living memory OS for Digital Twins. Persistent, encrypted, evolving state for every agent.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className="font-sans antialiased"
        suppressHydrationWarning
      >
        <TopLogo />
        <BottomNav />
        {children}
      </body>
    </html>
  )
}
