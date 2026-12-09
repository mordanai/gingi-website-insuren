import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHero, FormSection } from "@/components/site/Layout";
import { LeadForm, BASIC_FIELDS, type Field, type FormType } from "@/components/site/LeadForm";

export type Product = { icon: LucideIcon; title: string; text: string };
export type ProductGroup = { title?: string; items: Product[] };

const DEFAULT_STEPS = [
  "שיחת היכרות והבנת הצרכים",
  "בדיקת הביטוחים שכבר יש לכם",
  "השוואה בין חברות הביטוח",
  "התאמה, הצטרפות וליווי שוטף",
];

// Shared layout for every insurance area page: hero, what we offer, what we check, how it works, lead form.
export function ServicePage({
  eyebrow,
  title,
  subtitle,
  groups,
  checks,
  checksTitle = "מה אנחנו בודקים בשבילכם",
  steps = DEFAULT_STEPS,
  note,
  formTitle,
  formSubtitle = "השאירו פרטים ונחזור אליכם בהקדם, בלי התחייבות.",
  formType,
  formFields = [],
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  groups: ProductGroup[];
  checks?: string[];
  checksTitle?: string;
  steps?: string[];
  note?: string;
  formTitle: string;
  formSubtitle?: string;
  formType: FormType;
  formFields?: Field[];
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} />
      <section className="py-20">
        <div className="container-site">
          {groups.map((g, gi) => (
            <div key={g.title ?? gi} className={gi > 0 ? "mt-20" : ""}>
              <h2 className="text-3xl font-extrabold md:text-4xl">{g.title ?? "מה אפשר לבטח"}</h2>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((o) => (
                  <div key={o.title} className="reveal rounded-xl border border-border p-7">
                    <o.icon className="h-8 w-8 text-primary" aria-hidden />
                    <h3 className="mt-4 text-xl font-bold">{o.title}</h3>
                    <p className="mt-2 text-muted-foreground">{o.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {checks && (
            <div className="mt-20 grid gap-10 border-t border-border pt-16 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
              <h2 className="text-3xl font-extrabold md:text-4xl">{checksTitle}</h2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {checks.map((c, i) => (
                  <li key={c} className="reveal border-t border-border pt-4">
                    <span className="text-xs font-bold text-primary-deep" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                    <p className="mt-2 font-semibold">{c}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <h2 className="mt-20 text-3xl font-extrabold md:text-4xl">איך זה עובד</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s} className="reveal rounded-xl border border-border p-6">
                <span className="text-4xl font-black text-primary">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-semibold">{s}</p>
              </li>
            ))}
          </ol>

          {note && <p className="mt-10 max-w-3xl text-sm text-muted-foreground">{note}</p>}

          <Link to="/contact" className="mt-10 inline-flex items-center gap-2 font-bold text-primary-deep transition-all hover:gap-3">
            לבדיקת תיק ביטוח ללא עלות <ArrowLeft className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </section>
      <FormSection title={formTitle} subtitle={formSubtitle}>
        <LeadForm formType={formType} submitLabel="חזרו אליי" fields={[...BASIC_FIELDS, ...formFields, { name: "notes", label: "במה נוכל לעזור?", type: "textarea" }]} />
      </FormSection>
    </>
  );
}

export const COVER_NOTE = "הכיסוי, הסייגים והתנאים המדויקים נקבעים בפוליסה של כל חברת ביטוח. נעבור איתכם על הפרטים לפני כל החלטה.";
