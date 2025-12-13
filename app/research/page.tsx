import Link from "next/link";
import { FinalCtaSection } from "@/components/final-cta-section";
import { researchArticles } from "@/lib/research-data";

export default function ResearchPage() {
  return (
    <main className="min-h-screen w-full bg-black text-white pb-24">
      <section className="relative w-full border-b border-white/5 bg-gradient-to-b from-white/[0.03] to-black">
        <div className="mx-auto max-w-5xl px-4 md:px-8 py-16 md:py-24">
          <p className="text-[10px] tracking-[0.32em] text-white/45 uppercase mb-4">
            Research
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-[40px] font-semibold tracking-tight mb-4">
            Frontier memory research
          </h1>
          <p className="max-w-2xl text-sm md:text-base text-white/65 mb-6">
            Deep dives, benchmarks, and case studies on what happens when agents are given
            a persistent, structured memory layer instead of a shrinking context window.
          </p>
          <Link
            href="/#research"
            className="inline-flex items-center text-xs md:text-sm text-white/60 hover:text-white/90 transition-colors"
          >
            ← Back to overview
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 md:px-8 pt-12 md:pt-16 space-y-16 md:space-y-20">
        {researchArticles.map((article) => (
          <article
            key={article.slug}
            id={article.slug}
            className="scroll-mt-24 rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
          >
            <div className="mb-6 md:mb-8 space-y-3">
              <p className="text-[10px] tracking-[0.32em] text-white/45 uppercase">{article.tag}</p>
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight">{article.title}</h2>
              <p className="text-xs md:text-sm text-white/65 max-w-2xl">{article.summary}</p>
            </div>

            <div className="flex items-center justify-between text-[11px] md:text-xs text-white/55 mt-4 md:mt-2">
              {article.readingTime && <span>{article.readingTime}</span>}
              <Link
                href={`/research/${article.slug}`}
                className="inline-flex items-center gap-1 text-white/70 hover:text-white/95 transition-colors"
              >
                <span>Open case study</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </section>

      <FinalCtaSection />
    </main>
  );
}
