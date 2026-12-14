import { createFileRoute } from "@tanstack/react-router";
import { Umbrella, Landmark, Briefcase } from "lucide-react";
import { pageHead } from "@/lib/site";
import { ServicePage, COVER_NOTE } from "@/components/site/ServicePage";

export const Route = createFileRoute("/life")({
  head: () => pageHead("ביטוח חיים, משכנתא ואובדן כושר עבודה", "ביטוח חיים (ריסק), ביטוח משכנתא ואובדן כושר עבודה. בדיקת סכומי הביטוח והשוואה בין כל חברות הביטוח, עם ליווי אישי.", "/life"),
  component: Life,
});

function Life() {
  return (
    <ServicePage
      eyebrow="ביטוח חיים"
      title="ביטחון כלכלי למשפחה שלכם"
      subtitle="ביטוח חיים נועד לדאוג למי שחשוב לכם אם יקרה משהו. נעזור לכם לקבוע סכום ביטוח מתאים ולבחור את הפוליסה הנכונה."
      groups={[
        {
          items: [
            { icon: Umbrella, title: "ביטוח חיים (ריסק)", text: "סכום ביטוח שמשולם למוטבים שבחרתם במקרה של פטירה." },
            { icon: Landmark, title: "ביטוח חיים למשכנתא", text: "ביטוח החיים שהבנק דורש מנוטלי משכנתא. אפשר לעשות אותו גם מחוץ לבנק." },
            { icon: Briefcase, title: "אובדן כושר עבודה", text: "פיצוי חודשי אם לא תוכלו לעבוד בעקבות מחלה או תאונה, לפי תנאי הפוליסה." },
          ],
        },
      ]}
      checks={[
        "האם סכום הביטוח עדיין מתאים למשפחה",
        "מי רשומים כמוטבים",
        "ביטוח החיים למשכנתא מול הצעות של חברות שונות",
        "חפיפה עם כיסויים בקרן הפנסיה",
      ]}
      note={COVER_NOTE}
      formTitle="רוצים לבדוק את ביטוח החיים שלכם?"
      formType="life"
    />
  );
}
