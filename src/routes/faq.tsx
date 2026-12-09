import { createFileRoute, Link } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { pageHead } from "@/lib/site";
import { PageHero } from "@/components/site/Layout";

export const Route = createFileRoute("/faq")({
  head: () => pageHead("שאלות נפוצות על קנייה, מכירה והשכרה", "תשובות לשאלות נפוצות על תהליך קנייה, מכירה והשכרה של נכסים ועל דמי תיווך.", "/faq"),
  component: Faq,
});

const faqs = [
  ["מה כולל שירות התיווך?", "השירות כולל התאמת נכסים או לקוחות, תיאום סיורים, ייעוץ לגבי מחיר, ליווי במשא ומתן ותיאום מול עורכי דין עד החתימה."],
  ["האם חובה לחתום על הזמנת שירותי תיווך?", "כן. לפי חוק המתווכים, זכאות לדמי תיווך מותנית בהזמנה בכתב חתומה על ידי הלקוח, הכוללת את פרטי העסקה."],
  ["כמה עולים דמי התיווך?", "דמי התיווך נקבעים בהסכמה מראש ומופיעים בהזמנת שירותי התיווך. נשמח לפרט בשיחה אישית."],
  ["מתי משלמים דמי תיווך?", "בדרך כלל עם חתימת הסכם מחייב בין הצדדים, כפי שמוגדר בהזמנת שירותי התיווך."],
  ["איך נקבע מחיר המכירה של הנכס שלי?", "על בסיס עסקאות דומות באזור, מצב הנכס, מיקומו וביקושים בשוק."],
  ["כמה זמן לוקח למכור נכס?", "זה משתנה לפי סוג הנכס, האזור והמחיר. תמחור נכון ושיווק ממוקד מקצרים משמעותית את התהליך."],
  ["מה כדאי לבדוק לפני קניית דירה?", "רישום הזכויות בטאבו או ברשות המקרקעין, חובות ושעבודים, היתרי בנייה ומצב פיזי של הנכס. מומלץ להיעזר בעורך דין ובשמאי."],
  ["אילו מסמכים נדרשים לחתימה על חוזה שכירות?", "בדרך כלל תעודת זהות, אמצעי תשלום ובטחונות כמו ערבות או צ'קים, בהתאם להסכמה בין הצדדים."],
  ["האם אתם פועלים מחוץ לראשון לציון?", "כן. המשרד שלנו בראשון לציון, ואנחנו פועלים בכל אזורי הארץ."],
  ["האם אתם מטפלים גם בנכסים מסחריים ומגרשים?", "בהחלט – דירות, בתים, מגרשים, חנויות, משרדים ומבני מסחר, וכן עסקאות יזמות."],
];

function Faq() {
  return (
    <>
      <PageHero eyebrow="שאלות נפוצות" title="יש לכם שאלה? כנראה שיש לנו תשובה" />
      <section className="py-20">
        <div className="container-site max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map(([q, a], i) => (
              <AccordionItem key={q} value={`q${i}`}>
                <AccordionTrigger className="text-right text-lg font-bold">{q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="mt-10 text-muted-foreground">לא מצאתם תשובה? <Link to="/contact" className="font-bold text-primary-deep underline">צרו קשר</Link></p>
        </div>
      </section>
    </>
  );
}
