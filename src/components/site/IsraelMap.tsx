import mapImg from "@/assets/israel-map-sharp.jpg";

export const MAP_CATEGORIES = [
  { key: "res", label: "מגורים", cls: "cube-res" },
  { key: "com", label: "מסחרי ומשרדים", cls: "cube-com" },
  { key: "dev", label: "יזמות וקרקעות", cls: "cube-dev" },
] as const;

type Cat = (typeof MAP_CATEGORIES)[number]["key"];

// positions in % of the map image (illustrative areas)
const CITIES: { n: string; x: number; y: number; c: Cat; big?: boolean }[] = [
  { n: "הגליל", x: 61, y: 8, c: "dev" },
  { n: "חיפה", x: 52, y: 16, c: "com" },
  { n: "נתניה", x: 49, y: 26, c: "res" },
  { n: "ראשון לציון", x: 46, y: 33.5, c: "res", big: true },
  { n: "ירושלים", x: 56, y: 35, c: "res" },
  { n: "אשדוד", x: 43, y: 38, c: "dev" },
  { n: "באר שבע", x: 45, y: 50, c: "dev" },
  { n: "אילת", x: 43, y: 94, c: "com" },
];

function Cube({ cls }: { cls: string }) {
  return (
    <svg viewBox="-12 -26 24 30" className={`h-full w-full overflow-visible ${cls}`} aria-hidden>
      <ellipse cx="0" cy="2" rx="13" ry="4" className="cube-shadow" />
      <path d="M0 -24 L11 -18 L0 -12 L-11 -18 Z" className="cube-top" />
      <path d="M-11 -18 L0 -12 L0 0 L-11 -6 Z" className="cube-left" />
      <path d="M11 -18 L0 -12 L0 0 L11 -6 Z" className="cube-right" />
    </svg>
  );
}

export function IsraelMap() {
  const catCls = Object.fromEntries(MAP_CATEGORIES.map((m) => [m.key, m.cls])) as Record<Cat, string>;
  return (
    <div className="israel-map relative h-full w-full" role="img" aria-label="מפת ישראל – פעילות בכל הארץ">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative aspect-[1600/1008] w-[135%] shrink-0 md:-ms-[10%]">
          <img src={mapImg} alt="" width={3200} height={2016} loading="lazy" className="map-photo absolute inset-0 h-full w-full object-contain" />
          {CITIES.map((c, i) => (
            <div
              key={c.n}
              className="map-cube group absolute -translate-x-1/2 -translate-y-full"
              style={{ left: `${c.x}%`, top: `${c.y}%`, "--i": i } as React.CSSProperties}
            >
              <div className={c.big ? "h-10 w-9" : "h-7 w-6"}><Cube cls={catCls[c.c]} /></div>
              <span className="pointer-events-none absolute right-full top-1/2 me-1 -translate-y-1/2 whitespace-nowrap rounded-full bg-background/90 px-2 py-0.5 text-[11px] font-bold text-foreground opacity-0 shadow-sm transition-opacity group-hover:opacity-100 md:opacity-100">
                {c.n}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
