"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { langs } from "@/content/types";
import { barePath, href, langNames } from "@/lib/i18n";
import { Flag } from "./flag";
import { useI18n } from "./i18n";

function LanguageLinks() {
  const { lang } = useI18n();
  const path = barePath(usePathname());
  return langs.map((code) => (
    <li key={code}>
      {/* A full page load, so the document language changes too. */}
      <a href={href(code, path)} hrefLang={code} lang={code} title={langNames[code]} aria-label={langNames[code]} aria-current={code === lang || undefined}>
        <Flag lang={code} />
      </a>
    </li>
  ));
}

/** All the flags in a row, for the footer and the mobile menu. */
export function LanguageRow() {
  const { t } = useI18n();
  return <ul className="languages" aria-label={t.common.language}><LanguageLinks /></ul>;
}

/** The current flag, which opens the others. */
export function LanguageMenu() {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onLeave = (event: Event) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onLeave);
    document.addEventListener("focusin", onLeave);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("focusin", onLeave);
    };
  }, [open]);
  return (
    <div className="language-menu" ref={box}>
      <button ref={button} type="button" aria-expanded={open} aria-controls="language-list" aria-label={`${t.common.language}: ${langNames[lang]}`} onClick={() => setOpen(!open)}>
        <Flag lang={lang} />
        <svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true"><path d="m1 1 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      </button>
      <ul id="language-list" className="languages" hidden={!open}><LanguageLinks /></ul>
    </div>
  );
}
