import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site/frame";
import { Blocks } from "@/components/site/blocks";
import { docs, getDoc } from "@/lib/site-content";

type Params = { slug: string };

const covers: Record<string, string> = {
  overview: "/media/cover-saffron.jpg",
  "memory-model": "/media/tile-cell.jpg",
  episodes: "/media/tile-wipe.jpg",
  context: "/media/tile-cable.jpg",
  quickstart: "/media/tile-hinge.jpg",
  bodies: "/media/tile-fleet.jpg",
  retention: "/media/tile-plates.jpg",
};

export function generateStaticParams() {
  return docs.map((doc) => ({ slug: doc.slug }));
}

export function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const doc = getDoc(slug);
    return {
      title: doc ? `${doc.title} — Chaitanya Robotics` : "Docs — Chaitanya Robotics",
      description: doc?.summary,
    };
  });
}

export default async function DocPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) notFound();

  const index = docs.findIndex((item) => item.slug === slug);
  const more = [1, 2].map((step) => {
    const itemIndex = (index + step) % docs.length;
    return { doc: docs[itemIndex], itemIndex };
  });

  return (
    <SiteFrame narrow>
      <main className="cr-article">
        <article className="cr-article-copy">
          <p className="cr-kicker">
            <Link href="/docs/overview">Docs</Link>
            {" · "}
            SMRITI
          </p>
          <h1>{doc.title}</h1>
          <div className="cr-meta" style={{ marginBottom: 22 }}>
            <span className="cr-pill">0{index + 1}</span>
            <span>Docs</span>
          </div>
        </article>
        <figure className="cr-article-cover">
          <img src={covers[slug] ?? "/media/tile-workshop.jpg"} alt="" />
        </figure>
        <div className="cr-article-copy">
          <Blocks blocks={doc.blocks} />
        </div>
        <div className="cr-article-copy cr-article-more">
          <h2>Keep reading</h2>
          <div className="cr-blog-list">
            {more.map(({ doc: item, itemIndex }) => (
              <Link key={item.slug} className="cr-entry" href={`/docs/${item.slug}`}>
                <div className="cr-entry-body">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="cr-meta">
                    <span className="cr-pill">0{itemIndex + 1}</span>
                    <span>Docs</span>
                  </div>
                </div>
                <div className="cr-thumb">
                  <img src={covers[item.slug] ?? "/media/tile-workshop.jpg"} alt="" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </SiteFrame>
  );
}
