"use client";
import { useEffect } from "react";

// Start each sequence when its own artwork enters, including in tall mobile chapters.
export function ChapterMotion() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      ".chapter-label,.path-photo,.desk-layout,.etching,.reader,.invitation,.study-art",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
          else entry.target.classList.remove("in-view");
        }
      },
      { threshold: 0.12 },
    );
    elements.forEach((el) => observer.observe(el));
    // One scroll clock for the acoustic marks. Let wheel steps coast to rest.
    const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
    const marks = document.querySelectorAll<SVGElement>(
      ".sound-detail,.noise-detail,.listening-lines,.voice-mark,.echo-dots",
    );
    const visible = new Set<SVGElement>();
    let frame = 0;
    let position = window.scrollY;
    const tick = () => {
      frame = 0;
      const gap = window.scrollY - position;
      position = Math.abs(gap) < 0.5 ? window.scrollY : position + gap * 0.16;
      for (const mark of visible) {
        mark.style.setProperty("--phase", (position / 85).toFixed(4) + "rad");
      }
      if (position !== window.scrollY) schedule();
    };
    function schedule() {
      if (!frame && !motionPreference.matches && visible.size)
        frame = requestAnimationFrame(tick);
    }
    const track = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const mark = entry.target as SVGElement;
          if (entry.isIntersecting) visible.add(mark);
          else visible.delete(mark);
        }
        schedule();
      },
      { rootMargin: "120px" },
    );
    marks.forEach((mark) => track.observe(mark));
    window.addEventListener("scroll", schedule, { passive: true });
    motionPreference.addEventListener("change", schedule);
    const lake = document.querySelector<HTMLElement>(".invitation");
    let last = -Infinity;
    function ripple(e: PointerEvent) {
      if (
        !lake ||
        e.timeStamp - last < 450 ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      last = e.timeStamp;
      const bounds = lake.getBoundingClientRect();
      const ring = document.createElement("i");
      ring.className = "water-ring";
      ring.setAttribute("aria-hidden", "true");
      ring.style.left = e.clientX - bounds.left + "px";
      ring.style.top = e.clientY - bounds.top + "px";
      lake.appendChild(ring);
      const motion = ring.animate(
        [
          { transform: "translate(-50%,-50%) scale(.05)", opacity: 0 },
          { opacity: 0.72, offset: 0.18 },
          { transform: "translate(-50%,-50%) scale(1)", opacity: 0 },
        ],
        { duration: 1850, easing: "ease-out" },
      );
      motion.onfinish = () => ring.remove();
    }
    lake?.addEventListener("pointermove", ripple);
    lake?.addEventListener("pointerdown", ripple);
    return () => {
      observer.disconnect();
      track.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      motionPreference.removeEventListener("change", schedule);
      lake?.removeEventListener("pointermove", ripple);
      lake?.removeEventListener("pointerdown", ripple);
    };
  }, []);
  return null;
}

export function VoiceMark() {
  return (
    <svg className="voice-mark" viewBox="0 0 340 90" aria-hidden="true">
      {Array.from({ length: 68 }, (_, i) => {
        const height = Math.round(
          5 +
            Math.abs(Math.sin(i * 0.39) + 0.35 * Math.sin(i * 0.83)) *
              59 *
              Math.sin((i * Math.PI) / 68) ** 2,
        );
        return (
          <rect
            key={i}
            x={i * 5}
            y={(90 - height) / 2}
            width="2.2"
            height={height}
            rx="1"
            style={{ animationDelay: i * 10 + "ms" }}
          />
        );
      })}
    </svg>
  );
}
