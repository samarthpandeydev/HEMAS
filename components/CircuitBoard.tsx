"use client"

import { Github, Slack, Hexagon, Cloud, Container, Code2 } from "lucide-react"

interface TechNodeProps {
  icon: React.ReactNode
  position: string
  size?: "sm" | "md" | "lg" | "xl"
  glow?: boolean
  label?: string
}

function TechNode({ icon, position, size = "md", glow = false, label }: TechNodeProps) {
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-14 h-14",
    lg: "w-16 h-16",
    xl: "w-20 h-20",
  }

  return (
    <div
      className={`absolute ${position} ${sizeClasses[size]} bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 shadow-lg shadow-slate-200/50 flex items-center justify-center ${glow ? "ring-2 ring-sky-200/50" : ""}`}
    >
      {icon}
      {label && <span className="absolute -bottom-5 text-[10px] text-slate-400 uppercase tracking-wider">{label}</span>}
    </div>
  )
}

export function CircuitBoard() {
  return (
    <div className="relative w-full h-[700px] bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      {/* ===== SVG CIRCUIT BACKGROUND ===== */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1400 700"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Soft animated beam gradients */}
          <linearGradient id="beamGradientH" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#94a3b8" stopOpacity="0">
              <animate attributeName="offset" values="-0.3;1.3" dur="3s" repeatCount="indefinite" />
            </stop>
            <stop offset="10%" stopColor="#0ea5e9" stopOpacity="0.6">
              <animate attributeName="offset" values="-0.2;1.4" dur="3s" repeatCount="indefinite" />
            </stop>
            <stop offset="20%" stopColor="#94a3b8" stopOpacity="0">
              <animate attributeName="offset" values="-0.1;1.5" dur="3s" repeatCount="indefinite" />
            </stop>
          </linearGradient>

          <linearGradient id="beamGradientR" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#94a3b8" stopOpacity="0">
              <animate attributeName="offset" values="-0.3;1.3" dur="3.5s" repeatCount="indefinite" />
            </stop>
            <stop offset="10%" stopColor="#0ea5e9" stopOpacity="0.6">
              <animate attributeName="offset" values="-0.2;1.4" dur="3.5s" repeatCount="indefinite" />
            </stop>
            <stop offset="20%" stopColor="#94a3b8" stopOpacity="0">
              <animate attributeName="offset" values="-0.1;1.5" dur="3.5s" repeatCount="indefinite" />
            </stop>
          </linearGradient>

          <linearGradient id="beamGradientV" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" stopOpacity="0">
              <animate attributeName="offset" values="-0.3;1.3" dur="2.8s" repeatCount="indefinite" />
            </stop>
            <stop offset="10%" stopColor="#0ea5e9" stopOpacity="0.6">
              <animate attributeName="offset" values="-0.2;1.4" dur="2.8s" repeatCount="indefinite" />
            </stop>
            <stop offset="20%" stopColor="#94a3b8" stopOpacity="0">
              <animate attributeName="offset" values="-0.1;1.5" dur="2.8s" repeatCount="indefinite" />
            </stop>
          </linearGradient>

          {/* Soft glow filters */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glowStrong" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glowCyan" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Soft pulse gradient */}
          <radialGradient id="pulseGradient">
            <stop offset="0%" stopColor="#0ea5e9">
              <animate attributeName="stop-opacity" values="0.8;0.3;0.8" dur="3s" repeatCount="indefinite" />
            </stop>
            <stop offset="100%" stopColor="#64748b" stopOpacity="0" />
          </radialGradient>

          {/* Data packet gradient */}
          <radialGradient id="dataPacketGrad">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#64748b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Background grid pattern - light and subtle */}
        <pattern id="smallGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" opacity="0.5" />
        </pattern>
        <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" fill="url(#smallGrid)" />
          <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#cbd5e1" strokeWidth="1" opacity="0.3" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" opacity="0.6" />

        {/* Circuit traces */}
        <path d="M0 250 H220 L260 320 H380" stroke="#e2e8f0" strokeWidth="3" fill="none" opacity="0.7" />
        <path d="M0 250 H220 L260 320 H380" stroke="url(#beamGradientH)" strokeWidth="3" fill="none" filter="url(#glow)" />
        
        <path d="M1400 250 H1180 L1140 320 H1020" stroke="#e2e8f0" strokeWidth="3" fill="none" opacity="0.7" />
        <path d="M1400 250 H1180 L1140 320 H1020" stroke="url(#beamGradientR)" strokeWidth="3" fill="none" filter="url(#glow)" />

        <path d="M140 0 V220 L160 240 V300" stroke="#e2e8f0" strokeWidth="3" fill="none" opacity="0.7" />
        <path d="M140 0 V220 L160 240 V300" stroke="url(#beamGradientV)" strokeWidth="3" fill="none" filter="url(#glow)" />

        <path d="M1260 0 V220 L1240 240 V300" stroke="#e2e8f0" strokeWidth="3" fill="none" opacity="0.7" />
        <path d="M1260 0 V220 L1240 240 V300" stroke="url(#beamGradientV)" strokeWidth="3" fill="none" filter="url(#glow)" />

        <path d="M700 0 V150" stroke="#e2e8f0" strokeWidth="3" fill="none" opacity="0.7" />
        <path d="M700 0 V150" stroke="url(#beamGradientV)" strokeWidth="3" fill="none" filter="url(#glow)" />

        <path d="M700 700 V550" stroke="#e2e8f0" strokeWidth="3" fill="none" opacity="0.7" />
        <path d="M700 700 V550" stroke="url(#beamGradientV)" strokeWidth="3" fill="none" filter="url(#glow)" />

        {/* Junction nodes */}
        <circle cx="100" cy="250" r="7" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
        <circle cx="100" cy="250" r="12" fill="url(#pulseGradient)" opacity="0.5" />
        <circle cx="130" cy="280" r="6" fill="#0ea5e9" filter="url(#glowCyan)" opacity="0.7">
          <animate attributeName="opacity" values="0.7;0.4;0.7" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="380" cy="280" r="7" fill="#f8fafc" filter="url(#glowStrong)">
          <animate attributeName="r" values="7;8;7" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="380" cy="360" r="7" fill="#f8fafc" filter="url(#glowStrong)">
          <animate attributeName="r" values="7;8;7" dur="2.5s" repeatCount="indefinite" />
        </circle>

        <circle cx="1300" cy="250" r="7" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
        <circle cx="1300" cy="250" r="12" fill="url(#pulseGradient)" opacity="0.5" />
        <circle cx="1270" cy="280" r="6" fill="#0ea5e9" filter="url(#glowCyan)" opacity="0.7">
          <animate attributeName="opacity" values="0.7;0.4;0.7" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="1020" cy="280" r="7" fill="#f8fafc" filter="url(#glowStrong)">
          <animate attributeName="r" values="7;8;7" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="1020" cy="360" r="7" fill="#f8fafc" filter="url(#glowStrong)">
          <animate attributeName="r" values="7;8;7" dur="2.7s" repeatCount="indefinite" />
        </circle>

        {/* Center connection nodes */}
        <circle cx="440" cy="300" r="5" fill="#e2e8f0" filter="url(#glow)">
          <animate attributeName="r" values="5;6;5" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="960" cy="300" r="5" fill="#e2e8f0" filter="url(#glow)">
          <animate attributeName="r" values="5;6;5" dur="1.9s" repeatCount="indefinite" />
        </circle>

        {/* Small scattered nodes */}
        <circle cx="60" cy="100" r="4" fill="#94a3b8" />
        <circle cx="80" cy="200" r="4" fill="#cbd5e1" />
        <circle cx="1340" cy="100" r="4" fill="#94a3b8" />
        <circle cx="1320" cy="200" r="4" fill="#cbd5e1" />

        {/* Memory Chips */}
        <g transform="translate(280, 480)">
          <rect x="0" y="0" width="64" height="44" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="5" y="5" width="54" height="34" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="32" y="26" textAnchor="middle" fontSize="8" fill="#64748b" fontFamily="monospace" fontWeight="bold">RAM</text>
          <circle cx="32" cy="20" r="3" fill="#0ea5e9" opacity="0.5">
            <animate attributeName="opacity" values="0.5;0.2;0.5" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>

        <g transform="translate(1056, 480)">
          <rect x="0" y="0" width="64" height="44" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="5" y="5" width="54" height="34" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="32" y="26" textAnchor="middle" fontSize="8" fill="#64748b" fontFamily="monospace" fontWeight="bold">VRAM</text>
          <circle cx="32" cy="20" r="3" fill="#0ea5e9" opacity="0.5">
            <animate attributeName="opacity" values="0.2;0.5;0.2" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Animated data packets */}
        <circle r="5" fill="url(#dataPacketGrad)" filter="url(#glow)">
          <animateMotion path="M0 250 H220 L260 320 H380" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle r="5" fill="url(#dataPacketGrad)" filter="url(#glow)">
          <animateMotion path="M1400 250 H1180 L1140 320 H1020" dur="3.5s" repeatCount="indefinite" />
        </circle>
        <circle r="4" fill="url(#dataPacketGrad)" filter="url(#glow)">
          <animateMotion path="M140 0 V220 L160 240 V300" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle r="4" fill="url(#dataPacketGrad)" filter="url(#glow)">
          <animateMotion path="M1260 0 V220 L1240 240 V300" dur="3.2s" repeatCount="indefinite" />
        </circle>
        <circle r="4" fill="url(#dataPacketGrad)" filter="url(#glow)">
          <animateMotion path="M700 0 V150" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle r="4" fill="url(#dataPacketGrad)" filter="url(#glow)">
          <animateMotion path="M700 700 V550" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* Central Processor Chip */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          {/* Outer glow ring */}
          <div className="absolute -inset-12 bg-gradient-to-r from-sky-200/40 via-blue-200/40 to-sky-200/40 rounded-[2.5rem] blur-3xl animate-pulse" />
          <div className="absolute -inset-8 bg-gradient-to-br from-sky-100/30 via-blue-100/30 to-sky-100/30 rounded-[2rem] blur-2xl" />

          {/* Outer frame with pins */}
          <div className="relative w-72 h-72 bg-gradient-to-br from-slate-100 via-white to-slate-50 rounded-3xl border-4 border-slate-300 shadow-2xl shadow-slate-300/40 flex items-center justify-center">
            <div className="absolute inset-3 rounded-[1.4rem] border-2 border-slate-200 opacity-60" />
            <div className="absolute inset-5 rounded-[1.2rem] border border-slate-200 opacity-40" />

            {/* PCB texture pattern inside */}
            <div className="absolute inset-6 rounded-[1.1rem] overflow-hidden bg-slate-50">
              <svg className="w-full h-full opacity-30" viewBox="0 0 100 100">
                <pattern id="chipPattern" width="6" height="6" patternUnits="userSpaceOnUse">
                  <rect width="6" height="6" fill="#f8fafc" />
                  <path d="M0 3 H6 M3 0 V6" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
                <rect width="100" height="100" fill="url(#chipPattern)" />
              </svg>
            </div>

            {/* Inner circuit grid */}
            <div className="absolute inset-8 border-2 border-slate-200/50 rounded-xl">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                <defs>
                  <pattern id="innerGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M0 5 H10 M5 0 V10" stroke="#cbd5e1" strokeWidth="0.3" opacity="0.5" />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#innerGrid)" />
              </svg>
              
              {/* Corner memory blocks */}
              <div className="absolute top-2 left-2 w-14 h-14 border-2 border-slate-300 rounded-lg bg-slate-50">
                <div className="grid grid-cols-4 gap-1 p-1.5">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-2.5 h-2.5 bg-slate-200 rounded-sm">
                      {i % 3 === 0 && <div className="w-full h-full bg-sky-400 rounded-sm animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />}
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute top-2 right-2 w-14 h-14 border-2 border-slate-300 rounded-lg bg-slate-50">
                <div className="grid grid-cols-4 gap-1 p-1.5">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-2.5 h-2.5 bg-slate-200 rounded-sm">
                      {i % 4 === 0 && <div className="w-full h-full bg-sky-500 rounded-sm animate-pulse" style={{ animationDelay: `${i * 0.15}s` }} />}
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute bottom-2 left-2 w-14 h-14 border-2 border-slate-300 rounded-lg bg-slate-50">
                <div className="grid grid-cols-4 gap-1 p-1.5">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-2.5 h-2.5 bg-slate-200 rounded-sm">
                      {i % 3 === 1 && <div className="w-full h-full bg-slate-400 rounded-sm animate-pulse" style={{ animationDelay: `${i * 0.12}s` }} />}
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute bottom-2 right-2 w-14 h-14 border-2 border-slate-300 rounded-lg bg-slate-50">
                <div className="grid grid-cols-4 gap-1 p-1.5">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-2.5 h-2.5 bg-slate-200 rounded-sm">
                      {i % 4 === 1 && <div className="w-full h-full bg-slate-300 rounded-sm animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />}
                    </div>
                  ))}
                </div>
              </div>

              {/* Center cross traces */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-24 h-24" viewBox="0 0 40 40">
                  <path d="M0 20 H15 M25 20 H40 M20 0 V15 M20 25 V40" stroke="#94a3b8" strokeWidth="1.5" opacity="0.6" />
                  <path d="M6 6 L14 14 M26 14 L34 6 M6 34 L14 26 M26 26 L34 34" stroke="#cbd5e1" strokeWidth="1" opacity="0.4" />
                  <circle cx="20" cy="20" r="4" fill="#0ea5e9" filter="url(#glowCyan)">
                    <animate attributeName="r" values="4;5;4" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                </svg>
              </div>
            </div>

            {/* Center logo container */}
            <div className="relative z-10 w-28 h-28 bg-gradient-to-br from-slate-50 via-white to-slate-100 rounded-2xl flex items-center justify-center shadow-xl border-4 border-slate-200">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-100/30 via-transparent to-blue-100/30 rounded-2xl" />
              <Hexagon className="relative w-14 h-14 text-sky-500" strokeWidth={1.5} />
              <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-sky-400 shadow-lg shadow-sky-400/50 animate-pulse" />
              <div className="absolute bottom-3 left-3 w-2 h-2 rounded-full bg-slate-400 shadow-lg shadow-slate-400/50 animate-pulse" style={{ animationDelay: '0.5s' }} />
            </div>
          </div>

          {/* Chip pins */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-1.5">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="w-2 h-6 bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 rounded-t shadow-lg shadow-slate-300/30" />
            ))}
          </div>
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="w-2 h-6 bg-gradient-to-t from-slate-300 via-slate-400 to-slate-500 rounded-b shadow-lg shadow-slate-300/30" />
            ))}
          </div>
          <div className="absolute -left-6 top-1/2 -translate-y-1/2 flex flex-col gap-1.5">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="w-6 h-2 bg-gradient-to-r from-slate-300 via-slate-400 to-slate-500 rounded-l shadow-lg shadow-slate-300/30" />
            ))}
          </div>
          <div className="absolute -right-6 top-1/2 -translate-y-1/2 flex flex-col gap-1.5">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="w-6 h-2 bg-gradient-to-l from-slate-300 via-slate-400 to-slate-500 rounded-r shadow-lg shadow-slate-300/30" />
            ))}
          </div>
        </div>
      </div>

      {/* Tech Nodes */}
      <TechNode icon={<Github className="w-8 h-8 text-slate-600" />} position="top-[80px] left-[180px]" size="xl" glow />
      <TechNode icon={<Slack className="w-8 h-8 text-slate-600" />} position="top-[80px] right-[180px]" size="xl" glow />
      <TechNode icon={<Code2 className="w-7 h-7 text-sky-500" />} position="top-[320px] left-[420px]" size="lg" />
      <TechNode icon={<Container className="w-7 h-7 text-sky-500" />} position="top-[320px] right-[420px]" size="lg" />
      <TechNode icon={<Cloud className="w-9 h-9 text-slate-500" />} position="bottom-[120px] left-[280px]" size="xl" glow />
      <TechNode icon={<Hexagon className="w-9 h-9 text-slate-500" />} position="bottom-[120px] right-[280px]" size="xl" glow />
      <TechNode icon={<Code2 className="w-5 h-5 text-slate-400" />} position="top-[200px] left-[60px]" size="md" />
      <TechNode icon={<Container className="w-6 h-6 text-slate-400" />} position="bottom-[140px] left-[160px]" size="lg" />
      <TechNode icon={<span className="text-sm font-bold text-slate-400">JS</span>} position="top-[200px] right-[60px]" size="md" />
      <TechNode icon={<Cloud className="w-6 h-6 text-slate-400" />} position="bottom-[140px] right-[160px]" size="lg" label="aws" />
    </div>
  )
}
