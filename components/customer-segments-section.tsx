import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const segments = [
  {
    id: 'ai-startups',
    name: 'AI Startups & Developers (B2D)',
    title: 'The Empire: "Stripe for Memory"',
    marketSize: '$15B by 2030',
    strategy: 'Become the default infrastructure.',
    subSegments: [
      {
        name: 'Vertical AI Startups',
        who: 'Companies building specialized agents (Legal AI, Medical AI, Coding Assistants)',
        pain: 'Spending 6 months building RAG pipelines that still hallucinate',
        valueProp: '`pip install statelayer` → Production-ready memory in 5 minutes',
      },
      {
        name: 'Internal AI Teams (Fortune 500)',
        who: 'Innovation labs building internal AI tools',
        pain: 'IT won\'t approve 5 different SaaS tools (Pinecone + Neo4j + Redis)',
        valueProp: 'Single vendor, single API, single invoice',
      },
      {
        name: 'AI Platform Builders',
        who: 'Companies building "AI Operating Systems" (like Vercel AI SDK, LangChain)',
        pain: 'Need a reference memory layer to recommend to users',
        valueProp: 'White-label partnership, revenue share',
      },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise (B2B)',
    title: 'The Fortress: "Sovereign Vault"',
    marketSize: '$25B by 2030',
    strategy: 'Unlock regulated industries.',
    subSegments: [
      {
        name: 'Financial Services',
        pain: 'Cannot send trading strategies to public clouds (IP theft risk)',
        valueProp: 'On-premise Sovereign Vault with Zero-Trust encryption',
        useCase: '"Analyst Agent" that remembers market research, trading patterns',
      },
      {
        name: 'Healthcare',
        pain: 'HIPAA compliance blocks AI adoption (patient data cannot leave premises)',
        valueProp: 'HIPAA-compliant Vault with immutable audit logs',
        useCase: '"Clinical Assistant" that remembers patient history across visits',
      },
    ],
  },
  {
    id: 'platform-integrations',
    name: 'Platform Integrations (B2B2D)',
    title: 'The Ecosystem: "Intel Inside"',
    marketSize: '$10B by 2030',
    strategy: 'Power other platforms.',
    subSegments: [
      {
        name: 'No-Code AI Builders',
        who: 'Platforms like Zapier, Make, Bubble',
        valueProp: 'Native "Memory" block in their visual builder',
      },
      {
        name: 'AI Agent Marketplaces',
        who: 'Platforms like GPT Store, Hugging Face Spaces',
        valueProp: '"Powered by StateLayer" badge for agents with memory',
      },
    ],
  },
];

export function CustomerSegmentsSection() {
  const [activeSegment, setActiveSegment] = useState(segments[0].id);

  const activeData = segments.find((s) => s.id === activeSegment);

  return (
    <section className="relative w-full bg-black py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-[36px] font-semibold tracking-tight text-white">
            Built for the Future of AI
          </h2>
          <p className="mx-auto max-w-3xl text-sm md:text-base text-white/60">
            From individual Digital Twins to enterprise-grade Sovereign Vaults, HEMAS provides the foundational memory layer for the entire AI ecosystem.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8">
          {segments.map((segment) => (
            <button
              key={segment.id}
              onClick={() => setActiveSegment(segment.id)}
              className={`px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm rounded-full transition-colors ${activeSegment === segment.id ? 'bg-white text-black font-medium' : 'bg-white/5 text-white/70 hover:bg-white/10'}`}>
              {segment.name}
            </button>
          ))}
        </div>

        <div className="relative w-full min-h-[450px] md:min-h-[500px] rounded-2xl border border-white/10 bg-black/30 p-6 md:p-8 flex flex-col justify-start overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSegment}
              className="relative z-10 w-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-1">{activeData.title}</h3>
              <p className="text-sm text-white/60 mb-6">{activeData.strategy} <span className="text-white/40">| Market: {activeData.marketSize}</span></p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeData.subSegments.map((sub, index) => (
                  <div key={index} className="bg-white/5 p-4 rounded-lg border border-white/10">
                    <h4 className="font-semibold text-white mb-2 text-base">{sub.name}</h4>
                    {sub.who && <p className="text-xs text-white/70 mb-2"><span className="font-bold">Who:</span> {sub.who}</p>}
                    {sub.pain && <p className="text-xs text-white/70 mb-2"><span className="font-bold">Pain:</span> {sub.pain}</p>}
                    {sub.valueProp && <p className="text-xs text-white/70"><span className="font-bold">Value:</span> {sub.valueProp}</p>}
                    {sub.useCase && <p className="text-xs text-white/70"><span className="font-bold">Use Case:</span> {sub.useCase}</p>}
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
