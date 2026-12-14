import { createFileRoute } from "@tanstack/react-router";
import { Plane, Luggage, Mountain, HeartPulse } from "lucide-react";
import { pageHead } from "@/lib/site";
import { ServicePage, COVER_NOTE } from "@/components/site/ServicePage";

export const Route = createFileRoute("/travel")({
  head: () => pageHead("ביטוח נסיעות לחו\"ל", "ביטוח נסיעות לחו\"ל: כיסוי רפואי, כבודה, ביטול נסיעה, ספורט אתגרי ומצבים רפואיים קיימים. השוואה בין כל חברות הביטוח וליווי אישי.", "/travel"),
  component: Travel,
});

function Travel() {
  return (
    <ServicePage
      eyebrow="נסיעות לחו״ל"
      title="שקט בדרך לחו״ל"
      subtitle="לפני הטיסה בונים ביטוח שמתאים ליעד, למשך הנסיעה ולמה שתעשו שם, כדי שתוכלו פשוט ליהנות."
      groups={[
        {
          title: "ביטוח נסיעות לחו״ל",
          items: [
            { icon: Plane, title: "כיסוי רפואי בחו״ל", text: "טיפול רפואי, אשפוז והטסה רפואית בזמן הנסיעה." },
            { icon: Luggage, title: "כבודה וביטול נסיעה", text: "כיסוי לאובדן מזוודות ולביטול או קיצור נסיעה, לפי ההרחבות." },
            { icon: Mountain, title: "ספורט והרחבות", text: "סקי וספורט אתגרי, בהתאם לפוליסה." },
            { icon: HeartPulse, title: "מצבים רפואיים קיימים", text: "בדיקה מראש של מה מכוסה ומה צריך להוסיף, לפי הפוליסה." },
          ],
        },
      ]}
      checks={[
        "ביטוח לפי היעד ומשך הנסיעה",
        "ההרחבות שאתם באמת צריכים",
        "מה כבר כלול בביטוח הבריאות שלכם",
        "סגירת הכל לפני שיוצאים לדרך",
      ]}
      note={COVER_NOTE}
      formTitle="נוסעים לחו״ל? בואו נדבר"
      formType="travel"
    />
  );
}
