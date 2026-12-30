"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { liveFiles, ProductLive, type Screen } from "./product-live";

const screens: Screen[] = ["audiogram", "scanner", "radar", "zen"];
const count = screens.length;
// Keep in step with the media query in product.css.
const story = "(prefers-reduced-motion: no-preference) and (min-height: 560px)";

/**
 * The four prototype screens. While the visitor scrolls, the stage stays in place and the
 * screens change. With reduced motion it is a still laptop with four buttons.
 */
export function ProductShow({ text }: { text: Dict["product"] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const node = root.current!;
    const media = matchMedia(story);
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (!media.matches) return;
      const box = node.getBoundingClientRect();
      const p = Math.min(0.9999, Math.max(0, -box.top / (box.height - innerHeight)));
      node.style.setProperty("--p", p.toFixed(4));
      node.style.setProperty("--step", ((p * count) % 1).toFixed(4));
      setActive(Math.floor(p * count));
    };
    const schedule = () => { frame ||= requestAnimationFrame(measure); };
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || !media.matches) return;
      liveFiles.forEach((src) => { new window.Image().src = src; });
      near.disconnect();
    }, { rootMargin: "900px" });
    const seen = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting && media.matches), { threshold: 0.4 });
    near.observe(node);
    seen.observe(node.querySelector(".show-device")!);
    measure();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      near.disconnect();
      seen.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  function open(i: number) {
    setActive(i);
    const node = root.current!;
    if (!matchMedia(story).matches) return;
    const box = node.getBoundingClientRect();
    scrollTo({ top: scrollY + box.top + ((i + 0.12) / count) * (box.height - innerHeight), behavior: "instant" });
  }

  return (
    <div className="show" ref={root}>
      <div className="show-pin">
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
                  {live && place === 0 && <ProductLive screen={screen} />}
                </div>
              );
            })}
            <div className="show-base" aria-hidden="true" />
          </div>
        </div>
        <div className="show-tabs" role="group" aria-label={text.group}>
          {screens.map((screen, i) => (
            <button key={screen} type="button" aria-pressed={i === active} onClick={() => open(i)}>
              <strong>{text.screens[i].title}</strong>
              <span className="show-text">{text.screens[i].body}</span>
            </button>
          ))}
        </div>
        <p className="show-note">{text.note}</p>
      </div>
    </div>
  );
}
