export function EnterpriseHeroSection() {
  const partners = ["NOVA", "COHERE LABS", "ADEPTIVE", "CHARACTER GRID"];

  return (
    <section
      id="enterprise"
      className="relative w-full bg-black py-24 md:py-32 border-t border-white/5"
    >
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-[10px] md:text-xs tracking-[0.28em] text-white/45 uppercase">
          <span>TRUSTED BY TEAMS BUILDING AGENTS</span>
          <div className="flex flex-wrap items-center gap-6 text-[11px] md:text-sm text-white/60 tracking-[0.08em] uppercase">
            {partners.map((logo) => (
              <span key={logo} className="text-white/55">
                {logo}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-14 md:mt-16 text-center space-y-5">
          <p className="text-[10px] tracking-[0.28em] text-white/45 uppercase">
            For the AI enterprise
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-[44px] font-semibold tracking-tight text-white">
            Full-stack memory solutions
          </h2>
          <p className="mx-auto max-w-3xl text-sm md:text-base text-white/60">
            Outcomes delivered with production-ready data, models, and agent
            infrastructure tuned for long-running memories.
          </p>
          <button className="mt-6 inline-flex items-center justify-center rounded-full border border-white/20 bg-white text-black px-5 py-2 text-xs font-medium tracking-wide hover:bg-transparent hover:text-white transition-colors">
            Book a demo →
          </button>
        </div>
      </div>
    </section>
  );
}
