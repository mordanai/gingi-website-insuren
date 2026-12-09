/** Quiet architectural backdrop + scroll progress. Pure CSS, no DOM mutation. */
export function ScrollFX() {
  return (
    <>
      <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-[60] h-0.5 bg-primary" />
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="container-site relative h-full">
          <div className="absolute inset-y-0 right-4 w-px bg-border/70 md:right-8" />
          <div className="absolute inset-y-0 left-1/3 hidden w-px bg-border/50 lg:block" />
          <div className="absolute inset-y-0 left-4 w-px bg-border/70 md:left-8" />
        </div>
        <svg
          viewBox="0 0 800 800"
          className="spin-slow absolute -left-64 top-1/4 h-[900px] w-[900px] opacity-[0.5]"
        >
          <g fill="none" stroke="var(--border)" strokeWidth="1">
            <circle cx="400" cy="400" r="390" />
            <circle cx="400" cy="400" r="300" strokeDasharray="4 10" />
            <circle cx="400" cy="400" r="200" />
            <line x1="0" y1="400" x2="800" y2="400" />
            <line x1="400" y1="0" x2="800" y2="800" />
            <line x1="120" y1="120" x2="680" y2="680" strokeDasharray="2 8" />
          </g>
          <circle cx="400" cy="10" r="5" fill="var(--primary)" opacity="0.5" />
        </svg>
        <svg
          viewBox="0 0 400 400"
          className="spin-slow-rev absolute -right-40 bottom-[-10%] h-[520px] w-[520px] opacity-60"
        >
          <g fill="none" stroke="var(--border)">
            <rect x="60" y="60" width="280" height="280" />
            <rect x="110" y="110" width="180" height="180" strokeDasharray="3 8" />
            <path d="M60 60 L340 340 M340 60 L60 340" />
          </g>
        </svg>
      </div>
    </>
  );
}
