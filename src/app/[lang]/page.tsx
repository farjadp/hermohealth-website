import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SoundField } from "@/components/visuals";

import { ResearchPrint } from "@/components/research-print";
import "./home.css";

import { TeamStrip } from "@/components/team-strip";
import { ProductSection } from "@/components/product-section";
import { ArticleCards } from "@/components/article-cards";
import { RandomThree } from "@/components/random-three";
import { CarePath } from "@/components/care-path";
import { EchoDots, NoiseDetail } from "@/components/sound-details";
import { ReviewDesk } from "@/components/review-desk";
import "./previews.css";
import { ChapterMotion, VoiceMark } from "@/components/chapter-motion";
import "./motion.css";
import { getDict } from "@/content";
import { href } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";


type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t } = getDict((await params).lang);
  return { ...pageMetadata(lang, "/", t.meta.title, t.meta.description), title: { absolute: t.meta.title } };
}

export default async function Home({ params }: Props) {
  const { lang, t } = getDict((await params).lang);
  const { h1, lead, explore, clinicians, patients, closing } = t.home;
  return (
    <main id="main-content">
      <ChapterMotion />
      <section className="stage">
        <div className="shell composition">
          <div className="lead">
            <h1>
              {h1[0]} <br />
              <em>{h1[1]}</em>
            </h1>
            <p>
              {lead}
            </p>
            <div className="actions">
              <Link
                className="button button-primary"
                href={href(lang, "/contact#demo")}
              >
                {t.common.requestDemo} <span aria-hidden="true">↗</span>
              </Link>
              <a href="#program">
                {explore} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <SoundField />
        </div>
      </section>
      <CarePath />
      <section className="practice shell chapter" id="clinicians">
        <div className="chapter-label">02 / {clinicians.label}</div>
        <div className="practice-top">
          <h2>{clinicians.title}</h2>
          <div>
            <p>
              {clinicians.text}
            </p>
            <Link className="text-link" href={href(lang, "/clinicians")}>
              {clinicians.link} ↗
            </Link>
          </div>
        </div>
        <div className="desk-layout">
          <Image
            src="/images/conversation.webp"
            alt={clinicians.alt}
            width={1536}
            height={1024}
            sizes="(max-width:900px) 88vw, 36vw"
          />
          <NoiseDetail />
          <ReviewDesk />
        </div>
      </section>
      <ResearchPrint />
      <ProductSection lang={lang} />
      <section className="shell chapter home-team">
        <div className="chapter-label">05 / {t.labels.team}</div>
        <TeamStrip lang={lang} />
      </section>
      <section className="questions shell chapter">
        <div className="chapter-label">
          06 / {patients.label}
          <EchoDots />
        </div>
        <div className="reader">
          <div>
            <h2>
              {patients.title[0]} <em>{patients.title[1]}</em>
            </h2>
            <VoiceMark />
          </div>
          <div>
            {patients.faq.map((item) => (
              <details name="patient" key={item.title}>
                <summary>{item.title}</summary>
                <p>{item.body}</p>
              </details>
            ))}
            <Link className="text-link" href={href(lang, "/patients")}>
              {patients.more} ↗
            </Link>
          </div>
        </div>
      </section>
      <section className="shell chapter home-articles">
        <div className="chapter-label">07 / {t.labels.articles}</div>
        <div className="articles-top">
          <h2>{t.articles.home[0]} <em>{t.articles.home[1]}</em></h2>
          <Link className="text-link" href={href(lang, "/articles")}>{t.articles.all} ↗</Link>
        </div>
        <RandomThree label={t.articles.shuffle}><ArticleCards lang={lang} heading="h3" /></RandomThree>
      </section>
      <section className="invitation">
        <div className="shell">
          <h2>
            {closing.title[0]} <br />
            <em>{closing.title[1]}</em>
          </h2>
          <div className="actions">
            <Link className="button button-primary" href={href(lang, "/contact#demo")}>
              {t.common.requestDemo} ↗
            </Link>
            <Link href={href(lang, "/research")}>{closing.research} ↗</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
