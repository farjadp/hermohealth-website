"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useI18n } from "./i18n";
import "./workspace.css";
import { OrbitMark } from "./sound-details";
import { CurrentLines } from "./chapter-motion";

export function PreviewHeader({ title }: { title: string }) {
  const { t } = useI18n();
  return (
    <>
      <div className="app-bar">
        <Image
          src="/brand/HermoHealth_horizontal_reverse.svg"
          alt="HermoHealth"
          width={160}
          height={35}
        />
        <span>{title}</span>
      </div>
      <p className="demo-label">
        {t.widgets.disclaimer}
      </p>
    </>
  );
}
export function Workspace({ start = 0 }: { start?: number }) {
  const text = useI18n().t.widgets.workspace;
  const notes = text.notes;
  const [index, select] = useState(start);
  const [forward, setForward] = useState(true);
  const [expanded, toggle] = useState(false);
  const note = notes[index];
  const show = (i: number) => {
    setForward(i > index);
    select(i);
    toggle(false);
  };
  return (
    <section className="prototype" aria-label={text.region}>
      <PreviewHeader title={text.bar} />{" "}
      <div className="case-body">
        <div className="case-id">
          <span>{text.fictional}</span>
          <span>{text.visit} {index + 1} {text.of} 3</span>
        </div>
        <div
          data-position={index}
          className="visit-switch"
          role="group"
          aria-label={text.choose}
        >
          {notes.map((n, i) => (
            <button
              key={n.name}
              aria-pressed={i === index}
              onClick={() => show(i)}
            >
              {n.name}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="turn-sheet" data-forward={forward} key={index}>
            <h3>{note.title}</h3>
            <dl>
              <dt>{text.summary}</dt>
              <dd>{note.record}</dd>
              <dt>{text.nextTalk}</dt>
              <dd>{note.next}</dd>
            </dl>
          </div>
        </div>
        {expanded && <p className="context-note">{note.reason}</p>}
        <div className="demo-nav">
          <button aria-expanded={expanded} onClick={() => toggle(!expanded)}>
            {expanded ? text.hide : text.show}
          </button>
          <button onClick={() => show((index + 1) % 3)}>
            {index === 2 ? `${text.restart} ↺` : `${text.next} →`}
          </button>
        </div>
      </div>
    </section>
  );
}

export function VisitNotes() {
  const { t, to } = useI18n();
  const text = t.widgets.workspace;
  return (
    <section className="notebook" id="workspace">
      <div className="shell chapter">
        <div className="chapter-label">02 / {text.label}</div>
        <div className="folio">
          <div>
            <OrbitMark />
            <h2>
              {text.title[0]} <em>{text.title[1]}</em>
            </h2>
            <p>
              {text.text}
            </p>
            <Link className="text-link" href={to("/technology")}>
              {text.link} ↗
            </Link>
          </div>
          <Workspace />
        </div>
      </div>
      <CurrentLines />
    </section>
  );
}
