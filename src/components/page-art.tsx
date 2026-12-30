import type { PageKey } from "@/content/types";

// Decorative line art, drawn from simple formulas. Nothing here shows real measurements.
const { sin, cos, PI, round } = Math;
const list = <T,>(n: number, make: (i: number) => T) => Array.from({ length: n }, (_, i) => make(i));
const n = (value: number) => round(value * 10) / 10;

const curve = (points: number, at: (t: number) => [number, number]) =>
  "M" + list(points + 1, (i) => at(i / points).map(n).join(" ")).join("L");
const ring = (cx: number, cy: number, r: number) =>
  `M${n(cx - r)} ${cy}a${n(r)} ${n(r)} 0 1 1 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 1 ${n(-2 * r)} 0`;

type Art = { lines: string[]; dots?: [number, number][] };

const art: Partial<Record<PageKey, () => Art>> = {
  // Loose strands become one ordered record.
  technology: () => ({
    lines: list(26, (i) =>
      curve(48, (t) => {
        const order = t * t * (3 - 2 * t);
        const loose = 200 + 150 * sin(i * 1.9 + t * 4);
        return [20 + 360 * t, loose * (1 - order) + (90 + i * 8.8) * order];
      })),
    dots: list(26, (i) => [382, 90 + i * 8.8]),
  }),
  // Two repeated measurements that nearly agree.
  evidence: () => ({
    lines: list(24, (i) =>
      curve(70, (t) => {
        const shift = i < 12 ? 0 : 0.35;
        const envelope = sin(PI * t) ** 1.4;
        return [20 + 360 * t, 200 + envelope * (118 - (i % 12) * 9) * sin(t * 4 * PI + shift)];
      })),
  }),
  research: () => ({
    lines: list(40, (i) => {
      const a = (i * PI) / 40;
      return curve(56, (t) => {
        const x = 170 * cos(2 * PI * t), y = 62 * sin(2 * PI * t);
        return [200 + x * cos(a) - y * sin(a), 200 + x * sin(a) + y * cos(a)];
      });
    }),
  }),
  // One path, five stops.
  roadmap: () => {
    const at = (t: number): [number, number] => [30 + 340 * t, 330 - 250 * t + 38 * sin(t * 2.6 * PI)];
    return {
      lines: list(18, (i) => curve(60, (t) => {
        const [x, y] = at(t);
        return [x, y + (i - 8.5) * 7 * (1 - t) ** 1.3];
      })),
      dots: list(5, (i) => at(i / 4)),
    };
  },
  faq: () => ({
    lines: list(20, (i) => curve(80, (t) => {
      const a = 2 * PI * t, r = 24 + i * 8 + 7 * sin(3 * a + i * 0.33);
      return [200 + r * cos(a), 200 + r * sin(a)];
    })),
  }),
  // A loud signal that settles down.
  patients: () => ({
    lines: list(24, (i) => curve(80, (t) => {
      const calm = (1 - t) ** 1.8;
      return [20 + 360 * t, 200 + (i - 11.5) * (3 + 7 * calm) + 74 * calm * sin(t * 7 * PI + i * 0.13)];
    })),
  }),
  // Two sides, meeting in the middle.
  contact: () => ({
    lines: [...list(13, (i) => ring(135, 200, 12 + i * 9)), ...list(13, (i) => ring(265, 200, 12 + i * 9))],
    dots: [[135, 200], [265, 200]],
  }),
  tinnitus: () => ({
    lines: list(108, (i) => {
      const a = (i * PI) / 54, length = 22 + 62 * Math.abs(sin(i * 0.41) * sin(i * 0.113 + 0.6));
      return `M${n(200 + 84 * cos(a))} ${n(200 + 84 * sin(a))}L${n(200 + (84 + length) * cos(a))} ${n(200 + (84 + length) * sin(a))}`;
    }),
    dots: [[200, 200]],
  }),
  privacy: () => ({
    lines: list(22, (i) => {
      const r = 64 + i * 5;
      return curve(60, (t) => {
        const a = PI * 0.12 + i * 0.29 + t * PI * 1.62;
        return [200 + r * cos(a), 200 + r * sin(a)];
      });
    }),
    dots: [[200, 200]],
  }),
  legal: () => ({
    lines: list(30, (i) => curve(40, (t) => [
      60 + 280 * t,
      70 + i * 9 + 16 * sin(PI * t) * sin(i * 0.42),
    ])),
  }),
  accessibility: () => ({
    lines: list(16, (i) => ring(200, 200 + (15 - i) * 5, 18 + i * 10)),
    dots: [[200, 275]],
  }),
};

export function PageArt({ slug }: { slug: PageKey }) {
  const make = art[slug];
  if (!make) return null;
  const { lines, dots = [] } = make();
  return (
    <svg className={`page-art art-${slug}`} viewBox="0 0 400 400" aria-hidden="true" fill="none">
      <g>
        {lines.map((d, i) => (
          <path key={i} d={d} pathLength="1" style={{ animationDelay: `${round((i * 700) / lines.length)}ms` }} />
        ))}
        {dots.map(([cx, cy], i) => (
          <circle key={i} cx={n(cx)} cy={n(cy)} r={dots.length > 9 ? 2.4 : 6} style={{ animationDelay: `${900 + i * 40}ms` }} />
        ))}
      </g>
    </svg>
  );
}
