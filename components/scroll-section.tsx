"use client"

import type React from "react"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useSpring } from "framer-motion"

const sections = [
  {
    id: "perception",
    label: "01",
    title: "Multi-Modal Perception",
    description:
      "Raw, unstructured streams transformed into structured intelligence. Text, code, and visual data pass through triple-analysis pipelines.",
    stats: [
      { label: "Input Types", value: "3" },
      { label: "Processing", value: "OCR · VLM · OD" },
    ],
  },
  {
    id: "hippocampus",
    label: "02",
    title: "The Hippocampus",
    description:
      "Tri-brid encoding architecture. Vector embeds meaning, lexical indexes keywords, graph extracts relationships. Zero-trust encryption before storage.",
    stats: [
      { label: "Encoding Layers", value: "3" },
      { label: "Encryption", value: "AES-256" },
    ],
  },
  {
    id: "cortex",
    label: "03",
    title: "Weighted Ensemble",
    description:
      "Standard RAG fails at 67% accuracy. StateLayer combines vector similarity, BM25 keywords, and graph centrality into a single cognitive query.",
    stats: [
      { label: "Accuracy", value: "98.4%" },
      { label: "Latency", value: "<60ms" },
    ],
  },
  {
    id: "evolution",
    label: "04",
    title: "Evolution Engine",
    description:
      "Asynchronous memory grooming. Auto-linking discovers connections, clustering synthesizes concepts, consolidation reinforces, decay archives.",
    stats: [
      { label: "Processes", value: "4" },
      { label: "Mode", value: "Async" },
    ],
  },
  {
    id: "vault",
    label: "05",
    title: "Sovereign Vault",
    description:
      "Built for the paranoid enterprise. Application-layer encryption, mTLS transport, RBAC access control, and immutable audit logs.",
    stats: [
      { label: "Compliance", value: "SOC2 · HIPAA" },
      { label: "Audit", value: "Immutable" },
    ],
  },
]

