import { createFileRoute } from "@tanstack/react-router";
import { BellRing } from "lucide-react";
import { pageHead, PROPERTY_TYPES, ROOMS } from "@/lib/site";
import { PageHero } from "@/components/site/Layout";
import { LeadForm, BASIC_FIELDS } from "@/components/site/LeadForm";

export const Route = createFileRoute("/properties")({
  head: () => pageHead("נכסים למכירה ולהשכרה", "מאגר הנכסים של ג'ינג'י נכסים – דירות, בתים, מגרשים ונכסים מסחריים למכירה ולהשכרה. השאירו פרטים ונעדכן אתכם ראשונים.", "/properties"),
  component: Properties,
});

export type Property = { id: string; image: string; price: string; city: string; rooms: number; sqm: number; type: string; deal: "מכירה" | "השכרה" };
// Empty until real listings are added — never fill with sample data.
const PROPERTIES: Property[] = [];

const selectCls = "w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm";

function Properties() {
  return (
    <>
      <PageHero eyebrow="נכסים" title="נכסים למכירה ולהשכרה" />
      <section className="py-14">
        <div className="container-site">
          <form aria-label="סינון נכסים" className="grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-5" onSubmit={(e) => e.preventDefault()}>
            {[
              { id: "f-city", label: "עיר", opts: ["כל הערים"] },
              { id: "f-type", label: "סוג נכס", opts: ["הכל", ...PROPERTY_TYPES] },
              { id: "f-deal", label: "מכירה / השכרה", opts: ["הכל", "מכירה", "השכרה"] },
              { id: "f-rooms", label: "חדרים", opts: ["הכל", ...ROOMS] },
              { id: "f-budget", label: "תקציב", opts: ["ללא הגבלה"] },
            ].map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} className="mb-1 block text-xs font-medium text-muted-foreground">{f.label}</label>
                <select id={f.id} className={selectCls} disabled={PROPERTIES.length === 0}>{f.opts.map((o) => <option key={o}>{o}</option>)}</select>
              </div>
            ))}
          </form>

          {PROPERTIES.length === 0 ? (
            <div className="mt-10 grid gap-10 rounded-2xl border border-border p-8 md:p-14 lg:grid-cols-2">
              <div>
                <BellRing className="h-12 w-12 text-primary" aria-hidden />
                <h2 className="mt-5 text-3xl font-extrabold md:text-4xl">מאגר הנכסים שלנו עולה בקרוב</h2>
                <p className="mt-4 text-lg text-muted-foreground">השאירו פרטים ונעדכן אתכם ראשונים.</p>
              </div>
              <div className="rounded-xl bg-card p-6 shadow-card">
                <LeadForm formType="properties" compact submitLabel="עדכנו אותי" fields={[...BASIC_FIELDS, { name: "area", label: "אזור מבוקש", type: "text" }]} />
              </div>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PROPERTIES.map((p) => (
                <article key={p.id} className="overflow-hidden rounded-xl border border-border bg-card">
                  <img src={p.image} alt={`${p.type} ב${p.city}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <div className="p-5">
                    <p className="text-2xl font-black text-primary-deep">{p.price}</p>
                    <h3 className="mt-1 font-bold">{p.type} · {p.city}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{p.rooms} חדרים · {p.sqm} מ"ר · {p.deal}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
