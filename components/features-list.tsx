"use client"

import { CheckIcon } from "@radix-ui/react-icons"

const DigitalTwinVisual = () => (
  <svg viewBox="0 0 100 100" className="h-32 w-32 text-gray-900/40" fill="none">
    <circle cx="50" cy="50" r="4" fill="currentColor" fillOpacity="0.5" />
    <path
      d="M50 50 L30 35 M50 50 L70 35 M50 50 L30 65 M50 50 L70 65 M50 50 L25 50 M50 50 L75 50"
      stroke="currentColor"
      strokeWidth="0.75"
      strokeOpacity="0.4"
    />
    <circle cx="30" cy="35" r="3" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
    <circle cx="70" cy="35" r="3" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
    <circle cx="30" cy="65" r="3" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
    <circle cx="70" cy="65" r="3" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
    <circle cx="25" cy="50" r="3" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
    <circle cx="75" cy="50" r="3" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
  </svg>
)

const AgenticCortexVisual = () => (
  <svg viewBox="0 0 100 100" className="h-32 w-32 text-gray-900/40" fill="currentColor" fillOpacity="0.4">
    {[...Array(5)].map((_, i) => (
      <circle key={`l1-${i}`} cx="20" cy={20 + i * 15} r="2.5" />
    ))}
    {[...Array(4)].map((_, i) => (
      <circle key={`l2-${i}`} cx="50" cy={27.5 + i * 15} r="2.5" />
    ))}
    {[...Array(5)].map((_, i) => (
      <circle key={`l3-${i}`} cx="80" cy={20 + i * 15} r="2.5" />
    ))}
    <path
      d="M20 20 L50 27.5 M20 20 L50 42.5 M20 35 L50 27.5 M20 35 L50 42.5 M20 35 L50 57.5 M20 50 L50 42.5 M20 50 L50 57.5 M20 50 L50 72.5 M20 65 L50 57.5 M20 65 L50 72.5 M20 80 L50 72.5"
      stroke="currentColor"
      strokeWidth="0.5"
      strokeOpacity="0.4"
    />
    <path
      d="M50 27.5 L80 20 M50 27.5 L80 35 M50 42.5 L80 20 M50 42.5 L80 35 M50 42.5 L80 50 M50 57.5 L80 35 M50 57.5 L80 50 M50 57.5 L80 65 M50 72.5 L80 50 M50 72.5 L80 65 M50 72.5 L80 80"
      stroke="currentColor"
      strokeWidth="0.5"
      strokeOpacity="0.4"
    />
  </svg>
)

const SovereignVaultVisual = () => (
  <svg viewBox="0 0 100 100" className="h-32 w-32 text-gray-900/40" fill="none">
    <path
      d="M50 20 L80 35 V65 L50 80 L20 65 V35 Z"
      stroke="currentColor"
      strokeWidth="0.75"
      strokeOpacity="0.4"
    />
    <path
      d="M50 28 L72 40 V60 L50 72 L28 60 V40 Z"
      stroke="currentColor"
      strokeWidth="0.75"
      strokeOpacity="0.4"
    />
    <path
      d="M50 36 L65 45 V55 L50 64 L35 55 V45 Z"
      stroke="currentColor"
      strokeWidth="0.75"
      strokeOpacity="0.4"
    />
    <circle cx="50" cy="50" r="2.5" fill="currentColor" fillOpacity="0.5" />
  </svg>
)

const features = [
  {
    title: "Digital Twin Workspace",
    description: "Turn raw notes, emails, and documents into a living memory graph that thinks alongside your team.",
    visual: <DigitalTwinVisual />,
    points: [
      "Autonomous synthesis of meetings, docs, and chats",
      "Context-aware recall across years of decisions",
      "No manual tagging or folder management needed",
    ],
  },
  {
    title: "Agentic Cortex API",
    description: "Give every agent a high-throughput hippocampus with tri-brid retrieval built in.",
    visual: <AgenticCortexVisual />,
    points: [
      "Weighted Vector · BM25 · Graph ensemble",
      "Sub-60ms cognitive queries at production scale",
      "Drop-in state layer for any LLM stack",
    ],
  },
  {
    title: "Sovereign Knowledge Vault",
    description: "Zero-trust memory infrastructure designed for regulated enterprises.",
    visual: <SovereignVaultVisual />,
    points: [
      "App-layer AES-256 encryption before disk",
      "Immutable audit trails on every memory access",
      "Granular, tenant-level isolation by design",
    ],
  },
]

export function FeaturesList() {
  return (
    <section id="features" className="bg-[var(--cream)] text-[var(--ink)] py-32 md:py-40 border-t border-[var(--line)] scroll-mt-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16 md:mb-20 text-center space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-faint)]">
            Memory Architecture
          </p>
          <h2 className="text-3xl md:text-4xl font-light tracking-normal text-[var(--ink)] leading-[1.1]">
            A Living Cognitive System
          </h2>
          <p className="max-w-2xl mx-auto text-base md:text-lg text-[var(--ink-muted)] leading-relaxed font-light">
            StateLayer is not a static database. It is an active, evolving memory layer designed for the
            complex demands of modern AI agents.
          </p>
        </div>

        <div className="flex flex-col gap-16 md:gap-20">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className="flex flex-col md:flex-row items-start gap-8 md:gap-16 py-8 border-t border-[var(--line)]"
            >
              <div className="flex items-start gap-6 md:w-1/3 md:justify-center">
                <span className="text-xs text-[var(--ink-faint)] font-light mt-1">0{index + 1}</span>
                <div className="scale-90 md:scale-100 text-[var(--ink)]/40">{feature.visual}</div>
              </div>
              
              <div className="flex-1 space-y-6 md:pt-4">
                <div className="space-y-3">
                  <h3 className="text-xl md:text-2xl font-light tracking-normal text-[var(--ink)] leading-tight">
                    {feature.title}
                  </h3>
                  <p className="text-base md:text-lg text-[var(--ink-muted)] leading-relaxed max-w-lg font-light">
                    {feature.description}
                  </p>
                </div>
                
                <ul className="flex flex-col gap-3">
                  {feature.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 text-base text-[var(--ink-muted)] font-light"
                    >
                      <span className="flex size-5 items-center justify-center">
                        <CheckIcon className="w-4 h-4 text-[var(--ink-faint)]" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
