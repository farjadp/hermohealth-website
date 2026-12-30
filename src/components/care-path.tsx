"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import { WaveDetail } from "./sound-details";
import Image from "next/image";
import { useI18n } from "./i18n";

export function CarePath() {
  const { t, to } = useI18n();
  const text = t.widgets.care;
  const steps = text.steps;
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
        01 / {text.label}
        <WaveDetail />
      </div>

      <div className="spread">
        <div className="path-photo" data-stage={index}>
          <Image
            src="/images/portrait.webp"
            width={1536}
            height={1024}
            alt={text.alt}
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
              {t.widgets.disclaimer}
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
              aria-label={text.group}
            >
              {steps.map((s, i) => (
                <button
                  key={s.title}
                  aria-label={`${text.preview} ${s.title}`}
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
            {text.title[0]} <em>{text.title[1]}</em>
          </h2>
          <p>
            {text.text}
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
          <Link className="text-link" href={to("/care-program")}>
            {text.link} ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
