"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { barePath } from "@/lib/i18n";
import { useI18n } from "./i18n";
import { LanguageSwitch } from "./language-switch";

const navigation = ["technology", "care-program", "evidence", "clinicians", "about", "team"] as const;
const mobileOnly = ["patients", "tinnitus", "research", "roadmap", "faq", "contact"] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { t, to } = useI18n();
  const path = barePath(usePathname());
  const current = (key: string) => (path === `/${key}` ? "page" : undefined);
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
          href={to("/")}
          className="brand"
          aria-label={t.common.home}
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
        <nav className="desktop-nav" aria-label={t.common.primaryNav}>
          {navigation.map((key) => (
            <Link key={key} href={to(`/${key}`)} aria-current={current(key)}>
              {t.labels[key]}
            </Link>
          ))}
        </nav>
        <LanguageSwitch className="header-languages" />
        <Link className="button button-primary header-cta" href={to("/contact")}>
          {t.common.getInTouch} <span aria-hidden="true">↗</span>
        </Link>
        <button
          ref={button}
          className="menu-toggle"
          type="button"
          aria-controls="mobile-menu"
          aria-expanded={open}
          aria-label={open ? t.common.closeMenu : t.common.openMenu}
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
        aria-label={t.common.mobileNav}
        hidden={!open}
      >
        {[...navigation, ...mobileOnly].map((key, index) => (
          <Link
            ref={index === 0 ? firstLink : undefined}
            key={key}
            href={to(`/${key}`)}
            onClick={() => setOpen(false)}
            aria-current={current(key)}
          >
            {t.labels[key]}
          </Link>
        ))}
        <Link
          className="button button-primary"
          href={to("/contact#demo")}
          onClick={() => setOpen(false)}
        >
          {t.common.requestDemo} <span aria-hidden="true">→</span>
        </Link>
        <LanguageSwitch />
      </nav>
    </header>
  );
}
