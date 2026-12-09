// Blueprint-style hero drawing: survey rings and guide lines, with a protective shield
// and a health cross that rise into place.
const SHIELD = "M300 170 L400 205 V300 C400 365 355 405 300 430 C245 405 200 365 200 300 V205 Z";

export function Blueprint() {
  const line = { pathLength: 1, className: "draw-line", fill: "none", stroke: "var(--foreground)", strokeOpacity: 0.35, strokeWidth: 1 } as const;
  return (
    <svg viewBox="0 0 600 560" className="h-auto w-full" role="img" aria-label="שרטוט של מגן ביטוח עם סימן בריאות">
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
      <g className="block-rise" style={{ animationDelay: "0.9s" }}>
        <path d={SHIELD} transform="translate(16 12)" fill="var(--primary-deep)" />
        <path d={SHIELD} fill="var(--primary)" />
        <path d={SHIELD} transform="translate(300 300) scale(0.74) translate(-300 -300)" fill="none" stroke="var(--primary-foreground)" strokeOpacity="0.45" strokeWidth="2" />
      </g>
      <g className="block-rise" style={{ animationDelay: "1.4s" }}>
        <path d="M252 300 L288 336 L350 266" fill="none" stroke="var(--primary-foreground)" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="block-rise" style={{ animationDelay: "1.8s" }}>
        <rect x="392" y="138" width="78" height="78" rx="14" transform="translate(10 8)" fill="color-mix(in oklab, var(--charcoal) 75%, var(--background))" />
        <rect x="392" y="138" width="78" height="78" rx="14" fill="var(--charcoal)" />
        <path d="M431 156 V198 M410 177 H452" stroke="var(--charcoal-foreground)" strokeWidth="12" strokeLinecap="round" />
      </g>
      <g className="block-rise" style={{ animationDelay: "1.6s" }}>
        <rect x="150" y="400" width="58" height="58" rx="10" fill="var(--accent)" stroke="var(--primary)" strokeOpacity="0.5" />
        <path d="M164 438 L174 426 L184 432 L196 414" fill="none" stroke="var(--primary-deep)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
