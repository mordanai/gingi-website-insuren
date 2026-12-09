import { createFileRoute } from "@tanstack/react-router";
import { Car, ShieldCheck, Users, House, Sofa, Droplets } from "lucide-react";
import { pageHead } from "@/lib/site";
import { ServicePage, COVER_NOTE } from "@/components/site/ServicePage";

export const Route = createFileRoute("/car-home")({
  head: () => pageHead("ביטוח רכב וביטוח דירה", "ביטוח רכב חובה, מקיף וצד ג', וביטוח דירה למבנה ולתכולה. השוואה בין כל חברות הביטוח וליווי גם בזמן תביעה.", "/car-home"),
  component: CarHome,
});

function CarHome() {
  return (
    <ServicePage
      eyebrow="רכב ודירה"
      title="הרכב והבית שלכם, מבוטחים נכון"
      subtitle="ביטוח רכב וביטוח דירה מכל חברות הביטוח, עם בדיקה של מה באמת צריך, ועם מישהו לדבר איתו כשקורה משהו."
      groups={[
        {
          title: "ביטוח רכב",
          items: [
            { icon: ShieldCheck, title: "ביטוח חובה", text: "הביטוח שהחוק מחייב, לנזקי גוף לנהג, לנוסעים ולהולכי רגל." },
            { icon: Car, title: "ביטוח מקיף", text: "כיסוי לנזקים לרכב שלכם ולרכוש של אחרים, כולל גניבה, לפי הפוליסה." },
            { icon: Users, title: "ביטוח צד ג'", text: "כיסוי לנזקים שתגרמו לרכוש של אחרים." },
          ],
        },
        {
          title: "ביטוח דירה",
          items: [
            { icon: House, title: "ביטוח מבנה", text: "כיסוי לקירות, לרצפות ולמערכות הבית. נדרש גם למשכנתא." },
            { icon: Sofa, title: "ביטוח תכולה", text: "כיסוי לרהיטים, למכשירי החשמל ולחפצים שבבית." },
            { icon: Droplets, title: "צנרת וצד ג'", text: "נזקי מים ונזקים לשכנים ולאחרים, לפי ההרחבות שבחרתם." },
          ],
        },
      ]}
      checks={[
        "השוואת מחיר וכיסוי בין חברות",
        "השתתפות עצמית והרחבות שאתם באמת צריכים",
        "התאמת סכום התכולה לערך האמיתי",
        "ליווי בהגשת תביעה כשקורה נזק",
      ]}
      note={COVER_NOTE}
      formTitle="רוצים הצעה לביטוח רכב או דירה?"
      formType="car-home"
      formFields={[{ name: "topic", label: "מה לבטח?", type: "select", options: ["רכב", "דירה", "רכב ודירה"], required: true }]}
    />
  );
}
