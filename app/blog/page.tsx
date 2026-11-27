import type { Metadata } from "next";
import { SiteFrame } from "@/components/site/frame";
import { BlogIndex } from "@/components/site/blog-index";
import { posts } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Notes — Chaitanya Robotics",
  description: "Research and product notes on memory and context for humanoid robots.",
};

export default function BlogPage() {
  return (
    <SiteFrame>
      <main className="cr-page">
        <div className="cr-wide">
          <p className="cr-kicker">Notes</p>
          <h1>Recent writing</h1>
        </div>
        <BlogIndex posts={posts} />
      </main>
    </SiteFrame>
  );
}
