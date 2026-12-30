"use client";
import Image from "next/image";
import { useState } from "react";
import type { Dict } from "@/content/en";

const screens = ["audiogram", "scanner", "radar", "zen"] as const;

/** The four prototype screens. The chosen one sits in the laptop, its neighbours lean in from behind. */
export function ProductShow({ text }: { text: Dict["product"] }) {
  const [active, setActive] = useState(2);
  const count = screens.length;
  return (
    <div className="show">
      <div className="show-stage">
        <svg className="show-rings" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">
          {Array.from({ length: 13 }, (_, i) => <ellipse key={i} cx="600" cy="360" rx={150 + i * 62} ry={90 + i * 42} />)}
        </svg>
        <div className="show-device">
          {screens.map((screen, i) => {
            const place = (i - active + count) % count;
            return (
              <div key={screen} className="show-screen" data-place={place} aria-hidden={place !== 0}>
                <Image src={`/images/product/${screen}.webp`} alt={place === 0 ? text.screens[i].alt : ""} width={2000} height={1250} sizes="(max-width: 760px) 92vw, 1000px" />
              </div>
            );
          })}
          <div className="show-base" aria-hidden="true" />
        </div>
      </div>
      <div className="show-tabs" role="group" aria-label={text.group}>
        {screens.map((screen, i) => (
          <button key={screen} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            <span className="show-thumb" data-screen={screen}><Image src={`/images/product/${screen}.webp`} alt="" width={2000} height={1250} sizes="(max-width: 760px) 70vw, 520px" /></span>
            <strong>{text.screens[i].title}</strong>
            <span className="show-text">{text.screens[i].body}</span>
          </button>
        ))}
      </div>
      <p className="show-note">{text.note}</p>
    </div>
  );
}
