"use client"

import { TechNode } from "@/components/tech-node"
import { Github, Slack, Code2, Container, Hexagon, Cloud } from "lucide-react"

export function CircuitBoard() {
  return (
    <div className="relative w-full h-[700px] overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1400 700"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="traceGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2e3c7e" />
            <stop offset="50%" stopColor="#6b7280" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#2e3c7e" />
          </linearGradient>

          <linearGradient id="beamGradientH" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a5b4fc" stopOpacity="0">
              <animate attributeName="offset" values="-0.3;1.3" dur="2.5s" repeatCount="indefinite" />
            </stop>
            <stop offset="10%" stopColor="#c7d2fe" stopOpacity="1">
              <animate attributeName="offset" values="-0.2;1.4" dur="2.5s" repeatCount="indefinite" />
            </stop>
            <stop offset="20%" stopColor="#a5b4fc" stopOpacity="0">
              <animate attributeName="offset" values="-0.1;1.5" dur="2.5s" repeatCount="indefinite" />
            </stop>
          </linearGradient>

          <linearGradient id="beamGradientR" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#a5b4fc" stopOpacity="0">
              <animate attributeName="offset" values="-0.3;1.3" dur="3s" repeatCount="indefinite" />
            </stop>
            <stop offset="10%" stopColor="#e0e7ff" stopOpacity="1">
              <animate attributeName="offset" values="-0.2;1.4" dur="3s" repeatCount="indefinite" />
            </stop>
            <stop offset="20%" stopColor="#a5b4fc" stopOpacity="0">
              <animate attributeName="offset" values="-0.1;1.5" dur="3s" repeatCount="indefinite" />
            </stop>
          </linearGradient>

          <linearGradient id="beamGradientV" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a5b4fc" stopOpacity="0">
              <animate attributeName="offset" values="-0.3;1.3" dur="2s" repeatCount="indefinite" />
            </stop>
            <stop offset="10%" stopColor="#e0e7ff" stopOpacity="1">
              <animate attributeName="offset" values="-0.2;1.4" dur="2s" repeatCount="indefinite" />
            </stop>
            <stop offset="20%" stopColor="#a5b4fc" stopOpacity="0">
              <animate attributeName="offset" values="-0.1;1.5" dur="2s" repeatCount="indefinite" />
            </stop>
          </linearGradient>

          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glowStrong" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <radialGradient id="pulseGradient">
            <stop offset="0%" stopColor="#a5b4fc">
              <animate attributeName="stop-opacity" values="1;0.2;1" dur="2.5s" repeatCount="indefinite" />
            </stop>
            <stop offset="100%" stopColor="#a5b4fc" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Background grid pattern - light on dark */}
        <pattern id="smallGrid" width="15" height="15" patternUnits="userSpaceOnUse">
          <path d="M 15 0 L 0 0 0 15" fill="none" stroke="#1f2937" strokeWidth="0.5" />
        </pattern>
        <pattern id="grid" width="75" height="75" patternUnits="userSpaceOnUse">
          <rect width="75" height="75" fill="url(#smallGrid)" />
          <path d="M 75 0 L 0 0 0 75" fill="none" stroke="#374151" strokeWidth="1" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" opacity="0.6" />

        {/* ===== DETAILED PCB TRACES - Far Left ===== */}

        {/* Far left complex trace group */}
        <path d="M0 80 H120 V180 H80" stroke="#1f2937" strokeWidth="1.5" fill="none" />
        <path d="M0 120 H100" stroke="#374151" strokeWidth="1" fill="none" />
        <path d="M0 160 H90" stroke="#1f2937" strokeWidth="1" fill="none" />
        <path d="M40 0 V60 H120 V120" stroke="#374151" strokeWidth="1" fill="none" />
        <path d="M80 0 V90 H120" stroke="#1f2937" strokeWidth="1" fill="none" />

        {/* Main left traces with animation */}
        <path d="M0 250 H220 L260 320 H380" stroke="#4b5563" strokeWidth="2" fill="none" />
        <path
          d="M0 250 H220 L260 320 H380"
          stroke="url(#beamGradientH)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />

        <path d="M0 300 H160 V380 H280" stroke="#374151" strokeWidth="1.5" fill="none" />
        <path d="M0 350 H100 V420 H140" stroke="#1f2937" strokeWidth="1" fill="none" />

        {/* Left vertical traces */}
        <path d="M140 0 V220 L160 240 V300" stroke="#4b5563" strokeWidth="2" fill="none" />
        <path
          d="M140 0 V220 L160 240 V300"
          stroke="url(#beamGradientV)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />

        <path d="M200 0 V160" stroke="#374151" strokeWidth="1.5" fill="none" />
        <path d="M240 0 V170" stroke="#1f2937" strokeWidth="1" fill="none" />

        {/* Left bottom traces */}
        <path d="M0 450 H160 V380" stroke="#374151" strokeWidth="1.5" fill="none" />
        <path d="M0 500 H100 V420" stroke="#1f2937" strokeWidth="1" fill="none" />
        <path d="M0 550 H120 V470" stroke="#374151" strokeWidth="1" fill="none" />
        <path d="M60 700 V580 H140" stroke="#4b5563" strokeWidth="2" fill="none" />
        <path
          d="M60 700 V580 H140"
          stroke="url(#beamGradientV)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />
        <path d="M100 700 V600" stroke="#374151" strokeWidth="1" fill="none" />
        <path d="M140 700 V620" stroke="#1f2937" strokeWidth="1" fill="none" />

        {/* ===== DETAILED PCB TRACES - Far Right ===== */}

        {/* Far right complex trace group */}
        <path d="M1400 80 H1280 V180 H1320" stroke="#1f2937" strokeWidth="1.5" fill="none" />
        <path d="M1400 120 H1300" stroke="#374151" strokeWidth="1" fill="none" />
        <path d="M1400 160 H1310" stroke="#1f2937" strokeWidth="1" fill="none" />
        <path d="M1360 0 V60 H1280 V120" stroke="#374151" strokeWidth="1" fill="none" />
        <path d="M1320 0 V90 H1280" stroke="#1f2937" strokeWidth="1" fill="none" />

        {/* Main right traces with animation */}
        <path d="M1400 250 H1180 L1140 320 H1020" stroke="#4b5563" strokeWidth="2" fill="none" />
        <path
          d="M1400 250 H1180 L1140 320 H1020"
          stroke="url(#beamGradientR)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />

        <path d="M1400 300 H1240 V380 H1120" stroke="#374151" strokeWidth="1.5" fill="none" />
        <path d="M1400 350 H1300 V420 H1260" stroke="#1f2937" strokeWidth="1" fill="none" />

        {/* Right vertical traces */}
        <path d="M1260 0 V220 L1240 240 V300" stroke="#4b5563" strokeWidth="2" fill="none" />
        <path
          d="M1260 0 V220 L1240 240 V300"
          stroke="url(#beamGradientV)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />

        <path d="M1200 0 V160" stroke="#374151" strokeWidth="1.5" fill="none" />
        <path d="M1160 0 V170" stroke="#1f2937" strokeWidth="1" fill="none" />

        {/* Right bottom traces */}
        <path d="M1400 450 H1240 V380" stroke="#374151" strokeWidth="1.5" fill="none" />
        <path d="M1400 500 H1300 V420" stroke="#1f2937" strokeWidth="1" fill="none" />
        <path d="M1400 550 H1280 V470" stroke="#374151" strokeWidth="1" fill="none" />
        <path d="M1340 700 V580 H1260" stroke="#4b5563" strokeWidth="2" fill="none" />
        <path
          d="M1340 700 V580 H1260"
          stroke="url(#beamGradientV)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />
        <path d="M1300 700 V600" stroke="#374151" strokeWidth="1" fill="none" />
        <path d="M1260 700 V620" stroke="#1f2937" strokeWidth="1" fill="none" />

        {/* ===== CENTER CONNECTION TRACES ===== */}

        {/* Traces connecting to center - Left side */}
        <path d="M380 280 H560 V340" stroke="#6b7280" strokeWidth="2" fill="none" />
        <path
          d="M380 280 H560 V340"
          stroke="url(#beamGradientH)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />

        <path d="M380 360 H560 V360" stroke="#6b7280" strokeWidth="2" fill="none" />
        <path
          d="M380 360 H560 V360"
          stroke="url(#beamGradientH)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />

        {/* Extended fan-in from left into central chip */}
        <path d="M560 340 H660 L700 350" stroke="#9ca3af" strokeWidth="2" fill="none" />
        <path
          d="M560 340 H660 L700 350"
          stroke="url(#beamGradientH)"
          strokeWidth="2"
          fill="none"
          filter="url(#glowStrong)"
        />
        <path d="M560 360 H660 L700 366" stroke="#6b7280" strokeWidth="1.7" fill="none" />
        <path
          d="M560 360 H660 L700 366"
          stroke="url(#beamGradientH)"
          strokeWidth="1.7"
          fill="none"
          filter="url(#glow)"
        />

        <path d="M300 320 H420 V340" stroke="#374151" strokeWidth="1.5" fill="none" />
        <path d="M320 400 H440 V380" stroke="#374151" strokeWidth="1.5" fill="none" />

        {/* Traces connecting to center - Right side */}
        <path d="M1020 280 H840 V340" stroke="#6b7280" strokeWidth="2" fill="none" />
        <path
          d="M1020 280 H840 V340"
          stroke="url(#beamGradientR)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />

        <path d="M1020 360 H840 V360" stroke="#6b7280" strokeWidth="2" fill="none" />
        <path
          d="M1020 360 H840 V360"
          stroke="url(#beamGradientR)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />

        {/* Extended fan-in from right into central chip */}
        <path d="M840 340 H740 L700 350" stroke="#9ca3af" strokeWidth="2" fill="none" />
        <path
          d="M840 340 H740 L700 350"
          stroke="url(#beamGradientR)"
          strokeWidth="2"
          fill="none"
          filter="url(#glowStrong)"
        />
        <path d="M840 360 H740 L700 366" stroke="#6b7280" strokeWidth="1.7" fill="none" />
        <path
          d="M840 360 H740 L700 366"
          stroke="url(#beamGradientR)"
          strokeWidth="1.7"
          fill="none"
          filter="url(#glow)"
        />

        <path d="M1100 320 H980 V340" stroke="#374151" strokeWidth="1.5" fill="none" />
        <path d="M1080 400 H960 V380" stroke="#374151" strokeWidth="1.5" fill="none" />

        {/* Top center traces */}
        <path d="M600 160 V220 H700 V160" stroke="#374151" strokeWidth="1.5" fill="none" />
        <path d="M650 100 V160 H750 V100" stroke="#1f2937" strokeWidth="1" fill="none" />
        <path d="M700 0 V150" stroke="#4b5563" strokeWidth="2" fill="none" />
        <path
          d="M700 0 V150"
          stroke="url(#beamGradientV)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />

        {/* Bottom center traces */}
        <path d="M600 540 V480 H700 V540" stroke="#374151" strokeWidth="1.5" fill="none" />
        <path d="M650 600 V540 H750 V600" stroke="#1f2937" strokeWidth="1" fill="none" />
        <path d="M700 700 V550" stroke="#4b5563" strokeWidth="2" fill="none" />
        <path
          d="M700 700 V550"
          stroke="url(#beamGradientV)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />

        {/* ===== CIRCUIT NODES & COMPONENTS ===== */}

        {/* Junction nodes - Left side */}
        <circle cx="100" cy="250" r="6" fill="#111827" stroke="#6b7280" strokeWidth="1" />
        <circle cx="100" cy="250" r="10" fill="url(#pulseGradient)" opacity="0.5" />
        <circle cx="130" cy="280" r="5" fill="#a5b4fc" filter="url(#glow)" />
        <circle cx="260" cy="320" r="5" fill="#a5b4fc" filter="url(#glow)" />
        <circle cx="380" cy="280" r="6" fill="#c7d2fe" filter="url(#glowStrong)" />
        <circle cx="380" cy="360" r="6" fill="#c7d2fe" filter="url(#glowStrong)" />

        <circle cx="160" cy="80" r="4" fill="#4b5563" />
        <circle cx="160" cy="160" r="4" fill="#4b5563" />
        <circle cx="160" cy="240" r="5" fill="#a5b4fc" filter="url(#glow)" />

        <circle cx="80" cy="620" r="5" fill="#a5b4fc" filter="url(#glow)" />
        <circle cx="100" cy="560" r="5" fill="#a5b4fc" filter="url(#glow)" />

        {/* Junction nodes - Right side */}
        <circle cx="1300" cy="250" r="6" fill="#111827" stroke="#6b7280" strokeWidth="1" />
        <circle cx="1300" cy="250" r="10" fill="url(#pulseGradient)" opacity="0.5" />
        <circle cx="1270" cy="280" r="5" fill="#a5b4fc" filter="url(#glow)" />
        <circle cx="1140" cy="320" r="5" fill="#a5b4fc" filter="url(#glow)" />
        <circle cx="1020" cy="280" r="6" fill="#c7d2fe" filter="url(#glowStrong)" />
        <circle cx="1020" cy="360" r="6" fill="#c7d2fe" filter="url(#glowStrong)" />

        <circle cx="1240" cy="80" r="4" fill="#4b5563" />
        <circle cx="1240" cy="160" r="4" fill="#4b5563" />
        <circle cx="1240" cy="240" r="5" fill="#a5b4fc" filter="url(#glow)" />

        <circle cx="1320" cy="620" r="5" fill="#a5b4fc" filter="url(#glow)" />
        <circle cx="1300" cy="560" r="5" fill="#a5b4fc" filter="url(#glow)" />

        {/* Center connection nodes */}
        <circle cx="440" cy="300" r="4" fill="#e0e7ff" filter="url(#glow)" />
        <circle cx="500" cy="320" r="4" fill="#e0e7ff" filter="url(#glow)" />
        <circle cx="440" cy="350" r="4" fill="#e0e7ff" filter="url(#glow)" />
        <circle cx="500" cy="340" r="4" fill="#e0e7ff" filter="url(#glow)" />

        <circle cx="960" cy="300" r="4" fill="#e0e7ff" filter="url(#glow)" />
        <circle cx="900" cy="320" r="4" fill="#e0e7ff" filter="url(#glow)" />
        <circle cx="960" cy="350" r="4" fill="#e0e7ff" filter="url(#glow)" />
        <circle cx="900" cy="340" r="4" fill="#e0e7ff" filter="url(#glow)" />

        {/* Small scattered nodes */}
        <circle cx="60" cy="100" r="3" fill="#4b5563" />
        <circle cx="80" cy="200" r="3" fill="#374151" />
        <circle cx="40" cy="300" r="3" fill="#374151" />
        <circle cx="100" cy="420" r="3" fill="#374151" />
        <circle cx="180" cy="100" r="3" fill="#4b5563" />
        <circle cx="220" cy="280" r="3" fill="#374151" />

        <circle cx="1340" cy="100" r="3" fill="#4b5563" />
        <circle cx="1320" cy="200" r="3" fill="#374151" />
        <circle cx="1360" cy="300" r="3" fill="#374151" />
        <circle cx="1300" cy="420" r="3" fill="#374151" />
        <circle cx="1220" cy="100" r="3" fill="#4b5563" />
        <circle cx="1180" cy="280" r="3" fill="#374151" />

        {/* ===== ELECTRONIC COMPONENTS - Light on dark ===== */}

        {/* Capacitors - Left side */}
        <g transform="translate(50, 180)">
          <rect x="0" y="0" width="16" height="24" rx="2" fill="#111827" stroke="#4b5563" strokeWidth="1" />
          <line x1="8" y1="-4" x2="8" y2="0" stroke="#6b7280" strokeWidth="2" />
          <line x1="8" y1="24" x2="8" y2="28" stroke="#6b7280" strokeWidth="2" />
          <rect x="3" y="6" width="10" height="12" fill="#1f2937" />
        </g>

        <g transform="translate(180, 420)">
          <rect x="0" y="0" width="16" height="24" rx="2" fill="#111827" stroke="#4b5563" strokeWidth="1" />
          <line x1="8" y1="-4" x2="8" y2="0" stroke="#6b7280" strokeWidth="2" />
          <line x1="8" y1="24" x2="8" y2="28" stroke="#6b7280" strokeWidth="2" />
          <rect x="3" y="6" width="10" height="12" fill="#1f2937" />
        </g>

        {/* Capacitors - Right side */}
        <g transform="translate(1334, 180)">
          <rect x="0" y="0" width="16" height="24" rx="2" fill="#111827" stroke="#4b5563" strokeWidth="1" />
          <line x1="8" y1="-4" x2="8" y2="0" stroke="#6b7280" strokeWidth="2" />
          <line x1="8" y1="24" x2="8" y2="28" stroke="#6b7280" strokeWidth="2" />
          <rect x="3" y="6" width="10" height="12" fill="#1f2937" />
        </g>

        <g transform="translate(1204, 420)">
          <rect x="0" y="0" width="16" height="24" rx="2" fill="#111827" stroke="#4b5563" strokeWidth="1" />
          <line x1="8" y1="-4" x2="8" y2="0" stroke="#6b7280" strokeWidth="2" />
          <line x1="8" y1="24" x2="8" y2="28" stroke="#6b7280" strokeWidth="2" />
          <rect x="3" y="6" width="10" height="12" fill="#1f2937" />
        </g>

        {/* Resistors - Left side */}
        <g transform="translate(30, 340)">
          <rect x="0" y="0" width="24" height="10" rx="1" fill="#111827" stroke="#4b5563" strokeWidth="1" />
          <line x1="-6" y1="5" x2="0" y2="5" stroke="#6b7280" strokeWidth="1.5" />
          <line x1="24" y1="5" x2="30" y2="5" stroke="#6b7280" strokeWidth="1.5" />
          <rect x="4" y="2" width="3" height="6" fill="#a5b4fc" opacity="0.7" />
          <rect x="9" y="2" width="3" height="6" fill="#4b5563" />
          <rect x="14" y="2" width="3" height="6" fill="#a5b4fc" opacity="0.7" />
        </g>

        <g transform="translate(240, 220)">
          <rect x="0" y="0" width="24" height="10" rx="1" fill="#111827" stroke="#4b5563" strokeWidth="1" />
          <line x1="-6" y1="5" x2="0" y2="5" stroke="#6b7280" strokeWidth="1.5" />
          <line x1="24" y1="5" x2="30" y2="5" stroke="#6b7280" strokeWidth="1.5" />
          <rect x="4" y="2" width="3" height="6" fill="#c7d2fe" opacity="0.7" />
          <rect x="9" y="2" width="3" height="6" fill="#4b5563" />
          <rect x="14" y="2" width="3" height="6" fill="#c7d2fe" opacity="0.7" />
        </g>

        {/* Resistors - Right side */}
        <g transform="translate(1346, 340)">
          <rect x="0" y="0" width="24" height="10" rx="1" fill="#111827" stroke="#4b5563" strokeWidth="1" />
          <line x1="-6" y1="5" x2="0" y2="5" stroke="#6b7280" strokeWidth="1.5" />
          <line x1="24" y1="5" x2="30" y2="5" stroke="#6b7280" strokeWidth="1.5" />
          <rect x="4" y="2" width="3" height="6" fill="#a5b4fc" opacity="0.7" />
          <rect x="9" y="2" width="3" height="6" fill="#4b5563" />
          <rect x="14" y="2" width="3" height="6" fill="#a5b4fc" opacity="0.7" />
        </g>

        <g transform="translate(1136, 220)">
          <rect x="0" y="0" width="24" height="10" rx="1" fill="#111827" stroke="#4b5563" strokeWidth="1" />
          <line x1="-6" y1="5" x2="0" y2="5" stroke="#6b7280" strokeWidth="1.5" />
          <line x1="24" y1="5" x2="30" y2="5" stroke="#6b7280" strokeWidth="1.5" />
          <rect x="4" y="2" width="3" height="6" fill="#c7d2fe" opacity="0.7" />
          <rect x="9" y="2" width="3" height="6" fill="#4b5563" />
          <rect x="14" y="2" width="3" height="6" fill="#c7d2fe" opacity="0.7" />
        </g>

        {/* Memory Chips - Left side */}
        <g transform="translate(280, 480)">
          <rect x="0" y="0" width="60" height="40" rx="3" fill="#1f2937" stroke="#4b5563" strokeWidth="1" />
          <rect x="4" y="4" width="52" height="32" rx="2" fill="#111827" stroke="#374151" strokeWidth="0.5" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={`mem-pin-t-${i}`} x={8 + i * 8} y={-4} width={4} height={4} fill="#6b7280" rx="0.5" />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={`mem-pin-b-${i}`} x={8 + i * 8} y={40} width={4} height={4} fill="#6b7280" rx="0.5" />
          ))}
          <text x="30" y="24" textAnchor="middle" fontSize="7" fill="#9ca3af" fontFamily="monospace">
            RAM
          </text>
        </g>

        {/* Memory Chips - Right side */}
        <g transform="translate(1060, 480)">
          <rect x="0" y="0" width="60" height="40" rx="3" fill="#1f2937" stroke="#4b5563" strokeWidth="1" />
          <rect x="4" y="4" width="52" height="32" rx="2" fill="#111827" stroke="#374151" strokeWidth="0.5" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={`mem-pin-t2-${i}`} x={8 + i * 8} y={-4} width={4} height={4} fill="#6b7280" rx="0.5" />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={`mem-pin-b2-${i}`} x={8 + i * 8} y={40} width={4} height={4} fill="#6b7280" rx="0.5" />
          ))}
          <text x="30" y="24" textAnchor="middle" fontSize="7" fill="#9ca3af" fontFamily="monospace">
            VRAM
          </text>
        </g>

        {/* Small ICs scattered - Left */}
        <g transform="translate(140, 500)">
          <rect x="0" y="0" width="32" height="20" rx="2" fill="#0f172a" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={`ic-pin-${i}`} x={4 + i * 7} y={-3} width={3} height={3} fill="#6b7280" />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <rect key={`ic-pin-b-${i}`} x={4 + i * 7} y={20} width={3} height={3} fill="#6b7280" />
          ))}
          <circle cx="6" cy="10" r="2" fill="#a5b4fc" opacity="0.8">
            <animate attributeName="opacity" values="0.8;0.3;0.8" dur="1.5s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Small ICs scattered - Right */}
        <g transform="translate(1228, 500)">
          <rect x="0" y="0" width="32" height="20" rx="2" fill="#0f172a" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={`ic-pin2-${i}`} x={4 + i * 7} y={-3} width={3} height={3} fill="#6b7280" />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <rect key={`ic-pin2-b-${i}`} x={4 + i * 7} y={20} width={3} height={3} fill="#6b7280" />
          ))}
          <circle cx="6" cy="10" r="2" fill="#a5b4fc" opacity="0.8">
            <animate attributeName="opacity" values="0.3;0.8;0.3" dur="1.5s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Vias (through-hole connections) */}
        {[ 
          [180, 240],
          [220, 300],
          [260, 380],
          [300, 260],
          [340, 420],
          [1220, 240],
          [1180, 300],
          [1140, 380],
          [1100, 260],
          [1060, 420],
          [420, 460],
          [480, 500],
          [920, 460],
          [880, 500],
          [580, 200],
          [620, 160],
          [780, 160],
          [820, 200],
          [580, 500],
          [620, 540],
          [780, 540],
          [820, 500],
        ].map(([cx, cy], i) => (
          <g key={`via-${i}`}>
            <circle cx={cx} cy={cy} r="6" fill="#111827" stroke="#4b5563" strokeWidth="1" />
            <circle cx={cx} cy={cy} r="3" fill="#1f2937" />
          </g>
        ))}
      </svg>


      {/* Central Processor Chip */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          {/* Outer glow effect */}
          <div className="absolute -inset-8 bg-indigo-500/10 rounded-3xl blur-3xl animate-pulse" />

          {/* Outer frame with pins - light on dark */}
          <div className="relative w-64 h-64 bg-gradient-to-br from-[#1f2937] to-[#111827] rounded-2xl border-2 border-[#4b5563] shadow-2xl shadow-indigo-500/20 flex items-center justify-center">
            {/* Inner frame layers */}
            <div className="absolute inset-2 rounded-xl border-2 border-[#374151]" />
            <div className="absolute inset-4 rounded-lg border border-[#374151]" />

            {/* PCB texture pattern inside */}
            <div className="absolute inset-3 rounded-xl overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <pattern id="chipPattern" width="8" height="8" patternUnits="userSpaceOnUse">
                  <rect width="8" height="8" fill="#111827" />
                  <path d="M0 4 H8 M4 0 V8" stroke="#1f2937" strokeWidth="0.5" />
                </pattern>
                <rect width="100" height="100" fill="url(#chipPattern)" />
              </svg>
            </div>

            {/* Inner circuit pattern */}
            <div className="absolute inset-6 border border-[#374151] rounded-lg">
              {/* Corner memory blocks */}
              <div className="absolute top-2 left-2 w-12 h-12 border border-[#374151] rounded bg-[#1f2937]">
                <div className="grid grid-cols-4 gap-0.5 p-1">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-[#111827] rounded-sm" />
                  ))}
                </div>
              </div>
              <div className="absolute top-2 right-2 w-12 h-12 border border-[#374151] rounded bg-[#1f2937]">
                <div className="grid grid-cols-4 gap-0.5 p-1">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-[#111827] rounded-sm" />
                  ))}
                </div>
              </div>
              <div className="absolute bottom-2 left-2 w-12 h-12 border border-[#374151] rounded bg-[#1f2937]">
                <div className="grid grid-cols-4 gap-0.5 p-1">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-[#111827] rounded-sm" />
                  ))}
                </div>
              </div>
              <div className="absolute bottom-2 right-2 w-12 h-12 border border-[#374151] rounded bg-[#1f2937]">
                <div className="grid grid-cols-4 gap-0.5 p-1">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-[#111827] rounded-sm" />
                  ))}
                </div>
              </div>

              {/* Center traces */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-20 h-20" viewBox="0 0 40 40">
                  <path d="M0 20 H12 M28 20 H40 M20 0 V12 M20 28 V40" stroke="#4b5563" strokeWidth="1" />
                  <path d="M8 8 L16 16 M24 16 L32 8 M8 32 L16 24 M24 24 L32 32" stroke="#374151" strokeWidth="0.5" />
                </svg>
              </div>
            </div>

            {/* Center logo */}
            <div className="relative z-10 w-24 h-24 bg-black rounded-xl flex items-center justify-center shadow-lg border-2 border-[#374151]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1f2937] to-black rounded-xl" />
              <Hexagon className="relative w-12 h-12 text-indigo-400" strokeWidth={1.5} />
              {/* Status LED */}
              <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            </div>
          </div>

          {/* Chip pins - top */}
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex gap-2">
            {[...Array(14)].map((_, i) => (
              <div key={i} className="w-1.5 h-5 bg-gradient-to-b from-[#9ca3af] to-[#4b5563] rounded-t" />
            ))}
          </div>
          {/* Chip pins - bottom */}
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
            {[...Array(14)].map((_, i) => (
              <div key={i} className="w-1.5 h-5 bg-gradient-to-t from-[#9ca3af] to-[#4b5563] rounded-b" />
            ))}
          </div>
          {/* Chip pins - left */}
          <div className="absolute -left-5 top-1/2 -translate-y-1/2 flex flex-col gap-2">
            {[...Array(14)].map((_, i) => (
              <div key={i} className="w-5 h-1.5 bg-gradient-to-r from-[#9ca3af] to-[#4b5563] rounded-l" />
            ))}
          </div>
          {/* Chip pins - right */}
          <div className="absolute -right-5 top-1/2 -translate-y-1/2 flex flex-col gap-2">
            {[...Array(14)].map((_, i) => (
              <div key={i} className="w-5 h-1.5 bg-gradient-to-l from-[#9ca3af] to-[#4b5563] rounded-r" />
            ))}
          </div>
        </div>
      </div>

      {/* Tech Nodes - positioned around the circuit */}
      {/* Top Left - GitHub */}
      <TechNode
        icon={<Github className="w-8 h-8 text-indigo-300" />}
        position="top-[80px] left-[180px]"
        size="xl"
        glow
      />

      {/* Top Right - Slack */}
      <TechNode
        icon={<Slack className="w-8 h-8 text-indigo-300" />}
        position="top-[80px] right-[180px]"
        size="xl"
        glow
      />

      {/* Mid Left - Code */}
      <TechNode
        icon={<Code2 className="w-7 h-7 text-cyan-300" />}
        position="top-[320px] left-[420px]"
        size="lg"
      />

      {/* Mid Right - Container */}
      <TechNode
        icon={<Container className="w-7 h-7 text-cyan-300" />}
        position="top-[320px] right-[420px]"
        size="lg"
      />

      {/* Bottom Left - Cloud */}
      <TechNode
        icon={<Cloud className="w-9 h-9 text-slate-300" />}
        position="bottom-[120px] left-[280px]"
        size="xl"
        glow
      />

      {/* Bottom Right - Hexagon */}
      <TechNode
        icon={<Hexagon className="w-9 h-9 text-slate-300" />}
        position="bottom-[120px] right-[280px]"
        size="xl"
        glow
      />

      {/* Additional Nodes from previous error */}
      {/* Left Middle - Code */}
      <TechNode icon={<Code2 className="w-5 h-5 text-[#a5b4fc]" />} position="top-[200px] left-[60px]" size="md" />

      {/* Bottom Left - Docker/Container */}
      <TechNode
        icon={<Container className="w-6 h-6 text-[#a5b4fc]" />}
        position="bottom-[140px] left-[160px]"
        size="lg"
      />

      {/* Top Right - Slack (duplicate, consider removing or repositioning) */}
      {/* <TechNode
        icon={<Slack className="w-6 h-6 text-[#a5b4fc]" />}
        position="top-[80px] right-[180px]"
        size="lg"
        glow
      /> */}

      {/* Right Middle - Node.js */}
      <TechNode
        icon={<span className="text-sm font-bold text-[#a5b4fc]">JS</span>}
        position="top-[200px] right-[60px]"
        size="md"
      />

      {/* Bottom Right - AWS */}
      <TechNode
        icon={<Cloud className="w-6 h-6 text-[#ff9900]" />}
        position="bottom-[140px] right-[160px]"
        size="lg"
        label="aws"
      />
    </div>
  )
}
