"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site-content";
import { ExternalIcon } from "./mark";

const social = [
  {
    label: "YouTube",
    href: "https://www.youtube.com",
    path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.5 15.6V8.4L15.8 12 9.5 15.6z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    path: "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3-1.9 0-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6C0 23.2.8 24 1.8 24h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z",
  },
  {
    label: "x.com",
    href: "https://x.com",
    path: "M18.2 2.3h3.3l-7.2 8.3L21.8 21.8h-5.2l-5.2-6.8-6 6.8H2.1l7.7-8.8L1.3 2.3h5.3l4.7 6.2 6.9-6.2zm-1.2 17.5h1.8L7.1 4.1H5.1l11.9 15.7z",
  },
];

export function Footer({ narrow = false }: { narrow?: boolean }) {
  const pathname = usePathname();

  return (
    <footer className={`cr-footer${narrow ? " cr-footer--narrow" : ""}`}>
      <div className="cr-footer-grid">
        <div className="cr-footer-brand">
          <Link href="/" className="cr-wordmark cr-wordmark--nav">
            Chaitanya
          </Link>
        </div>
        <ul>
          {nav.map((item) => {
            const current = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link href={item.href} aria-current={current ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <ul aria-label="Social">
          {social.map((item) => (
            <li key={item.label}>
              <a href={item.href} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" className="cr-social-icon" aria-hidden="true">
                  <path fill="currentColor" d={item.path} />
                </svg>
                <span>{item.label}</span>
                <ExternalIcon />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="cr-copy">
        <span>© {new Date().getFullYear()} Chaitanya Robotics</span>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </div>
    </footer>
  );
}
