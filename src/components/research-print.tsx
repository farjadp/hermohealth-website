"use client";
import { useState } from "react";
import { ToneDetail } from "./sound-details";
import Link from "next/link";
import { useI18n } from "./i18n";

export function ResearchPrint() {
  const { t, to } = useI18n();
  const text = t.widgets.research;
  const questions = text.topics;
  const [active, setActive] = useState(0);
  const [protocol, setProtocol] = useState(false);
  const [stage, setStage] = useState(0);
  const item = questions[active];
  return (
    <section className="research" id="research">
      <div className="shell chapter">
        <div className="chapter-label">
          03 / {text.label}
          <ToneDetail />
        </div>
        <div className="print-layout">
          <div className="study-art">
            {protocol ? (
              <section
                className="protocol"
                aria-label={text.region}
              >
                <div className="sample-caption">
                  {t.widgets.disclaimer}
                </div>
                <div className="case-id">
                  <span>{text.draft}</span>
                  <span>0{stage + 1} / 03</span>
                </div>
                <div aria-live="polite" aria-atomic="true">
                  <h3>{item.topic}</h3>
                  <p className="step-text" key={item.topic + stage}>
                    {item.steps[stage]}
                  </p>
                </div>
                <div className="protocol-nav">
                  {text.stages.map((name, i) => (
                    <button
                      key={name}
                      aria-pressed={i === stage}
                      onClick={() => setStage(i)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </section>
            ) : (
              <div className="etching" aria-hidden="true">
                <svg viewBox="-210 -210 420 420" fill="none">
                  {Array.from({ length: 84 }, (_, i) => {
                    const angle = (i * Math.PI) / 42;
                    const offset = [64, 36, 78][active];
                    const y = (offset * Math.sin(angle * (active + 1))).toFixed(
                      3,
                    );
                    const x = (offset * Math.cos(angle * (active + 1))).toFixed(
                      3,
                    );
                    return (
                      <ellipse
                        key={i}
                        style={{
                          transform: `translate(${x}px,${y}px) rotate(${(i * 180) / 84 + active * 90}deg) scaleY(${1 + active * 0.36})`,
                          transitionDelay: i * 3 + "ms",
                          animationDelay: i * 7 + "ms",
                        }}
                        pathLength="1"
                        rx={(102 + 12 * Math.sin(angle * 3)).toFixed(3)}
                        ry="36"
                        stroke={i < 42 ? "#e6eac9" : "#91d3bc"}
                        strokeWidth=".8"
                      />
                    );
                  })}
                </svg>
              </div>
            )}
            <button
              className="switch-study"
              aria-pressed={protocol}
              onClick={() => {
                setProtocol(!protocol);
                setStage(0);
              }}
            >
              {protocol ? `← ${text.back}` : `${text.explore} →`}
            </button>
          </div>
          <div className="inquiry">
            <div
              className="print-controls"
              role="group"
              aria-label={text.group}
            >
              {questions.map(({ topic }, i) => (
                <button
                  key={topic}
                  onClick={() => {
                    setActive(i);
                    setStage(0);
                  }}
                  aria-pressed={i === active}
                >
                  {topic}
                </button>
              ))}
            </div>
            <div aria-live="polite" aria-atomic="true">
              <div key={active} className="topic-copy">
                <h2>{item.question}</h2>
                <p>{item.method}</p>
              </div>
            </div>
            <Link className="text-link" href={to("/evidence")}>
              {text.link} ↗
            </Link>
          </div>
        </div>
        <p className="status">
          {text.status}
        </p>
      </div>
    </section>
  );
}
