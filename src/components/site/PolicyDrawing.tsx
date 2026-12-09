import type { CSSProperties } from "react";

// שרטוט קווי של פוליסת ביטוח (מסמך, שורות, חתימה וחותמת) שנשרטט בעצמו בזמן הגלילה אל הקטע.
const LINES = [
  "M40 14 H210 L240 44 V222 H40 Z",
  "M210 14 V44 H240",
  "M62 46 H170",
  "M62 62 H130",
  "M62 92 H218",
  "M62 106 H218",
  "M62 120 H200",
  "M62 134 H218",
  "M62 148 H160",
  "M62 196 C74 180 82 206 94 190 S112 184 124 196",
  "M62 206 H140",
  "M256 14 V222",
  "M250 14 H262",
  "M250 222 H262",
  "M20 236 H280",
  "M174 186 l8 8 l14 -16",
];

export function PolicyDrawing({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 310 246" aria-hidden className={`h-auto w-full ${className}`}>
      <circle cx="185" cy="186" r="40" fill="none" stroke="var(--foreground)" strokeOpacity="0.14" strokeDasharray="3 7" />
      {LINES.map((d, i) => (
        <path key={d} d={d} pathLength={1} className="why-draw" style={{ "--i": i } as CSSProperties} />
      ))}
      <circle cx="185" cy="186" r="22" className="why-node-ring" />
      <circle cx="40" cy="14" r="4" className="why-node" />
    </svg>
  );
}
