import Image from "next/image";
import Link from "next/link";
import { getDict } from "@/content";
import { advisor } from "@/content/links";
import type { Lang } from "@/content/types";
import { href } from "@/lib/i18n";
import { SourceList } from "./source-list";

/** The senior advisor: the whole profile on the team page, a short one without a photo elsewhere. */
export function AdvisorPanel({ lang, full = false }: { lang: Lang; full?: boolean }) {
  const { team, common } = getDict(lang).t;
  const text = team.advisor;
  return (
    <section className={full ? "advisor advisor-full" : "advisor"} id={full ? "advisor" : undefined}>
      {full && <Image src={`/images/team/${advisor.photo}.webp`} alt={`${team.portrait} ${advisor.name}`} width={640} height={640} sizes="(max-width: 900px) 60vw, 340px" />}
      <div>
        <p className="advisor-label">{text.label}</p>
        <h2>{advisor.name}</h2>
        <p className="advisor-role">{text.role}</p>
        {text.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {full ? (
          <>
            <a className="text-link" href={advisor.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${advisor.name} ${team.linkedin}`}>LinkedIn ↗</a>
            <h3>{text.publications}</h3>
            <SourceList items={advisor.publications} newTab={common.newTab} />
            <p className="advisor-note">{text.note}</p>
          </>
        ) : (
          <Link className="text-link" href={href(lang, "/team#advisor")}>{text.more} <span aria-hidden="true">→</span></Link>
        )}
      </div>
    </section>
  );
}
