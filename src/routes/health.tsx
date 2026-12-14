import { createFileRoute } from "@tanstack/react-router";
import { Stethoscope, HeartPulse, Accessibility, Pill, Activity, Users } from "lucide-react";
import { pageHead } from "@/lib/site";
import { ServicePage, COVER_NOTE } from "@/components/site/ServicePage";

export const Route = createFileRoute("/health")({
  head: () => pageHead("ביטוח בריאות – ההתמחות שלנו", "ביטוח בריאות פרטי, מחלות קשות, סיעודי ותאונות אישיות. בדיקת התיק הקיים, איתור כפילויות והשוואה בין כל חברות הביטוח, עם 30+ שנות ניסיון.", "/health"),
  component: Health,
});

function Health() {
  return (
    <ServicePage
      eyebrow="ביטוח בריאות · ההתמחות שלנו"
      title="ביטוח בריאות שמתאים לכם באמת"
      subtitle="ביטוחי בריאות הם התחום שבו אנחנו מתמחים. בודקים מה כבר יש לכם, מאתרים כפילויות ופערים ומתאימים כיסוי לצרכים שלכם ושל המשפחה."
      groups={[
        {
          items: [
            { icon: Stethoscope, title: "ביטוח בריאות פרטי", text: "ניתוחים, השתלות, התייעצויות עם מומחים ובדיקות, לפי תנאי הפוליסה." },
            { icon: Pill, title: "תרופות מחוץ לסל", text: "כיסוי לתרופות שאינן כלולות בסל הבריאות, בהתאם לפוליסה." },
            { icon: HeartPulse, title: "מחלות קשות", text: "סכום חד־פעמי עם אבחון של מחלה המוגדרת בפוליסה, כדי לתת שקט כלכלי בתקופה קשה." },
            { icon: Accessibility, title: "ביטוח סיעודי", text: "כיסוי למצב שבו נדרשת עזרה קבועה בפעולות היומיום." },
            { icon: Activity, title: "תאונות אישיות", text: "פיצוי במקרה של פגיעה מתאונה, לפי הגדרות הפוליסה." },
            { icon: Users, title: "ביטוח לכל המשפחה", text: "התאמת הכיסוי לבני הזוג ולילדים, בלי כפל ביטוחים." },
          ],
        },
      ]}
      checks={[
        "כפילויות בין הביטוחים שכבר יש לכם",
        "מה כבר מגיע לכם דרך קופת החולים",
        "התאמת הכיסוי לגיל ולמצב המשפחתי",
        "העלויות לאורך השנים, לא רק היום",
      ]}
      note={COVER_NOTE}
      formTitle="רוצים לבדוק את ביטוח הבריאות שלכם?"
      formType="health"
    />
  );
}