function PerceptionVisual({ isActive }: { isActive: boolean }) {
  const streams = [
    { label: "TEXT", delay: 0 },
    { label: "CODE", delay: 0.1 },
    { label: "IMAGE", delay: 0.2 },
  ]

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative w-[500px] h-[320px]">
        {/* Input streams */}
        {streams.map((stream, i) => (
          <motion.div
            key={stream.label}
            className="absolute left-0"
            style={{ top: `${20 + i * 30}%` }}
            initial={{ opacity: 0, x: -40 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ delay: stream.delay, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="flex items-center gap-4">
              <div className="w-16 text-right">
                <span className="text-[11px] tracking-[0.15em] text-white/30 font-mono">{stream.label}</span>
              </div>
              <div className="relative">
                <motion.div
                  className="w-[120px] h-[1px] bg-gradient-to-r from-white/30 via-white/10 to-transparent"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ delay: stream.delay + 0.2, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                />
                {/* Moving particle */}
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/60"
                  initial={{ left: 0, opacity: 0 }}
                  animate={
                    isActive
                      ? {
                          left: [0, 120],
                          opacity: [0, 1, 1, 0],
                        }
                      : { opacity: 0 }
                  }
                  transition={{
                    delay: stream.delay + 0.5,
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatDelay: 2,
                    ease: "linear",
                  }}
                />
              </div>
            </div>
          </motion.div>
        ))}

        {/* Central processor */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {/* Outer glow */}
          <div className="absolute -inset-16 rounded-full bg-white/[0.01] blur-2xl" />

          {/* Rotating outer ring */}
          <motion.div
            className="absolute -inset-12 rounded-full"
            style={{ border: "1px solid rgba(255,255,255,0.04)" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-white/20" />
          </motion.div>

          {/* Inner ring */}
          <motion.div
            className="absolute -inset-6 rounded-full"
            style={{ border: "1px solid rgba(255,255,255,0.06)" }}
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          />

          {/* Core processor */}
          <div className="relative w-28 h-28 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.03] to-transparent backdrop-blur-sm">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-1.5">
                {Array.from({ length: 9 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-5 h-5 rounded-md bg-white/[0.06] border border-white/[0.04]"
                    animate={
                      isActive
                        ? {
                            opacity: [0.3, 0.8, 0.3],
                            scale: [1, 1.05, 1],
                          }
                        : { opacity: 0.3 }
                    }
                    transition={{
                      duration: 2.5,
                      delay: i * 0.15,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Output */}
        <motion.div
          className="absolute right-0 top-1/2 -translate-y-1/2"
          initial={{ opacity: 0, x: 40 }}
          animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ delay: 0.5, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <motion.div
                className="w-[100px] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-white/30"
                initial={{ scaleX: 0, originX: 1 }}
                animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ delay: 0.6, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              />
            </div>
            <div className="px-4 py-2 rounded-lg border border-white/[0.08] bg-white/[0.02]">
              <span className="text-[10px] tracking-[0.2em] text-white/50 font-mono">STRUCTURED</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function HippocampusVisual({ isActive }: { isActive: boolean }) {
  const layers = [
    { label: "VECTOR", desc: "Semantic embedding", icon: "◈" },
    { label: "LEXICAL", desc: "Keyword indexing", icon: "▤" },
    { label: "GRAPH", desc: "Relation mapping", icon: "◇" },
  ]

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="flex flex-col items-center justify-center gap-3 w-[360px]">
        {layers.map((layer, i) => (
          <motion.div
            key={layer.label}
            initial={{ opacity: 0, y: 20, x: -20 }}
            animate={isActive ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y: 20, x: -20 }}
            transition={{ delay: i * 0.12, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="relative group">
              {/* Card */}
              <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.02] to-transparent p-5">
                {/* Scan line effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent"
                  initial={{ x: "-100%" }}
                  animate={isActive ? { x: "200%" } : { x: "-100%" }}
                  transition={{
                    delay: i * 0.2 + 0.5,
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatDelay: 3,
                    ease: "linear",
                  }}
                />

                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center">
                      <motion.span
                        className="text-lg text-white/40"
                        animate={isActive ? { opacity: [0.3, 0.6, 0.3] } : { opacity: 0.3 }}
                        transition={{ duration: 3, delay: i * 0.3, repeat: Number.POSITIVE_INFINITY }}
                      >
                        {layer.icon}
                      </motion.span>
                    </div>
                    <div>
                      <h4 className="text-[13px] font-medium text-white/80 tracking-wide">{layer.label}</h4>
                      <p className="text-[11px] text-white/30 mt-0.5">{layer.desc}</p>
                    </div>
                  </div>

                  <motion.div
                    className="flex items-center gap-1"
                    animate={isActive ? { opacity: [0.2, 0.6, 0.2] } : { opacity: 0.2 }}
                    transition={{ duration: 2, delay: i * 0.2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    {[0, 1, 2].map((j) => (
                      <div key={j} className="w-1 h-1 rounded-full bg-white/40" />
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Encryption badge */}
        <motion.div
          className="flex items-center justify-center gap-3 mt-4"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-white/10" />
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.06] bg-white/[0.01]">
            <div className="w-1 h-1 rounded-full bg-emerald-500/60" />
            <span className="text-[9px] tracking-[0.25em] text-white/40 font-mono">ENCRYPTED</span>
          </div>
          <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-white/10" />
        </motion.div>
      </div>
    </div>
  )
}

function CortexVisual({ isActive }: { isActive: boolean }) {
  const weights = [
    { label: "VECTOR", value: 40 },
    { label: "BM25", value: 40 },
    { label: "GRAPH", value: 20 },
  ]

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="text-center">
        {/* Main accuracy metric */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="relative inline-block">
            {/* Glow effect */}
            <div className="absolute -inset-8 bg-white/[0.02] rounded-full blur-2xl" />

            <div className="relative">
              <motion.span
                className="text-7xl font-extralight text-white tracking-tighter"
                style={{ fontFeatureSettings: '"tnum"' }}
                animate={isActive ? { opacity: [0.8, 1, 0.8] } : { opacity: 0.8 }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                98.4
              </motion.span>
              <span className="text-3xl font-extralight text-white/30 ml-0.5">%</span>
            </div>
          </div>
          <p className="text-[10px] tracking-[0.35em] text-white/25 mt-3 font-mono">RETRIEVAL ACCURACY</p>
        </motion.div>

        {/* Weight distribution */}
        <motion.div
          className="flex items-end justify-center gap-4 mt-14 h-28"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {weights.map((w, i) => (
            <motion.div
              key={w.label}
              className="flex flex-col items-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: i * 0.1 + 0.3, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="relative w-16 h-24 rounded-lg border border-white/[0.06] bg-white/[0.01] overflow-hidden">
                <motion.div
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white/15 via-white/10 to-white/[0.02]"
                  initial={{ height: 0 }}
                  animate={isActive ? { height: `${w.value}%` } : { height: 0 }}
                  transition={{ delay: i * 0.15 + 0.5, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-light text-white/70 font-mono">{w.value}</span>
                </div>
              </div>
              <span className="text-[9px] tracking-[0.2em] text-white/25 font-mono">{w.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Latency badge */}
        <motion.div
          className="mt-10 inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/[0.06] bg-white/[0.01]"
          initial={{ opacity: 0, y: 10 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <div className="flex items-center gap-1.5">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-emerald-500/70"
              animate={isActive ? { scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] } : {}}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            />
            <span className="text-sm font-light text-white/70 font-mono">{"<"}60ms</span>
          </div>
          <div className="w-[1px] h-3 bg-white/10" />
          <span className="text-[10px] text-white/30 tracking-wide">latency</span>
        </motion.div>
      </div>
    </div>
  )
}

function EvolutionVisual({ isActive }: { isActive: boolean }) {
  const nodes = [
    { x: 50, y: 15, size: 6 },
    { x: 25, y: 35, size: 8 },
    { x: 75, y: 35, size: 8 },
    { x: 15, y: 60, size: 6 },
    { x: 40, y: 55, size: 10 },
    { x: 60, y: 55, size: 10 },
    { x: 85, y: 60, size: 6 },
    { x: 50, y: 50, size: 14 },
    { x: 30, y: 80, size: 6 },
    { x: 70, y: 80, size: 6 },
  ]

  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [1, 7],
    [2, 5],
    [2, 6],
    [2, 7],
    [4, 7],
    [5, 7],
    [4, 8],
    [5, 9],
    [7, 8],
    [7, 9],
  ]

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative">
        <svg width="360" height="320" viewBox="0 0 100 100" className="overflow-visible">
          {/* Edges with gradient */}
          {edges.map(([from, to], i) => (
            <motion.line
              key={i}
              x1={nodes[from].x}
              y1={nodes[from].y}
              x2={nodes[to].x}
              y2={nodes[to].y}
              stroke="url(#edgeGradient)"
              strokeWidth={0.3}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isActive ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ delay: i * 0.03 + 0.2, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            />
          ))}

          <defs>
            <linearGradient id="edgeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="white" stopOpacity="0.15" />
              <stop offset="100%" stopColor="white" stopOpacity="0.05" />
            </linearGradient>
            <radialGradient id="nodeGradient">
              <stop offset="0%" stopColor="white" stopOpacity="0.1" />
              <stop offset="100%" stopColor="white" stopOpacity="0.02" />
            </radialGradient>
          </defs>

          {/* Nodes */}
          {nodes.map((node, i) => (
            <motion.g key={i}>
              {/* Outer ring */}
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.size / 2 + 2}
                fill="none"
                stroke="white"
                strokeOpacity={0.06}
                strokeWidth={0.3}
                initial={{ scale: 0 }}
                animate={isActive ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: i * 0.04 + 0.3, duration: 0.4 }}
              />

              {/* Node fill */}
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.size / 2}
                fill="url(#nodeGradient)"
                stroke="white"
                strokeOpacity={0.1}
                strokeWidth={0.3}
                initial={{ scale: 0, opacity: 0 }}
                animate={isActive ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ delay: i * 0.04 + 0.3, duration: 0.4 }}
              />

              {/* Center dot */}
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={0.8}
                fill="white"
                initial={{ opacity: 0 }}
                animate={isActive ? { opacity: [0.3, 0.8, 0.3] } : { opacity: 0 }}
                transition={{
                  delay: i * 0.05,
                  duration: 2.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
            </motion.g>
          ))}

          {/* Center node pulse */}
          <motion.circle
            cx={nodes[7].x}
            cy={nodes[7].y}
            r={nodes[7].size / 2}
            fill="none"
            stroke="white"
            strokeWidth={0.3}
            initial={{ opacity: 0 }}
            animate={isActive ? { r: [7, 14], opacity: [0.2, 0] } : { opacity: 0 }}
            transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, ease: "easeOut" }}
          />
        </svg>

        {/* Process labels */}
        <motion.div
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-8"
          initial={{ opacity: 0, y: 10 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          {["LINK", "CLUSTER", "CONSOLIDATE", "DECAY"].map((label, i) => (
            <motion.div
              key={label}
              className="text-center"
              animate={isActive ? { opacity: [0.3, 0.6, 0.3] } : { opacity: 0.3 }}
              transition={{ duration: 3, delay: i * 0.4, repeat: Number.POSITIVE_INFINITY }}
            >
              <span className="text-[8px] tracking-[0.25em] text-white/30 font-mono">{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

function VaultVisual({ isActive }: { isActive: boolean }) {
  const layers = ["APPLICATION", "TRANSPORT", "ACCESS", "AUDIT"]

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative">
        {/* Concentric security rings */}
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: 220 - i * 45,
              height: 220 - i * 45,
              border: "1px solid rgba(255,255,255,0.04)",
            }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isActive ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Ring rotation indicator */}
            <motion.div
              className="absolute w-1 h-1 rounded-full bg-white/20"
              style={{ top: -2, left: "50%", marginLeft: -2 }}
              animate={isActive ? { rotate: 360 } : {}}
              transition={{
                duration: 20 + i * 5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />
          </motion.div>
        ))}

        {/* Center lock */}
        <motion.div
          className="relative w-[220px] h-[220px] flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="text-center">
            <motion.div
              className="w-14 h-14 mx-auto rounded-xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-transparent flex items-center justify-center"
              animate={isActive ? { scale: [1, 1.03, 1] } : {}}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                className="text-white/50"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </motion.div>
            <p className="text-[9px] tracking-[0.35em] text-white/25 mt-4 font-mono">ZERO-TRUST</p>
          </div>
        </motion.div>

        {/* Layer labels */}
        <motion.div
          className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex gap-6"
          initial={{ opacity: 0, y: 10 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          {layers.map((layer, i) => (
            <motion.div
              key={layer}
              className="text-center"
              initial={{ opacity: 0 }}
              animate={isActive ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: i * 0.1 + 0.7 }}
            >
              <span className="text-[8px] tracking-[0.2em] text-white/25 font-mono">{layer}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

const visualComponents: Record<string, React.FC<{ isActive: boolean }>> = {
  perception: PerceptionVisual,
  hippocampus: HippocampusVisual,
  cortex: CortexVisual,
  evolution: EvolutionVisual,
  vault: VaultVisual,
}

export function ScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  })

  useEffect(() => {
    return smoothProgress.on("change", (latest) => {
      const index = Math.min(Math.floor(latest * sections.length), sections.length - 1)
      setActiveIndex(index)
    })
  }, [smoothProgress])

  return (
    <div ref={containerRef} className="relative bg-black" style={{ height: `${sections.length * 100}vh` }}>
      <div className="fixed left-10 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3">
        {sections.map((section, i) => (
          <motion.div key={i} className="flex items-center gap-3 group cursor-pointer">
            <motion.div
              className="w-[2px] h-8 rounded-full transition-colors duration-300"
              style={{
                backgroundColor: activeIndex === i ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.08)",
              }}
            />
            <motion.span
              className="text-[10px] tracking-[0.15em] font-mono transition-all duration-300"
              style={{
                color: activeIndex === i ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0)",
                transform: activeIndex === i ? "translateX(0)" : "translateX(-8px)",
              }}
            >
              {section.label}
            </motion.span>
          </motion.div>
        ))}
      </div>

      {/* Sticky container */}
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        {/* Left text content */}
        <div className="relative w-1/2 h-full flex justify-end items-center pr-12">
          <div className="relative w-full max-w-md">
            {sections.map((section, i) => (
              <motion.div
                key={section.id}
                className="absolute top-1/2 -translate-y-1/2 right-0 text-right"
                initial={false}
                animate={{
                  opacity: activeIndex === i ? 1 : 0,
                  y: activeIndex === i ? "-50%" : "-40%",
                  filter: activeIndex === i ? "blur(0px)" : "blur(4px)",
                  pointerEvents: activeIndex === i ? "auto" : "none",
                }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {/* Section number */}
                <span className="text-[11px] tracking-[0.4em] text-white/20 font-mono">{section.label}</span>

                {/* Title */}
                <h2 className="text-4xl lg:text-[2.75rem] font-light text-white/90 mt-5 tracking-tight leading-[1.15]">
                  {section.title}
                </h2>

                {/* Description */}
                <p className="text-[15px] lg:text-base text-white/35 mt-5 leading-[1.7]">
                  {section.description}
                </p>

                {/* Stats */}
                <div className="flex justify-end gap-12 mt-10">
                  {section.stats.map((stat) => (
                    <div key={stat.label}>
                      <span className="text-[10px] tracking-[0.25em] text-white/15 font-mono block">
                        {stat.label.toUpperCase()}
                      </span>
                      <span className="text-sm text-white/50 mt-2 block font-light">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="w-[1px] h-3/5 bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />

        {/* Right visualization */}
        <div className="relative w-1/2 h-full flex items-center pl-12">
          <div className="relative w-full h-full">
            {sections.map((section, i) => {
              const Visual = visualComponents[section.id]
              return (
                <motion.div
                  key={section.id}
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    opacity: activeIndex === i ? 1 : 0,
                    scale: activeIndex === i ? 1 : 0.95,
                  }}
                  transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <Visual isActive={activeIndex === i} />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

