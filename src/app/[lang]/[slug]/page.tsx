import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdvisorPanel } from "@/components/advisor-panel";
import { ArticleCards } from "@/components/article-cards";
import { TeamStrip } from "@/components/team-strip";
import { PageArt } from "@/components/page-art";
import { PageSection } from "@/components/page-section";
import { Workspace } from "@/components/visit-notes";
import { getDict } from "@/content";
import type { ArticleKey } from "@/content/articles";
import { advisor, founders, sources } from "@/content/links";
import { pageKeys, type PageKey } from "@/content/types";
import { href } from "@/lib/i18n";
import { contactEmail, pageMetadata } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { pageData } from "@/lib/structured-data";

type Props = { params: Promise<{ lang: string; slug: string }> };

const isPage = (slug: string): slug is PageKey =>
  (pageKeys as readonly string[]).includes(slug);

// The visit that the sample record opens on.
const sample: Partial<Record<PageKey, number>> = { technology: 0, clinicians: 1 };
const photos: Partial<Record<PageKey, string>> = {
  about: "lake",
  clinicians: "conversation",
  "care-program": "portrait",
};

const reading: Partial<Record<PageKey, ArticleKey[]>> = {
  tinnitus: ["causes-of-tinnitus", "when-to-see-a-doctor", "sound-therapy"],
  patients: ["prepare-for-appointment", "hearing-test", "tinnitus-and-sleep"],
};
const withAdvisor: PageKey[] = ["evidence", "research", "clinicians"];

export const generateStaticParams = () => pageKeys.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: value, slug } = await params;
  if (!isPage(slug)) return {};
  const { lang, t } = getDict(value);
  return pageMetadata(lang, `/${slug}`, t.pages[slug].metaTitle ?? t.pages[slug].eyebrow, t.pages[slug].description);
}

export default async function InfoPage({ params }: Props) {
  const { lang: value, slug } = await params;
  if (!isPage(slug)) notFound();
  const { lang, t } = getDict(value);
  const page = t.pages[slug];
  const start = sample[slug];
  const photo = photos[slug];
  return (
    <main id="main-content" className="shell inner-page">
      <JsonLd data={pageData(lang, slug, page)} />
      <div className={photo ? "page-head" : "page-head with-art"}>
        <div>
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="intro">{page.intro}</p>
        </div>
        {!photo && <PageArt slug={slug} />}
      </div>
      {photo && (
        <div className="page-photo">
          <Image src={`/images/${photo}.webp`} alt="" width={1536} height={1024} sizes="88vw" priority />
        </div>
      )}
      {slug === "contact" && (
        <section className="founders-contact">
          <h2>{t.common.founders}</h2>
          <p>{t.common.foundersText}</p>
          <div className="founder-links">
            {[{ ...founders[0], role: t.team.people[0].role }, { ...advisor, role: t.team.advisor.role }].map((person) => (
              <a key={person.name} href={person.linkedin} target="_blank" rel="noopener noreferrer">
                <span>
                  <strong>{person.name}</strong>
                  {person.role}
                  <b>LinkedIn <span aria-hidden="true">↗</span><span className="sr-only"> ({t.common.newTab})</span></b>
                </span>
              </a>
            ))}
          </div>
          <p>{t.common.emailText} <a className="email-link" href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
        </section>
      )}
      {start !== undefined && (
        <div className="preview-layout">
          <div>
            <h2>{t.common.sampleTitle}</h2>
            <p>{t.common.sampleText}</p>
          </div>
          <Workspace start={start} />
        </div>
      )}
      {page.sections.map((section, i) => (
        <PageSection key={i} section={section} sources={sources[slug]} newTab={t.common.newTab} />
      ))}
      {slug === "about" && <TeamStrip lang={lang} link={false} />}
      {withAdvisor.includes(slug) && <AdvisorPanel lang={lang} />}
      {reading[slug] && (
        <section className="read-next">
          <h2>{t.articles.next}</h2>
          <ArticleCards lang={lang} heading="h3" slugs={reading[slug]} />
        </section>
      )}
      {page.cta && (
        <div className="inner-cta">
          <Link className="button button-primary" href={href(lang, page.cta.href)}>
            {page.cta.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </main>
  );
}
