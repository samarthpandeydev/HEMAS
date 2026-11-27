import Link from "next/link";
import { researchArticles } from "@/lib/research-data";

const researchCards = researchArticles;

export function ResearchSection() {
  return (
    <section className="relative w-full bg-[var(--cream)] py-32 md:py-40 border-t border-[var(--line)]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center space-y-4 mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-light tracking-normal text-[var(--ink)] leading-[1.1]">
            Frontier memory research
          </h2>
          <p className="mx-auto max-w-2xl text-base md:text-lg text-[var(--ink-muted)] font-light">
            Experiments, architectures, and safety work on what happens when AI
            systems are allowed to remember months instead of minutes.
          </p>
        </div>

        <div className="grid gap-6 md:gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {researchCards.map((card) => (
            <Link
              key={card.slug}
              href={`/research/${card.slug}`}
              className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]/20 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--cream)]"
            >
              <article className="h-full flex flex-col justify-between bg-[var(--cream-soft)] p-5 md:p-6 border border-[var(--line)] transition-all group-hover:border-[var(--line-strong)] group-hover:bg-[var(--cream)] group-hover:-translate-y-0.5">
                <div className="space-y-3.5">
                  <p className="text-xs tracking-[0.2em] text-[var(--ink-faint)] uppercase">
                    {card.tag}
                  </p>
                  <h3 className="text-base md:text-lg font-light text-[var(--ink)] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed font-light">
                    {card.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between text-xs text-[var(--ink-faint)]">
                  <span>
                    {card.readingTime ?? "Case study"}
                  </span>
                  <div className="inline-flex items-center gap-1 group-hover:text-[var(--ink)]">
                    <div className="inline-flex items-center gap-1">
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
