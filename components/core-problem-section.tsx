"use client"

import { motion } from "framer-motion"
import { X, Check, Brain, Database, Shield, FileText, Clock } from "lucide-react"

const statelessFeatures = [
  { icon: Clock, label: "Session-based", sub: "Ephemeral memory" },
  { icon: FileText, label: "Limited Context", sub: "128k tokens max" },
  { icon: Brain, label: "Static Learning", sub: "Pre-trained only" },
  { icon: Database, label: "Unstructured", sub: "Text chunks scattered" },
  { icon: Shield, label: "Implicit Trust", sub: "Cloud dependent" },
]

const statefulFeatures = [
  { icon: Clock, label: "Infinite Memory", sub: "Persistent storage" },
  { icon: FileText, label: "Unlimited Context", sub: "Dynamic retrieval" },
  { icon: Brain, label: "Dynamic Learning", sub: "Real-time evolution" },
  { icon: Database, label: "Knowledge Graph", sub: "Structured & connected" },
  { icon: Shield, label: "Zero-Trust", sub: "Sovereign vault" },
]

export function CoreProblemSection() {
  return (
    <section className="relative w-full bg-[var(--cream)] py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl px-4 md:px-8">
        <div className="text-center space-y-5 mb-16 md:mb-20">
          <motion.p
            className="text-[10px] tracking-[0.28em] text-[var(--ink-faint)] uppercase"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            The Core Problem
          </motion.p>
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-[var(--ink)] max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            The Amnesia of Modern AI
          </motion.h2>
          <motion.p
            className="mx-auto max-w-2xl text-sm md:text-base text-[var(--ink-muted)] leading-relaxed font-light"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Current AI architectures suffer from a catastrophic lack of continuity.
            StateLayer provides the stateful future, transforming amnesic processors
            into true digital intelligences.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {/* Stateless — soft muted card */}
          <motion.div
            className="relative border border-[var(--line)] bg-[var(--cream-soft)] overflow-hidden"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="border-b border-[var(--line)] p-6 md:p-8">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 border border-[var(--line-strong)] bg-[var(--cream-deep)] flex items-center justify-center">
                  <X className="w-4 h-4 text-[var(--ink-muted)]" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="text-lg font-light text-[var(--ink)] tracking-tight">
                    Stateless AI
                  </h3>
                  <p className="text-xs text-[var(--ink-faint)] mt-0.5">
                    Current generation limitations
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8 space-y-3">
              {statelessFeatures.map((feature, i) => (
                <motion.div
                  key={feature.label}
                  className="flex items-start gap-4 p-3 transition-colors hover:bg-[var(--cream-deep)]/60"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                >
                  <div className="w-9 h-9 border border-[var(--line)] bg-[var(--cream)] flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-4 h-4 text-[var(--ink-faint)]" strokeWidth={1.5} />
                  </div>
                  <div className="pt-0.5">
                    <p className="text-sm text-[var(--ink-muted)] font-light">{feature.label}</p>
                    <p className="text-[11px] text-[var(--ink-faint)] mt-0.5">{feature.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stateful — same cream family, subtle emphasis via border */}
          <motion.div
            className="relative border border-[var(--line-strong)] bg-[var(--cream-soft)] overflow-hidden shadow-[0_1px_0_rgba(44,42,38,0.04)]"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="border-b border-[var(--line)] p-6 md:p-8 bg-[var(--cream-deep)]/40">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 border border-[var(--ink)]/20 bg-[var(--cream-soft)] flex items-center justify-center">
                  <Check className="w-4 h-4 text-[var(--ink)]" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="text-lg font-light text-[var(--ink)] tracking-tight">
                    Stateful AI
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    StateLayer architecture
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8 space-y-3">
              {statefulFeatures.map((feature, i) => (
                <motion.div
                  key={feature.label}
                  className="flex items-start gap-4 p-3 transition-colors hover:bg-[var(--cream-deep)]/50"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.06 + 0.1 }}
                >
                  <div className="w-9 h-9 border border-[var(--line-strong)] bg-[var(--cream)] flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-4 h-4 text-[var(--ink)]" strokeWidth={1.5} />
                  </div>
                  <div className="pt-0.5">
                    <p className="text-sm text-[var(--ink)] font-light">{feature.label}</p>
                    <p className="text-[11px] text-[var(--ink-muted)] mt-0.5">{feature.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.p
          className="text-center text-xs text-[var(--ink-faint)] mt-12 md:mt-16 tracking-wide"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
        >
          The transformation from stateless to stateful intelligence
        </motion.p>
      </div>
    </section>
  )
}
