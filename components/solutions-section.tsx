"use client"

import { motion } from "framer-motion"

const nodes = [
  { id: "core", label: "StateLayer", x: 50, y: 50, size: "hub" },
  { id: "agents", label: "Agents", x: 22, y: 28, kind: "leaf" },
  { id: "twins", label: "Digital Twins", x: 78, y: 26, kind: "leaf" },
  { id: "vault", label: "Vault", x: 18, y: 68, kind: "leaf" },
  { id: "graph", label: "Memory Graph", x: 82, y: 70, kind: "leaf" },
  { id: "api", label: "API", x: 50, y: 18, kind: "leaf" },
  { id: "rag", label: "Retrieval", x: 50, y: 82, kind: "leaf" },
]

const edges: [string, string][] = [
  ["core", "agents"],
  ["core", "twins"],
  ["core", "vault"],
  ["core", "graph"],
  ["core", "api"],
  ["core", "rag"],
  ["agents", "api"],
  ["twins", "graph"],
  ["vault", "rag"],
]

export function SolutionsSection() {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))

  return (
    <section
      id="solutions"
      className="relative w-full bg-[var(--cream)] py-24 md:py-32 border-t border-[var(--line)] scroll-mt-20"
    >
      <div className="mx-auto max-w-5xl px-4 md:px-8 text-center mb-12 md:mb-16">
        <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-faint)]">
          Living memory network
        </p>
        <h3 className="mt-3 text-3xl md:text-4xl font-light text-[var(--ink)] tracking-tight">
          One layer. Every agent remembers.
        </h3>
        <p className="mt-3 max-w-2xl text-sm md:text-base text-[var(--ink-muted)] mx-auto font-light leading-relaxed">
          StateLayer sits at the center of your stack — connecting agents, twins, vaults,
          and retrieval into a single evolving memory graph.
        </p>
      </div>

      <div className="relative mx-auto max-w-4xl px-4 md:px-8">
        <div className="relative aspect-[16/10] w-full border border-[var(--line)] bg-[var(--cream-soft)] overflow-hidden">
          {/* soft atmosphere */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 50% at 50% 50%, rgba(44,42,38,0.04), transparent 70%)",
            }}
          />

          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid meet"
          >
            {edges.map(([a, b], i) => {
              const from = byId[a]
              const to = byId[b]
              return (
                <motion.line
                  key={`${a}-${b}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="rgba(44,42,38,0.12)"
                  strokeWidth="0.35"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.05 }}
                />
              )
            })}

            {/* soft pulse rings on hub */}
            <motion.circle
              cx={50}
              cy={50}
              r={8}
              fill="none"
              stroke="rgba(44,42,38,0.08)"
              strokeWidth="0.3"
              animate={{ r: [7, 11, 7], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>

          {nodes.map((node, i) => (
            <motion.div
              key={node.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.15 + i * 0.05 }}
            >
              <div
                className={
                  node.kind === "hub"
                    ? "h-14 w-14 md:h-16 md:w-16 border border-[var(--ink)]/25 bg-[var(--cream)] flex items-center justify-center shadow-[0_8px_30px_rgba(44,42,38,0.06)]"
                    : "h-9 w-9 md:h-10 md:w-10 border border-[var(--line-strong)] bg-[var(--cream-soft)] flex items-center justify-center"
                }
              >
                {node.kind === "hub" ? (
                  <span className="text-[9px] md:text-[10px] tracking-tight text-[var(--ink)] font-medium">
                    SL
                  </span>
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink)]/40" />
                )}
              </div>
              <span
                className={
                  node.kind === "hub"
                    ? "text-[10px] md:text-xs text-[var(--ink)] tracking-wide whitespace-nowrap"
                    : "text-[9px] md:text-[10px] text-[var(--ink-muted)] tracking-wide whitespace-nowrap"
                }
              >
                {node.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
