"use client";
import { useState } from "react";
import { useI18n } from "./i18n";
import { PreviewHeader } from "./visit-notes";

export function ReviewDesk() {
  const { desk: text, workspace } = useI18n().t.widgets;
  const topics = text.topics;
  const [chosen, setChosen] = useState([0]);
  const [review, setReview] = useState(false);
  return (
    <section className="prototype review-desk" aria-label={text.region}>
      <PreviewHeader title={text.bar} />
      <div className="case-body">
        <div className="case-id">
          <span>{workspace.fictional}</span>
          <span aria-live="polite">
            <span key={chosen.length} className="selection-total">
              {chosen.length} {workspace.of} 3 {text.selected}
            </span>
          </span>
        </div>
        {review ? (
          <div className="agenda" aria-live="polite">
            <h3>{text.agenda}</h3>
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
            <legend>{text.legend}</legend>
            <div className="compare-head" aria-hidden="true">
              <span>{text.first}</span>
              <span>{text.follow}</span>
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
                  <b>{text.first}</b>
                  {topic.before}
                </span>
                <span>
                  <b>{text.follow}</b>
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
            {text.reset}
          </button>
          <button disabled={!chosen.length} onClick={() => setReview(!review)}>
            {review ? text.edit : `${text.previewAgenda} →`}
          </button>
        </div>
      </div>
    </section>
  );
}
