"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navigation = [
  { href: "/technology", label: "Technology" },
  { href: "/care-program", label: "Care program" },
  { href: "/evidence", label: "Evidence" },
  { href: "/clinicians", label: "For clinicians" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const button = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (open) firstLink.current?.focus();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Link
          href="/"
          className="brand"
          aria-label="HermoHealth home"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/brand/HermoHealth_horizontal_reverse.svg"
            alt="HermoHealth"
            width={270}
            height={53}
            priority
          />
        </Link>
        <nav className="desktop-nav" aria-label="Primary">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="button button-primary header-cta" href="/contact">
          Get in touch <span aria-hidden="true">↗</span>
        </Link>
        <button
          ref={button}
          className="menu-toggle"
          type="button"
          aria-controls="mobile-menu"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <nav
        id="mobile-menu"
        className="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
      >
        {navigation.map((item, index) => (
          <Link
            ref={index === 0 ? firstLink : undefined}
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
        <Link href="/patients" onClick={() => setOpen(false)}>
          For patients
        </Link>
        <Link href="/research" onClick={() => setOpen(false)}>
          Research
        </Link>
        <Link
          className="button button-primary"
          href="/contact?intent=demo"
          onClick={() => setOpen(false)}
        >
          Request a demo <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </header>
  );
}
