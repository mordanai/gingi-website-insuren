import { createFileRoute } from "@tanstack/react-router";
import { Map, ClipboardCheck, Users } from "lucide-react";
import dev from "@/assets/development.jpg";
import { pageHead } from "@/lib/site";
import { PageHero, FormSection } from "@/components/site/Layout";
import { LeadForm, BASIC_FIELDS } from "@/components/site/LeadForm";

export const Route = createFileRoute("/development")({
  head: () => pageHead("יזמות נדל\"ן – קרקעות, פרויקטים ושיתופי פעולה", "יזמות נדל\"ן בפריסה ארצית: איתור קרקעות ועסקאות, ליווי פרויקטים ושיתופי פעולה עם בעלי קרקעות ומשקיעים.", "/development"),
  component: Development,
});

const areas = [
  { icon: Map, title: "איתור קרקעות ועסקאות", text: "זיהוי הזדמנויות ובחינת היתכנות בכל רחבי הארץ." },
  { icon: ClipboardCheck, title: "ליווי פרויקטים", text: "ליווי מקצועי לאורך שלבי הפרויקט, מהרעיון ועד הביצוע." },
  { icon: Users, title: "שיתופי פעולה", text: "חיבור בין בעלי קרקעות, משקיעים ושותפים." },
];

function Development() {
  return (
    <>
      <PageHero eyebrow="יזמות נדל״ן" title="הופכים קרקע להזדמנות" subtitle="ניסיון של למעלה מ-30 שנה בשוק הנדל״ן – בשירות בעלי קרקעות ומשקיעים." />
      <section className="py-20">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            {areas.map((a) => (
              <div key={a.title} className="reveal flex gap-5">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-primary/40"><a.icon className="h-7 w-7 text-primary" aria-hidden /></span>
                <div>
                  <h2 className="text-2xl font-bold">{a.title}</h2>
                  <p className="mt-1 text-muted-foreground">{a.text}</p>
                </div>
              </div>
            ))}
          </div>
          <img src={dev} alt="פרויקט בנייה וקרקעות פנויות ממבט אווירי" width={1600} height={1008} loading="lazy" className="reveal w-full rounded-2xl object-cover shadow-card" />
        </div>
      </section>
      <FormSection title="בעלי קרקע או משקיעים?" subtitle="ספרו לנו על הקרקע או על תחום ההשקעה – ונבחן יחד את ההזדמנות.">
        <LeadForm formType="development" submitLabel="שליחת פנייה" fields={[
          ...BASIC_FIELDS,
          { name: "email", label: "אימייל", type: "email" },
          { name: "role", label: "אני", type: "select", options: ["בעל/ת קרקע", "משקיע/ה", "אחר"], required: true },
          { name: "location", label: "מיקום הקרקע / אזור עניין", type: "text" },
          { name: "notes", label: "פרטים נוספים", type: "textarea" },
        ]} />
      </FormSection>
    </>
  );
}
