import Image from "next/image";
import Link from "next/link";
import { getDict } from "@/content";
import { advisor } from "@/content/links";
import type { Lang } from "@/content/types";
import { href } from "@/lib/i18n";
import { ProductShow } from "./product-show";

const icons = [
  <path key="0" d="M3 12h3l2-6 4 12 3-9 2 3h4" />,
  <path key="1" d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM8.500 12l2.500 2.500 4.500-5" />,
  <path key="2" d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z" />,
  <path key="3" d="M4 4h16v16H4zM4 9h16M10 9v11" />,
];

/** Home page: the prototype screens, what sets the product apart, and the researcher behind it. */
export function ProductSection({ lang }: { lang: Lang }) {
  const { product: text, team } = getDict(lang).t;
  return (
    <section className="shell chapter product" id="product">
      <div className="chapter-label">04 / {text.label}</div>
      <div className="product-top">
        <h2>{text.title[0]} <em>{text.title[1]}</em></h2>
        <p>{text.text}</p>
      </div>
      <ProductShow text={text} />
      <h3 className="edge-title">{text.edgeTitle}</h3>
      <ul className="edge">
        {text.edge.map((item, i) => (
          <li key={item.title}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[i]}</svg>
            <h4>{item.title}</h4>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
      <aside className="science">
        <Image src={`/images/team/${advisor.photo}.webp`} alt={`${team.portrait} ${advisor.name}`} width={640} height={640} sizes="180px" />
        <div>
          <h3>{advisor.name}</h3>
          <p className="science-role">{team.advisor.role}</p>
          <Link className="text-link" href={href(lang, "/team#advisor")}>{team.advisor.more} <span aria-hidden="true">→</span></Link>
        </div>
        <ul>{text.science.map((line) => <li key={line}>{line}</li>)}</ul>
      </aside>
    </section>
  );
}
