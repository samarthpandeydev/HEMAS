import Link from "next/link";
import { SiteFrame } from "@/components/site/frame";
import { Mosaic } from "@/components/site/mosaic";
import { Entry } from "@/components/site/entry";
import { Field } from "@/components/site/field";
import { ArrowIcon } from "@/components/site/mark";
import { posts } from "@/lib/site-content";

export default function HomePage() {
  return (
    <SiteFrame>
      <main>
        <section className="cr-hero" aria-label="Chaitanya Robotics">
          <p className="cr-note">Every trace, real time. Nothing on this field is staged.</p>
          <Mosaic slogan="Memory scales" />
          <div className="cr-intro">
            <Link href="/" className="cr-wordmark" aria-label="Chaitanya Robotics">
              Chaitanya
            </Link>
            <p>
              Chaitanya Robotics builds memory and context infrastructure for humanoid robots. A life they can return to, shared across bodies.
            </p>
            <p>
              <strong>We give machines a memory that lasts.</strong>
            </p>
            <Link className="cr-button" href="/about">
              <span>Learn More</span>
              <ArrowIcon />
            </Link>
          </div>
        </section>

        <section className="cr-highlights" aria-label="Recent highlights">
          <div className="cr-highlights-inner">
          <h1>Recent Highlights</h1>
          <Link className="cr-waitlist cr-break" href="/waitlist">
            SMRITI is opening to the first humanoid teams. Join the <span>waitlist</span> to get in line.
          </Link>
          <div className="cr-blog-list cr-break">
            {posts.slice(0, 3).map((post) => (
              <Entry key={post.slug} post={post} />
            ))}
          </div>
          <Link className="cr-button cr-see-all" href="/blog">
            <span>See all notes</span>
            <ArrowIcon />
          </Link>

          <Field />
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
