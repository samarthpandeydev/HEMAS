import { motion } from 'framer-motion';

const codeSnippet = `
from hemas import HemasClient

client = HemasClient(api_key="sk_...")

# Add a complex memory
client.add(
    content="The client 'Acme Corp' is merging with 'Beta Ltd'. Risk level is High.",
    user_id="user_123",
    metadata={
        "source": "email",
        "timestamp": "2025-12-11T10:00:00Z",
        "tags": ["merger", "risk"]
    }
)

# Search with weighting
results = client.search(
    query="What are the risks with Acme?",
    user_id="user_123",
    weights={"vector": 0.4, "bm25": 0.4, "graph": 0.2},
    limit=5
)
`;

export function ApiShowcaseSection() {
  return (
    <section className="relative w-full bg-black py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-[36px] font-semibold tracking-tight text-white">
            Developer-First API
          </h2>
          <p className="mx-auto max-w-3xl text-sm md:text-base text-white/60">
            A clean, Pythonic API for developers to seamlessly integrate HEMAS into their agentic workflows.
          </p>
        </div>

        <motion.div 
          className="rounded-2xl border border-white/10 bg-black/30 shadow-2xl shadow-black/50 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="p-4 bg-white/5 text-xs text-white/50 border-b border-white/10">api.py</div>
          <pre className="p-4 md:p-6 text-sm text-white/80 overflow-x-auto">
            <code>{codeSnippet}</code>
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
