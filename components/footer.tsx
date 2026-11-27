"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"

const productLinks = [
  { label: "Memory Architecture", href: "/#features" },
  { label: "API", href: "/#api" },
  { label: "Network", href: "/#solutions" },
  { label: "Research", href: "/research" },
]

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Demo", href: "/demo" },
  { label: "Contact", href: "mailto:hello@statelayer.ai" },
]

const resourceLinks = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "API Docs", href: "/dashboard/api-docs" },
  { label: "Login", href: "/login" },
  { label: "Get early access", href: "/signup" },
]

const legalLinks = [
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
]

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/statelayer" },
  { label: "X", href: "https://x.com/statelayer" },
  { label: "GitHub", href: "https://github.com/statelayer" },
]

function MemoryMesh() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35]"
      viewBox="0 0 800 280"
      fill="none"
      aria-hidden
    >
      {[
        [80, 60],
        [200, 40],
        [340, 70],
        [480, 35],
        [620, 55],
        [720, 90],
        [120, 160],
        [280, 180],
        [420, 150],
        [560, 190],
        [680, 170],
        [160, 240],
        [380, 230],
        [540, 250],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="2.5" fill="#2c2a26" opacity="0.25" />
          {i < 13 && (
            <line
              x1={x}
              y1={y}
              x2={[200, 340, 480, 620, 720, 120, 280, 420, 560, 680, 160, 380, 540][i]}
              y2={[40, 70, 35, 55, 90, 160, 180, 150, 190, 170, 240, 230, 250][i]}
              stroke="#2c2a26"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          )}
        </g>
      ))}
    </svg>
  )
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative w-full bg-[var(--cream)] text-[var(--ink)] border-t border-[var(--line)]">
      {/* Closing CTA */}
      <div className="relative overflow-hidden border-b border-[var(--line)]">
        <MemoryMesh />
        <div className="relative mx-auto max-w-6xl px-6 py-16 md:px-12 md:py-24">
          <motion.div
            className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="max-w-xl space-y-4">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-faint)]">
                Ready when your agents are
              </p>
              <h2 className="text-3xl md:text-5xl lg:text-[52px] font-light tracking-tight leading-[1.08] text-[var(--ink)]">
                Give every agent
                <br />
                a memory that lasts.
              </h2>
              <p className="text-sm md:text-base text-[var(--ink-muted)] font-light max-w-md leading-relaxed">
                Persistent, encrypted state for Digital Twins — book a call or start building with
                StateLayer today.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="mailto:hello@statelayer.ai"
                className="group inline-flex items-center justify-center gap-2 border border-[var(--ink)]/80 bg-[var(--ink)] px-6 py-3 text-sm text-[var(--cream)] transition-opacity hover:opacity-90"
              >
                Book a call
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center border border-[var(--line-strong)] bg-[var(--cream-soft)] px-6 py-3 text-sm text-[var(--ink)] transition-colors hover:bg-[var(--cream-deep)]"
              >
                Get early access
              </Link>
            </div>
          </motion.div>

          {/* Giant soft wordmark */}
          <motion.p
            className="mt-16 md:mt-20 select-none text-[18vw] md:text-[12vw] font-light leading-none tracking-tighter text-[var(--ink)]/[0.04] text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            StateLayer
          </motion.p>
        </div>
      </div>

      {/* Link grid */}
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-12 md:py-16 bg-[var(--cream-soft)]/50">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12 md:gap-8">
          <div className="col-span-2 md:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block text-xl font-light tracking-tight text-[var(--ink)]"
            >
              StateLayer
            </Link>
            <p className="max-w-xs text-sm text-[var(--ink-muted)] font-light leading-relaxed">
              The AI Memory OS. Persistent, encrypted, evolving state for every agent — the living
              layer behind Digital Twins.
            </p>
            <a
              href="mailto:hello@statelayer.ai"
              className="inline-flex text-sm text-[var(--ink)] underline-offset-4 hover:underline"
            >
              hello@statelayer.ai
            </a>
            <p className="text-xs text-[var(--ink-faint)] leading-relaxed">
              #15-7015 Tranmere Dr
              <br />
              Mississauga, ON L5S 1T7
            </p>
          </div>

          <FooterColumn title="Product" links={productLinks} />
          <FooterColumn title="Company" links={companyLinks} />
          <FooterColumn title="Resources" links={resourceLinks} />

          <div className="col-span-2 md:col-span-2">
            <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[var(--ink-faint)]">
              Social
            </p>
            <ul className="space-y-2.5">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--line)] bg-[var(--cream)]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-6 text-xs text-[var(--ink-faint)] md:flex-row md:items-center md:px-12">
          <span>&copy; {year} StateLayer. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-[var(--ink)]"
              >
                {link.label}
              </Link>
            ))}
            <span className="hidden sm:inline text-[var(--line-strong)]">·</span>
            <span className="text-[var(--ink-muted)]">AI Memory OS</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { label: string; href: string }[]
}) {
  return (
    <div className="col-span-1 md:col-span-2">
      <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[var(--ink-faint)]">
        {title}
      </p>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            {link.href.startsWith("mailto:") ? (
              <a
                href={link.href}
                className="text-sm text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                {link.label}
              </a>
            ) : (
              <Link
                href={link.href}
                className="text-sm text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
