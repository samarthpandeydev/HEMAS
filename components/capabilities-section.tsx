const capabilities = [
  {
    title: "Fine-tuning & feedback",
    body: "Adapt foundation models to your products and data with continuous, structured feedback loops.",
  },
  {
    title: "Memory-native agents",
    body: "Give every agent a durable memory spine that spans conversations, tools, and environments.",
  },
  {
    title: "Enterprise data layer",
    body: "Plug into lakes, warehouses, and event streams without copying data across systems.",
  },
];

const capabilityGrid = [
  "Hybrid Retrieval",
  "Zettelkasten Engine",
  "Sovereign Vault",
  "Multi-Modal Perception",
  "Knowledge Graph",
  "Audit Trail",
  "Zero-Trust",
  "On-Prem / VPC",
  "Agent APIs",
];

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="relative w-full bg-black py-24 md:py-32 border-t border-white/5"
    >
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="grid gap-14 md:gap-20 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-start">
          <div className="space-y-8 text-sm md:text-base text-white/60">
            {capabilities.map((item) => (
              <div key={item.title} className="border-b border-white/10 pb-6 last:border-b-0">
                <h3 className="text-sm md:text-base font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-[#0B0F19]/60 ring-1 ring-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.6)] aspect-[4/3]">
            <div className="absolute -inset-px pointer-events-none bg-gradient-to-br from-white/[0.06] via-transparent to-transparent" />
            <div className="absolute inset-5 grid grid-cols-3 grid-rows-3 gap-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-[#0E1220] ring-1 ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_8px_20px_rgba(0,0,0,0.45)] flex items-center justify-center text-[10px] text-white/55"
                >
                  {capabilityGrid[i]}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 text-center">
          <p className="text-[10px] tracking-[0.28em] text-white/45 uppercase">
            Providers we plug into
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-white/60">
            <span>Open models</span>
            <span>Closed models</span>
            <span>Custom stacks</span>
            <span>On-prem</span>
          </div>
        </div>
      </div>
    </section>
  );
}
