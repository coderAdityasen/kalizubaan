// Shared marketing content used across pages.

/** Big service tiles under the hero (Astrotalk-style). */
export const quickServices = [
  { icon: "📹", title: "Video Call with Astrologer", topic: "General consultation" },
  { icon: "📜", title: "Kundli Analysis", topic: "Kundli analysis" },
  { icon: "💍", title: "Marriage & Kundli Milan", topic: "Marriage / Kundli matching" },
  { icon: "🪔", title: "Dosh Nivaran & Upay", topic: "Dosh & remedies" },
] as const;

/** Questions Indians search most — each opens the booking form pre-filled. */
export const popularQuestions = [
  "Shaadi kab hogi?",
  "Love problem solution",
  "Naukri kab lagegi?",
  "Business mein growth kaise ho?",
  "Manglik dosh hai kya?",
  "Shani sade sati ka asar",
  "Kaal sarp dosh",
  "Videsh yatra / settle abroad",
  "Santan sukh",
  "Ghar mein shanti",
  "Paisa kab aayega?",
  "Exam & padhai",
] as const;

export const rashis = [
  { sym: "♈", hi: "मेष", en: "Mesh", west: "Aries" },
  { sym: "♉", hi: "वृषभ", en: "Vrishabh", west: "Taurus" },
  { sym: "♊", hi: "मिथुन", en: "Mithun", west: "Gemini" },
  { sym: "♋", hi: "कर्क", en: "Kark", west: "Cancer" },
  { sym: "♌", hi: "सिंह", en: "Singh", west: "Leo" },
  { sym: "♍", hi: "कन्या", en: "Kanya", west: "Virgo" },
  { sym: "♎", hi: "तुला", en: "Tula", west: "Libra" },
  { sym: "♏", hi: "वृश्चिक", en: "Vrishchik", west: "Scorpio" },
  { sym: "♐", hi: "धनु", en: "Dhanu", west: "Sagittarius" },
  { sym: "♑", hi: "मकर", en: "Makar", west: "Capricorn" },
  { sym: "♒", hi: "कुंभ", en: "Kumbh", west: "Aquarius" },
  { sym: "♓", hi: "मीन", en: "Meen", west: "Pisces" },
] as const;

export const services = [
  {
    icon: "💍",
    title: "Marriage & Vivah",
    hi: "विवाह",
    desc: "Shaadi kab hogi, delay in marriage, kundli milan and a happy married life.",
  },
  {
    icon: "❤️",
    title: "Love & Relationship",
    hi: "प्रेम",
    desc: "Love problems, breakups, family approval and compatibility with your partner.",
  },
  {
    icon: "💼",
    title: "Career & Naukri",
    hi: "करियर",
    desc: "Job change, government job, promotion and the right time for your next move.",
  },
  {
    icon: "📈",
    title: "Business & Finance",
    hi: "व्यापार",
    desc: "Business growth, partnerships, investments, debts and financial stability.",
  },
  {
    icon: "📜",
    title: "Kundli Reading",
    hi: "कुंडली",
    desc: "A detailed look at your janam kundli — strengths, challenges and dasha periods.",
  },
  {
    icon: "🪐",
    title: "Dosh Nivaran",
    hi: "दोष निवारण",
    desc: "Manglik dosh, kaal sarp dosh, pitra dosh and shani sade sati guidance.",
  },
  {
    icon: "🩺",
    title: "Health & Family",
    hi: "स्वास्थ्य",
    desc: "Wellbeing, santan sukh and peace and harmony at home.",
  },
  {
    icon: "🪔",
    title: "Remedies & Upay",
    hi: "उपाय",
    desc: "Simple, authentic Vedic remedies — mantra, gemstone (ratna) and puja guidance.",
  },
] as const;

export const steps = [
  {
    n: "1",
    title: "Choose a time",
    desc: "Pick a convenient date and time for your video consultation. No sign-up needed.",
    icon: "🗓️",
  },
  {
    n: "2",
    title: "Share your details",
    desc: "Just your name and WhatsApp number — and your question, if you like.",
    icon: "📝",
  },
  {
    n: "3",
    title: "Get confirmation on WhatsApp",
    desc: "We confirm your booking on WhatsApp and share the video call link.",
    icon: "💬",
  },
  {
    n: "4",
    title: "Talk to the astrologer",
    desc: "Join the video call and speak directly with an experienced astrologer.",
    icon: "🔮",
  },
] as const;

/**
 * Customer reviews. Replace these with REAL reviews from your visitors before
 * setting `showTestimonials: true` in lib/site.ts.
 */
export const testimonials = [
  {
    name: "Customer name",
    city: "City",
    text: "Add a real review from one of your visitors here.",
    rating: 5,
  },
] as const;

export const faqs = [
  {
    q: "Is the astrology consultation really free?",
    a: "Your first session (up to 15 minutes) is free — no card or payment details needed to book. If you'd like to continue after that, any further session is optional and its price is shared with you before you decide.",
  },
  {
    q: "Do I need to create an account or sign up?",
    a: "No sign-up at all. Choose a time, enter your name and WhatsApp number, and your booking is done.",
  },
  {
    q: "How will I get the video call link?",
    a: "After you book, we confirm on the WhatsApp number you share and send you the video call link before your consultation.",
  },
  {
    q: "Which language can I talk in?",
    a: "You can talk comfortably in Hindi or English.",
  },
  {
    q: "What details should I keep ready?",
    a: "Keep your date of birth, exact time of birth and place of birth handy — this helps the astrologer read your kundli accurately.",
  },
  {
    q: "Is my information private?",
    a: "Yes, 100%. Your name, number and questions are kept confidential and used only to arrange your consultation. We never sell your data.",
  },
  {
    q: "Is this a real astrologer or a chatbot?",
    a: "A real, experienced Vedic astrologer — you talk to a live person on video, never a bot.",
  },
  {
    q: "What if I miss my booking?",
    a: "No problem — simply book another available time on the website, or message us on WhatsApp.",
  },
] as const;

export const trustBadges = [
  { icon: "🔒", title: "Private & Confidential", desc: "Your details stay 100% private" },
  { icon: "🧑‍🏫", title: "Experienced Astrologer", desc: "Authentic Vedic guidance" },
  { icon: "🎁", title: "First Session Free", desc: "Up to 15 min, no card needed" },
  { icon: "⚡", title: "No Sign-up", desc: "Book in under a minute" },
] as const;
