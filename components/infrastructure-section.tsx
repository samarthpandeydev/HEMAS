import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const animationSteps = [
  { title: 'The Spark', description: 'Multi-Modal Ingestion' },
  { title: 'The Analysis', description: 'Semantic, Lexical, Graph' },
  { title: 'The Vault', description: 'Zero-Trust Encryption' },
  { title: 'The Evolution', description: 'Zettelkasten Auto-Linking' },
  { title: 'The Recall', description: 'Weighted Ensemble Retrieval' },
];

export function InfrastructureSection() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end']
  });

  return (
    <section ref={targetRef} className="relative w-full bg-white py-24 md:py-32 border-t border-gray-100 h-[500vh]">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center">
        <div className="text-center space-y-4 mb-16 md:mb-20 px-4">
          <p className="text-[10px] tracking-[0.28em] text-gray-400 uppercase">
            System Architecture
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-[36px] font-normal tracking-normal text-gray-900">
          <h2 className="text-2xl md:text-3xl lg:text-[36px] font-light tracking-normal text-gray-900">
            The Journey of a Thought
          </h2>
          <p className="mx-auto max-w-3xl text-sm md:text-base text-gray-600">
            StateLayer treats every piece of data as a living thought, processing it through a multi-layered cognitive architecture. This is how a single query evolves from a spark of input to a synthesized insight.
          </p>
        </div>

        <div className="w-full max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center px-4">
          <div className="relative h-[340px]">
            {animationSteps.map((step, index) => {
              const opacity = useTransform(scrollYProgress, 
                [index / animationSteps.length, (index + 0.5) / animationSteps.length, (index + 1) / animationSteps.length],
                [0, 1, 0]
              );
              return (
                <motion.div 
                  key={index}
                  style={{ opacity }}
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-white/60">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
          <div className="relative h-[340px]">
            <div className="absolute inset-0 bg-[#020617] rounded-3xl border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.9)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.18)_0%,transparent_55%),radial-gradient(circle_at_bottom,rgba(56,189,248,0.12)_0%,transparent_60%)]" />
              <FlowchartDiagram progress={scrollYProgress} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const FlowchartDiagram = ({ progress }) => {
  const opacity1 = useTransform(progress, [0, 0.2, 0.25], [1, 1, 0]);
  const opacity2 = useTransform(progress, [0.2, 0.4, 0.45], [0, 1, 0]);
  const opacity3 = useTransform(progress, [0.4, 0.6, 0.65], [0, 1, 0]);
  const opacity4 = useTransform(progress, [0.6, 0.8, 0.85], [0, 1, 0]);
  const opacity5 = useTransform(progress, [0.8, 1.0], [0, 1]);

  const nodeY = 112;

  return (
    <div className="w-full h-[300px] md:h-[340px] flex items-center justify-center">
      <svg viewBox="0 0 400 260" className="w-full h-full">
        <defs>
          <linearGradient id="line-cyan" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="line-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
          <linearGradient id="line-purple" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>

        {/* Outer frame */}
        <rect
          x={16}
          y={16}
          width={368}
          height={228}
          rx={24}
          fill="transparent"
          stroke="rgba(148,163,184,0.35)"
        />

        {/* Step 1: Spark / Input bubble centered at top */}
        <motion.g style={{ opacity: opacity1 }}>
          <motion.rect
            x={90}
            y={36}
            width={220}
            height={40}
            rx={18}
            fill="rgba(15,23,42,1)"
            stroke="rgba(148,163,184,0.7)"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
          <text x={102} y={52} fill="#9ca3af" fontSize={7}>
            Input · The Spark
          </text>
          <text x={102} y={62} fill="#e5e7eb" fontSize={8}>
            "Remind me to email Alice about the Q3 merger."
          </text>

          {/* Beam to analysis row */}
          <motion.path
            d="M 200 76 L 200 108"
            stroke="url(#line-cyan)"
            strokeWidth={1}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </motion.g>

        {/* Step 2: Analysis row – 3 glass nodes aligned horizontally */}
        <motion.g style={{ opacity: opacity2 }}>
          {/* Semantic */}
          <rect
            x={60}
            y={nodeY}
            width={90}
            height={40}
            rx={12}
            fill="rgba(15,23,42,1)"
            stroke="rgba(56,189,248,0.7)"
          />
          <text x={70} y={128} fill="#22d3ee" fontSize={7}>
            Semantic
          </text>
          <text x={70} y={138} fill="#e5e7eb" fontSize={6}>
            [0.12, -0.98…]
          </text>

          {/* Lexical */}
          <rect
            x={155}
            y={nodeY}
            width={90}
            height={40}
            rx={12}
            fill="rgba(15,23,42,1)"
            stroke="rgba(56,189,248,0.7)"
          />
          <text x={165} y={128} fill="#22d3ee" fontSize={7}>
            Lexical
          </text>
          <text x={165} y={138} fill="#e5e7eb" fontSize={6}>
            Alice · Q3 · Merger
          </text>

          {/* Graph */}
          <rect
            x={250}
            y={nodeY}
            width={90}
            height={40}
            rx={12}
            fill="rgba(15,23,42,1)"
            stroke="rgba(56,189,248,0.7)"
          />
          <text x={260} y={128} fill="#22d3ee" fontSize={7}>
            Graph
          </text>
          <text x={260} y={138} fill="#e5e7eb" fontSize={6}>
            User — Alice
          </text>

          {/* Connectors from input to three nodes */}
          <line x1={200} y1={92} x2={105} y2={112} stroke="rgba(56,189,248,0.4)" strokeDasharray="3 3" />
          <line x1={200} y1={92} x2={200} y2={112} stroke="rgba(56,189,248,0.4)" strokeDasharray="3 3" />
          <line x1={200} y1={92} x2={295} y2={112} stroke="rgba(56,189,248,0.4)" strokeDasharray="3 3" />
        </motion.g>

        {/* Step 3: Vault – centered below analysis row */}
        <motion.g style={{ opacity: opacity3 }}>
          <motion.circle
            cx={200}
            cy={178}
            r={20}
            fill="rgba(250,204,21,0.12)"
            stroke="url(#line-gold)"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
          <motion.rect
            x={190}
            y={170}
            width={20}
            height={14}
            rx={4}
            fill="#020617"
            stroke="#facc15"
            initial={{ y: 4 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          />
          <motion.rect
            x={194}
            y={174}
            width={12}
            height={6}
            rx={2}
            fill="#facc15"
            initial={{ scaleY: 0.3 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          />

          {/* Connectors from analysis nodes down into the vault */}
          <line x1={105} y1={152} x2={200} y2={172} stroke="rgba(250,204,21,0.35)" strokeDasharray="3 3" />
          <line x1={200} y1={152} x2={200} y2={172} stroke="rgba(250,204,21,0.35)" strokeDasharray="3 3" />
          <line x1={295} y1={152} x2={200} y2={172} stroke="rgba(250,204,21,0.35)" strokeDasharray="3 3" />

          <text x={140} y={206} fill="#facc15" fontSize={7}>
            Zero-Trust Encryption (AES-256)
          </text>
        </motion.g>

        {/* Step 4: Evolution – new link to Finance Dept */}
        <motion.g style={{ opacity: opacity4 }}>
          <circle
            cx={200}
            cy={178}
            r={16}
            fill="rgba(129,140,248,0.10)"
            stroke="rgba(129,140,248,0.6)"
          />
          <circle
            cx={320}
            cy={90}
            r={8}
            fill="rgba(236,72,153,0.25)"
            stroke="rgba(236,72,153,0.9)"
          />
          <text x={292} y={80} fill="#e5e7eb" fontSize={6}>
            Finance Dept
          </text>
          <motion.line
            x1={200}
            y1={178}
            x2={320}
            y2={90}
            stroke="url(#line-purple)"
            strokeWidth={1}
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, repeatType: 'mirror' }}
          />
          <motion.circle
            cx={320}
            cy={90}
            r={3}
            fill="rgba(236,72,153,0.9)"
            animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <text x={116} y={222} fill="#a855f7" fontSize={7}>
            Zettelkasten-style auto-linking inside the graph
          </text>
        </motion.g>

        {/* Step 5: Retrieval – search bar + answer card, centered */}
        <motion.g style={{ opacity: opacity5 }}>
          <motion.rect
            x={80}
            y={32}
            width={240}
            height={26}
            rx={13}
            fill="rgba(15,23,42,1)"
            stroke="rgba(148,163,184,0.7)"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
          />
          <text x={94} y={48} fill="#9ca3af" fontSize={7}>
            Who do I need to email?
          </text>

          <motion.rect
            x={110}
            y={174}
            width={220}
            height={56}
            rx={14}
            fill="rgba(15,23,42,1)"
            stroke="rgba(148,163,184,0.75)"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          />
          <text x={122} y={192} fill="#e5e7eb" fontSize={7}>
            Email Alice (Finance Dept)
          </text>
          <text x={122} y={204} fill="#9ca3af" fontSize={6}>
            regarding the Q3 Merger
          </text>
          <text x={122} y={216} fill="#a5b4fc" fontSize={6}>
            Weighted Ensemble Retrieval
          </text>
        </motion.g>
      </svg>
    </div>
  );
};
