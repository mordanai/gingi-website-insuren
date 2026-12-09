// Line-art emblem for each activity card — blueprint style, drawn in the card's own text color.
// Lines self-draw via CSS scroll-driven animation (pathLength=1 + stroke-dashoffset), see .svc-art in styles.css.
export type ArtKey = "res" | "rent" | "com" | "dev";

const L = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  pathLength: 1,
  className: "art-draw",
} as const;
const F = { fill: "currentColor", className: "art-fill" } as const;
const D = { className: "art-dot", fill: "currentColor" } as const;

function Res() {
  return (
    <>
      <path d="M32 104 V30 H72 V104 Z" {...F} />
      <path d="M72 104 V62 H93 V104 Z" {...F} opacity={0.5} />
      <path d="M14 104 H106" {...L} />
      <path d="M32 104 V30 H72 V104" {...L} />
      <path d="M27 30 H77" {...L} />
      <path d="M38 30 V22 H66 V30" {...L} />
      <path d="M72 104 V62 H93 V104" {...L} />
      <path d="M39 41h9v9h-9z M54 41h9v9h-9z M39 57h9v9h-9z M54 57h9v9h-9z M39 73h9v9h-9z M54 73h9v9h-9z" {...L} />
      <path d="M79 72h7v7h-7z M79 86h7v7h-7z" {...L} />
      <path d="M45 104 V89 H60 V104" {...L} />
      <path d="M98 104 V88 M98 88 a5 6 0 1 1 0.1 0" {...L} />
      <circle cx="52.5" cy="15" r="3" {...D} />
    </>
  );
}

function Rent() {
  return (
    <>
      <circle cx="42" cy="52" r="18" {...F} />
      <path d="M14 104 H106" {...L} />
      <circle cx="42" cy="52" r="18" {...L} />
      <circle cx="42" cy="52" r="7" {...L} />
      <path d="M60 52 H100 V72 M86 52 V66 M74 52 V62" {...L} />
      <path d="M20 84 H96" {...L} strokeDasharray="0.04 0.05" />
      <path d="M30 104 V94 H54 V104 M36 94 V88 H48 V94" {...L} />
      <path d="M70 104 L82 92 L94 104" {...L} />
      <circle cx="42" cy="52" r="2.5" {...D} />
    </>
  );
}

function Com() {
  return (
    <>
      <path d="M19 54 L30 32 H90 L101 54 Z" {...F} />
      <path d="M36 68 H60 V92 H36 Z" {...F} opacity={0.5} />
      <path d="M14 104 H106" {...L} />
      <path d="M26 104 V54 H94 V104" {...L} />
      <path d="M19 54 L30 32 H90 L101 54 Z" {...L} />
      <path d="M42 32 L38 54 M60 32 V54 M78 32 L82 54" {...L} />
      <path d="M19 54 q9.5 8 19 0 q11 8 22 0 q11 8 22 0 q9.5 8 19 0" {...L} />
      <path d="M36 68 H60 V92 H36 Z" {...L} />
      <path d="M70 104 V70 H88 V104" {...L} />
      <path d="M44 22 H76 V32 M44 22 V32" {...L} />
      <circle cx="83" cy="88" r="1.8" {...D} />
    </>
  );
}

function Dev() {
  return (
    <>
      <path d="M73 50 H87 V63 H73 Z" {...F} />
      <path d="M58 104 V70 H90 V104 Z" {...F} opacity={0.5} />
      <path d="M12 104 H108" {...L} />
      <path d="M44 104 V22" {...L} />
      <path d="M38 104 V22 M38 34 L44 28 M38 46 L44 40 M38 58 L44 52 M38 70 L44 64 M38 82 L44 76 M38 94 L44 88" {...L} strokeWidth={1.1} />
      <path d="M16 22 H100" {...L} />
      <path d="M16 22 V30 H26 V22" {...L} />
      <path d="M41 22 L50 10 L59 22 M50 10 L100 22 M50 10 L16 22" {...L} strokeWidth={1.1} />
      <path d="M80 22 V50" {...L} />
      <path d="M73 50 H87 V63 H73 Z" {...L} />
      <path d="M58 104 V70 H90 V104 M58 82 H90 M58 94 H90 M74 70 V104" {...L} />
      <circle cx="50" cy="10" r="2.6" {...D} />
    </>
  );
}

const ART: Record<ArtKey, () => React.JSX.Element> = { res: Res, rent: Rent, com: Com, dev: Dev };

export function ServiceArt({ k }: { k: ArtKey }) {
  const C = ART[k];
  return (
    <svg viewBox="0 0 120 120" aria-hidden focusable="false" className="h-full w-full overflow-visible">
      {/* backdrop: survey ring + crosshair ticks */}
      <circle cx="60" cy="62" r="54" className="art-ring" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 5" />
      <path d="M60 2 V10 M60 114 V122 M0 62 H8 M112 62 H120" className="art-ring" stroke="currentColor" strokeWidth="0.8" />
      <C />
    </svg>
  );
}
