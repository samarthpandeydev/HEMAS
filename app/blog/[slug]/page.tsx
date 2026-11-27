import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site/frame";
import { Blocks } from "@/components/site/blocks";
import { Entry } from "@/components/site/entry";
import { getPost, posts } from "@/lib/site-content";

type Params = { slug: string };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const post = getPost(slug);
    return {
      title: post ? `${post.title} — Chaitanya Robotics` : "Note",
      description: post?.excerpt,
    };
  });
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = posts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <SiteFrame narrow>
      <main className="cr-article">
        <article className="cr-article-copy">
          <p className="cr-kicker">
            <Link href="/blog">Notes</Link>
            {" · "}
            {post.tag}
          </p>
          <h1>{post.title}</h1>
          <div className="cr-meta" style={{ marginBottom: 22 }}>
            <span className="cr-pill">{post.read}</span>
            <time dateTime={post.iso}>{post.date}</time>
          </div>
        </article>
        <figure className="cr-article-cover">
          <img src={post.cover} alt="" />
          {post.coverLabel ? <span className="cr-thumb-label">{post.coverLabel}</span> : null}
        </figure>
        <div className="cr-article-copy">
          <Blocks blocks={post.blocks} />
        </div>
        <div className="cr-article-copy cr-article-more">
          <h2>Keep reading</h2>
          <div className="cr-blog-list">
            {more.map((item) => (
              <Entry key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </main>
    </SiteFrame>
  );
}
