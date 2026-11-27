"use client"

import { motion } from "framer-motion"

const codeSnippet = `from statelayer import StateLayerClient

client = StateLayerClient(api_key="sk_...")

# Add a complex memory
client.add(
    content="The client 'Acme Corp' is merging with 'Beta Ltd'. Risk level is High.",
    user_id="user_123",
    metadata={
        "source": "email",
        "timestamp": "2025-12-11T10:00:00Z",
        "tags": ["merger", "risk"]
    }
)

# Search with weighting
results = client.search(
    query="What are the risks with Acme?",
    user_id="user_123",
    weights={"vector": 0.4, "bm25": 0.4, "graph": 0.2},
    limit=5
)`

export function ApiShowcaseSection() {
  return (
    <section
      id="api"
      className="relative w-full bg-[var(--cream)] py-24 md:py-32 border-t border-[var(--line)] scroll-mt-20"
    >
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-faint)]">
            For builders
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-[36px] font-light tracking-normal text-[var(--ink)]">
            Developer-first API
          </h2>
          <p className="mx-auto max-w-2xl text-sm md:text-base text-[var(--ink-muted)] font-light leading-relaxed">
            A clean Python client to add, search, and weight memory inside any agentic workflow —
            vector, keyword, and graph in one call.
          </p>
        </div>

        <motion.div
          className="overflow-hidden border border-[var(--line-strong)] bg-[var(--cream-soft)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--cream-deep)]/50 px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--line-strong)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--line-strong)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--line-strong)]" />
            </div>
            <span className="text-[11px] text-[var(--ink-faint)] tracking-wide">api.py</span>
            <span className="text-[11px] text-[var(--ink-muted)] tracking-wide">StateLayer</span>
          </div>
          <pre className="overflow-x-auto p-4 md:p-7 text-[13px] md:text-sm leading-relaxed text-[var(--ink)]/80 font-mono bg-[var(--cream-soft)]">
            <code>{codeSnippet}</code>
          </pre>
        </motion.div>
      </div>
    </section>
  )
}
