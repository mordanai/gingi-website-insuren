import type React from "react";
import { IsraelMap } from "@/components/site/IsraelMap";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowDown } from "lucide-react";
import dev from "@/assets/development.jpg";
import { pageHead } from "@/lib/site";
import { LeadForm, BASIC_FIELDS } from "@/components/site/LeadForm";
import { FormSection } from "@/components/site/Layout";
import { Blueprint } from "@/components/site/Blueprint";
import { PlanDrawing } from "@/components/site/PlanDrawing";
import { ServiceArt, type ArtKey } from "@/components/site/ServiceArt";

export const Route = createFileRoute("/")({
  head: () => pageHead("תיווך נדל\"ן ויזמות בפריסה ארצית", "ג'ינג'י נכסים – תיווך נדל\"ן בכל סוגי הנכסים ויזמות נדל\"ן. מתווך בראשון לציון עם 30+ שנות ניסיון וליווי אישי מא' עד ת'.", "/"),
  component: Index,
});

const services = [
  { n: "01", title: "קנייה ומכירת דירות", cls: "svc-ink", art: "res" },
  { n: "02", title: "השכרה", cls: "svc-sand", art: "rent" },
  { n: "03", title: "נכסים מסחריים", cls: "svc-flame", art: "com" },
  { n: "04", title: "יזמות וקרקעות", cls: "svc-clay", art: "dev" },
] as const satisfies readonly { n: string; title: string; cls: string; art: ArtKey }[];


type Why = { big: string; count?: number; title: string; text: string };

const why: Why[] = [
  { big: "30+", count: 30, title: "שנות ניסיון", text: "היכרות עמוקה עם השוק, שנבנתה עסקה אחר עסקה." },
  { big: "ארצי", title: "פריסה בכל הארץ", text: "פעילות בכל אזורי הארץ, מהמרכז ועד הפריפריה." },
  { big: "א'–ת'", title: "ליווי אישי", text: "איש קשר אחד שזמין לכם לאורך כל הדרך." },
];

