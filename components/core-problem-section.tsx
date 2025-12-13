import { motion } from 'framer-motion';
import { XCircle, CheckCircle } from 'lucide-react';

const comparisonData = [
  { feature: 'Memory Span', stateless: 'Session-based (Ephemeral)', stateful: 'Infinite (Persistent)' },
  { feature: 'Context Window', stateless: 'Limited (e.g., 128k tokens)', stateful: 'Unlimited (Dynamic Retrieval)' },
  { feature: 'Learning Mode', stateless: 'Static (Pre-trained weights)', stateful: 'Dynamic (Real-time updates)' },
  { feature: 'Data Structure', stateless: 'Unstructured Text Chunks', stateful: 'Structured Knowledge Graph' },
  { feature: 'Security', stateless: 'Implicit Trust (Cloud)', stateful: 'Zero-Trust (Sovereign Vault)' },
];

const Corner = ({ className }: { className: string }) => (
  <motion.div
    className={`absolute w-5 h-5 border-white/30 ${className}`}
    initial={{ opacity: 0, scale: 0.5 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay: 0.2 }}
    viewport={{ once: true }}
  />
);

export function CoreProblemSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="relative w-full bg-black py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <p className="text-[10px] tracking-[0.28em] text-white/45 uppercase">
            The Core Problem
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-[36px] font-semibold tracking-tight text-white">
            The Amnesia of Modern AI
          </h2>
          <p className="mx-auto max-w-3xl text-sm md:text-base text-white/60">
            Current AI architectures suffer from a catastrophic lack of continuity. HEMAS provides the stateful future, transforming amnesic processors into true digital intelligences.
          </p>
        </div>

        {/* Futuristic Comparison Grid */}
        <div className="relative rounded-2xl border border-white/10 bg-black/30 p-1.5">
          <Corner className="top-0 left-0 border-t border-l" />
          <Corner className="top-0 right-0 border-t border-r" />
          <Corner className="bottom-0 left-0 border-b border-l" />
          <Corner className="bottom-0 right-0 border-b border-r" />

          <div className="relative rounded-lg bg-black/60 backdrop-blur-sm overflow-hidden">
            <div className="absolute inset-0 -z-10 animate-pulse bg-gradient-to-br from-indigo-900/20 via-black/10 to-cyan-900/20 opacity-20" />
            
            {/* Header */}
            <motion.div 
              className="grid grid-cols-3 text-sm font-medium text-white/90 border-b border-white/10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="p-4 md:p-5 font-mono text-white/60">Feature</div>
              <div className="p-4 md:p-5 text-white/50">Stateless AI (Current)</div>
              <div className="p-4 md:p-5 text-white relative">
                Stateful AI (HEMAS)
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/4 h-0.5 bg-cyan-400/70 blur-sm" />
              </div>
            </motion.div>

            {/* Rows */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {comparisonData.map((item, i) => (
                <motion.div 
                  key={i} 
                  className="grid grid-cols-3 items-center border-t border-white/5 group transition-all duration-300 hover:bg-white/5"
                  variants={itemVariants}
                >
                  <div className="p-4 md:p-5 font-mono text-white/60 text-sm">
                    {item.feature}
                  </div>
                  <div className="p-4 md:p-5 text-white/50 flex items-center gap-2 text-sm">
                    <XCircle className="w-4 h-4 text-white/20 flex-shrink-0 transition-colors group-hover:text-red-400" />
                    <span>{item.stateless}</span>
                  </div>
                  <div className="p-4 md:p-5 text-white/80 flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-white/30 flex-shrink-0 transition-colors group-hover:text-cyan-300" />
                    <span>{item.stateful}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
