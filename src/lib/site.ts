// Business details of ג'ינג'י סוכנות לביטוח בע"מ. The name always carries בע"מ.
export const SITE = {
  name: "ג'ינג'י סוכנות לביטוח בע\"מ",
  legalName: "ג'ינג'י סוכנות לביטוח בע\"מ",
  shortName: "ג'ינג'י סוכנות לביטוח בע\"מ",
  address: "פאול גורינגר 4, ראשון לציון, קומה 7, יחידה 713",
  email: "drorgingim1@gmail.com",
  phoneDisplay: "050-796-3007",
  phoneIntl: "972507963007",
  officePhoneDisplay: "03-5609429",
  officePhoneIntl: "97235609429",
  hours: [
    { days: "ראשון–חמישי", time: "9:00–22:00" },
    { days: "שישי", time: "9:00–14:00" },
    { days: "שבת", time: "סגור" },
  ],
  whatsappText: "שלום, הגעתי מאתר הסוכנות ואשמח לפרטים על ביטוח",
};

export const LOGO_URL = "/logo.png";

// Web3Forms access key: lead forms are emailed to the address this key was created for.
// This key is public by design (it can only send to that one address).
// TODO: still the real estate site's key (sends to ginginadlan55555@gmail.com).
// Replace with a key created for drorgingim1@gmail.com.
export const LEADS_FORM_KEY = "038fa0d7-4713-4e68-b440-7290a7d28bb4";

// Public address of the site.
export const SITE_URL = "https://www.drorgingim.co.il";

export const whatsappUrl = () =>
  `https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent(SITE.whatsappText)}`;
export const telUrl = () => `tel:+${SITE.phoneIntl}`;
export const officeTelUrl = () => `tel:+${SITE.officePhoneIntl}`;

export const NAV = [
  { to: "/", label: "דף הבית" },
  { to: "/health", label: "ביטוח בריאות" },
  { to: "/life", label: "ביטוח חיים" },
  { to: "/car-home", label: "רכב ודירה" },
  { to: "/business-travel", label: "עסקים ונסיעות" },
  { to: "/pension", label: "פנסיה וחיסכון" },
  { to: "/about", label: "אודות" },
  { to: "/contact", label: "צור קשר" },
] as const;

export const INSURANCE_TOPICS = [
  "ביטוח בריאות",
  "ביטוח חיים",
  "ביטוח רכב",
  "ביטוח דירה",
  "ביטוח עסק",
  "ביטוח נסיעות לחו\"ל",
  "פנסיה וחיסכון",
  "בדיקת תיק ביטוח",
  "אחר",
];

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
