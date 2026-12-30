export type Source = { title: string; publisher: string; url: string };

export function SourceList({ items, newTab }: { items: Source[]; newTab: string }) {
  return (
    <ul className="source-list">
      {items.map((source) => (
        <li key={source.url}>
          <a href={source.url} target="_blank" rel="noopener noreferrer">
            <span lang="en">{source.title}</span> <span aria-hidden="true">↗</span>
            <span className="sr-only"> ({newTab})</span>
          </a>
          <span lang="en">{source.publisher}</span>
        </li>
      ))}
    </ul>
  );
}
