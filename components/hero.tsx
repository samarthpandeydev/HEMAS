export function Hero() {
  return (
    <div className="relative w-full min-h-[100svh] overflow-hidden bg-white">
       <div className="relative z-20 flex min-h-[100svh] w-full items-end px-4 md:px-6 lg:px-0 pb-28 pt-24 md:pt-32">
        <div className="mx-auto flex flex-col items-center text-center max-w-[620px] space-y-3 md:space-y-4">
          <div className="inline-flex items-center gap-1.5 border border-gray-200 bg-white px-2.5 py-0.5 text-[10px] text-gray-500 transition-all hover:border-gray-300 hover:bg-gray-50 font-light">
            <span className="relative h-1.5 w-1.5 rounded-full bg-gray-900" />
            <span className="hidden sm:inline text-gray-500 text-[10px]">AI memory OS</span>
          </div>
          <h1 className="text-gray-900 text-4xl md:text-6xl lg:text-[72px] font-sans font-light tracking-[-0.025em] leading-[1.1]">
            AI agents forget.
            <br className="hidden md:block" /> HEMAS remembers.
          </h1>
          <p className="text-gray-600 text-sm md:text-lg leading-relaxed max-w-[540px] mt-4 font-light tracking-normal">
            A living memory OS for Digital Twins. Persistent, encrypted, evolving state for every agent.
          </p>
          {/* Minimal illustration: three nodes and connections */}

          <div className="mt-5 flex flex-col items-center gap-3">
            <div>
              <button className="rounded-none border border-gray-400 bg-gray-100 px-6 py-2 text-sm md:text-base text-gray-900 backdrop-blur-sm transition-all hover:bg-gray-200 hover:border-gray-500 font-light">
                Get early access
              </button>
            </div>
            <div
              className="inline-flex items-center gap-1 text-xs md:text-sm text-gray-500 hover:text-gray-900 transition-colors font-light"
            >
              <span>Learn more</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
