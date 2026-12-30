"use client";
import { useEffect, useRef } from "react";

export type Screen = "audiogram" | "scanner" | "radar" | "zen";
const { sin, cos, PI, exp, sqrt, min, max } = Math;
const file = (name: string) => `/images/product/${name}.webp`;
export const liveFiles = ["audiogram-base", "audiogram-live", "scanner-base", "scanner-live", "radar-base", "zen-base", "zen-live"].map(file);

type Draw = (ctx: CanvasRenderingContext2D, time: number, energy: number) => void;

// Both drawings use the 1600 by 1000 grid of the screens and end on the picture they cover.
const spectrum: Draw = (ctx, time, energy) => {
  const bars = 105;
  for (let i = 0; i < bars; i++) {
    const x = i / bars;
    const peak = (width: number, height: number) => height * exp(-((x - 0.62) ** 2) / width);
    const rest = 34 + 22 * sin(x * 3) - x * 22 + peak(0.0006, 88) + peak(0.012, 38) + 6 * sin(i * 12.9);
    const height = max(5, rest * (1 + energy * 0.42 * sin(time * 7 + i * 0.9) * sin(time * 3.1 + i * 0.31)));
    ctx.fillStyle = `hsl(${168 + x * 75} 55% ${44 - x * 8}%)`;
    ctx.fillRect(289 + i * 11.98, 296 - min(height, 158), 8.6, min(height, 158));
  }
};

const boxes = [[282, 92, 142, 52], [282, 826, 116, 104], [764, 820, 308, 106]];
const rings: Draw = (ctx, time, energy) => {
  const cx = 1231, cy = 472;
  ctx.beginPath();
  ctx.rect(262, 72, 1312, 902);
  for (const [x, y, w, h] of boxes) ctx.rect(x, y, w, h);
  ctx.arc(cx, cy, 35, 0, 2 * PI);
  ctx.clip("evenodd");
  // `time` counts rings that have left the centre.
  const shift = time % 1;
  for (let i = -1; i < 34; i++) {
    const k = i + shift;
    if (k < 0) continue;
    const r = 26 + k * 29;
    const wave = (0.2 + energy * 0.07) / (1 + k * 0.42);
    ctx.beginPath();
    for (let a = 0; a <= 72; a++) {
      const t = (a * PI) / 36;
      const q = r * (1 + wave * (sin(5 * t + 0.6 + energy * time) * 0.55 + sin(3 * t + 1.9) * 0.3 + sin(2 * t) * 0.25));
      ctx.lineTo(cx + q * cos(t), cy + q * sin(t) * 0.92);
    }
    ctx.strokeStyle = `hsl(${166 + k * 1.3} 70% ${max(70 - k * 1.1, 34)}%)`;
    ctx.globalAlpha = max(0.95 - k * 0.027, 0.1) * min(1, k + 0.15);
    ctx.lineWidth = k < 3 ? 2.6 : 1.8;
    ctx.stroke();
  }
};

/** Plays for five seconds, slows down and comes to rest. */
function Canvas({ draw, travel }: { draw: Draw; travel?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = ref.current!;
    const ctx = node.getContext("2d");
    if (!ctx) return;
    node.width = min(1600, Math.round(node.clientWidth * min(devicePixelRatio, 2)));
    node.height = Math.round(node.width / 1.6);
    const scale = node.width / 1600;
    let frame = 0, start = 0;
    const tick = (now: number) => {
      start ||= now;
      const p = min(1, (now - start) / 5000);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, node.width, node.height);
      ctx.save();
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw(ctx, travel ? travel * (1 - (1 - p) ** 2) : (now - start) / 1000, sqrt(1 - p));
      ctx.restore();
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [draw, travel]);
  return <canvas ref={ref} />;
}

/* eslint-disable @next/next/no-img-element -- small layers that are loaded ahead and must match pixel for pixel */
const Layer = ({ name, className }: { name: string; className?: string }) => <img src={file(name)} alt="" className={className} />;

/** The moving parts of one screen, laid over its picture. Mounted each time the screen is opened. */
export function ProductLive({ screen }: { screen: Screen }) {
  return (
    <div className="live" aria-hidden="true">
      <Layer name={`${screen}-base`} />
      {screen === "audiogram" && <><Layer name="audiogram-live" className="wipe-right-ear" /><Layer name="audiogram-live" className="wipe-left-ear" /></>}
      {screen === "scanner" && <><Canvas draw={spectrum} /><Layer name="scanner-live" className="wipe-up" /></>}
      {screen === "radar" && <Canvas draw={rings} travel={6} />}
      {screen === "zen" && <Layer name="zen-live" className="wipe-across" />}
    </div>
  );
}
