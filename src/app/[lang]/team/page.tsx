import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdvisorPanel } from "@/components/advisor-panel";
import { getDict } from "@/content";
import { founders } from "@/content/links";
import { href } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import "./team.css";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t } = getDict((await params).lang);
  return pageMetadata(lang, "/team", t.labels.team, t.team.description);
}

export default async function Team({ params }: Props) {
  const { lang, t } = getDict((await params).lang);
  const { team } = t;
  return (
    <main id="main-content" className="shell inner-page">
      <p className="eyebrow">{team.eyebrow}</p>
      <h1>{team.title}</h1>
      <p className="intro">{team.intro}</p>
      <ul className="team-list">
        {founders.map((person, i) => (
          <li key={person.name}>
            <Image src={`/images/team/${person.photo}.webp`} alt={`${team.portrait} ${person.name}`} width={640} height={640} sizes="(max-width: 640px) 90vw, 280px" />
            <div>
              <h2>{person.name}</h2>
              <p className="team-role">{team.people[i].role}</p>
              <p>{team.people[i].bio}</p>
              {person.linkedin && (
                <a className="text-link" href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} ${team.linkedin}`}>LinkedIn ↗</a>
              )}
            </div>
          </li>
        ))}
      </ul>
      <AdvisorPanel lang={lang} full />
      <div className="inner-cta">
        <Link className="button button-primary" href={href(lang, "/about")}>{team.cta} <span aria-hidden="true">→</span></Link>
      </div>
    </main>
  );
}
