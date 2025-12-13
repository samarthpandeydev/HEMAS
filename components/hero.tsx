import { GL } from "./gl"

export function Hero() {
  return (
    <div className="relative w-full min-h-[100svh] overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <GL hovering={true} />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 18%, rgba(0,0,0,0.88) 32%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.0) 85%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55vh] z-10"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 35%, rgba(0,0,0,0.0) 100%)",
        }}
      />

       <div className="relative z-20 flex min-h-[100svh] w-full items-end px-4 md:px-6 lg:px-0 pb-28 pt-24 md:pt-32">
        <div className="mx-auto flex flex-col items-center text-center max-w-[620px] space-y-3 md:space-y-4">
          <div className="inline-flex items-center gap-1.5 border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-white/80 transition-all hover:border-white/15 hover:bg-white/10">
            <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
            <span className="hidden sm:inline text-white/60 text-[10px]">AI memory OS</span>
          </div>
          <h1 className="text-white text-3xl md:text-5xl lg:text-[54px] font-semibold tracking-tight leading-tight">
            AI agents forget.
            <br className="hidden md:block" /> HEMAS remembers.
          </h1>
          <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-[540px] mt-1">
            A living memory OS for Digital Twins. Persistent, encrypted, evolving state for every agent.
          </p>
          {/* Minimal illustration: three nodes and connections */}

          <div className="mt-5 flex flex-col items-center gap-3">
            <div>
              <button className="rounded-none border border-white/25 bg-white/10 px-6 py-2 text-sm md:text-base font-medium text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:border-white/30">
                Get early access
              </button>
            </div>
            <div
              className="inline-flex items-center gap-1 text-xs md:text-sm text-white/60 hover:text-white transition-colors"
            >
              <span>Learn more</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
