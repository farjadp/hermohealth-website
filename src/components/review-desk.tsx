"use client";
import { useState } from "react";
import { PreviewHeader } from "./visit-notes";

const topics = [
  {
    name: "Work meetings",
    before: "Regular daytime meetings",
    after: "Meetings now span two shifts",
    prompt: "How does the new shift pattern affect the original work plan?",
  },
  {
    name: "Evenings at home",
    before: "Quiet time after work",
    after: "Evening routine unchanged",
    prompt: "Does the earlier evening plan still fit the routine at home?",
  },
  {
    name: "Plan rationale",
    before: "Separate work and home notes",
    after: "Work context needs review",
    prompt: "Which reasons for separating work and home still apply?",
  },
];

export function ReviewDesk() {
  const [chosen, setChosen] = useState([0]);
  const [review, setReview] = useState(false);
  return (
    <section className="prototype review-desk" aria-label="Visit comparison">
      <PreviewHeader title="Visit comparison" />
      <div className="case-body">
        <div className="case-id">
          <span>Fictional case 01</span>
          <span aria-live="polite">
            <span key={chosen.length} className="selection-total">
              {chosen.length} of 3 selected
            </span>
          </span>
        </div>
        {review ? (
          <div className="agenda" aria-live="polite">
            <h3>Next visit agenda</h3>
            <ol>
              {topics.map(
                (topic, i) =>
                  chosen.includes(i) && (
                    <li key={topic.name}>{topic.prompt}</li>
                  ),
              )}
            </ol>
          </div>
        ) : (
          <fieldset>
            <legend>What should we revisit?</legend>
            <div className="compare-head" aria-hidden="true">
              <span>First visit</span>
              <span>Follow-up</span>
            </div>
            {topics.map((topic, i) => (
              <label className="compare-line" key={topic.name}>
                <input
                  type="checkbox"
                  checked={chosen.includes(i)}
                  onChange={(e) =>
                    setChosen(
                      e.target.checked
                        ? [...chosen, i]
                        : chosen.filter((v) => v !== i),
                    )
                  }
                />
                <strong>{topic.name}</strong>
                <span>
                  <b>First visit</b>
                  {topic.before}
                </span>
                <span>
                  <b>Follow-up</b>
                  {topic.after}
                </span>
              </label>
            ))}
          </fieldset>
        )}
        <div className="demo-nav">
          <button
            onClick={() => {
              setChosen([0]);
              setReview(false);
            }}
          >
            Reset
          </button>
          <button disabled={!chosen.length} onClick={() => setReview(!review)}>
            {review ? "Edit selection" : "Preview agenda →"}
          </button>
        </div>
      </div>
    </section>
  );
}
