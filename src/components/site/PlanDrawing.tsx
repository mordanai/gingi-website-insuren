import type { CSSProperties } from "react";

// שרטוט תוכנית קומה שנשרטט בעצמו בזמן הגלילה אל הקטע.
const LINES = [
  "M20 20 H280 V200 H20 Z",
  "M180 20 V120",
  "M180 120 H280",
  "M110 120 V200",
  "M20 120 H110",
  "M170 200 A40 40 0 0 0 130 160",
  "M30 140 H100",
  "M30 154 H100",
  "M30 168 H100",
  "M30 182 H100",
  "M20 216 H280",
  "M20 210 V222",
  "M150 210 V222",
  "M280 210 V222",
  "M296 20 V200",
  "M290 20 H302",
  "M290 200 H302",
];

export function PlanDrawing({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 310 236" aria-hidden className={`h-auto w-full ${className}`}>
      <circle cx="180" cy="120" r="46" fill="none" stroke="var(--foreground)" strokeOpacity="0.14" strokeDasharray="3 7" />
      {LINES.map((d, i) => (
        <path key={d} d={d} pathLength={1} className="why-draw" style={{ "--i": i } as CSSProperties} />
      ))}
      <circle cx="180" cy="120" r="12" className="why-node-ring" />
      <circle cx="180" cy="120" r="5" className="why-node" />
    </svg>
  );
}
