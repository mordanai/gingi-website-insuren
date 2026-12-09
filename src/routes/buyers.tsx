import { createFileRoute } from "@tanstack/react-router";
import { Search, ShieldCheck, Clock } from "lucide-react";
import { pageHead, PROPERTY_TYPES, ROOMS } from "@/lib/site";
import { PageHero, FormSection } from "@/components/site/Layout";
import { LeadForm, BASIC_FIELDS } from "@/components/site/LeadForm";

export const Route = createFileRoute("/buyers")({
  head: () => pageHead("קונים ושוכרים – מצאו את הנכס שלכם", "מחפשים דירה, בית או נכס מסחרי לקנייה או לשכירות? ספרו לנו מה אתם מחפשים ונאתר עבורכם את הנכס המתאים.", "/buyers"),
  component: Buyers,
});

const points = [
  { icon: Search, title: "איתור ממוקד", text: "נכסים שמתאימים בדיוק לקריטריונים שלכם." },
  { icon: ShieldCheck, title: "בדיקות ושקיפות", text: "מידע מלא על הנכס לפני כל החלטה." },
  { icon: Clock, title: "חוסכים לכם זמן", text: "אנחנו מסננים – אתם מגיעים רק לסיורים הרלוונטיים." },
];

function Buyers() {
  return (
    <>
      <PageHero eyebrow="קונים ושוכרים" title="ספרו לנו מה אתם מחפשים – אנחנו נמצא" subtitle="בכל אזורי הארץ, לקנייה או לשכירות, עם ליווי אישי לאורך כל הדרך." />
      <section className="py-20">
        <div className="container-site grid gap-6 md:grid-cols-3">
          {points.map((p) => (
            <div key={p.title} className="reveal rounded-xl border border-border p-8">
              <p.icon className="h-8 w-8 text-primary" aria-hidden />
              <h2 className="mt-4 text-xl font-bold">{p.title}</h2>
              <p className="mt-2 text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>
      <FormSection title="מה אתה מחפש?" subtitle="ככל שנדע יותר, נמצא מהר יותר.">
        <LeadForm formType="buyer" submitLabel="שלחו לי נכסים מתאימים" fields={[
          ...BASIC_FIELDS,
          { name: "deal", label: "קנייה או שכירות", type: "select", options: ["קנייה", "שכירות"], required: true },
          { name: "area", label: "אזור או עיר", type: "text", required: true },
          { name: "ptype", label: "סוג נכס", type: "select", options: PROPERTY_TYPES },
          { name: "rooms", label: "מספר חדרים", type: "select", options: ROOMS },
          { name: "budget", label: "טווח תקציב", type: "text" },
          { name: "notes", label: "הערות", type: "textarea" },
        ]} />
      </FormSection>
    </>
  );
}
