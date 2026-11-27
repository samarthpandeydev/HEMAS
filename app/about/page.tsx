import type { Metadata } from "next";
import Link from "next/link";
import { SiteFrame } from "@/components/site/frame";
import { Blocks } from "@/components/site/blocks";
import { Entry } from "@/components/site/entry";
import { posts, type Block } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "About — Chaitanya Robotics",
  description: "Chaitanya Robotics builds memory and context infrastructure for humanoid robots.",
};

const blocks: Block[] = [
  {
    type: "p",
    text: "Chaitanya Robotics builds the memory and context infrastructure humanoid robots need if they are going to work more than one shift.",
  },
  {
    type: "p",
    text: "Policies are getting good at a single task in a single room. They still wake up blank. SMRITI is the runtime for the other half: episodes, traces, and a context packet small enough to sit next to a control loop.",
  },
  { type: "h2", text: "What we believe" },
  {
    type: "p",
    text: "Weights are a skill. Life is the state. A policy can fold the cloth once. The life is what remains: the place, the last outcome, the correction a person made, the hand that slipped.",
  },
  {
    type: "p",
    text: "Forgetting is designed. No face archive. No room audio that was not addressed to the body. What is kept, and for how long, is written down in the docs.",
  },
  {
    type: "p",
    text: "The cell is the customer. We sit with humanoid groups on linen, fixtures, and cables — the unglamorous middle of a day — and keep only the memory those cells reread.",
  },
  { type: "h2", text: "How we work" },
  {
    type: "p",
    text: "Research notes go on the blog when a result is stable enough to hand to another team. The product stays narrower than the name. Chaitanya is the Sanskrit word for consciousness. We use it as a reminder of the bar, not as a claim that we have crossed it.",
  },
  {
    type: "p",
    text: "The useful claim is smaller: a body can return to a life.",
  },
];

export default function AboutPage() {
  return (
    <SiteFrame narrow>
      <main className="cr-article">
        <article className="cr-article-copy">
          <p className="cr-kicker">
            <Link href="/">Index</Link>
            {" · "}
            Bengaluru
          </p>
          <h1>A memory layer for bodies that move.</h1>
          <div className="cr-meta" style={{ marginBottom: 22 }}>
            <span className="cr-pill">About</span>
            <span>Chaitanya Robotics</span>
          </div>
        </article>
        <figure className="cr-article-cover">
          <img src="/media/tile-workshop.jpg" alt="A humanoid working at a bench in a bright cell." />
        </figure>
        <div className="cr-article-copy">
          <Blocks blocks={blocks} />
        </div>
        <div className="cr-article-copy cr-article-more">
          <h2>Keep reading</h2>
          <div className="cr-blog-list">
            {posts.slice(0, 2).map((item) => (
              <Entry key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </main>
    </SiteFrame>
  );
}
