"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import { WaveDetail } from "./sound-details";
import Image from "next/image";

const steps = [
  {
    field: "First visit",
    note: "Two settings came up in conversation — work meetings and quiet evenings at home.",
    title: "Assess and understand",
    description:
      "Start with how the person describes their tinnitus. Keep that account alongside the clinician’s findings.",
  },
  {
    field: "Plan review",
    note: "The clinician kept work and home separate so each setting could be revisited.",
    title: "Review and plan",
    description:
      "The clinician reviews possible sound plans with the patient and records why they chose a particular approach.",
  },
  {
    field: "Discussion list",
    note: "At the next visit, check whether the original work and home routines still apply.",
    title: "Manage with guidance",
    description:
      "Agree on what to discuss next and which decisions need professional review.",
  },
  {
    field: "Follow-up note",
    note: "A new shift pattern came up. The previous evening routine is still on file.",
    title: "Follow up",
    description:
      "Return to the previous plan, document changes and decide together what to revisit.",
  },
];

export function CarePath() {
  const [index, setIndex] = useState(0);
  const panels = useRef<Array<HTMLDetailsElement | null>>([]);
  const step = steps[index];
  function show(i: number) {
    setIndex(i);
    const panel = panels.current[i];
    if (panel) panel.open = true;
  }
  return (
    <section className="shell chapter" id="program">
      <div className="chapter-label">
        01 / Care program
        <WaveDetail />
      </div>

      <div className="spread">
        <div className="path-photo" data-stage={index}>
          <Image
            src="/images/portrait.webp"
            width={1536}
            height={1024}
            alt="A woman beside a lake"
            sizes="(max-width:760px) 90vw, 42vw"
          />
          <svg
            key={index}
            className="listening-lines"
            aria-hidden="true"
            viewBox="0 0 400 160"
            fill="none"
          >
            {Array.from({ length: 16 }, (_, i) => (
              <path
                key={i}
                stroke="#bfffee"
                strokeWidth=".95"
                pathLength="1"
                style={{ animationDelay: i * 26 + "ms" }}
                d={`M145 94 C220 ${175 - i * 8} 230 ${-65 + i * 8} 300 70 S390 ${30 + index * 20 + i * 2} 445 58`}
              />
            ))}
          </svg>
          <div className="path-note">
            <div className="sample-caption">
              Illustrative prototype concept — not clinical data
            </div>
            <div aria-live="polite" aria-atomic="true">
              <div key={index} className="step-text">
                <strong>{step.field}</strong>
                <p>{step.note}</p>
              </div>
            </div>
            <div
              className="path-track"
              role="group"
              aria-label="Preview a care stage"
            >
              {steps.map((s, i) => (
                <button
                  key={s.title}
                  aria-label={`Preview ${s.title}`}
                  aria-pressed={i === index}
                  onClick={() => show(i)}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div>
          <h2>
            It starts with <em>listening.</em>
          </h2>
          <p>
            What someone tells a clinician at the first visit can matter months
            later. Here’s how we propose keeping that conversation going.
          </p>
          {steps.map((step, i) => (
            <details
              name="journey"
              key={step.title}
              ref={(el) => {
                panels.current[i] = el;
              }}
              onToggle={(event) => {
                if (event.currentTarget.open) setIndex(i);
              }}
              open={i === index}
            >
              <summary>
                <small>0{i + 1}</small>
                {step.title}
              </summary>
              <p>{step.description}</p>
            </details>
          ))}
          <Link className="text-link" href="/care-program">
            Explore the care program ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
