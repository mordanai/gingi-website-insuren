import { createFileRoute } from "@tanstack/react-router";
import { PiggyBank, Briefcase, Wallet, TrendingUp } from "lucide-react";
import { pageHead } from "@/lib/site";
import { ServicePage } from "@/components/site/ServicePage";

export const Route = createFileRoute("/pension")({
  head: () => pageHead("פנסיה, גמל וחיסכון", "קרן פנסיה, ביטוח מנהלים, קופות גמל, קרן השתלמות וחיסכון לטווח ארוך. בדיקת דמי ניהול ומסלולי השקעה, עם ליווי אישי.", "/pension"),
  component: Pension,
});

function Pension() {
  return (
    <ServicePage
      eyebrow="פנסיה וחיסכון"
      title="החיסכון שלכם לעתיד, בבדיקה מסודרת"
      subtitle="רוב האנשים לא יודעים כמה הם משלמים בדמי ניהול ואיפה הכסף שלהם מושקע. נעשה סדר בחיסכון הפנסיוני ונבנה תוכנית שמתאימה לכם."
      groups={[
        {
          items: [
            { icon: PiggyBank, title: "קרן פנסיה", text: "חיסכון לגיל פרישה, עם כיסוי לנכות ולשארים." },
            { icon: Briefcase, title: "ביטוח מנהלים", text: "חיסכון פנסיוני במסגרת פוליסת ביטוח, עם אפשרות לכיסויים נוספים." },
            { icon: Wallet, title: "קופות גמל וקרן השתלמות", text: "חיסכון לטווח בינוני וארוך, כולל חיסכון בהטבות מס לפי החוק." },
            { icon: TrendingUp, title: "גמל להשקעה ופוליסות חיסכון", text: "חיסכון גמיש לכל מטרה, עם בחירת מסלול השקעה." },
          ],
        },
      ]}
      checksTitle="מה אנחנו בודקים בחיסכון שלכם"
      checks={[
        "דמי הניהול שאתם משלמים בפועל",
        "מסלולי ההשקעה ביחס לגיל ולמטרות",
        "כספים בקופות ישנות שנשכחו",
        "כיסויי הביטוח שבתוך קרן הפנסיה",
      ]}
      note="תשואות העבר אינן מבטיחות תשואות בעתיד. כל החלטה על חיסכון פנסיוני מתקבלת אחרי שיחה ובדיקה של המצב האישי שלכם."
      formTitle="רוצים לבדוק את החיסכון הפנסיוני שלכם?"
      formType="pension"
    />
  );
}
