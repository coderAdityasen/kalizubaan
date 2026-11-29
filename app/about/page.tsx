import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { AstrologerCard } from "@/components/AstrologerCard";
import { siteConfig } from "@/lib/site";
import { trustBadges } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About Us — Talk to a Real Vedic Astrologer",
  description:
    "Kalizubaan connects you with an experienced Vedic astrologer over a private video call. Honest guidance on marriage, career, love and life. First session free.",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Honest astrology guidance for every Indian family"
        subtitle="सच्चा मार्गदर्शन, सीधी बात"
      />
      <section className="container-kz py-14">
        <div className="grid items-start gap-10 md:grid-cols-5">
          <div className="space-y-4 text-ink-700 md:col-span-3">
            <p className="text-lg font-medium leading-relaxed text-ink-900">
              {siteConfig.name} was started with one simple belief — everyone
              deserves honest, caring guidance from a real astrologer.
            </p>
            <p className="leading-relaxed">
              Many people today get confused by chatbots, long forms and unclear
              pricing. We keep it simple: you talk{" "}
              <strong>face-to-face on a video call</strong> with an experienced
              Vedic astrologer. No sign-up, no app, no catch.
            </p>
            <p className="leading-relaxed">
              Whether it is a delay in shaadi, problems in love, career and
              naukri worries, business growth, manglik dosh or sade sati — our
              astrologer studies your janam kundli and gives clear, practical
              upay you can follow.
            </p>
            <p className="leading-relaxed">
              We listen without judgement and never use fear to sell anything.
              Your trust matters more to us than anything else.
            </p>
          </div>
          <div className="md:col-span-2">
            <AstrologerCard />
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustBadges.map((b) => (
            <div key={b.title} className="kz-card text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-100 text-2xl">{b.icon}</span>
              <h3 className="mt-3 font-bold text-ink-900">{b.title}</h3>
              <p className="mt-1 text-sm text-ink-600">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
