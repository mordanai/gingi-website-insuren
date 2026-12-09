import { createFileRoute } from "@tanstack/react-router";
import { Store, HardHat, Scale, Plane, Luggage, Mountain } from "lucide-react";
import { pageHead } from "@/lib/site";
import { ServicePage, COVER_NOTE } from "@/components/site/ServicePage";

export const Route = createFileRoute("/business-travel")({
  head: () => pageHead("ביטוח לעסקים וביטוח נסיעות לחו\"ל", "ביטוח בית עסק, חבות מעבידים, צד ג' ואחריות מקצועית, וביטוח נסיעות לחו\"ל. השוואה בין כל חברות הביטוח וליווי אישי.", "/business-travel"),
  component: BusinessTravel,
});

function BusinessTravel() {
  return (
    <ServicePage
      eyebrow="עסקים ונסיעות"
      title="ביטוח לעסק שלכם, ושקט בדרך לחו״ל"
      subtitle="מבית העסק ועד הטיסה הבאה: בונים כיסוי שמתאים לפעילות שלכם ולתוכניות שלכם."
      groups={[
        {
          title: "ביטוח לעסקים",
          items: [
            { icon: Store, title: "ביטוח בית עסק", text: "כיסוי למבנה, לציוד ולמלאי של העסק, לפי הפוליסה." },
            { icon: HardHat, title: "חבות מעבידים וצד ג'", text: "כיסוי לאחריות של העסק כלפי העובדים וכלפי לקוחות ומבקרים." },
            { icon: Scale, title: "אחריות מקצועית", text: "כיסוי לתביעות בגלל טעות או רשלנות מקצועית, לבעלי מקצוע ולנותני שירותים." },
          ],
        },
        {
          title: "ביטוח נסיעות לחו״ל",
          items: [
            { icon: Plane, title: "כיסוי רפואי בחו״ל", text: "טיפול רפואי, אשפוז והטסה רפואית בזמן הנסיעה." },
            { icon: Luggage, title: "כבודה וביטול נסיעה", text: "כיסוי לאובדן מזוודות ולביטול או קיצור נסיעה, לפי ההרחבות." },
            { icon: Mountain, title: "ספורט והרחבות", text: "סקי, ספורט אתגרי ומצבים רפואיים קיימים, בהתאם לפוליסה." },
          ],
        },
      ]}
      checks={[
        "מה העסק באמת צריך לפי סוג הפעילות",
        "סכומי ביטוח שמתאימים לשווי הציוד והמלאי",
        "ביטוח נסיעות לפי היעד ומשך הנסיעה",
        "התאמת ההרחבות לפני שיוצאים לדרך",
      ]}
      note={COVER_NOTE}
      formTitle="רוצים הצעה לביטוח עסק או נסיעות?"
      formType="business-travel"
      formFields={[{ name: "topic", label: "מה לבטח?", type: "select", options: ["בית עסק", "נסיעה לחו\"ל", "אחר"], required: true }]}
    />
  );
}
