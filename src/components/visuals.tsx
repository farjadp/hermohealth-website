"use client";
import { useEffect, useRef, useState } from "react";

import { drawEar } from "./ear";
import { useI18n } from "./i18n";
const tau = Math.PI * 2;
const { sin, cos } = Math;

// Project a twisting bundle of filaments onto the canvas. Each strand has
// its own depth and phase, with a common closed centreline.
function draw(
  ctx: CanvasRenderingContext2D,
  t: number,
  mode: number,
  tilt: number,
) {
  const scale = ctx.canvas.width / 800;
  ctx.setTransform(
    scale,
    0,
    0,
    scale,
    ctx.canvas.width / 2,
    ctx.canvas.height / 2,
  );
  ctx.clearRect(-400, -400, 800, 800);
  ctx.globalCompositeOperation = "lighter";
  const color = ctx.createLinearGradient(-240, -230, 205, 265);
  color.addColorStop(0, "#267999");
  color.addColorStop(0.29, "#56d9d0");
  color.addColorStop(0.55, "#99f8ce");
  color.addColorStop(0.8, "#31aea8");
  color.addColorStop(1, "#3167ba");
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  let seed = 427;
  function noise() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  if (mode === 3) return drawEar(ctx, t, tilt, noise);
  const angle = [0.53, 0.22, 1.03][mode] + 0.17 * sin(t) + tilt;
  const ca = cos(angle),
    sa = sin(angle);
  for (let j = 0; j < 216; j++) {
    const phase = (j * tau) / 216;
    const dust = j % 4 === 0;
    const fuzz = noise();
    const radius =
      82 * (0.92 + 0.08 * cos(phase * 7) + (dust ? fuzz * 0.55 : 0));
    ctx.beginPath();
    for (let i = 0; i <= 320; i++) {
      const a = (i * tau) / 320;
      const p =
        phase + (mode === 2 ? 3 : 2) * a + t * 0.65 + 0.45 * sin(3 * a + t);
      const bend = mode === 1 ? 4 : mode === 2 ? 2 : 3;
      const r =
        223 +
        (mode === 1 ? 57 : 32) * sin(bend * a + t) +
        radius * cos(p) +
        12 * sin(5 * a + phase + t);
      const z =
        radius * sin(p) + 78 * cos(2 * a + t * 0.6) + 25 * sin(bend * a - t);
      const x = r * cos(a),
        y = r * sin(a) * ca + z * sa;
      const u = x * 0.93 + y * 0.37,
        v = y * 0.93 - x * 0.37;
      if (dust) {
        const d = 1 + noise() * 1.6;
        const drift = 3 + fuzz * fuzz * 47;
        ctx.rect(
          u + drift * (noise() - 0.5),
          v + drift * (noise() - 0.5),
          d,
          d,
        );
      } else if (i === 0) ctx.moveTo(u, v);
      else ctx.lineTo(u, v);
    }
    ctx.globalAlpha = dust ? 0.24 + fuzz * 0.28 : 0.28 + 0.32 * fuzz;
    ctx.lineWidth = 0.68 + fuzz * 0.67;
    if (dust) ctx.fill();
    else ctx.stroke();
  }
}

export function SoundField() {
  const text = useI18n().t.widgets.art;
  const forms = text.forms;
  const canvas = useRef<HTMLCanvasElement>(null);
  const clock = useRef(0);
  const [mode, setMode] = useState(3);
  const [paused, setPaused] = useState<boolean | null>(null);
  useEffect(() => {
    const node = canvas.current!;
    const ctx = node.getContext("2d");
    if (!ctx) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      tilt = 0,
      target = 0,
      visible = true;
    const render = (now: number) => {
      if (now - last >= 40 || !last) {
        if (last) clock.current += Math.min(60, now - last) * 0.00025;
        last = now;
        tilt += (target - tilt) * 0.08;
        draw(ctx, clock.current, mode, tilt);
      }
      if (visible && !(paused ?? media.matches))
        frame = requestAnimationFrame(render);
    };
    const refresh = () => {
      cancelAnimationFrame(frame);
      last = 0;
      node.width = node.height = Math.min(
        1500,
        Math.round(node.clientWidth * Math.min(devicePixelRatio, 2)),
      );
      render(performance.now());
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(node);
    const sync = () => setPaused(media.matches);
    if (paused === null) sync();
    media.addEventListener("change", sync);
    const move = (e: PointerEvent) => {
      target = (e.offsetX / node.clientWidth - 0.5) * 0.65;
    };
    node.addEventListener("pointermove", move);
    window.addEventListener("resize", refresh);
    refresh();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      media.removeEventListener("change", sync);
      node.removeEventListener("pointermove", move);
      window.removeEventListener("resize", refresh);
    };
  }, [paused, mode]);
  return (
    <figure className="field">
      <canvas ref={canvas} aria-hidden="true" />
      <figcaption>
        <button
          onClick={() => setPaused(!paused)}
          aria-label={paused ? text.play : text.pause}
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
        <span aria-live="polite">
          {text.fig} 0{((mode + 1) % forms.length) + 1} &nbsp; / &nbsp; {forms[mode]}
        </span>
        <button
          aria-label={text.prev}
          onClick={() => setMode((mode + forms.length - 1) % forms.length)}
        >
          ←
        </button>
        <button
          aria-label={text.next}
          onClick={() => setMode((mode + 1) % forms.length)}
        >
          →
        </button>
      </figcaption>
    </figure>
  );
}
