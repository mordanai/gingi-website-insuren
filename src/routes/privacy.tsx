import { createFileRoute } from "@tanstack/react-router";
import { pageHead, SITE } from "@/lib/site";
import { PageHero } from "@/components/site/Layout";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("מדיניות פרטיות", `מדיניות הפרטיות של אתר ${SITE.name} – איזה מידע נאסף וכיצד הוא משמש.`, "/privacy"),
  component: () => (
    <>
      <PageHero eyebrow="פרטיות" title="מדיניות פרטיות" />
      <section className="container-site max-w-3xl space-y-5 py-16 text-lg leading-relaxed text-muted-foreground">
        <h2 className="text-2xl font-bold text-foreground">איזה מידע נאסף</h2>
        <p>בעת מילוי טופס באתר נאספים הפרטים שמסרתם, כגון שם, טלפון, אימייל ותחום הביטוח שבו התעניינתם. אין צורך למסור בטופס מידע רפואי או מספרי פוליסות.</p>
        <h2 className="text-2xl font-bold text-foreground">שימוש במידע</h2>
        <p>המידע משמש ליצירת קשר עמכם ולמתן השירות שביקשתם. דיוור שיווקי יישלח רק אם סימנתם הסכמה לכך, ותוכלו לבטל אותה בכל עת.</p>
        <h2 className="text-2xl font-bold text-foreground">אבטחה ומסירה לצד שלישי</h2>
        <p>המידע נשמר באמצעים מאובטחים ואינו נמסר לצדדים שלישיים, למעט כנדרש על פי דין.</p>
        <h2 className="text-2xl font-bold text-foreground">עיון ותיקון מידע</h2>
        <p>לבקשות עיון, תיקון או מחיקה: {SITE.email}.</p>
      </section>
    </>
  ),
});
