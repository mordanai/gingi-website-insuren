import { createFileRoute } from "@tanstack/react-router";
import { Megaphone, Filter, FileSignature } from "lucide-react";
import { pageHead, PROPERTY_TYPES, ROOMS } from "@/lib/site";
import { PageHero, FormSection } from "@/components/site/Layout";
import { LeadForm, BASIC_FIELDS } from "@/components/site/LeadForm";

export const Route = createFileRoute("/sellers")({
  head: () => pageHead("מוכרים ומשכירים – ליווי מקצועי למכירה והשכרה", "רוצים למכור או להשכיר נכס? תיווך נדל\"ן מקצועי: שיווק, סינון מתעניינים וליווי עד החתימה.", "/sellers"),
  component: Sellers,
});

const steps = ["שיחת היכרות והבנת הצרכים", "שיווק ופרסום הנכס", "סינון מתעניינים וסיורים", "משא ומתן וליווי עד חתימה"];
const offers = [
  { icon: Megaphone, title: "שיווק", text: "חשיפה ממוקדת לקהל הקונים או השוכרים הנכון." },
  { icon: Filter, title: "סינון מתעניינים", text: "רק פניות רציניות ורלוונטיות מגיעות אליכם." },
  { icon: FileSignature, title: "ליווי עד חתימה", text: "משא ומתן, תיאום והובלת התהליך עד הסוף." },
];

function Sellers() {
  return (
    <>
      <PageHero eyebrow="מוכרים ומשכירים" title="הנכס שלכם שווה ליווי מקצועי" subtitle="אנחנו דואגים לכל שלבי המכירה או ההשכרה – כדי שתקבלו את התמורה הנכונה, בשקט." />
      <section className="py-20">
        <div className="container-site">
          <h2 className="text-3xl font-extrabold md:text-4xl">איך התהליך עובד</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s} className="reveal rounded-xl border border-border p-6">
                <span className="text-4xl font-black text-primary">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-semibold">{s}</p>
              </li>
            ))}
          </ol>
          <h2 className="mt-20 text-3xl font-extrabold md:text-4xl">מה אנחנו עושים בשבילכם</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {offers.map((o) => (
              <div key={o.title} className="reveal rounded-xl border border-border p-7">
                <o.icon className="h-8 w-8 text-primary" aria-hidden />
                <h3 className="mt-4 text-xl font-bold">{o.title}</h3>
                <p className="mt-2 text-muted-foreground">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FormSection
        title="רוצים למכור או להשכיר?"
        subtitle="מלאו את הפרטים ונחזור אליכם בהקדם."
      >
        <LeadForm formType="seller" submitLabel="שלחו פרטים" fields={[
          ...BASIC_FIELDS,
          { name: "city", label: "עיר", type: "text", required: true },
          { name: "ptype", label: "סוג נכס", type: "select", options: PROPERTY_TYPES, required: true },
          { name: "rooms", label: "מספר חדרים", type: "select", options: ROOMS },
          { name: "deal", label: "מכירה או השכרה", type: "select", options: ["מכירה", "השכרה"], required: true },
          { name: "notes", label: "הערות", type: "textarea" },
        ]} />
      </FormSection>
    </>
  );
}
