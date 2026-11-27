import Link from "next/link";
import type { Post } from "@/lib/site-content";

export function Entry({ post, heading = "h3" }: { post: Post; heading?: "h2" | "h3" }) {
  const Title = heading;
  return (
    <Link className="cr-entry" href={`/blog/${post.slug}`}>
      <div className="cr-entry-body">
        <Title>{post.title}</Title>
        <p>{post.excerpt}</p>
        <div className="cr-meta">
          <span className="cr-pill">{post.read}</span>
          <span>{post.date}</span>
        </div>
      </div>
      <div className="cr-thumb">
        <img src={post.cover} alt="" />
        {post.coverLabel ? <span className="cr-thumb-label">{post.coverLabel}</span> : null}
      </div>
    </Link>
  );
}
