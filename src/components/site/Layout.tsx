import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Phone, Mail, MapPin, Accessibility, MessageCircle, Clock } from "lucide-react";
import { LOGO_URL, NAV, SITE, officeTelUrl, telUrl, whatsappUrl } from "@/lib/site";
import { PolicyDrawing } from "@/components/site/PolicyDrawing";

export function Logo({ inverted }: { inverted?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${SITE.name} - דף הבית`}>
      <img src={LOGO_URL} alt="" aria-hidden width={44} height={44} className="h-11 w-11 shrink-0" />
      <span className="leading-tight">
        <span className={`block text-lg font-extrabold ${inverted ? "text-charcoal-foreground" : "text-foreground"}`}>ג'ינג'י</span>
        <span className={`block text-xs ${inverted ? "text-muted-foreground" : "text-muted-foreground"}`}>סוכנות לביטוח בע"מ</span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:right-2 focus:top-2 focus:z-50 focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">דילוג לתוכן</a>
      <div className="container-site flex h-20 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="ניווט ראשי" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[15px] font-medium">
            {NAV.slice(1).map((n) => (
              <li key={n.label}>
                <Link to={n.to} {...("hash" in n ? { hash: n.hash } : {})} className="py-2 text-foreground/80 transition-colors hover:text-primary-deep" activeProps={{ className: "text-primary-deep font-bold" }} activeOptions={{ exact: true, includeHash: true }}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link to="/contact" className="hidden rounded-md bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary-deep lg:inline-block">לשיחת ייעוץ</Link>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}>
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="ניווט נייד" className="border-t border-border lg:hidden">
          <ul className="container-site py-3">
            {NAV.map((n) => (
              <li key={n.label}>
                <Link to={n.to} {...("hash" in n ? { hash: n.hash } : {})} onClick={() => setOpen(false)} className="block border-b border-border py-3.5 text-lg" activeProps={{ className: "text-primary-deep font-bold" }}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-site grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">ביטוח בריאות, חיים, נסיעות לחו״ל ופנסיה מול כל חברות הביטוח, עם התמחות בביטוחי בריאות וליווי אישי.</p>
        </div>
        <div>
          <h2 className="text-sm font-bold text-primary">ניווט</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {NAV.map((n) => <li key={n.label}><Link to={n.to} {...("hash" in n ? { hash: n.hash } : {})} className="text-muted-foreground hover:text-primary">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold text-primary">יצירת קשר</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden />{SITE.address}</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden /><span>נייד <a href={telUrl()} dir="ltr">{SITE.phoneDisplay}</a> · משרד <a href={officeTelUrl()} dir="ltr">{SITE.officePhoneDisplay}</a></span></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li className="flex gap-2"><Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden /><span>{SITE.hours.map((h) => `${h.days} ${h.time}`).join(" · ")}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.legalName}</p>
          <p className="flex gap-4">
            <Link to="/accessibility" className="hover:text-primary">הצהרת נגישות</Link>
            <Link to="/privacy" className="hover:text-primary">מדיניות פרטיות</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

const A11Y = [
  { cls: "a11y-large", label: "הגדלת טקסט" },
  { cls: "a11y-contrast", label: "ניגודיות גבוהה" },
  { cls: "a11y-links", label: "הדגשת קישורים" },
  { cls: "a11y-noanim", label: "עצירת אנימציות" },
];

export function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string[]>([]);
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("a11y") || "[]") as string[];
    setActive(saved);
  }, []);
  useEffect(() => {
    A11Y.forEach((a) => document.documentElement.classList.toggle(a.cls, active.includes(a.cls)));
    localStorage.setItem("a11y", JSON.stringify(active));
  }, [active]);

  return (
    <>
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="שיחת וואטסאפ" className="fixed bottom-5 left-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-card transition-transform hover:scale-105">
        <MessageCircle className="h-7 w-7" aria-hidden />
      </a>
      <a href={telUrl()} aria-label="חיוג מהיר" className="fixed bottom-5 left-24 z-40 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-card md:hidden">
        <Phone className="h-6 w-6" aria-hidden />
      </a>
      <div className="fixed bottom-5 right-5 z-40">
        {open && (
          <div role="dialog" aria-label="תפריט נגישות" className="mb-3 w-56 rounded-xl border border-border bg-card p-3 shadow-card">
            <p className="mb-2 px-1 text-sm font-bold">התאמות נגישות</p>
            {A11Y.map((a) => (
              <button key={a.cls} aria-pressed={active.includes(a.cls)} onClick={() => setActive((s) => (s.includes(a.cls) ? s.filter((x) => x !== a.cls) : [...s, a.cls]))} className={`mb-1 block w-full rounded-md px-3 py-2 text-right text-sm ${active.includes(a.cls) ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>{a.label}</button>
            ))}
            <button onClick={() => setActive([])} className="mt-1 w-full rounded-md px-3 py-2 text-right text-sm text-muted-foreground hover:bg-muted">איפוס</button>
            <Link to="/accessibility" className="block px-3 py-1 text-xs text-primary-deep underline">הצהרת נגישות</Link>
          </div>
        )}
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="תפריט נגישות" className="grid h-12 w-12 place-items-center rounded-full bg-charcoal text-charcoal-foreground shadow-card">
          <Accessibility className="h-6 w-6" aria-hidden />
        </button>
      </div>
    </>
  );
}

export function PageHero({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <section className="border-b border-border">
      <div className="container-site py-16 md:py-24">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{subtitle}</p>}
      </div>
    </section>
  );
}

export function FormSection({
  id,
  title,
  subtitle,
  children,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-border py-20">
      <div className="container-site">
        <div className="form-card mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-[1.1fr_0.9fr]">
          <div className="p-6 md:flex md:flex-col md:justify-center md:p-12">
            <h2 className="text-3xl font-extrabold">{title}</h2>
            {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}
            <div className="mt-8">{children}</div>
          </div>

          <aside className="form-aside" aria-label="פרטי התקשרות">
            <img src={LOGO_URL} alt="" aria-hidden className="form-aside-mark" />
            <div className="form-aside-body">
              <span className="form-aside-rule" aria-hidden />
              <p className="mt-5 text-lg font-bold leading-snug">זמינים לשיחה, לפגישה או לבדיקת תיק ביטוח — בלי התחייבות.</p>
              <ul className="mt-6 space-y-4 text-[15px]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <span className="font-medium text-foreground">{SITE.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <span className="font-medium text-foreground"><a href={telUrl()} dir="ltr" className="transition-colors hover:text-primary-deep">{SITE.phoneDisplay}</a> · <a href={officeTelUrl()} dir="ltr" className="transition-colors hover:text-primary-deep">{SITE.officePhoneDisplay}</a></span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <a href={`mailto:${SITE.email}`} className="break-all font-medium text-foreground transition-colors hover:text-primary-deep">{SITE.email}</a>
                </li>
              </ul>
            </div>
            <div className="form-aside-plan" aria-hidden>
              <PolicyDrawing />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
