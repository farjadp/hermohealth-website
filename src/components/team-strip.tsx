import Image from "next/image";
import Link from "next/link";
import { getDict } from "@/content";
import { advisor, founders } from "@/content/links";
import type { Lang } from "@/content/types";
import { href } from "@/lib/i18n";

/** Everyone on the team, with equal photos. Outside the team page, a photo of one person never appears alone. */
export function TeamStrip({ lang, link = true }: { lang: Lang; link?: boolean }) {
  const { team } = getDict(lang).t;
  const [ceo, cmo, coo] = founders.map((person, i) => ({ ...person, role: team.people[i].role, line: team.people[i].bio }));
  const people = [ceo, coo, cmo, { ...advisor, role: team.advisor.role, line: team.advisor.line }];
  return (
    <div className="team-strip">
      <div className="team-strip-top">
        <h2>{team.title}</h2>
        {link && <Link className="text-link" href={href(lang, "/team")}>{team.meet} <span aria-hidden="true">→</span></Link>}
      </div>
      <ul>
        {people.map((person) => (
          <li key={person.name}>
            <span className="team-photo" data-person={person.photo}>
              <Image src={`/images/team/${person.photo}.webp`} alt={`${team.portrait} ${person.name}`} width={640} height={640} sizes="(max-width: 760px) 80vw, 560px" />
            </span>
            <h3>{person.name}</h3>
            <p className="team-strip-role">{person.role}</p>
            <p>{person.line}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
