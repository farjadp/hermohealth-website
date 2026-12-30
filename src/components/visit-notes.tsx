"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import "./workspace.css";
import { OrbitMark } from "./sound-details";
import { CurrentLines } from "./chapter-motion";

const notes = [
  {
    name: "First visit",
    title: "What brought us here?",
    record:
      "The conversation focused on listening at work and quiet evenings at home.",
    next: "Compare the two settings at the plan review.",
    reason:
      "The initial discussion raised different questions for work and home. Keep both in view.",
  },
  {
    name: "Plan review",
    title: "What did we agree on?",
    record:
      "The clinician and the person reviewed sound options for each setting.",
    next: "Revisit the reasoning behind the choices at follow-up.",
    reason:
      "Work and home were discussed separately because the first visit identified two distinct contexts.",
  },
  {
    name: "Follow-up",
    title: "What has changed?",
    record:
      "The conversation returned to the original plan. A new work schedule came up for discussion.",
    next: "Review the work setting again with the clinician.",
    reason:
      "The earlier discussion assumed a different working day. The original evening notes are still available for comparison.",
  },
];

export function PreviewHeader({ title }: { title: string }) {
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
        Illustrative prototype concept — not clinical data
      </p>
    </>
  );
}
export function Workspace({ start = 0 }: { start?: number }) {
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
    <section className="prototype" aria-label="Interactive workspace concept">
      <PreviewHeader title="Workspace preview" />{" "}
      <div className="case-body">
        <div className="case-id">
          <span>Fictional case 01</span>
          <span>Visit {index + 1} of 3</span>
        </div>
        <div
          data-position={index}
          className="visit-switch"
          role="group"
          aria-label="Choose a visit"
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
              <dt>Visit summary</dt>
              <dd>{note.record}</dd>
              <dt>Next discussion</dt>
              <dd>{note.next}</dd>
            </dl>
          </div>
        </div>
        {expanded && <p className="context-note">{note.reason}</p>}
        <div className="demo-nav">
          <button aria-expanded={expanded} onClick={() => toggle(!expanded)}>
            {expanded ? "Hide context" : "Show context"}
          </button>
          <button onClick={() => show((index + 1) % 3)}>
            {index === 2 ? "Restart preview ↺" : "Next visit →"}
          </button>
        </div>
      </div>
    </section>
  );
}

export function VisitNotes() {
  return (
    <section className="notebook" id="workspace">
      <div className="shell chapter">
        <div className="chapter-label">02 / The workspace</div>
        <div className="folio">
          <div>
            <OrbitMark />
            <h2>
              Where did we <em>leave off?</em>
            </h2>
            <p>
              At a follow-up visit, a clinician needs to know why a plan was
              chosen. We’re designing a record that keeps that reasoning with
              the plan.
            </p>
            <Link className="text-link" href="/technology">
              Inside the technology ↗
            </Link>
          </div>
          <Workspace />
        </div>
      </div>
      <CurrentLines />
    </section>
  );
}
