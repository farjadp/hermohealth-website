// Decorative marks only. The paths have no connection to measurements or audio.
export function WaveDetail() {
  return (
    <svg
      className="sound-detail wave-detail"
      viewBox="0 0 124 28"
      aria-hidden="true"
    >
      <g>
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            opacity={1 - i * 0.28}
            d={`M0 14 H14 C26 14 28 ${4 + i * 5} 38 14 S52 ${30 - i * 8} 62 14 S76 ${-2 + i * 8} 86 14 S100 14 110 14 H124`}
          />
        ))}
      </g>
    </svg>
  );
}

const tone = Array.from({ length: 45 }, (_, i) => {
  const height = Math.round(11 * Math.sin((Math.PI * i) / 44) ** 4);
  return `q1.25 ${i % 2 ? height : -height} 2.5 0`;
}).join(" ");

export function ToneDetail() {
  return (
    <svg
      className="sound-detail tone-detail"
      viewBox="0 0 124 28"
      aria-hidden="true"
    >
      <path d={`M6 14 ${tone}`} opacity=".5" />
      <path d={`M6 14 ${tone}`} pathLength="1" className="tone-glint" />
    </svg>
  );
}

// Repeatable grain keeps server and browser output identical.
const grain = Array.from({ length: 5 }, (_, layer) =>
  Array.from({ length: 95 }, (_, i) => {
    const n = layer * 95 + i + 1;
    const x = (n * 73 + n * n * 11) % 211;
    const y =
      104 +
      Math.round((((n * 97) % 197) - 98) * Math.sin((x * Math.PI) / 211) ** 2);
    return `M${x} ${y}h.1`;
  }).join(" "),
);

export function NoiseDetail() {
  return (
    <svg className="noise-detail" aria-hidden="true" viewBox="0 0 212 208">
      {grain.map((d, i) => (
        <path
          key={i}
          d={d}
          strokeWidth={0.8 + i * 0.28}
          style={{ animationDelay: i * 145 + "ms" }}
        />
      ))}
    </svg>
  );
}

export function OrbitMark() {
  return (
    <svg
      className="orbit-mark"
      viewBox="-72 -38 144 76"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      {[-24, 0, 24].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <ellipse rx="58" ry="20" opacity=".48" />
          <circle r="3.2" fill="currentColor" stroke="none" />
        </g>
      ))}
    </svg>
  );
}

export function EchoDots() {
  return (
    <svg
      className="echo-dots"
      viewBox="0 0 144 32"
      aria-hidden="true"
      fill="currentColor"
    >
      {Array.from({ length: 23 }, (_, i) => (
        <circle
          key={i}
          r="1.8"
          cx={6 + i * 6}
          cy="16"
          style={
            {
              transformOrigin: `${6 + i * 6}px 16px`,
              "--delay": i * 0.39 + "rad",
            } as React.CSSProperties
          }
        />
      ))}
    </svg>
  );
}
