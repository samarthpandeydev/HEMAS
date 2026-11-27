export type ResearchSectionBlock = {
  heading: string;
  body: string;
};

export type ResearchArticle = {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  highlight?: string;
  readingTime?: string;
  sections: ResearchSectionBlock[];
};

export const researchArticles: ResearchArticle[] = [
  {
    slug: "signals-based-evaluation-of-memory-chains",
    tag: "Leaderboards",
    title: "Signals-based evaluation of memory chains",
    summary:
      "A benchmark for measuring whether long-lived agents actually preserve the signals that matter across thousands of turns.",
    highlight: "Do agents remember safety constraints, preferences, and commitments—or just raw tokens?",
    readingTime: "12 min read",
    sections: [
      {
        heading: "Why signals, not just tokens",
        body:
          "Traditional LLM evals treat outputs as flat text: did the model say the right words at the end of the conversation? For agents with persistent memory, this is the wrong question. What matters is whether key signals—constraints, intents, plans, identities—are preserved and resurfaced at the right time. This work shifts the unit of evaluation from tokens to semantic signals that live across many steps.",
      },
      {
        heading: "Designing long-horizon scenarios",
        body:
          "We build synthetic and semi-real interaction traces that span hundreds to thousands of turns. Each trace is annotated with a compact set of critical signals: compliance rules, user preferences, long-running projects, and edge cases that should never be forgotten. Instead of checking one-off answers, we score the agent on whether those signals survive context window resets, tool calls, and branching conversations.",
      },
      {
        heading: "Memory architectures under test",
        body:
          "The benchmark compares stateless RAG pipelines, naive chat-history memory, and structured memory OSes like StateLayer. We look at how each architecture handles signal drift, duplication, and decay. Systems that simply append more tokens quickly drown important signals in noise, while architectures with typed memories and evolution policies maintain a much sharper long-term profile.",
      },
      {
        heading: "What good looks like",
        body:
          "In high-scoring runs, the agent treats critical signals as first-class citizens. Safety constraints are re-asserted without being asked. Old experiments are recalled when they become relevant again. Most importantly, the agent is able to say 'no' when a new instruction conflicts with a long-standing rule stored in memory. This behavior is impossible to capture with single-turn benchmarks but emerges clearly under signal-centric evaluation.",
      },
    ],
  },
  {
    slug: "risk-frameworks-for-long-lived-agents",
    tag: "Research",
    title: "Risk frameworks for long-lived agents",
    summary:
      "A practical taxonomy of failure modes that only appear once agents are allowed to remember weeks or months of history.",
    highlight: "Short-context agents fail locally. Long-lived agents fail historically.",
    readingTime: "10 min read",
    sections: [
      {
        heading: "From local errors to temporal risk surfaces",
        body:
          "Most AI risk discussions focus on local failures: a single harmful answer, a prompt injection, a bad tool call. Once agents accumulate months of memory, the dominant risks become temporal. Hallucinations can be reinforced by repeated exposure, biases can compound over many sessions, and stale commitments can quietly steer future behavior. We model these as temporal risk surfaces that grow with memory depth.",
      },
      {
        heading: "Classes of long-term failure",
        body:
          "We identify several recurring patterns: (1) value drift, where the agent gradually internalizes incorrect norms; (2) stale world models, where outdated facts remain influential; (3) identity confusion, where multiple users or personas bleed into one memory; and (4) unbounded retention, where sensitive data is kept far longer than necessary. Each class is tied to observable signals inside the memory layer.",
      },
      {
        heading: "Designing memory-aware controls",
        body:
          "Mitigating these risks requires controls at the memory layer, not just at generation time. We describe policies for horizon caps, typed retention windows, automatic redaction, and scheduled decay. Crucially, these controls operate over structured memory objects—episodes, entities, relationships—rather than opaque token logs, making them auditable and testable.",
      },
      {
        heading: "Operationalizing governance",
        body:
          "The paper closes with checklists and runbooks for teams deploying long-lived agents. These include instrumentation to track which memories drive which decisions, playbooks for emergency memory rollback, and governance hooks that allow compliance teams to specify retention and residency rules in the same place engineers specify retrieval policies.",
      },
    ],
  },
  {
    slug: "adaptive-guidance-for-multi-agent-swarms",
    tag: "Research",
    title: "Adaptive guidance for multi-agent swarms",
    summary:
      "Many narrow agents sharing one memory substrate: how to route writes, avoid conflict, and keep the swarm aligned.",
    highlight: "When dozens of agents share one brain, memory becomes the primary coordination channel.",
    readingTime: "11 min read",
    sections: [
      {
        heading: "Shared-memory collaboration",
        body:
          "Instead of agents message-passing directly, we study a regime where they collaborate through a common memory OS. Each agent reads structured traces, proposes new memories, and attaches explanations or confidence scores. The shared memory becomes the ground truth for what the swarm 'believes' at any given moment.",
      },
      {
        heading: "Credit assignment and write access",
        body:
          "Unrestricted write access quickly leads to chaos: agents overwrite each other, low-quality updates drown out expert contributions, and the memory graph fragments. We introduce guidance policies that treat write access as a scarce resource, re-weighting which agents may modify which regions of memory based on recent usefulness and reliability.",
      },
      {
        heading: "Adaptive routing policies",
        body:
          "Our experiments compare static routing rules with adaptive policies that learn over time. The best-performing swarms route factual updates through specialized 'librarian' agents, route speculative hypotheses into clearly marked sandboxes, and limit destructive edits to governance agents with stricter review.",
      },
      {
        heading: "Outcomes on real workloads",
        body:
          "On multi-agent customer support and research-assistant workloads, guided swarms show higher task completion rates with fewer contradictory answers. The key is not just better models, but a shared memory that encodes who wrote what, when, and under which assumptions—metadata that StateLayer stores natively.",
      },
    ],
  },
];
