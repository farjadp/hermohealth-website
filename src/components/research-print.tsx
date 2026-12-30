"use client";
import { useState } from "react";
import { ToneDetail } from "./sound-details";
import Link from "next/link";

const questions = [
  {
    topic: "Repeatability",
    steps: [
      "Keep the setting and method consistent across two sessions.",
      "Pair each observation with its repeat and a reference measurement.",
      "Examine differences and document possible sources of variation.",
    ],
    question: "Would a second measurement agree with the first?",
    method:
      "We want to compare repeated measurements under the same conditions, then check them against an appropriate reference method.",
  },
  {
    topic: "Usability",
    steps: [
      "Give a clinician the fictional case from the workspace preview.",
      "Ask them to trace the work plan back to the first visit.",
      "Record which parts of the reasoning were hard to locate.",
    ],
    question: "Can a clinician find the reason behind a plan?",
    method:
      "In a proposed usability study, clinicians would use fictional records to reconstruct a decision. We’d look for missing details and places where they lose the thread.",
  },
  {
    topic: "Clinical value",
    steps: [
      "Discuss meaningful outcomes with patients and clinicians.",
      "Agree on how and when an outcome would be assessed.",
      "Review the study design and required approvals before any investigation.",
    ],
    question: "Which changes matter to the person receiving care?",
    method:
      "We want to work with clinicians and researchers to choose meaningful outcomes and agree on a study design before evaluating clinical benefit.",
  },
];

export function ResearchPrint() {
  const [active, setActive] = useState(0);
  const [protocol, setProtocol] = useState(false);
  const [stage, setStage] = useState(0);
  const item = questions[active];
  return (
    <section className="research" id="research">
      <div className="shell chapter">
        <div className="chapter-label">
          04 / Research questions
          <ToneDetail />
        </div>
        <div className="print-layout">
          <div className="study-art">
            {protocol ? (
              <section
                className="protocol"
                aria-label="Research protocol preview"
              >
                <div className="sample-caption">
                  Illustrative prototype concept — not clinical data
                </div>
                <div className="case-id">
                  <span>Draft study outline</span>
                  <span>0{stage + 1} / 03</span>
                </div>
                <div aria-live="polite" aria-atomic="true">
                  <h3>{item.topic}</h3>
                  <p className="step-text" key={item.topic + stage}>
                    {item.steps[stage]}
                  </p>
                </div>
                <div className="protocol-nav">
                  {["Prepare", "Explore", "Review"].map((name, i) => (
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
              {protocol ? "← Back to artwork" : "Explore study outline →"}
            </button>
          </div>
          <div className="inquiry">
            <div
              className="print-controls"
              role="group"
              aria-label="Research topic"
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
            <Link className="text-link" href="/evidence">
              Review the evidence status ↗
            </Link>
          </div>
        </div>
        <p className="status">
          HermoHealth is in development. Product-specific performance, safety
          and clinical benefit still require evaluation.
        </p>
      </div>
    </section>
  );
}
