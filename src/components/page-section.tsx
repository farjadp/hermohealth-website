import type { Section } from "@/content/types";
import { contactEmail } from "@/lib/site";
import { SourceList, type Source } from "./source-list";

type Props = { section: Section; sources?: Source[]; newTab: string };

/** Turns our own address into an email link. */
function withEmail(text: string) {
  const [before, ...after] = text.split(contactEmail);
  if (!after.length) return text;
  return <>{before}<a className="email-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>{after.join(contactEmail)}</>;
}

export function PageSection({ section, sources, newTab }: Props) {
  const { kind, title, body = [], items = [], head = [], rows = [] } = section;
  const paragraphs = body.map((text) => <p key={text}>{withEmail(text)}</p>);
  // Items sit one level below the section title, when there is one.
  const Item = title ? "h3" : "h2";

  if (kind === "notice")
    return (
      <aside className="notice">
        <strong>{title}</strong>
        {paragraphs}
      </aside>
    );

  return (
    <section className={`page-section ${kind}-section`}>
      {title && <h2>{title}</h2>}
      <div>
        {paragraphs}
        {kind === "steps" && (
          <ol className="step-list">
            {items.map((item, i) => (
              <li key={i}>
                <span className="step-number" aria-hidden="true">{i + 1}</span>
                <div>
                  {item.tag && <p className="step-tag">{item.tag}</p>}
                  <Item>{item.title}</Item>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
        {kind === "cards" &&
          items.map((item) => (
            <div className="inner-card" key={item.title} id={item.tag}>
              <Item>{item.title}</Item>
              <p>{item.body}</p>
            </div>
          ))}
        {kind === "faq" &&
          items.map((item, i) => (
            <details key={i} name="faq" open={i === 0}>
              <summary>{item.title}</summary>
              <p>{item.body}</p>
            </details>
          ))}
        {/* Roles keep the table meaning when small screens stack the cells. */}
        {kind === "table" && (
          <table role="table">
            <thead role="rowgroup">
              <tr role="row">{head.map((cell) => <th key={cell} role="columnheader" scope="col">{cell}</th>)}</tr>
            </thead>
            <tbody role="rowgroup">
              {rows.map((row) => (
                <tr key={row[0]} role="row">
                  {row.map((cell, i) =>
                    i === 0
                      ? <th key={i} role="rowheader" scope="row">{cell}</th>
                      : <td key={i} role="cell" data-label={head[i]}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {kind === "sources" && (
          <SourceList items={sources ?? []} newTab={newTab} />
        )}
      </div>
    </section>
  );
}
