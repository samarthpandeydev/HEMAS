"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const pillars = [
  {
    title: "Precision recall",
    body: "Tri-brid retrieval that surfaces the right memory — not the nearest neighbor.",
  },
  {
    title: "Sovereign by default",
    body: "Encryption before disk, tenant isolation, and audit trails built for regulated work.",
  },
  {
    title: "Built for agents",
    body: "A drop-in state layer so every Digital Twin keeps evolving context across sessions.",
  },
]

export function ThoughtfulToolsSection() {
  return (
    <section className="w-full bg-[var(--cream)] px-6 py-16 md:px-12 md:py-24 border-t border-[var(--line)]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="mb-14 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-[var(--ink)] leading-[1.15] max-w-4xl tracking-normal">
            Thoughtful systems deserve thoughtful tools.
            <br />
            <span className="text-[var(--ink-faint)]">
              At StateLayer, we empower AI to manage memory with precision and care,
              turning complexity into clarity between agents and their knowledge.
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 border-t border-[var(--line)] pt-10 md:grid-cols-3 md:gap-12">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              className="space-y-3"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--ink-faint)]">
                0{i + 1}
              </p>
              <h3 className="text-lg font-light text-[var(--ink)]">{pillar.title}</h3>
              <p className="text-sm text-[var(--ink-muted)] font-light leading-relaxed">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-14 md:mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link
            href="/research"
            className="group inline-flex items-center gap-2 text-sm text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            Explore frontier research
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