function PlusGrid({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`pointer-events-none absolute plus-grid ${className}`} />;
}

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <PlusGrid className="-left-20 top-10 h-80 w-96" />
        <PlusGrid className="-right-10 bottom-0 h-64 w-80" />
        <div className="container-site relative grid min-h-[min(86vh,760px)] items-center gap-10 py-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="block-rise text-sm font-bold text-primary-deep">ג'ינג'י נכסים · תיווך ויזמות נדל"ן</p>
            <h1 className="block-rise mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl" style={{ animationDelay: "0.15s" }}>
              בונים עסקאות.<br /><span className="text-primary">מלווים אנשים.</span>
            </h1>
            <p className="block-rise mt-6 max-w-lg text-lg text-muted-foreground" style={{ animationDelay: "0.3s" }}>
              יותר מ־30 שנה של תיווך ויזמות נדל"ן – קנייה, מכירה, השכרה, מסחרי וקרקעות. ליווי אישי מהשיחה הראשונה ועד החתימה.
            </p>
            <div className="block-rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.45s" }}>
              <Link to="/contact" className="rounded-full bg-primary px-8 py-3.5 text-center font-bold text-primary-foreground transition-colors hover:bg-primary-deep">לשיחת ייעוץ</Link>
              <Link to="/buyers" className="rounded-full border border-foreground px-8 py-3.5 text-center font-bold transition-colors hover:bg-foreground hover:text-background">מחפש נכס</Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <Blueprint />
          </div>
        </div>
        <a href="#story" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-bold text-muted-foreground md:flex">
          גללו <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden />
        </a>
      </section>

      <section className="container-site">
        <div className="relative overflow-clip rounded-2xl border border-border">
          <svg aria-hidden viewBox="0 0 800 800" className="map-rings pointer-events-none absolute left-1/2 top-1/2 h-[140%] -translate-x-1/2 -translate-y-1/2 md:left-[30%]">
            {[120, 200, 280, 360].map((r) => <circle key={r} cx="400" cy="400" r={r} />)}
            <line x1="0" y1="400" x2="800" y2="400" /><line x1="400" y1="0" x2="400" y2="800" />
          </svg>
          <div className="relative grid min-h-[min(100vh,980px)] md:grid-cols-[0.75fr_1.6fr]">
            <div className="relative z-10 flex flex-col justify-center p-8 md:p-16">
              <span className="reveal eyebrow">פריסה ארצית</span>
              <h2 className="reveal mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight text-foreground md:text-8xl">
                נדל״ן<br />בכל<br />הארץ.
              </h2>
              <span aria-hidden className="reveal mt-8 block h-px w-24 bg-foreground/20" />
              <p className="reveal mt-8 max-w-sm text-lg leading-relaxed text-muted-foreground md:text-xl">
                ניסיון של למעלה משלושה עשורים בליווי מוכרים, קונים ויזמים — בכל אזורי הארץ.
              </p>
            </div>
            <div className="relative h-[70vh] md:h-auto">
              <div className="absolute inset-0 md:-inset-x-8 md:-inset-y-6"><IsraelMap /></div>
            </div>
          </div>
          <dl className="relative z-10 grid grid-cols-3 border-t border-border bg-background">
            {[["30+", "שנות ניסיון"], ["כל הארץ", "פריסת פעילות"], ["1:1", "ליווי אישי"]].map(([v, l]) => (
              <div key={l} className="border-border p-5 md:p-10 [&:not(:last-child)]:border-l">
                <dd className="text-3xl font-extrabold text-primary md:text-6xl">{v}</dd>
                <dt className="mt-1 text-xs text-muted-foreground md:text-sm">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="story" className="relative overflow-hidden py-24 md:py-32">
        <PlusGrid className="-left-24 top-16 h-72 w-96" />
        <PlusGrid className="-right-24 bottom-10 h-80 w-80" />
        <div className="container-site relative mx-auto max-w-3xl text-center">
          <h2 className="reveal text-4xl font-extrabold md:text-6xl">הסיפור שלנו</h2>
          <p className="reveal mt-8 text-lg leading-relaxed text-muted-foreground">
            נכס הוא לא רק קירות. זה הבית שבו גדלים הילדים, העסק שנבנה בעבודה קשה, ההשקעה שמבטיחה את העתיד. בג'ינג'י נכסים אנחנו מלווים כבר יותר משלושה עשורים בעלי נכסים, קונים ומשקיעים – עם היכרות עמוקה עם השוק, שקיפות מלאה ויחס אישי בכל עסקה.
          </p>
          <Link to="/about" className="reveal mt-10 inline-flex items-center gap-4 font-bold">
            <span className="h-px w-16 bg-foreground md:w-28" />קרא עוד<span className="h-px w-16 bg-foreground md:w-28" />
          </Link>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-site">
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 className="text-4xl font-extrabold md:text-5xl">תחומי הפעילות שלנו</h2>
            <Link to="/contact" className="hidden items-center gap-2 font-bold text-primary-deep md:inline-flex">דברו איתנו <ArrowLeft className="h-5 w-5" aria-hidden /></Link>
          </div>
          <div className="svc-row">
            {services.map((s, i) => (
              <div key={s.n} className="reveal" style={{ "--d": `${i * 7}%` } as React.CSSProperties}>
                <div className={`svc-card ${s.cls}`}>
                  <span className="svc-ghost" aria-hidden>{s.n}</span>
                  <span className="svc-art"><ServiceArt k={s.art} /></span>
                  <span className="svc-body">
                    <span className="svc-line" aria-hidden />
                    <span className="svc-title">{s.title}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="why border-t border-border py-24 md:py-32">
        <div className="container-site">
          <div className="grid items-end gap-10 md:grid-cols-[minmax(0,1fr)_13rem] md:gap-8 lg:grid-cols-[minmax(0,1fr)_15rem]">
            <div>
              <p className="text-sm font-bold text-primary-deep">02 — למה אנחנו</p>
              <h2 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl">שלושה עשורים של עסקאות. אותו יחס אישי.</h2>
            </div>
            <PlanDrawing className="max-w-[13rem] justify-self-start md:max-w-none" />
          </div>
          <div className="mt-16 grid md:grid-cols-3">
            {why.map((w, i) => (
              <div key={w.title} style={{ "--d": `${i * 8}%`, "--i": i } as React.CSSProperties} className={`reveal py-8 md:px-10 md:py-0 ${i > 0 ? "border-t border-border md:border-t-0 md:border-r" : "md:pr-0"}`}>
                <span className="why-rule" aria-hidden />
                <p className="mt-7 text-5xl font-extrabold text-primary md:text-6xl">
                  <span className="sr-only">{w.big}</span>
                  <span aria-hidden className="why-mask">
                    {w.count != null ? <span className="why-count" style={{ "--why-to": w.count } as React.CSSProperties} /> : <span>{w.big}</span>}
                  </span>
                </p>
                <h3 className="mt-6 text-xl font-bold">{w.title}</h3>
                <p className="mt-2 text-muted-foreground">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal-img overflow-hidden rounded-2xl shadow-card"><img src={dev} alt="מבט אווירי על פרויקט בנייה וקרקעות פנויות" width={1600} height={1008} loading="lazy" className="aspect-[4/3] w-full object-cover" /></div>
          <div className="reveal">
            <span className="eyebrow">יזמות נדל"ן</span>
            <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">מעבר לתיווך – יוצרים עסקאות</h2>
            <p className="mt-5 text-lg text-muted-foreground">אנחנו מאתרים קרקעות והזדמנויות, מלווים פרויקטים ובונים שיתופי פעולה עם בעלי קרקעות ומשקיעים.</p>
            <Link to="/development" className="mt-8 inline-flex items-center gap-2 font-bold text-primary-deep hover:gap-3 transition-all">לעמוד היזמות <ArrowLeft className="h-5 w-5" aria-hidden /></Link>
          </div>
        </div>
      </section>

      <FormSection id="contact" title="בואו נדבר" subtitle="השאירו פרטים ונחזור אליכם בהקדם.">
        <LeadForm formType="general" fields={[...BASIC_FIELDS, { name: "notes", label: "במה נוכל לעזור?", type: "textarea" }]} submitLabel="חזרו אליי" />
      </FormSection>
    </>
  );
}
