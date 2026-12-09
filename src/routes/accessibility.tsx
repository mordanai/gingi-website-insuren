import { createFileRoute } from "@tanstack/react-router";
import { pageHead, SITE } from "@/lib/site";
import { PageHero } from "@/components/site/Layout";

export const Route = createFileRoute("/accessibility")({
  head: () => pageHead("הצהרת נגישות", "הצהרת הנגישות של אתר ג'ינג'י נכסים.", "/accessibility"),
  component: () => (
    <>
      <PageHero eyebrow="נגישות" title="הצהרת נגישות" />
      <section className="container-site max-w-3xl space-y-5 py-16 text-lg leading-relaxed text-muted-foreground">
        <p>{SITE.name} רואה חשיבות רבה במתן שירות שוויוני לכלל הגולשים, ופועלת להנגשת האתר בהתאם לתקן הישראלי 5568 ולהנחיות WCAG 2.1 ברמה AA.</p>
        <h2 className="text-2xl font-bold text-foreground">התאמות שבוצעו באתר</h2>
        <ul className="list-disc space-y-2 pr-6">
          <li>ניווט מלא באמצעות מקלדת וקישור "דילוג לתוכן".</li>
          <li>ניגודיות צבעים תקינה וטקסט חלופי לתמונות.</li>
          <li>מבנה כותרות היררכי ותוויות לכל שדות הטפסים.</li>
          <li>תפריט נגישות: הגדלת טקסט, ניגודיות גבוהה, הדגשת קישורים ועצירת אנימציות.</li>
        </ul>
        <h2 className="text-2xl font-bold text-foreground">פנייה בנושא נגישות</h2>
        <p>נתקלתם בבעיה? נשמח שתעדכנו אותנו: {SITE.email} · {SITE.phoneDisplay} · {SITE.address}.</p>
      </section>
    </>
  ),
});
