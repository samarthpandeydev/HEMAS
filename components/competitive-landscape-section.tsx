import { motion } from 'framer-motion';

const benchmarkData = [
  {
    name: 'Vector Only',
    accuracy: '64.5%',
    latency: '~40 ms',
    stability: 'High variance on long documents',
    color: 'bg-red-500/10 border-red-500/40',
    caption: 'Single-vector retrieval baseline. Fast, but quickly forgets edge cases and rare entities.',
  },
  {
    name: 'Vector+BM25',
    accuracy: '82.1%',
    latency: '~55 ms',
    stability: 'More stable, but brittle on paraphrases',
    color: 'bg-amber-400/5 border-amber-300/40',
    caption: 'Hybrid lexical + vector search. Better coverage, but still treats each query as a fresh lookup.',
  },
  {
    name: 'StateLayer (Tri-Brid)',
    accuracy: '98.4%',
    latency: '~60 ms',
    stability: 'Consistent across long-horizon sessions',
    color: 'bg-cyan-400/10 border-cyan-300/50',
    caption: 'Tri-brid WER across vector, BM25, and graph. Treats memory as a living index, not a static store.',
  },
];

export function CompetitiveLandscapeSection() {
  return (
    <section className="relative w-full bg-black py-24 md:py-32 border-t border-white/5">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(148,163,184,0.25)_0%,transparent_55%)]" />
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-[36px] font-semibold tracking-tight text-white">
            Weighted Ensemble Retrieval
          </h2>
          <p className="mx-auto max-w-3xl text-sm md:text-base text-white/60">
            Standard RAG is fuzzy and often fails. StateLayer implements a Weighted Ensemble Retrieval (WER) algorithm, combining three distinct search modalities for unparalleled accuracy.
          </p>
        </div>

        <div className="relative w-full rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] via-black/70 to-black/95 px-4 py-5 md:px-8 md:py-7">
          <div className="hidden md:grid grid-cols-[1.4fr,0.9fr,1.1fr,1.8fr] text-[11px] text-white/45 border-b border-white/10 pb-3 mb-4">
            <span>Method</span>
            <span className="text-right">Top-1 accuracy</span>
            <span className="text-right">Typical latency</span>
            <span>What this feels like in production</span>
          </div>

          <div className="hidden md:grid grid-cols-[1.4fr,0.9fr,1.1fr,1.8fr] gap-y-4 text-xs text-white/75">
            {benchmarkData.map((item, i) => (
              <motion.div
                key={item.name}
                className={`contents`}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.15, ease: 'easeOut' }}
                viewport={{ once: true, amount: 0.4 }}
              >
                <div className={`rounded-full px-3 py-1 mr-3 inline-flex items-center justify-start border ${item.color}`}>
                  <span className="text-[11px] font-medium text-white/85">{item.name}</span>
                </div>
                <div className="text-right font-semibold text-white/90">
                  {item.accuracy}
                </div>
                <div className="text-right text-white/70">{item.latency}</div>
                <div className="text-white/70 text-[11px] leading-snug">
                  {item.caption}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile layout: stacked cards */}
          <div className="grid md:hidden gap-4 text-xs text-white/75">
            {benchmarkData.map((item, i) => (
              <motion.div
                key={item.name}
                className={`rounded-2xl border ${item.color} p-4 space-y-2 bg-black/40`}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.12, ease: 'easeOut' }}
                viewport={{ once: true, amount: 0.4 }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-white/85">{item.name}</span>
                  <span className="text-xs font-semibold text-white/90">{item.accuracy}</span>
                </div>
                <p className="text-[11px] text-white/65">Latency: {item.latency}</p>
                <p className="text-[11px] text-white/70 leading-snug">{item.caption}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
