"use client";

import Link from "next/link";

export function BottomNav() {
  return (
    <div className="fixed left-1/2 -translate-x-1/2 z-50" style={{ bottom: "max(1.5rem, env(safe-area-inset-bottom))" }}>
      <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/60 px-4 py-2 text-[11px] md:text-xs text-white/70 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.35)]">
        <span className="hidden sm:inline text-white/60">
          Ready to give your agents real memory?
        </span>
        <a
          href="mailto:hello@hemas.ai?subject=Book%20a%20call"
          className="inline-flex items-center rounded-full bg-white text-black px-3 py-1 font-semibold hover:bg-white/90 transition-colors"
        >
          Book a call
        </a>
        <Link
          href="/research"
          className="hidden md:inline-flex items-center rounded-full border border-white/25 px-3 py-1 text-white/80 hover:text-white hover:border-white/60 transition-colors"
        >
          See research
        </Link>
      </div>
    </div>
  );
}
