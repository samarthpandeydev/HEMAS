"use client";

import Link from "next/link";

export function BottomNav() {
  return (
    <div className="fixed left-1/2 -translate-x-1/2 z-50" style={{ bottom: "max(1.5rem, env(safe-area-inset-bottom))" }}>
      <div className="inline-flex items-center gap-3 rounded-full border border-gray-300 bg-white/80 px-4 py-2 text-[11px] md:text-xs text-gray-700 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.15)]">
        <span className="hidden sm:inline text-gray-600">
          Ready to give your agents real memory?
        </span>
        <a
          href="mailto:hello@statelayer.ai?subject=Book%20a%20call"
          className="inline-flex items-center rounded-full bg-gray-100 text-gray-900 border border-gray-300 px-3 py-1 font-medium hover:bg-gray-200 hover:border-gray-400 transition-colors"
        >
          Book a call
        </a>
        <Link
          href="/research"
          className="hidden md:inline-flex items-center rounded-full border border-gray-300 px-3 py-1 text-gray-700 hover:text-gray-900 hover:border-gray-400 transition-colors"
        >
          See research
        </Link>
      </div>
    </div>
  );
}
