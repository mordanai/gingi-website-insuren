import type { CSSProperties } from "react";
import { LOGO_URL } from "@/lib/site";

// Insurance areas around the agency: one address for every kind of cover.
// Health is highlighted as the agency's specialty. Entrance is CSS scroll-driven (see .orbit in styles.css).
const AREAS: { lines: string[]; main?: boolean }[] = [
  { lines: ["בריאות"], main: true },
  { lines: ["חיים"] },
  { lines: ["רכב"] },
  { lines: ["דירה"] },
  { lines: ["עסקים"] },
  { lines: ["נסיעות", "לחו״ל"] },
  { lines: ["פנסיה", "וחיסכון"] },
];

const C = 400;
const R = 262;

export function CoverageOrbit() {
  const nodes = AREAS.map((a, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / AREAS.length;
    return { ...a, x: Math.round(C + R * Math.cos(angle)), y: Math.round(C + R * Math.sin(angle)) };
  });
  return (
    <svg viewBox="0 0 800 800" className="orbit h-full w-full" role="img" aria-label="כל ענפי הביטוח במקום אחד: בריאות, חיים, רכב, דירה, עסקים, נסיעות לחו״ל, פנסיה וחיסכון">
      <circle cx={C} cy={C} r="350" className="orbit-ring spin-slow" strokeDasharray="4 10" />
      <circle cx={C} cy={C} r={R} className="orbit-ring" />
      <circle cx={C} cy={C} r="150" className="orbit-ring" strokeDasharray="2 6" />
      {nodes.map((n, i) => (
        <line key={`s${i}`} x1={C} y1={C} x2={n.x} y2={n.y} className="orbit-spoke" pathLength={1} style={{ "--i": i } as CSSProperties} />
      ))}
      <circle cx={C} cy={C} r="96" className="orbit-core" />
      <image href={LOGO_URL} x={C - 74} y={C - 74} width="148" height="148" />
      {nodes.map((n, i) => (
        <g key={n.lines.join(" ")} className={`orbit-node${n.main ? " is-main" : ""}`} style={{ "--i": i } as CSSProperties}>
          <circle cx={n.x} cy={n.y} r={n.main ? 64 : 54} />
          <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central">
            {n.lines.length === 1 ? (
              n.lines[0]
            ) : (
              n.lines.map((l, j) => (
                <tspan key={l} x={n.x} dy={j === 0 ? "-0.6em" : "1.2em"}>{l}</tspan>
              ))
            )}
          </text>
        </g>
      ))}
    </svg>
  );
}
