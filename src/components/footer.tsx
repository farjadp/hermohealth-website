"use client";
import Image from "next/image";
import Link from "next/link";
import { contactEmail } from "@/lib/site";
import { useI18n } from "./i18n";
import { LanguageRow } from "./language-switch";

const legal = ["privacy", "legal", "accessibility"] as const;
const groups = [
  { title: "product", links: ["technology", "care-program", "evidence", "roadmap"] },
  { title: "audiences", links: ["clinicians", "patients", "tinnitus", "articles", "research"] },
  { title: "company", links: ["about", "team", "faq", "contact"] },
] as const;

// Faint background: a loose bundle of sound waves that settles into one line.
const strands = Array.from({ length: 15 }, (_, i) => {
  const points = Array.from({ length: 61 }, (_, k) => {
    const t = k / 60;
    const calm = (1 - t) ** 1.5;
    const y = 110 + (i - 7) * 11 * calm + 58 * calm * Math.sin(t * 15 + i * 0.24) + 5 * Math.sin(t * 30);
    return `${k * 24} ${y.toFixed(1)}`;
  });
  return `M${points.join("L")}`;
});

export function Footer() {
  const { t, to } = useI18n();
  return (
    <footer className="site-footer">
      <svg className="footer-waves" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
        {strands.map((d, i) => <path key={i} d={d} pathLength={1} />)}
      </svg>
      <div className="shell footer-grid">
        <div className="footer-intro">
          <Link href={to("/")} aria-label={t.common.home}>
            <Image src="/brand/HermoHealth_horizontal_reverse.svg" alt="HermoHealth" width={210} height={42} loading="eager" />
          </Link>
          <p>{t.common.platform}</p>
          <a className="footer-email" href={`mailto:${contactEmail}`}>
            <svg viewBox="0 0 20 16" width="20" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true"><rect x="1" y="1" width="18" height="14" rx="2.5" /><path d="m2 3 8 6 8-6" /></svg>
            {contactEmail}
          </a>
        </div>
        {groups.map((group) => (
          <div className="footer-group" key={group.title}>
            <h2>{t.common[group.title]}</h2>
            <ul>
              {group.links.map((key) => (
                <li key={key}><Link href={to(`/${key}`)}>{t.labels[key]}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} HermoHealth</span>
        <ul className="footer-legal" aria-label={t.common.information}>
          {legal.map((key) => <li key={key}><Link href={to(`/${key}`)}>{t.labels[key]}</Link></li>)}
        </ul>
        <LanguageRow />
        <a className="footer-credit" href="https://www.ashavid.ca" target="_blank" rel="noopener">
          {t.common.madeBy} <strong>Ashavid</strong> <span aria-hidden="true">↗</span>
          <span className="sr-only"> ({t.common.newTab})</span>
        </a>
        <a className="footer-top" href="#main-content" aria-label={t.common.backToTop} title={t.common.backToTop}><span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
