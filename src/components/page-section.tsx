import type { Section } from "@/content/types";
import type { sources as allSources } from "@/content/links";

type Props = { section: Section; sources?: NonNullable<(typeof allSources)["evidence"]>; newTab: string };

export function PageSection({ section, sources, newTab }: Props) {
  const { kind, title, body = [], items = [], head = [], rows = [] } = section;
  const paragraphs = body.map((text) => <p key={text}>{text}</p>);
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
          <ul className="source-list">
            {sources?.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">
                  <span lang="en">{source.title}</span> <span aria-hidden="true">↗</span>
                  <span className="sr-only"> ({newTab})</span>
                </a>
                <span lang="en">{source.publisher}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
