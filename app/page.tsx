import Link from "next/link";
import type { Metadata } from "next";
import { GenieMark } from "@/components/Logo";
import { FaqAccordion } from "@/components/FaqAccordion";
import { AstrologerCard } from "@/components/AstrologerCard";
import { SectionTitle } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { NextSlots, NextAvailableBadge } from "@/components/NextSlots";
import { getAvailableSlots } from "@/lib/slots-server";
import { siteConfig } from "@/lib/site";
import {
  quickServices,
  popularQuestions,
  rashis,
  services,
  steps,
  testimonials,
  faqs,
  trustBadges,
} from "@/lib/content";

export const metadata: Metadata = {
  title: `Talk to Astrologer Free on Video Call | ${siteConfig.name}`,
  description: siteConfig.shortDescription,
  alternates: { canonical: "/" },
};

const bookHref = (topic: string) => `/book?topic=${encodeURIComponent(topic)}`;

// Served instantly from cache; availability refreshes every 30s and right
// after any booking or admin slot change.
export const revalidate = 30;

export default async function HomePage() {
  const slots = await getAvailableSlots(60);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-300 via-brand-400 to-brand-500">
        <div className="kz-dots absolute inset-0" />
        <div className="container-kz relative grid items-center gap-10 pb-24 pt-10 md:grid-cols-2 md:pb-28 md:pt-14">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-4 py-1.5 text-xs font-semibold text-brand-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              India&apos;s Trusted Astrology Consultation
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] text-ink-900 sm:text-5xl lg:text-[3.4rem]">
              Talk to Astrologer
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">FREE</span>
                <span className="absolute inset-x-0 bottom-1 z-0 h-3 bg-white/60" />
              </span>{" "}
              on Video Call
            </h1>
            <p className="mt-4 text-xl font-semibold text-ink-800">
              ज्योतिषी से सीधी बात करें — अपनी समस्या का समाधान पाएं
            </p>
            <p className="mt-3 max-w-xl text-base text-ink-800/85">
              Shaadi, love, career, naukri, business, kundli dosh — ask an
              experienced Vedic astrologer face-to-face. No sign-up, no charges.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/book" className="kz-btn-dark px-8 py-4 text-base">
                📹 Book Free Consultation
              </Link>
              <Link href="/how-it-works" className="kz-btn-outline px-7 py-3.5 text-base">
                How it works
              </Link>
            </div>
            <NextAvailableBadge slot={slots[0]} />

            <ul className="mt-7 grid max-w-md grid-cols-2 gap-x-4 gap-y-2 text-sm font-medium text-ink-900">
              {["100% Free consultation", "Real Vedic astrologer", "Hindi & English", "Private & confidential"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-ink-900 text-[10px] text-brand-400">✓</span>
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Video-call mock card */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rotate-3 rounded-[2rem] bg-white/40" />
            <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-2xl">
              <div className="relative bg-gradient-to-br from-night-800 to-night-950 px-6 pb-8 pt-6 text-center">
                <div className="flex items-center justify-between text-[11px] text-white/70">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-500" /> Video consultation
                  </span>
                  <span>🔒 Private</span>
                </div>
                <div className="mx-auto mt-5 w-fit rounded-full bg-gradient-to-br from-brand-300 to-brand-500 p-1">
                  <GenieMark size={120} />
                </div>
                <p className="mt-4 text-lg font-bold text-white">{siteConfig.astrologer.name}</p>
                <p className="text-sm text-brand-300">{siteConfig.astrologer.title}</p>
                <div className="mt-5 flex justify-center gap-3">
                  {["🎤", "📹", "💬"].map((i) => (
                    <span key={i} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-base">
                      {i}
                    </span>
                  ))}
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-500 text-base">📞</span>
                </div>
              </div>
              <div className="space-y-3 p-5">
                <div className="flex flex-wrap gap-1.5">
                  {siteConfig.astrologer.expertise.map((e) => (
                    <span key={e} className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-ink-700 ring-1 ring-brand-200">
                      {e}
                    </span>
                  ))}
                </div>
                <Link href="/book" className="kz-btn-green w-full">
                  Book Free Video Call
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= QUICK SERVICE TILES ================= */}
      <section className="container-kz relative z-10 -mt-14">
        <div className="grid grid-cols-2 gap-3 rounded-3xl bg-white p-3 shadow-[0_12px_40px_rgba(0,0,0,0.10)] sm:gap-4 sm:p-5 md:grid-cols-4">
          {quickServices.map((s) => (
            <Link
              key={s.title}
              href={bookHref(s.topic)}
              className="group flex flex-col items-center gap-3 rounded-2xl p-4 text-center transition hover:bg-brand-50"
            >
              <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-brand-400 bg-brand-50 text-3xl transition group-hover:scale-105 group-hover:bg-brand-400">
                {s.icon}
              </span>
              <span className="text-sm font-bold text-ink-900">{s.title}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= NEXT AVAILABLE TIMES ================= */}
      <NextSlots slots={slots} />

      {/* ================= POPULAR QUESTIONS ================= */}
      <section className="container-kz py-16">
        <SectionTitle
          hindi="आपके सवाल, हमारे जवाब"
          title="What do you want to ask the astrologer?"
          subtitle="Tap your question — we'll take you straight to booking."
        />
        <div className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2.5">
          {popularQuestions.map((q) => (
            <Link key={q} href={bookHref(q)} className="kz-chip">
              {q} <span className="text-brand-600">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= OUR ASTROLOGER ================= */}
      <section className="bg-gray-50 py-16">
        <div className="container-kz grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-brand-600">हमारे ज्योतिषी</p>
            <h2 className="mt-1 text-2xl font-extrabold text-ink-900 sm:text-3xl md:text-4xl">
              Meet your astrologer — face to face
            </h2>
            <p className="mt-4 leading-relaxed text-ink-600">
              No chatbots, no scripts. You speak live on video with an
              experienced Vedic astrologer who reads your kundli and listens to
              your problem with patience — in Hindi or English.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Janam kundli & dasha analysis",
                "Practical upay you can actually follow",
                "Honest guidance — no fear, no pressure",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-ink-800">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-400 text-[11px] font-bold">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="mx-auto w-full max-w-md">
            <AstrologerCard />
          </div>
        </div>
      </section>

      {/* ================= RASHI GRID ================= */}
      <section className="container-kz py-16">
        <SectionTitle
          hindi="अपनी राशि चुनें"
          title="Choose your Rashi"
          subtitle="Pick your zodiac sign and ask the astrologer what the planets have in store for you."
        />
        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {rashis.map((r) => (
            <Link
              key={r.en}
              href={bookHref(`${r.en} rashi (${r.west})`)}
              className="kz-card kz-card-hover flex flex-col items-center p-4 text-center"
            >
              <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand-300 to-brand-500 text-3xl text-ink-900">
                {r.sym}
              </span>
              <span className="mt-2.5 text-base font-bold text-ink-900">{r.hi}</span>
              <span className="text-xs text-ink-500">
                {r.en} · {r.west}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="bg-brand-50 py-16">
        <div className="container-kz">
          <SectionTitle
            hindi="हर समस्या का समाधान"
            title="Astrology consultation for every problem"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Link key={s.title} href={bookHref(s.title)} className="kz-card kz-card-hover group">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-100 text-2xl transition group-hover:bg-brand-400">
                    {s.icon}
                  </span>
                  <div>
                    <h3 className="font-bold text-ink-900">{s.title}</h3>
                    <p className="text-xs font-semibold text-brand-600">{s.hi}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{s.desc}</p>
                <p className="mt-3 text-sm font-semibold text-ink-900">
                  Ask now <span className="text-brand-600">→</span>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="container-kz py-16">
        <SectionTitle
          hindi="कैसे बुक करें"
          title="Book your consultation in 1 minute"
          subtitle="No app download, no account. Just four simple steps."
        />
        <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-8 hidden h-0.5 border-t-2 border-dashed border-brand-400 lg:block" />
          {steps.map((s) => (
            <div key={s.n} className="relative text-center">
              <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-400 text-2xl shadow-md ring-8 ring-white">
                {s.icon}
                <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-ink-900 text-xs font-bold text-white">
                  {s.n}
                </span>
              </div>
              <h3 className="mt-4 font-bold text-ink-900">{s.title}</h3>
              <p className="mt-1.5 text-sm text-ink-600">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/book" className="kz-btn px-8 py-4 text-base">
            📹 Book Free Consultation Now
          </Link>
        </div>
      </section>

      {/* ================= WHY US (dark band) ================= */}
      <section className="bg-ink-900 py-16 text-white">
        <div className="container-kz">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-brand-400">क्यों चुनें Kalizubaan</p>
            <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl md:text-4xl">
              Why people trust Kalizubaan
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trustBadges.map((b) => (
              <div key={b.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-400 text-2xl">
                  {b.icon}
                </span>
                <h3 className="mt-4 font-bold">{b.title}</h3>
                <p className="mt-1 text-sm text-white/60">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS (only with real reviews) ================= */}
      {siteConfig.showTestimonials && (
        <section className="container-kz py-16">
          <SectionTitle hindi="लोगों के अनुभव" title="What our visitors say" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {testimonials.map((t) => (
              <figure key={t.name} className="kz-card">
                <div className="flex gap-0.5 text-brand-500">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <blockquote className="mt-3 text-ink-700">“{t.text}”</blockquote>
                <figcaption className="mt-4 text-sm font-bold text-ink-900">
                  {t.name} <span className="font-normal text-ink-500">· {t.city}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* ================= FAQ ================= */}
      <section className="container-kz py-16">
        <SectionTitle hindi="अक्सर पूछे जाने वाले सवाल" title="Frequently asked questions" />
        <div className="mt-10">
          <FaqAccordion items={faqs.slice(0, 6)} />
        </div>
        <p className="mt-6 text-center text-sm text-ink-600">
          More questions?{" "}
          <Link href="/faq" className="font-semibold text-ink-900 underline decoration-brand-400 decoration-2 underline-offset-4">
            Read all FAQs
          </Link>
        </p>
      </section>

      <CtaBand />
    </>
  );
}
