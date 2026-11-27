"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/site-content";
import { Mark } from "./mark";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="cr-header">
      <nav className={`cr-nav${open ? " is-open" : ""}`} aria-label="Primary">
        <Link href="/" className="cr-nav-toggle" aria-label="Chaitanya Robotics home" onClick={() => setOpen(false)}>
          <Mark className="cr-mark" />
          <span className="cr-wordmark cr-wordmark--nav cr-nav-lockup">Chaitanya</span>
        </Link>
        <button
          className="cr-burger"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul className="cr-nav-panel">
          {nav.map((item) => {
            const current = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
