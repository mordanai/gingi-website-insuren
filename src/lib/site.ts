// Business details. Replace PHONE and LICENSE once provided by the client.
export const SITE = {
  name: "ג'ינג'י נכסים",
  shortName: "ג'ינג'י נכסים",
  address: "פאול גורינגר 4, ראשון לציון, קומה 7, יחידה 713",
  email: "ginginadlan55555@gmail.com",
  phoneDisplay: "050-717-1071",
  phoneIntl: "972507171071",
  license: "[מספר רישיון]",
  whatsappText: "שלום, הגעתי מהאתר ואשמח לפרטים",
};

// Web3Forms access key: lead forms are emailed to the address this key was created for.
// This key is public by design (it can only send to that one address).
export const LEADS_FORM_KEY = "038fa0d7-4713-4e68-b440-7290a7d28bb4";

// Public address of the site. Vercel redirects the bare domain to www.
export const SITE_URL = "https://www.ginginadlan.co.il";

export const whatsappUrl = () =>
  `https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent(SITE.whatsappText)}`;
export const telUrl = () => `tel:+${SITE.phoneIntl}`;

export const NAV = [
  { to: "/", label: "דף הבית" },
  { to: "/sellers", label: "מוכרים ומשכירים" },
  { to: "/buyers", label: "קונים ושוכרים" },
  { to: "/properties", label: "נכסים" },
  { to: "/development", label: "יזמות נדל\"ן" },
  { to: "/about", label: "אודות" },
  { to: "/faq", label: "שאלות נפוצות" },
  { to: "/", hash: "contact", label: "צור קשר" },
] as const;

export const PROPERTY_TYPES = ["דירה", "דירת גן", "פנטהאוז", "בית פרטי", "מגרש", "מסחרי", "משרד", "אחר"];
export const ROOMS = ["1-2", "3", "4", "5", "6+", "לא רלוונטי"];

export function pageHead(title: string, description: string, path: string) {
  // Home page leads with the business name; inner pages end with it.
  const full = path === "/" ? `${SITE.shortName} | ${title}` : `${title} | ${SITE.shortName}`;
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE.name },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
