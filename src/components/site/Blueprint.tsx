// Architectural blueprint drawing with isometric blocks that rise into place.
const C = 0.866;
const S = 26;
const OX = 300;
const OY = 330;
const p = (x: number, y: number, z: number) => `${OX + (x - y) * C * S},${OY + (x + y) * 0.5 * S - z * S}`;

function Block({ x, y, w, d, h, top, left, right, delay }: { x: number; y: number; w: number; d: number; h: number; top: string; left: string; right: string; delay: number }) {
  const T = [p(x, y, h), p(x + w, y, h), p(x + w, y + d, h), p(x, y + d, h)].join(" ");
  const L = [p(x, y + d, 0), p(x + w, y + d, 0), p(x + w, y + d, h), p(x, y + d, h)].join(" ");
  const R = [p(x + w, y, 0), p(x + w, y + d, 0), p(x + w, y + d, h), p(x + w, y, h)].join(" ");
  return (
    <g className="block-rise" style={{ animationDelay: `${delay}s` }}>
      <polygon points={L} fill={left} />
      <polygon points={R} fill={right} />
      <polygon points={T} fill={top} />
    </g>
  );
}

export function Blueprint() {
  const line = { pathLength: 1, className: "draw-line", fill: "none", stroke: "var(--foreground)", strokeOpacity: 0.35, strokeWidth: 1 } as const;
  return (
    <svg viewBox="0 0 600 560" className="h-auto w-full" role="img" aria-label="שרטוט אדריכלי של מבנה">
      <circle cx="300" cy="300" r="250" {...line} strokeDasharray="1" style={{ animationDelay: "0.1s" }} />
      <circle cx="300" cy="300" r="250" fill="none" stroke="var(--foreground)" strokeOpacity="0.15" strokeDasharray="4 8" />
      <circle cx="300" cy="300" r="190" {...line} style={{ animationDelay: "0.3s" }} />
      <line x1="300" y1="20" x2="300" y2="560" {...line} style={{ animationDelay: "0.4s" }} />
      <line x1="20" y1="420" x2="580" y2="180" {...line} style={{ animationDelay: "0.5s" }} />
      <path d="M60 470 L60 520 L250 520" {...line} style={{ animationDelay: "0.8s" }} />
      <path d="M540 120 L540 70 L380 70" {...line} style={{ animationDelay: "0.9s" }} />
      {[[300, 50], [110, 300], [490, 300], [300, 490]].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="9" fill="var(--background)" stroke="var(--foreground)" strokeOpacity="0.4" />
          <circle cx={cx} cy={cy} r="2.5" fill="var(--foreground)" fillOpacity="0.5" />
        </g>
      ))}
      <Block x={-3} y={-4} w={3} d={3} h={5} top="var(--accent)" left="color-mix(in oklab, var(--primary) 55%, var(--background))" right="color-mix(in oklab, var(--primary) 35%, var(--background))" delay={1.5} />
      <Block x={-4} y={-1} w={5} d={5} h={3} top="var(--accent)" left="var(--primary)" right="var(--primary-deep)" delay={0.9} />
      <Block x={1} y={-1} w={3} d={3} h={7} top="var(--background)" left="var(--charcoal)" right="color-mix(in oklab, var(--charcoal) 75%, var(--background))" delay={1.2} />
      <Block x={1} y={2} w={3} d={3} h={2} top="var(--background)" left="color-mix(in oklab, var(--charcoal) 30%, var(--background))" right="color-mix(in oklab, var(--charcoal) 18%, var(--background))" delay={1.8} />
    </svg>
  );
}
