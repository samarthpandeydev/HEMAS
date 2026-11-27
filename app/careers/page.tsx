import type { Metadata } from "next";
import Link from "next/link";
import { SiteFrame } from "@/components/site/frame";
import { jobs } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Careers — Chaitanya Robotics",
  description: "Open roles at Chaitanya Robotics.",
};

export default function CareersPage() {
  return (
    <SiteFrame narrow>
      <main className="cr-page">
        <article className="cr-measure">
          <p className="cr-kicker">Careers</p>
          <h1>Come build the part robots forget.</h1>
          <p className="cr-lead">
            We are a small group of systems people, roboticists, and writers of careful interfaces. The work is the memory layer under humanoid fleets, not another demo of a single grasp.
          </p>
          <div className="cr-jobs">
            {jobs.map((job) => (
              <Link key={job.id} className="cr-job" href={`/contact?role=${job.id}`}>
                <h2>{job.title}</h2>
                <p>
                  {job.team} · {job.loc}
                </p>
                <p style={{ marginTop: 8 }}>{job.summary}</p>
              </Link>
            ))}
          </div>
          <p className="cr-lead" style={{ marginTop: 18 }}>
            No role that fits? Write anyway. Tell us what you have shipped that had to remember yesterday.
          </p>
        </article>
      </main>
    </SiteFrame>
  );
}
