import Link from "next/link";
import { researchArticles } from "@/lib/research-data";

const researchCards = researchArticles;

export function ResearchSection() {
  return (
    <section
      id="research"
      className="relative w-full bg-black py-24 md:py-32 border-t border-white/5"
    >
      <div className="absolute inset-x-0 -top-40 bottom-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(129,140,248,0.22)_0%,transparent_55%)]" />

      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <p className="text-[10px] tracking-[0.32em] text-white/45 uppercase">
            Memory Lab
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-[56px] font-semibold tracking-tight text-white">
            Frontier memory research
          </h2>
          <p className="mx-auto max-w-2xl text-sm md:text-lg text-white/70">
            Experiments, architectures, and safety work on what happens when AI
            systems are allowed to remember months instead of minutes.
          </p>
        </div>

        <div className="grid gap-6 md:gap-7 md:grid-cols-3">
          {researchCards.map((card) => (
            <Link
              key={card.slug}
              href={`/research/${card.slug}`}
              className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <article className="h-full flex flex-col justify-between bg-white/[0.03] p-6 border border-white/10 transition-all group-hover:border-white/20 group-hover:bg-white/[0.04] group-hover:-translate-y-1">
                <div className="space-y-3.5">
                  <p className="text-[10px] tracking-[0.32em] text-white/45 uppercase">
                    {card.tag}
                  </p>
                  <h3 className="text-sm md:text-base font-semibold text-white leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-white/65 leading-snug">
                    {card.summary}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between text-[11px] text-white/60">
                  <span className="text-white/55">
                    {card.readingTime ?? "Case study"}
                  </span>
                  <div className="inline-flex items-center gap-1 group-hover:text-white/90">
                    <div className="inline-flex items-center gap-1 group-hover:text-white/90">
                      <span>Read case study</span>
                      <span className="transition-transform group-hover:translate-x-0.5">↗</span>
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
