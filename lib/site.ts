// Central site configuration — edit business details here in one place.

export const siteConfig = {
  name: "Kalizubaan",
  tagline: "Talk to Astrologer Online — Free Consultation on Video Call",
  shortDescription:
    "Talk to an experienced Vedic astrologer on a live video call — free. Get answers on marriage, love, career, kundli, manglik dosh and more. No sign-up needed.",
  longDescription:
    "Kalizubaan is a free online astrology consultation service where you talk face-to-face with an experienced Vedic astrologer over a private video call. Ask about shaadi, love problems, career and naukri, business, kundli dosh, sade sati and your future. No account, no sign-up — just choose a time, share your name and WhatsApp number, and we'll confirm your consultation.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  locale: "en_IN",
  // Used only in the Privacy Policy / Terms (legal), not shown in the UI.
  freeSessionMinutes: 15,
  author: {
    name: "Aditya Sen",
    email: "developer.adityasen@gmail.com",
  },
  // Business WhatsApp (digits only, international format).
  whatsappNumber: process.env.ADMIN_WHATSAPP_NUMBER || "919876543210",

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
    "best astrologer in India",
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
