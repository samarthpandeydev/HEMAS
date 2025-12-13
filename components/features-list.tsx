import { CheckIcon } from "@radix-ui/react-icons";

const DigitalTwinVisual = () => (
  <svg viewBox="0 0 100 100" className="h-48 w-48 text-white/20" fill="none">
    <circle cx="50" cy="50" r="4" fill="#fff" fillOpacity="0.3" />
    <path
      d="M50 50 L30 35 M50 50 L70 35 M50 50 L30 65 M50 50 L70 65 M50 50 L25 50 M50 50 L75 50"
      stroke="#fff"
      strokeWidth="0.5"
      strokeOpacity="0.3"
    />
    <circle cx="30" cy="35" r="3" stroke="#fff" strokeWidth="0.5" strokeOpacity="0.3" />
    <circle cx="70" cy="35" r="3" stroke="#fff" strokeWidth="0.5" strokeOpacity="0.3" />
    <circle cx="30" cy="65" r="3" stroke="#fff" strokeWidth="0.5" strokeOpacity="0.3" />
    <circle cx="70" cy="65" r="3" stroke="#fff" strokeWidth="0.5" strokeOpacity="0.3" />
    <circle cx="25" cy="50" r="3" stroke="#fff" strokeWidth="0.5" strokeOpacity="0.3" />
    <circle cx="75" cy="50" r="3" stroke="#fff" strokeWidth="0.5" strokeOpacity="0.3" />
  </svg>
);

const AgenticCortexVisual = () => (
  <svg viewBox="0 0 100 100" className="h-48 w-48 text-white/25" fill="#fff" fillOpacity="0.3">
    {[...Array(5)].map((_, i) => (
      <circle key={`l1-${i}`} cx="20" cy={20 + i * 15} r="2" />
    ))}
    {[...Array(4)].map((_, i) => (
      <circle key={`l2-${i}`} cx="50" cy={27.5 + i * 15} r="2" />
    ))}
    {[...Array(5)].map((_, i) => (
      <circle key={`l3-${i}`} cx="80" cy={20 + i * 15} r="2" />
    ))}
    <path
      d="M20 20 L50 27.5 M20 20 L50 42.5 M20 35 L50 27.5 M20 35 L50 42.5 M20 35 L50 57.5 M20 50 L50 42.5 M20 50 L50 57.5 M20 50 L50 72.5 M20 65 L50 57.5 M20 65 L50 72.5 M20 80 L50 72.5"
      stroke="#fff"
      strokeWidth="0.25"
      strokeOpacity="0.3"
    />
    <path
      d="M50 27.5 L80 20 M50 27.5 L80 35 M50 42.5 L80 20 M50 42.5 L80 35 M50 42.5 L80 50 M50 57.5 L80 35 M50 57.5 L80 50 M50 57.5 L80 65 M50 72.5 L80 50 M50 72.5 L80 65 M50 72.5 L80 80"
      stroke="#fff"
      strokeWidth="0.25"
      strokeOpacity="0.3"
    />
  </svg>
);

const SovereignVaultVisual = () => (
  <svg viewBox="0 0 100 100" className="h-48 w-48 text-white/20" fill="none">
    <path
      d="M50 20 L80 35 V65 L50 80 L20 65 V35 Z"
      stroke="#fff"
      strokeWidth="0.5"
      strokeOpacity="0.3"
    />
    <path
      d="M50 28 L72 40 V60 L50 72 L28 60 V40 Z"
      stroke="#fff"
      strokeWidth="0.5"
      strokeOpacity="0.3"
    />
    <path
      d="M50 36 L65 45 V55 L50 64 L35 55 V45 Z"
      stroke="#fff"
      strokeWidth="0.5"
      strokeOpacity="0.3"
    />
    <circle cx="50" cy="50" r="2" fill="#fff" fillOpacity="0.3" />
  </svg>
);

const features = [
  {
    title: "Digital Twin Workspace",
    description:
      "Turn raw notes, emails, and documents into a living memory graph that thinks alongside your team.",
    visual: <DigitalTwinVisual />,
    points: [
      "Autonomous synthesis of meetings, docs, and chats",
      "Context-aware recall across years of decisions",
      "No manual tagging or folder management needed",
    ],
  },
  {
    title: "Agentic Cortex API",
    description:
      "Give every agent a high-throughput hippocampus with tri-brid retrieval built in.",
    visual: <AgenticCortexVisual />,
    points: [
      "Weighted Vector · BM25 · Graph ensemble",
      "Sub-60ms cognitive queries at production scale",
      "Drop-in state layer for any LLM stack",
    ],
  },
  {
    title: "Sovereign Knowledge Vault",
    description:
      "Zero-trust memory infrastructure designed for regulated enterprises.",
    visual: <SovereignVaultVisual />,
    points: [
      "App-layer AES-256 encryption before disk",
      "Immutable audit trails on every memory access",
      "Granular, tenant-level isolation by design",
    ],
  },
];

export function FeaturesList() {
  return (
    <section className="relative w-full bg-black py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mb-12 md:mb-16 space-y-3 text-center">
          <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-white/40">
            Memory Architecture
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-[36px] font-semibold tracking-tight text-white">
            A Living Cognitive System
          </h2>
          <p className="mx-auto max-w-2xl text-sm md:text-base text-white/60">
            HEMAS is not a static database. It is an active, evolving memory layer designed for the
            complex demands of modern AI agents.
          </p>
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="flex min-h-96 w-full flex-col rounded-2xl border border-white/10 bg-[#0A0A0A] p-1 md:flex-row md:odd:flex-row-reverse"
            >
              <figure className="p-2 md:h-auto md:w-[480px] xl:w-[560px]">
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-white/[0.07] bg-black/30 p-8">
                  <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(100,100,150,0.1),transparent_40%)]" />
                  {feature.visual}
                </div>
              </figure>
              <div className="flex flex-col gap-8 p-5 pt-6 md:flex-1 md:p-10">
                <div className="flex flex-col items-start gap-2">
                  <h3 className="text-3xl font-medium text-white/90 md:text-4xl">
                    {feature.title}
                  </h3>
                  <p className="font-normal text-white/50 text-base md:text-lg">{feature.description}</p>
                </div>
                <ul className="flex flex-col items-start gap-3 pl-2 md:text-lg">
                  {feature.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-4 font-normal text-white/60"
                    >
                      <span className="flex size-6 items-center justify-center rounded-full bg-white/10">
                        <CheckIcon className="text-white/70" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
