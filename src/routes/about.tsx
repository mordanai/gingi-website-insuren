import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => pageHead("אודות – דרור מורדן", "ג'ינג'י סוכנות לביטוח בע\"מ נוסדה על ידי דרור מורדן – סוכן ביטוח ומאמן אישי, עסקי ומשפחתי, עם למעלה מ-30 שנות ניסיון, עבודה מול כל חברות הביטוח והתמחות בביטוחי בריאות.", "/about"),
  component: About,
});

const strengths = [
  { title: "מסירות", text: "מעורבות אישית ואכפתיות לאורך הדרך." },
  { title: "סבלנות", text: "מקשיבים, מסבירים ונותנים מקום לכל שאלה." },
  { title: "רצון להצליח", text: "נחישות לקדם את המטרות שלכם, בלי קיצורי דרך." },
  { title: "שקיפות", text: "שיחה פתוחה ומידע ברור בכל שלב." },
];

const commitments = [
  { topic: "הניסיון", what: "למעלה מ־30 שנה בעולם הביטוח", forYou: "יודעים מה לשאול, מה לבדוק ואיפה מסתתרים הפערים" },
  { topic: "הבחירה", what: "עבודה מול כל חברות הביטוח", forYou: "משווים בשבילכם, ולא מוכרים מוצר של חברה אחת" },
  { topic: "הליווי", what: "קשר אישי וזמינות", forYou: "כתובת אחת לכל שאלה, גם כשצריך להגיש תביעה" },
];

function ExperienceDrawing() {
  return (
    <svg viewBox="0 0 360 220" className="about-drawing w-full" aria-hidden="true" fill="none">
      <g className="about-drawing-guide" strokeWidth="1">
        <path d="M20 40H340M20 180H340M40 20V200M320 20V200" strokeDasharray="3 6" />
        <path d="M24 24h12m-6-6v12M324 194h12m-6-6v12" />
      </g>
      <g className="about-drawing-ink" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path className="about-trace" pathLength="1" d="M56 170V60H146V170H56M56 110H146M98 60V110M98 170V138M68 76H84V94H68Z" />
        <path className="about-trace" pathLength="1" d="M146 85H174L195 64H240M146 110H220M146 145H174L195 166H240" />
        <path className="about-trace" pathLength="1" d="M240 50H296V78H240ZM220 96H276V124H220ZM240 152H296V180H240Z" />
      </g>
      <g className="about-drawing-accent" strokeWidth="2">
        <path className="about-trace" pathLength="1" d="M56 170V60H146M146 110H220M276 110H310V64H296M310 110V166H296" />
        <circle cx="146" cy="110" r="5" className="about-junction" />
        <circle cx="310" cy="110" r="4" className="about-junction" />
      </g>
    </svg>
  );
}

