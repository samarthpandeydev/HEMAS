import type { Metadata } from "next";
import Link from "next/link";
import { SiteFrame } from "@/components/site/frame";
import { WaitlistForm } from "@/components/site/forms";

export const metadata: Metadata = {
  title: "Waitlist — Chaitanya Robotics",
  description: "Request access to SMRITI, memory infrastructure for humanoid robots.",
};

export default function WaitlistPage() {
  return (
    <SiteFrame narrow>
      <main className="cr-page">
        <article className="cr-measure">
          <p className="cr-kicker">SMRITI</p>
          <h1>Get in line for memory.</h1>
          <p className="cr-lead">
            Limited access is for teams running humanoids on real work, not for a slide. Tell us the bodies you have and we will write when a slot opens. Read the <Link href="/docs/overview">docs</Link> while you wait.
          </p>
          <WaitlistForm />
        </article>
      </main>
    </SiteFrame>
  );
}
