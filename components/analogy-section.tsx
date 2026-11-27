import { motion } from 'framer-motion';

// Custom Royal Icons
const RoyalFileTextIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 2V8H20" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <motion.path d="M16 13H8" stroke="url(#grad1)" strokeWidth="1.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 1.5, ease: "easeInOut" }} />
    <motion.path d="M16 17H8" stroke="url(#grad1)" strokeWidth="1.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 1.7, ease: "easeInOut" }} />
    <motion.path d="M10 9H8" stroke="url(#grad1)" strokeWidth="1.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 1.9, ease: "easeInOut" }} />
    <defs>
      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#06b6d4" />
        <stop offset="100%" stopColor="#34d399" />
      </linearGradient>
    </defs>
  </svg>
);

const RoyalCodeIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <motion.path d="M10 20L14 4" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <motion.path d="M17 17L22 12L17 7" stroke="url(#grad2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1, delay: 1.5 }} />
    <motion.path d="M7 7L2 12L7 17" stroke="url(#grad2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1, delay: 1.5 }} />
    <defs>
      <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#6366f1" />
        <stop offset="100%" stopColor="#a855f7" />
      </linearGradient>
    </defs>
  </svg>
);

const RoyalImageIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="18" height="18" rx="2" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
    <motion.circle cx="8.5" cy="8.5" r="1.5" stroke="url(#grad3)" strokeWidth="1.5" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.5, duration: 0.5 }} />
    <motion.path d="M21 15l-5-5L5 21" stroke="url(#grad3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.7, duration: 1 }} />
    <defs>
       <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f472b6" />
        <stop offset="100%" stopColor="#fb923c" />
      </linearGradient>
    </defs>
  </svg>
);

const coreNode = { id: 'core', x: 50, y: 50, size: 12 };
const particleNodes = Array.from({ length: 200 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
}));
const nodes = [coreNode, ...particleNodes];

const visualElements = [
  { icon: RoyalFileTextIcon, x: 20, y: 30 },
  { icon: RoyalCodeIcon, x: 80, y: 70 },
  { icon: RoyalImageIcon, x: 50, y: 50 },
];

export function AnalogySection() {
  return (
    <section className="relative w-full bg-white py-24 md:py-32 border-t border-gray-100 overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 md:px-8 text-center">
        <div className="space-y-4 mb-12">
          <p className="text-[10px] tracking-[0.28em] text-gray-500 uppercase">
            Living Memory Architecture
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-[36px] font-normal tracking-normal text-gray-900">
            The Hippocampus for the AI Cloud
          </h2>
          <p className="mx-auto max-w-3xl text-sm md:text-base text-gray-600">
            StateLayer treats memory as a biological process. Its Evolution Engine is always active, auto-linking concepts, consolidating knowledge, and gracefully archiving irrelevant data to keep the context window sharp.
          </p>
        </div>
      </div>
      <div className="relative w-full h-[400px] md:h-[600px]">
        <div className="absolute inset-0 bg-black" />
        <svg className="absolute inset-0 w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {particleNodes.map((node, i) => (
            <motion.line
              key={i}
              x1={`${coreNode.x}%`}
              y1={`${coreNode.y}%`}
              x2={`${node.x}%`}
              y2={`${node.y}%`}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="0.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: Math.random() * 2 }}
            />
          ))}
          {particleNodes.map((node, i) => (
            <motion.circle
              key={`comet-${i}`}
              r="1"
              fill="rgba(255,255,255,0.8)"
              initial={{ offsetDistance: "0%" }}
              animate={{ offsetDistance: "100%" }}
              transition={{ 
                duration: 3 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear"
              }}
            >
              <motion.path d={`M ${coreNode.x} ${coreNode.y} L ${node.x} ${node.y}`} />
            </motion.circle>
          ))}
        </svg>
        <div className="relative w-full h-full">
          {nodes.map((node) => (
            <motion.div
              key={node.id}
              className={`absolute rounded-full ${node.id === 'core' ? '' : 'bg-white/70'}`}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                width: node.size,
                height: node.size,
                translateX: '-50%',
                translateY: '-50%',
              }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 1, 0.7, 1], scale: 1 }}
              transition={{ duration: 2, delay: Math.random() * 1, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
            >
              {node.id === 'core' && (
                <>
                  <div className="absolute inset-0 rounded-full bg-cyan-400/80" />
                  <motion.div className="absolute inset-0 rounded-full border-2 border-cyan-400" animate={{ scale: [1, 1.6], opacity: [1, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }} />
                  <motion.div className="absolute inset-0 rounded-full border-2 border-cyan-400" animate={{ scale: [1, 2.2], opacity: [1, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 0.8 }} />
                </>
              )}
            </motion.div>
          ))}
          {visualElements.map((el, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{ left: `${el.x}%`, top: `${el.y}%`, translateX: '-50%', translateY: '-50%' }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 1 + i * 0.2 }}
              whileHover={{ scale: 1.1, zIndex: 10 }}
            >
              <div className="relative p-2 rounded-full bg-black/50 backdrop-blur-sm border border-white/10">
                <el.icon />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
