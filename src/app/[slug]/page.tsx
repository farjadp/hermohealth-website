import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Workspace } from "@/components/visit-notes";
import { SoundField } from "@/components/visuals";
import { pages } from "@/lib/pages";

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) return {};
  return {
    title: page.eyebrow,
    description: page.description,
    alternates: { canonical: `/${slug}` },
  };
}

export default async function InfoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  const demoStage =
    slug === "technology"
      ? 0
      : slug === "clinicians"
        ? 1
        : slug === "care-program"
          ? 2
          : null;
  return (
    <main id="main-content" className="shell inner-page">
      <p className="eyebrow">{page.eyebrow}</p>
      <h1>{page.title}</h1>
      <p className="intro">{page.intro}</p>
      {demoStage !== null && (
        <div className="preview-layout">
          <div>
            <h2>Explore a sample record</h2>
            <p>
              Switch between visits to see how a clinician could trace a
              decision back to an earlier conversation. Choose “Show context” to
              see the reasoning behind each note.
            </p>
          </div>
          <Workspace start={demoStage} />
        </div>
      )}
      {slug === "patients" && (
        <div className="ear-panel">
          <SoundField />
        </div>
      )}
      <div className="inner-page-grid">
        {page.cards.map((card) => (
          <section className="inner-card" key={card.title}>
            <h2>{card.title}</h2>
            <p>{card.body}</p>
          </section>
        ))}
      </div>
      {page.notice && (
        <aside className="notice">
          <strong>{page.notice.title}</strong>
          <p>{page.notice.body}</p>
        </aside>
      )}
      {page.cta && (
        <div className="inner-cta">
          <Link className="button button-primary" href={page.cta.href}>
            {page.cta.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </main>
  );
}
