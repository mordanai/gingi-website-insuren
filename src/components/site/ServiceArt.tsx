// Line-art emblem for each insurance area — blueprint style, drawn in the card's own text color.
// Lines self-draw via CSS scroll-driven animation (pathLength=1 + stroke-dashoffset), see .svc-art in styles.css.
export type ArtKey = "health" | "life" | "carhome" | "biztravel" | "pension";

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

const HEART = "M60 98 C30 78 18 62 18 46 C18 34 27 26 38 26 C48 26 55 32 60 40 C65 32 72 26 82 26 C93 26 102 34 102 46 C102 62 90 78 60 98 Z";

function Health() {
  return (
    <>
      <path d={HEART} {...F} />
      <path d={HEART} {...L} />
      <path d="M12 62 H38 L46 48 L56 78 L64 56 L70 62 H108" {...L} />
      <path d="M92 8 V22 M85 15 H99" {...L} />
      <circle cx="70" cy="62" r="2.6" {...D} />
    </>
  );
}

function Life() {
  return (
    <>
      <path d="M16 58 Q60 10 104 58 Z" {...F} />
      <path d="M14 104 H106" {...L} />
      <path d="M16 58 Q60 10 104 58" {...L} />
      <path d="M16 58 q11 -8 22 0 q11 -8 22 0 q11 -8 22 0 q11 -8 22 0" {...L} />
      <path d="M60 22 V14" {...L} />
      <circle cx="44" cy="72" r="6" {...L} />
      <path d="M33 104 V93 q0 -10 11 -10 q11 0 11 10 V104" {...L} />
      <circle cx="74" cy="81" r="4.5" {...L} />
      <path d="M66 104 V97 q0 -7 8 -7 q8 0 8 7 V104" {...L} />
      <circle cx="60" cy="12" r="2.6" {...D} />
    </>
  );
}

function CarHome() {
  return (
    <>
      <path d="M20 104 V64 L46 44 L72 64 V104 Z" {...F} />
      <path d="M12 104 H108" {...L} />
      <path d="M20 104 V64 L46 44 L72 64 V104" {...L} />
      <path d="M14 69 L46 44 L78 69" {...L} />
      <path d="M38 104 V84 H54 V104" {...L} />
      <path d="M58 98 V86 L66 76 H92 L100 86 H106 V98 Z" {...F} opacity={0.5} />
      <path d="M58 98 V86 L66 76 H92 L100 86 H106 V98 Z" {...L} />
      <path d="M68 86 H96" {...L} />
      <circle cx="68" cy="99" r="5" {...L} />
      <circle cx="94" cy="99" r="5" {...L} />
      <circle cx="46" cy="58" r="2.6" {...D} />
    </>
  );
}

function BizTravel() {
  return (
    <>
      <path d="M16 62 H80 V102 H16 Z" {...F} />
      <path d="M10 104 H110" {...L} />
      <path d="M16 62 H80 V102 H16 Z" {...L} />
      <path d="M38 62 V53 H58 V62" {...L} />
      <path d="M16 78 H80" {...L} />
      <path d="M44 74 H52 V82 H44 Z" {...L} />
      <path d="M20 40 Q56 4 98 24" {...L} strokeDasharray="0.04 0.05" />
      <path d="M98 24 L86 14 L90 26 L80 32 L104 30 Z" {...L} />
      <circle cx="20" cy="40" r="2.6" {...D} />
    </>
  );
}

function Pension() {
  return (
    <>
      <path d="M18 76 H56 V102 H18 Z" {...F} />
      <path d="M10 104 H110" {...L} />
      <path d="M18 102 V76 H56 V102 M18 85 H56 M18 94 H56" {...L} />
      <path d="M66 104 V82 H78 V104 M84 104 V68 H96 V104" {...L} />
      <path d="M84 68 H96 V104 H84 Z" {...F} opacity={0.5} />
      <path d="M16 62 L40 46 L58 54 L104 26" {...L} />
      <path d="M92 26 H104 V38" {...L} />
      <circle cx="40" cy="46" r="2.6" {...D} />
    </>
  );
}

const ART: Record<ArtKey, () => React.JSX.Element> = { health: Health, life: Life, carhome: CarHome, biztravel: BizTravel, pension: Pension };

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
