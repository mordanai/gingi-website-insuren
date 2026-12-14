import type { CSSProperties } from "react";
import { LOGO_URL } from "@/lib/site";

// Insurance areas around the agency: health, life, travel and savings (no general insurance).
// Health is highlighted as the agency's specialty.
// Motion is pure CSS (see "Coverage orbit" in styles.css): lines draw and circles rise as the
// diagram scrolls into view, then rings turn, dots travel the orbit, links pulse toward the
// center and the circles float gently. Reduced-motion users get the finished, still diagram.
const AREAS: { lines: string[]; main?: boolean }[] = [
  { lines: ["בריאות"], main: true },
  { lines: ["מחלות", "קשות"] },
  { lines: ["סיעודי"] },
  { lines: ["חיים"] },
  { lines: ["אובדן", "כושר", "עבודה"] },
  { lines: ["נסיעות", "לחו״ל"] },
  { lines: ["פנסיה"] },
  { lines: ["גמל", "והשתלמות"] },
];

const C = 400;
const R = 262;

export function CoverageOrbit() {
  const nodes = AREAS.map((a, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / AREAS.length;
    return { ...a, x: Math.round(C + R * Math.cos(angle)), y: Math.round(C + R * Math.sin(angle)) };
  });
  return (
    <svg viewBox="0 0 800 800" className="orbit h-full w-full" role="img" aria-label="ביטוח וחיסכון במקום אחד: בריאות, מחלות קשות, סיעודי, חיים, אובדן כושר עבודה, נסיעות לחו״ל, פנסיה, גמל והשתלמות">
      {/* rings */}
      <g className="orbit-turn">
        <circle cx={C} cy={C} r="350" className="orbit-ring" strokeDasharray="4 10" />
        <circle cx={C} cy={50} r="5" className="orbit-mark" />
      </g>
      <circle cx={C} cy={C} r={R} className="orbit-ring orbit-draw" pathLength={1} />
      <g className="orbit-turn-rev">
        <circle cx={C} cy={C} r="150" className="orbit-ring" strokeDasharray="2 6" />
      </g>

      {/* links from every area to the center: drawn in, then a steady flow toward the agency */}
      {nodes.map((n, i) => (
        <g key={`s${i}`}>
          <line x1={n.x} y1={n.y} x2={C} y2={C} className="orbit-spoke orbit-draw" pathLength={1} style={{ "--i": i } as CSSProperties} />
          <line x1={n.x} y1={n.y} x2={C} y2={C} className="orbit-flow" style={{ "--i": i } as CSSProperties} />
        </g>
      ))}

      {/* dots travelling along the orbit */}
      <g className="orbit-travel">
        <circle cx={C} cy={C - R} r="6" className="orbit-dot" />
        <circle cx={C} cy={C + R} r="4" className="orbit-dot" />
      </g>
      <g className="orbit-travel-rev">
        <circle cx={C - R} cy={C} r="4" className="orbit-dot orbit-dot-soft" />
      </g>

      {/* the agency at the center */}
      <circle cx={C} cy={C} r="96" className="orbit-pulse" />
      <circle cx={C} cy={C} r="96" className="orbit-core" />
      <image href={LOGO_URL} x={C - 74} y={C - 74} width="148" height="148" className="orbit-logo" />

      {nodes.map((n, i) => (
        <g key={n.lines.join(" ")} className={`orbit-node${n.main ? " is-main" : ""}`} style={{ "--i": i } as CSSProperties}>
          <g className="orbit-float">
            {n.main && <circle cx={n.x} cy={n.y} r="64" className="orbit-pulse" />}
            <circle cx={n.x} cy={n.y} r={n.main ? 64 : 60} className="orbit-bubble" />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central">
              {n.lines.length === 1 ? (
                n.lines[0]
              ) : (
                n.lines.map((l, j) => (
                  <tspan key={l} x={n.x} dy={j === 0 ? `${-(n.lines.length - 1) * 0.6}em` : "1.2em"}>{l}</tspan>
                ))
              )}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}
