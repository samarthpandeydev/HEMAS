import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { GlowingBorder } from './ui/glowing-border';
import { Lock, Share2, BrainCircuit } from 'lucide-react';

const steps = [
  { title: 'The Spark', description: 'Multi-Modal Ingestion' },
  { title: 'The Analysis', description: 'Semantic, Lexical, Graph' },
  { title: 'The Vault', description: 'Zero-Trust Encryption' },
  { title: 'The Evolution', description: 'Synthesis & API Output' },
];

const codeSnippet = `
from statelayer import StateLayerClient

client = StateLayerClient(api_key="sk_...")

# Search with synthesized insights
results = client.search(
    query="What are the risks with Acme?",
    user_id="user_123",
    synthesize=True
)

print(results.synthesis)
# Output: "The primary risk is the upcoming
# merger with Beta Ltd, which is marked as High-Risk."
`;

const SparkAnimation = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full flex items-center justify-center">
    <motion.div
      className="w-8 h-8 bg-cyan-400 rounded-full shadow-[0_0_20px_5px_rgba(6,182,212,0.7)]"
      animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    />
  </motion.div>
);

const AnalysisAnimation = () => {
  const numNodes = 12;
  const nodes = Array.from({ length: numNodes }).map(() => ({ x: Math.random() * 360 + 20, y: Math.random() * 260 + 20, size: Math.random() * 2 + 1.5 }));
  return (
    <motion.svg viewBox="0 0 400 300" className="w-full h-full" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { staggerChildren: 0.1 } }} exit={{ opacity: 0 }}>
      {nodes.map((node, i) => (
        <motion.circle key={i} cx={node.x} cy={node.y} r={node.size} fill="rgba(255,255,255,0.7)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} />
      ))}
      {nodes.map((n1, i) => nodes.slice(i + 1, i + 3).map((n2, j) => (
        <motion.line key={`${i}-${j}`} x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y} stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.5 + (i + j) * 0.1 }} />
      )))}
      <BrainCircuit className="w-16 h-16 text-white/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
    </motion.svg>
  );
};

const VaultAnimation = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.5 } }} exit={{ opacity: 0 }} className="w-full h-full flex items-center justify-center">
    <motion.div initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: 'backOut' }}>
      <Lock className="w-20 h-20 text-cyan-300/80" />
    </motion.div>
  </motion.div>
);

const EvolutionAnimation = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.5 } }} exit={{ opacity: 0 }} className="w-full h-full p-4 md:p-6">
    <pre className="text-left text-[10px] md:text-xs text-white/70 whitespace-pre-wrap">
      <code>{codeSnippet}</code>
    </pre>
    <Share2 className="w-16 h-16 text-white/10 absolute bottom-4 right-4" />
  </motion.div>
);

export function SystemArchitectureSection() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep(prev => (prev + 1) % steps.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const renderAnimation = () => {
    switch (step) {
      case 0: return <SparkAnimation />;
      case 1: return <AnalysisAnimation />;
      case 2: return <VaultAnimation />;
      case 3: return <EvolutionAnimation />;
      default: return null;
    }
  };

  return (
    <section className="relative w-full bg-white py-24 md:py-32 border-t border-gray-100">
      <div className="mx-auto max-w-5xl px-4 md:px-8 text-center">
        <div className="space-y-4 mb-12 md:mb-16">
          <p className="text-[10px] tracking-[0.28em] text-gray-400 uppercase">
            System Architecture
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-[36px] font-light tracking-normal text-gray-900">
            The Journey of a Thought
          </h2>
          <p className="mx-auto max-w-3xl text-sm md:text-base text-gray-600">
            StateLayer treats every piece of data as a living thought, processing it through a multi-layer ad cognitive architecture. This is how a simple query evolves from a spark of input to a synthesized insight.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <motion.div className="text-left h-24" key={step}>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              >
                <h3 className="text-xl font-semibold text-white">{steps[step].title}</h3>
                <p className="text-white/60 mt-2">{steps[step].description}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <div className="md:col-span-2 h-80">
            <GlowingBorder className="w-full h-full rounded-2xl">
              <div className="w-full h-full bg-black/60 rounded-2xl relative overflow-hidden">
                <AnimatePresence mode="wait">
                  {renderAnimation()}
                </AnimatePresence>
              </div>
            </GlowingBorder>
          </div>
        </div>
      </div>
    </section>
  );
}
