import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import localFont from "next/font/local"

const inter = localFont({
  src: "../public/fonts/Inter_24pt-Light.ttf",
  weight: "300",
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Chaitanya Robotics",
  applicationName: "Chaitanya Robotics",
  description:
    "Memory and context infrastructure for humanoid robots. SMRITI keeps the episode, the place, and the outcome so the next body can continue.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/mark-64.png", sizes: "64x64", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Chaitanya Robotics",
    siteName: "Chaitanya Robotics",
    description:
      "Memory and context infrastructure for humanoid robots. SMRITI keeps the episode, the place, and the outcome so the next body can continue.",
    images: [{ url: "/icon-512.png", width: 512, height: 512, alt: "Chaitanya Robotics" }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans font-light antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  )
}
