import type { Metadata } from "next";
import { SiteFrame } from "@/components/site/frame";

export const metadata: Metadata = {
  title: "Terms — Chaitanya Robotics",
  description: "Terms for the Chaitanya Robotics site.",
};

export default function TermsPage() {
  return (
    <SiteFrame narrow>
      <main className="cr-page">
        <article className="cr-measure cr-prose">
          <p className="cr-kicker">Terms</p>
          <h1>Terms</h1>
          <p>
            The writing on this site is published so teams can understand the work. It is not an offer to sell a deployment, and the API examples use a placeholder host until you are given a real one.
          </p>
          <p>
            Access to SMRITI is under a separate agreement. Until that agreement exists, do not send production traces to any host you inferred from these pages.
          </p>
          <p>
            You may quote short passages with credit. You may not copy the site, the photographs, or the mark and present them as your own.
          </p>
        </article>
      </main>
    </SiteFrame>
  );
}
