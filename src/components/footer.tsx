"use client";
import Image from "next/image";
import Link from "next/link";
import { useI18n } from "./i18n";
import { LanguageSwitch } from "./language-switch";

const groups = [
  { title: "product", links: ["technology", "care-program", "evidence", "roadmap"] },
  { title: "audiences", links: ["clinicians", "patients", "tinnitus", "research"] },
  { title: "company", links: ["about", "team", "faq", "contact"] },
  { title: "information", links: ["privacy", "legal", "accessibility"] },
] as const;

export function Footer() {
  const { t, to } = useI18n();
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-intro">
          <Link href={to("/")} aria-label={t.common.home}>
            <Image src="/brand/HermoHealth_horizontal_reverse.svg" alt="HermoHealth" width={230} height={46} loading="eager" />
          </Link>
          <p>{t.common.tagline}</p>
          <p>{t.common.platform}</p>
          <LanguageSwitch />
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
        <span>{t.common.inDevelopment}</span>
        <span>
          {t.common.madeBy}{" "}
          <a href="https://www.ashavid.ca" target="_blank" rel="noopener">
            Ashavid<span className="sr-only"> ({t.common.newTab})</span>
          </a>
        </span>
      </div>
    </footer>
  );
}
