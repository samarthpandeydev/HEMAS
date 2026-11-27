import type { Metadata } from "next";
import { SiteFrame } from "@/components/site/frame";

export const metadata: Metadata = {
  title: "Privacy — Chaitanya Robotics",
  description: "How Chaitanya Robotics handles information on this site and in SMRITI.",
};

export default function PrivacyPage() {
  return (
    <SiteFrame narrow>
      <main className="cr-page">
        <article className="cr-measure cr-prose">
          <p className="cr-kicker">Privacy</p>
          <h1>Privacy</h1>
          <p>
            This site stores a note only if you send one. Waitlist and contact forms keep the fields you typed so we can reply. We do not sell those addresses, and we do not use them to train a model.
          </p>
          <h2>Robot memory</h2>
          <p>
            SMRITI stores what a customer writes: episodes, traces, profiles, and pins. That data is theirs. Retention and deletion are described in the docs and in the agreement for a deployment. We do not build a face archive, and we do not keep room audio that was not sent as a command trace.
          </p>
          <h2>This website</h2>
          <p>
            Pages may set a preference cookie if you ask us to. We do not run a third-party advertising pixel. Server logs keep IP addresses for a short abuse window and then drop them.
          </p>
          <p>Questions: hello@chaitanya.example</p>
        </article>
      </main>
    </SiteFrame>
  );
}
