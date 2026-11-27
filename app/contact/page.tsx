import type { Metadata } from "next";
import { SiteFrame } from "@/components/site/frame";
import { ContactForm } from "@/components/site/forms";

export const metadata: Metadata = {
  title: "Contact — Chaitanya Robotics",
  description: "Write to Chaitanya Robotics.",
};

export default function ContactPage() {
  return (
    <SiteFrame narrow>
      <main className="cr-page">
        <article className="cr-measure">
          <p className="cr-kicker">Contact</p>
          <h1>Write to us.</h1>
          <p className="cr-lead">
            For SMRITI access, the waitlist is the queue we actually pull from. Use this form for research, press, partnerships, and roles.
          </p>
          <ContactForm />
          <p className="cr-lead" style={{ marginTop: 22 }}>
            Chaitanya Robotics · Bengaluru
            <br />
            hello@chaitanya.example
          </p>
        </article>
      </main>
    </SiteFrame>
  );
}
