"use client";
import Link from "next/link";
import { useI18n } from "@/components/i18n";

export default function NotFound() {
  const { t, to } = useI18n();
  return (
    <main id="main-content" className="shell inner-page error-page">
      <p className="eyebrow">{t.common.notFoundEyebrow}</p>
      <h1>{t.common.notFoundTitle}</h1>
      <p>{t.common.notFoundText}</p>
      <div className="error-actions">
        <Link className="button button-primary" href={to("/")}>{t.common.goHome}</Link>
        <Link className="button button-outline" href={to("/contact")}>{t.labels.contact}</Link>
      </div>
    </main>
  );
}
