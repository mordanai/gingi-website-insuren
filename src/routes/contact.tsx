import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { INSURANCE_TOPICS, pageHead, SITE, officeTelUrl, telUrl, whatsappUrl } from "@/lib/site";
import { PageHero } from "@/components/site/Layout";
import { LeadForm, BASIC_FIELDS } from "@/components/site/LeadForm";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("צור קשר – סוכנות ביטוח בראשון לציון", "צרו קשר עם ג'ינג'י סוכנות לביטוח בע\"מ: משרד בפאול גורינגר 4, ראשון לציון, קומה 7, יחידה 713. טלפון, וואטסאפ, מייל וטופס פנייה.", "/contact"),
  component: Contact,
});

function Contact() {
  const items = [
    { icon: MapPin, label: "כתובת", value: SITE.address },
    { icon: Phone, label: "נייד", value: SITE.phoneDisplay, href: telUrl() },
    { icon: Phone, label: "משרד", value: SITE.officePhoneDisplay, href: officeTelUrl() },
    { icon: MessageCircle, label: "וואטסאפ", value: "שלחו הודעה", href: whatsappUrl() },
    { icon: Mail, label: "אימייל", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Clock, label: "שעות פעילות", value: SITE.hours.map((h) => `${h.days} ${h.time}`).join(" · ") },
  ];
  return (
    <>
      <PageHero eyebrow="צור קשר" title="נשמח לשמוע מכם" />
      <section className="py-20">
        <div className="container-site grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-5">
            {items.map((it) => (
              <div key={it.label} className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-primary/40"><it.icon className="h-6 w-6 text-primary" aria-hidden /></span>
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">{it.label}</p>
                  {it.href ? <a href={it.href} className="break-all font-bold hover:text-primary-deep">{it.value}</a> : <p className="font-bold">{it.value}</p>}
                </div>
              </div>
            ))}
            <iframe title={`מפת משרד ${SITE.name} – ${SITE.address}`} src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`} className="mt-6 h-72 w-full rounded-xl border border-border" loading="lazy" />
          </div>
          <div className="lg:col-span-3 rounded-2xl border border-border p-6 md:p-10">
            <h2 className="text-2xl font-extrabold">שלחו לנו הודעה</h2>
            <div className="mt-6">
              <LeadForm formType="general" fields={[...BASIC_FIELDS, { name: "email", label: "אימייל", type: "email" }, { name: "subject", label: "נושא הפנייה", type: "select", options: INSURANCE_TOPICS }, { name: "notes", label: "הודעה", type: "textarea" }]} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