function About() {
  return (
    <>
      <section className="about-intro border-b border-border">
        <div className="container-site grid items-center gap-6 py-12 md:grid-cols-[1fr_17rem] md:py-16 lg:grid-cols-[1fr_23rem]">
          <div>
            <span className="eyebrow">אודות · מי עומד מאחורי הסוכנות</span>
            <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">ג'ינג'י סוכנות לביטוח בע"מ</h1>
            <p className="mt-4 max-w-2xl text-2xl font-medium leading-snug md:text-3xl">ניסיון של שלושה עשורים.<br />יחס אישי לכל לקוח.</p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">דרור מורדן — היכרות עמוקה עם עולם הביטוח, עבודה מול כל החברות והתמחות בביטוחי בריאות. עם אנשים, בשביל אנשים.</p>
          </div>
          <div className="hidden md:block"><ExperienceDrawing /></div>
        </div>
      </section>
      <section aria-label="המייסד" className="border-b border-border">
        <div className="container-site grid md:grid-cols-[1.4fr_1fr]">
          <article className="about-profile py-10 md:py-14 md:pe-12">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-bold text-primary-deep">ניסיון והובלה</span>
              <span dir="ltr" className="text-5xl font-light text-primary-deep" aria-label="למעלה משלושים שנות ניסיון">30+</span>
            </div>
            <h2 className="mt-6 text-3xl font-extrabold md:text-4xl">דרור מורדן</h2>
            <p className="mt-2 font-bold text-primary-deep">מייסד ומנכ״ל · סוכן ביטוח</p>
            <p className="mt-1 text-sm font-medium text-muted-foreground">מאמן אישי | עסקי | משפחתי</p>
            <p className="mt-6 text-lg leading-relaxed">בנה את ג'ינג'י סוכנות לביטוח בע"מ מאפס, ומביא איתו למעלה מ־30 שנות ניסיון בעולם הביטוח.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">הניסיון של דרור הוא הבסיס לפעילות הסוכנות: היכרות עם כל חברות הביטוח, הבנה של מה שכתוב באותיות הקטנות וליווי אישי. לאורך הדרך, הקשר עם האנשים נשאר במרכז — הקשבה, שיקול דעת ומילה שאפשר לסמוך עליה.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">לצד עבודתו כסוכן ביטוח, דרור הוא גם מאמן אישי, עסקי ומשפחתי. הוא מביא את אותה הקשבה לכל שיחה על ביטוח: להבין קודם מה חשוב לכם ולמשפחה שלכם, ורק אחר כך לבנות את הכיסוי. דרור מוביל גם את ג'ינג'י נכסים, משרד לתיווך ויזמות נדל״ן.</p>
            <div className="about-profile-rule mt-8" aria-hidden="true" />
            <p className="mt-4 text-sm font-medium">ניסיון מהשטח / כל חברות הביטוח / הקשבה של מאמן</p>
          </article>
          <dl className="grid content-center border-t border-border md:border-s md:border-t-0">
            {[["30+", "שנות ניסיון בביטוח"], ["10,000+", "לקוחות"], ["כל", "חברות הביטוח"]].map(([v, l]) => (
              <div key={l} className="border-b border-border py-6 last:border-b-0 md:ps-12">
                <dd dir="ltr" className="text-right text-4xl font-extrabold text-primary md:text-5xl">{v}</dd>
                <dt className="mt-1 text-sm text-muted-foreground">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="border-b border-border py-12 md:py-16">
        <div className="container-site">
          <span className="eyebrow">מה מקבלים אצלנו</span>
          <h2 className="mt-4 text-3xl font-extrabold">מה זה אומר בשבילכם</h2>
          <table className="about-matrix mt-8 w-full table-fixed border-collapse text-start">
            <caption className="sr-only">מה מקבלים בג'ינג'י סוכנות לביטוח בע"מ ומה זה אומר עבור הלקוח</caption>
            <thead><tr><th scope="col" className="w-1/4">התחום</th><th scope="col">מה יש לנו</th><th scope="col">מה זה אומר בשבילכם</th></tr></thead>
            <tbody>{commitments.map((row) => <tr key={row.topic} className="about-matrix-row"><th scope="row">{row.topic}</th><td>{row.what}</td><td>{row.forYou}</td></tr>)}</tbody>
            <tfoot>
              <tr className="about-matrix-row about-matrix-foot">
                <td colSpan={3}>
                  <span className="about-matrix-foot-label">ובשורה התחתונה</span>
                  <strong>ביטוח שמתאים לכם, ומישהו שעומד מאחוריו.</strong>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
      <section className="border-b border-border py-12 md:py-16">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <span className="eyebrow">הסיפור שלנו</span>
            <h2 className="mt-4 text-3xl font-extrabold">נבנה מאפס.<br />ממשיך קדימה.</h2>
          </div>
          <div className="text-lg leading-relaxed text-muted-foreground">
            <p>ג'ינג'י סוכנות לביטוח בע"מ נוסדה על ידי דרור מורדן, מתוך עשייה וניסיון שנצברו לאורך למעלה משלושה עשורים.</p>
            <p className="mt-5">הסוכנות עובדת מול כל חברות הביטוח ובכל ענפי הביטוח: בריאות, חיים, רכב, דירה, עסקים, נסיעות לחו״ל ופנסיה, עם התמחות בביטוחי בריאות. מה שמחבר את כל התחומים הוא אותו יחס אישי: להבין את הצרכים, לדבר בגובה העיניים וללוות אתכם לאורך הדרך, גם כשצריך להגיש תביעה.</p>
          </div>
        </div>
      </section>
      <section className="py-12 md:py-16" aria-label="הערכים שלנו">
        <div className="container-site">
          <h2 className="text-2xl font-extrabold">אותם ערכים, בכל צעד.</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((value, index) => <div key={value.title} className="about-value border-t border-border pt-5"><span className="text-xs font-bold text-primary-deep" aria-hidden="true">0{index + 1}</span><h3 className="mt-3 text-xl font-bold">{value.title}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{value.text}</p></div>)}
          </div>
        </div>
      </section>
    </>
  );
}
