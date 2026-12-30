"use client";
import { useLayoutEffect, useRef } from "react";

/** Marks three random cards that are not on show now. The CSS hides the rest. */
function pick(box: Element) {
  const cards = [...box.querySelectorAll("li")];
  const rest = cards.filter((card) => !card.hasAttribute("data-picked"));
  cards.forEach((card) => card.removeAttribute("data-picked"));
  for (let i = 0; i < 3; i++) rest.splice(Math.floor(Math.random() * rest.length), 1)[0]?.setAttribute("data-picked", "");
}

/**
 * All cards are in the HTML, so search engines see every link. An inline script picks
 * before the first paint; the effect covers visits that arrive without a page load.
 */
export function RandomThree({ label, children }: { label: string; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (box.current && !box.current.querySelector("[data-picked]")) pick(box.current);
  }, []);
  return (
    <>
      <div className="random-three" ref={box}>{children}</div>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `(${inline})(document.currentScript.previousElementSibling)` }} />
      <button className="shuffle" type="button" onClick={() => box.current && pick(box.current)}>
        {label} <span aria-hidden="true">↻</span>
      </button>
    </>
  );
}

// Written out by hand, because the build may rename what a compiled function uses.
const inline = `function(b){var r=[].slice.call(b.querySelectorAll("li"));for(var i=0;i<3;i++)r.splice(Math.floor(Math.random()*r.length),1)[0].setAttribute("data-picked","")}`;
