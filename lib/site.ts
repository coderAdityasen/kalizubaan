// Central site configuration — edit business details here in one place.

// Canonical production origin. The apex (kalizubaan.fun) 308-redirects to www,
// so www is the canonical host for metadataBase, canonicals, sitemap, robots
// and JSON-LD. If NEXT_PUBLIC_SITE_URL is set to the bare apex, it is
// normalised to www so a mis-set env var can't re-introduce a host mismatch.
const DEFAULT_SITE_URL = "https://www.kalizubaan.fun";

function resolveSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).trim();
  try {
    const u = new URL(raw);
    if (u.hostname === "kalizubaan.fun") u.hostname = "www.kalizubaan.fun";
    return u.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const siteConfig = {
  name: "Kalizubaan",
  tagline: "Talk to Astrologer Online, First Session Free",
  shortDescription:
    "Talk to an experienced Vedic astrologer on a live video call. First session (up to 15 min) free. Marriage, love, career, kundli & more. No sign-up.",
  longDescription:
    "Kalizubaan is an online astrology consultation service where you talk face-to-face with an experienced Vedic astrologer over a private video call. Your first session of up to 15 minutes is free. Ask about shaadi, love problems, career and naukri, business, kundli dosh, sade sati and your future. No account, no sign-up — just choose a time, share your name and WhatsApp number, and we'll confirm your consultation.",
  url: resolveSiteUrl(),
  locale: "en_IN",
  // Language tag for <html lang>. Pages are English with Hindi/Hinglish phrases.
  htmlLang: "en-IN",
  // Used only in the Privacy Policy / Terms (legal), not shown in the UI.
  freeSessionMinutes: 15,
  author: {
    name: "Aditya Sen",
    email: "developer.adityasen@gmail.com",
  },
  // Business WhatsApp (digits only, international format).
  // NOTE: this module is also bundled into client components (BookingFlow), and
  // a non-NEXT_PUBLIC_ env var is `undefined` in the browser. So the public number
  // must come from NEXT_PUBLIC_WHATSAPP_NUMBER (ADMIN_WHATSAPP_NUMBER is still
  // honoured server-side for booking alerts). No dummy fallback: when nothing is
  // configured the value is "" and the UI hides the WhatsApp links.
  whatsappNumber: (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
    process.env.ADMIN_WHATSAPP_NUMBER ||
    ""
  ).replace(/\D/g, ""),

  // ---- Your astrologer's public profile (edit these) ----
  astrologer: {
    name: "Acharya Ji",
    title: "Vedic Astrologer",
    // Leave empty ("") to hide on the site. Example: "12+ years"
    experience: "",
    languages: ["Hindi", "English"],
    expertise: ["Vedic", "Kundli", "Marriage", "Career", "Remedies"],
  },

  // Show the reviews section only once you have REAL customer reviews in
  // lib/content.ts (publishing invented reviews misleads visitors).
  showTestimonials: false,

  keywords: [
    "talk to astrologer",
    "talk to astrologer free",
    "free astrology consultation",
    "astrologer on video call",
    "online jyotish",
    "experienced astrologer India",
    "free kundli consultation",
    "kundli matching",
    "shaadi kab hogi",
    "marriage astrology",
    "love problem solution astrologer",
    "career astrology",
    "naukri kab lagegi",
    "manglik dosh",
    "shani sade sati",
    "kaal sarp dosh",
    "vedic astrology",
    "Kalizubaan",
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
