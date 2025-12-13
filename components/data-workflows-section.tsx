export function DataWorkflowsSection() {
  return (
    <section
      id="data-workflows"
      className="relative w-full bg-black py-24 md:py-32 border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        {/* Heading */}
        <div className="text-center mb-12 md:mb-16 space-y-3">
          <h2 className="text-2xl md:text-3xl lg:text-[36px] font-semibold tracking-tight text-white">
            Made for your data and workflows
          </h2>
          <p className="mx-auto max-w-2xl text-sm md:text-base text-white/60">
            A CRM should go above and beyond for your business process.
          </p>
        </div>

        {/* Card grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7 auto-rows-[210px] md:auto-rows-[240px]">
          {/* Long Term Retention */}
          <div className="group relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-b from-[#13131b] via-[#050509] to-[#050509] shadow-[0_30px_120px_rgba(0,0,0,0.9)]">
            <div className="absolute inset-0 opacity-80">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0, rgba(255,255,255,0.04) 60px, transparent 60px, transparent 120px), repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0, rgba(255,255,255,0.02) 36px, transparent 36px, transparent 72px)",
                }}
              />
              <div className="absolute inset-x-6 top-6 h-24 rounded-2xl bg-gradient-to-b from-white/[0.10] via-white/[0.03] to-transparent" />
              <div className="absolute inset-x-10 top-9 h-4 rounded-full bg-white/[0.06]" />
              <div className="absolute inset-x-10 top-16 h-3 rounded-full bg-white/[0.04]" />
              <div className="absolute inset-x-8 bottom-6 h-10 rounded-2xl border border-white/[0.06] bg-black/60" />
            </div>
            <div className="relative h-full flex items-end p-6">
              <p className="text-lg md:text-xl font-medium text-white">Long Term Retention</p>
            </div>
          </div>

          {/* Data secure (tall center card) */}
          <div className="group relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-b from-[#13131b] via-[#050509] to-[#050509] shadow-[0_30px_120px_rgba(0,0,0,0.9)] md:row-span-2">
            <div className="absolute inset-0 opacity-80">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),transparent_65%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(0,0,0,0.9),transparent_65%)]" />
              <div className="absolute inset-8 rounded-[30px] border border-white/[0.05]" />
              <div className="absolute inset-x-10 top-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              <div className="absolute inset-x-6 top-16 h-8 rounded-2xl bg-black/40 border border-white/[0.06]" />
              <div className="absolute inset-x-8 top-28 h-32 opacity-50 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.22),transparent_60%)]" />
            </div>
            <div className="relative h-full flex flex-col justify-between p-6">
              <div className="flex-1 flex items-center justify-center">
                <div className="relative w-40 h-40 md:w-44 md:h-44">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/[0.09] via-white/[0.02] to-transparent" />
                  <div className="absolute inset-4 rounded-full border border-white/[0.12]" />
                  <div className="absolute inset-10 rounded-full border border-white/[0.08]" />
                  <div className="absolute inset-16 rounded-2xl border border-white/[0.16] bg-black/60 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-xl border border-white/[0.18] bg-gradient-to-br from-white/[0.1] to-black/60 flex items-center justify-center">
                      <span className="block w-4 h-4 rounded-md border border-white/70" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 space-y-2">
                <h3 className="text-base md:text-lg font-medium text-white">Data secure</h3>
                <p className="text-xs md:text-sm text-white/60 max-w-xs">
                  Ensure that only the right people and approved devices can access your company&apos;s information.
                </p>
              </div>
            </div>
          </div>

          {/* Keyboard Shortcut */}
          <div className="group relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-b from-[#151520] via-[#050509] to-[#050509] shadow-[0_30px_120px_rgba(0,0,0,0.9)]">
            <div className="absolute inset-0 opacity-70">
              <div className="absolute inset-6 rounded-[30px] border border-white/[0.06]" />
              <div className="absolute inset-10 rounded-2xl border border-white/[0.05]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),transparent_60%)]" />
            </div>
            <div className="relative h-full flex flex-col items-center justify-center p-6">
              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-white/[0.12] bg-white/[0.03]">
                <span className="px-3 py-1 rounded-md border border-white/[0.18] bg-black/40 text-sm text-white/80">
                  ⌘
                </span>
                <span className="px-3 py-1 rounded-md border border-white/[0.18] bg-black/40 text-sm text-white/80">
                  K
                </span>
              </div>
              <p className="mt-4 text-sm md:text-base font-medium text-white/80">Keyboard Shortcut</p>
            </div>
          </div>

          {/* Effortless Team Collaboration */}
          <div className="group relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-b from-[#141420] via-[#050509] to-[#050509] shadow-[0_30px_120px_rgba(0,0,0,0.9)] md:row-span-2">
            <div className="absolute inset-0 opacity-90">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(255,255,255,0.10),transparent_70%)]" />
              <div className="absolute inset-x-4 bottom-28 h-40 rounded-full border border-white/[0.06]" />
              <div className="absolute inset-x-8 bottom-32 h-32 rounded-full border border-white/[0.05]" />
              <div className="absolute inset-x-12 bottom-40 h-24 rounded-full border border-white/[0.04]" />
              <div className="absolute inset-x-20 bottom-44 h-16 rounded-full border border-white/[0.03]" />
              <div className="absolute left-12 bottom-36 w-9 h-9 rounded-full bg-gradient-to-br from-[#60a5fa] to-[#22d3ee] border border-white/[0.2] flex items-center justify-center text-xs text-white/80">TXT</div>
              <div className="absolute left-28 bottom-28 w-8 h-8 rounded-full bg-gradient-to-br from-[#f97316] to-[#facc15] border border-white/[0.2] flex items-center justify-center text-xs text-white/80">IMG</div>
              <div className="absolute right-20 bottom-32 w-10 h-10 rounded-full bg-gradient-to-br from-[#a855f7] to-[#ec4899] border border-white/[0.2] flex items-center justify-center text-xs text-white/80">CODE</div>
            </div>
            <div className="relative h-full flex flex-col justify-end p-6 space-y-2 bg-gradient-to-t from-black/60 via-black/30 to-transparent">
              <h3 className="text-base md:text-lg font-medium text-white">
                Effortless Team Collaboration
              </h3>
              <p className="text-xs md:text-sm text-white/60 max-w-xs">
                Multi-modal perception for Text, Code, and Images.
              </p>
            </div>
          </div>

          {/* Gain Valuable Insights (chart card) */}
          <div className="group relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-b from-[#141420] via-[#050509] to-[#050509] shadow-[0_30px_120px_rgba(0,0,0,0.9)] md:row-span-2">
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),transparent_65%)]" />
              <div className="absolute inset-6 rounded-[30px] border border-white/[0.05]" />
              <div className="absolute inset-x-8 bottom-28 h-32">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 160 80"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="chartPurple" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#a855f7" stopOpacity="0.4" />
                      <stop offset="1" stopColor="#6366f1" stopOpacity="0.9" />
                    </linearGradient>
                    <linearGradient id="chartCyan" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#22c1c3" stopOpacity="0.4" />
                      <stop offset="1" stopColor="#0ea5e9" stopOpacity="0.9" />
                    </linearGradient>
                  </defs>

                  {/* Grid */}
                  <g stroke="#ffffff" strokeOpacity="0.04" strokeWidth="0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <line key={`h-${i}`} x1="0" y1={16 * i} x2="160" y2={16 * i} />
                    ))}
                    {Array.from({ length: 6 }).map((_, i) => (
                      <line key={`v-${i}`} x1={32 * i} y1="0" x2={32 * i} y2="80" />
                    ))}
                  </g>

                  {/* Lines */}
                  <polyline
                    points="0,65 25,60 45,50 65,52 90,40 115,30 140,26 160,20"
                    fill="none"
                    stroke="url(#chartPurple)"
                    strokeWidth="2.2"
                    strokeDasharray="4 2"
                  />
                  <polyline
                    points="0,72 20,70 40,65 60,58 80,54 100,46 130,40 160,34"
                    fill="none"
                    stroke="url(#chartCyan)"
                    strokeWidth="2.2"
                    strokeDasharray="4 2"
                  />

                  {/* Points */}
                  {[{ x: 90, y: 40 }, { x: 140, y: 26 }].map((p, i) => (
                    <g key={i}>
                      <circle cx={p.x} cy={p.y} r="3" fill="#a855f7" />
                      <circle cx={p.x} cy={p.y} r="6" fill="none" stroke="#a855f7" strokeOpacity="0.4" />
                    </g>
                  ))}
                  {[{ x: 100, y: 46 }, { x: 130, y: 40 }].map((p, i) => (
                    <g key={`c-${i}`}>
                      <circle cx={p.x} cy={p.y} r="3" fill="#22d3ee" />
                      <circle cx={p.x} cy={p.y} r="6" fill="none" stroke="#22d3ee" strokeOpacity="0.4" />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
            <div className="relative h-full flex flex-col justify-end p-6 space-y-2">
              <h3 className="text-base md:text-lg font-medium text-white">Gain Valuable Insights</h3>
              <p className="text-xs md:text-sm text-white/60 max-w-xs">
                Retrieval Accuracy: 98.4% (Vector: 40%, BM25: 40%, Graph: 20%)
              </p>
            </div>
          </div>

          {/* Sync with your mail */}
          <div className="group relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-b from-[#13131b] via-[#050509] to-[#050509] shadow-[0_30px_120px_rgba(0,0,0,0.9)]">
            <div className="absolute inset-0 opacity-80">
              <div className="absolute inset-x-8 top-8 h-4 rounded-full bg-gradient-to-r from-white/[0.1] via-white/[0.25] to-white/[0.08] blur-[1px]" />
              <div className="absolute inset-x-12 top-16 h-3 rounded-full bg-white/[0.06]" />
              <div className="absolute inset-x-10 top-20 h-2 rounded-full bg-black/60 border border-white/[0.06]" />
            </div>
            <div className="relative h-full flex items-end p-6">
              <p className="text-sm md:text-base font-medium text-white/80">Sync with your mail</p>
            </div>
          </div>

          {/* Seamless Integration Across All Levels */}
          <div className="group relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-b from-[#13131b] via-[#050509] to-[#050509] shadow-[0_30px_120px_rgba(0,0,0,0.9)]">
            <div className="absolute inset-0 opacity-90">
              <div className="absolute inset-8 top-8 bottom-28 rounded-[30px] border border-white/[0.06]" />
              <div className="absolute inset-14 top-14 bottom-32 rounded-2xl bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-black/80 border border-white/[0.14]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.12),transparent_70%)]" />
              <div className="absolute inset-20 top-20 bottom-36 rounded-xl border border-white/[0.22] bg-black/80 flex flex-col items-center justify-center text-[9px] tracking-[0.2em] text-white/60 font-mono">
                <span className="mb-1 text-white/70">Vector · Lexical · Graph</span>
                <span className="text-white/40">Tri-Brid Encoding</span>
              </div>
            </div>
            <div className="relative h-full flex flex-col justify-end p-6 space-y-2 bg-gradient-to-t from-black/60 via-black/30 to-transparent">
              <h3 className="text-base md:text-lg font-medium text-white">
                Seamless Integration Across All Levels
              </h3>
              <p className="text-xs md:text-sm text-white/60 max-w-xs">
                Atomization and tri-brid encoding for all data streams.
              </p>
            </div>
          </div>

          {/* Build your ideas! */}
          <div className="group relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-b from-[#151520] via-[#050509] to-[#050509] shadow-[0_30px_120px_rgba(0,0,0,0.9)]">
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.10),transparent_65%)]" />
              <div
                className="absolute inset-x-10 inset-y-6"
                style={{
                  backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
                  backgroundSize: "10px 10px",
                  opacity: 0.45,
                }}
              />
              <div className="absolute inset-8 rounded-[30px] border border-dashed border-white/[0.12]" />
            </div>
            <div className="relative h-full flex items-center justify-center p-6">
              <p className="text-base md:text-lg font-medium text-white/90">Build your ideas!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
