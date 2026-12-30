"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// What slides into place when it is scrolled to, on every page.
const arriving = [
  ".chapter h2", ".edge-title", ".product-top p", ".practice-top p", ".edge li", ".team-strip li", ".article-cards li", ".articles-top .text-link",
  ".page-section h2", ".inner-card", ".step-list li", ".notice", ".page-section tbody tr", ".founders-contact", ".team-list li", ".advisor", ".source-list li",
  ".article-body section", ".read-next > h2", ".invitation h2", ".footer-main > *",
].join(",");
// What follows the scroll position: --y runs from 0 (entering below) to 1 (gone above).
const drifting = ".stage,.page-photo,.with-art .page-art,.article > header,.show-stage";

/**
 * Motion for the whole site, without depending on scroll timelines, which Firefox lacks.
 * Only elements below the first screen are ever hidden, and only once this has started,
 * so the page is complete without scripts, with reduced motion and at first paint.
 */
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const arrive = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        arrive.unobserve(target);
        target.classList.replace("wait", "arrive");
        // Give the element its own transitions back.
        setTimeout(() => target.classList.remove("arrive"), 1300);
      }
    }, { rootMargin: "0px 0px -5% 0px" });
    const waiting = [...document.querySelectorAll<HTMLElement>(arriving)].filter((el) => el.getBoundingClientRect().top > innerHeight * 0.95);
    for (const el of waiting) {
      const place = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.setProperty("--i", String(place % 4));
      el.classList.add("wait");
      arrive.observe(el);
    }

    const visible = new Set<HTMLElement>();
    let frame = 0;
    const move = () => {
      frame = 0;
      for (const el of visible) {
        const box = el.getBoundingClientRect();
        el.style.setProperty("--y", Math.min(1, Math.max(0, (innerHeight - box.top) / (innerHeight + box.height))).toFixed(4));
      }
    };
    const schedule = () => { frame ||= requestAnimationFrame(move); };
    const track = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) visible[isIntersecting ? "add" : "delete"](target as HTMLElement);
      schedule();
    });
    document.querySelectorAll(drifting).forEach((el) => track.observe(el));
    addEventListener("scroll", schedule, { passive: true });
    return () => {
      arrive.disconnect();
      track.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      waiting.forEach((el) => el.classList.remove("wait", "arrive"));
    };
  }, [path]);
  return null;
}
