"use client";

import { useMemo, useState } from "react";
import type { Post } from "@/lib/site-content";
import { Entry } from "./entry";

export function BlogIndex({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return posts;
    return posts.filter((post) =>
      `${post.title} ${post.excerpt} ${post.tag}`.toLowerCase().includes(needle),
    );
  }, [posts, query]);

  return (
    <>
      <input
        className="cr-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search notes"
        aria-label="Search notes"
      />
      <div className="cr-blog-list">
        {visible.map((post) => (
          <Entry key={post.slug} post={post} heading="h2" />
        ))}
        {visible.length === 0 ? <p className="cr-measure">No notes match that.</p> : null}
      </div>
    </>
  );
}
