import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import drorBack from "@/assets/dror-back.jpg";
import { SITE, telUrl } from "@/lib/site";

// Dror's long-running slogan, rebuilt from the original poster: the photo is the original
// (old text removed, enlarged), and every word on it is real text so it stays sharp,
// readable by screen readers and searchable.
export function Slogan() {
  return (
    <section className="border-t border-border py-24 md:py-32" aria-labelledby="slogan-title">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20">
        <figure className="slogan-poster mx-auto w-full max-w-[26rem]">
          <img src={drorBack} alt="דרור מורדן בחליפה, מצולם מאחור" width={846} height={1116} loading="lazy" />
          <div className="slogan-text">
            <p className="slogan-hand" lang="he">לעורפו של עניין!</p>
            <p className="slogan-lines">החזית היא המעניינת!<br />אותה תכיר בפגישה</p>
            <p className="slogan-name">דרור הג'ינג'י</p>
            <a href={telUrl()} className="slogan-phone" dir="ltr" aria-label={`חיוג לדרור: ${SITE.phoneDisplay}`}>{SITE.phoneDisplay.replace(/-(\d{3})-/, "-$1")}</a>
          </div>
        </figure>
        <div className="reveal">
          <span className="eyebrow">הסלוגן של דרור, כבר שנים</span>
          <h2 id="slogan-title" className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">החזית היא המעניינת.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            ביטוח לא סוגרים מאחורי הגב. נפגשים, מכירים פנים אל פנים, ובונים יחד את מה שמתאים לכם ולמשפחה שלכם.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="rounded-full bg-primary px-8 py-3.5 text-center font-bold text-primary-foreground transition-colors hover:bg-primary-deep">לקביעת פגישה</Link>
            <a href={telUrl()} className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground px-8 py-3.5 font-bold transition-colors hover:bg-foreground hover:text-background">
              <Phone className="h-5 w-5" aria-hidden /> <span dir="ltr">{SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
