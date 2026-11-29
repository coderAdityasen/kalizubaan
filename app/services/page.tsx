import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { services, popularQuestions } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title: "Astrology Services — Marriage, Love, Career & Kundli",
  description:
    "Astrology consultation (first session free) for marriage, love problems, career and naukri, business, kundli reading, manglik dosh, sade sati and Vedic remedies.",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Astrology consultation for every problem"
        subtitle="हर समस्या का समाधान — talk to an experienced Vedic astrologer about any area of your life."
      />
      <section className="container-kz py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="kz-card kz-card-hover flex flex-col">
              <div className="flex items-center gap-3">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-3xl">{s.icon}</span>
                <div>
                  <h2 className="text-lg font-bold text-ink-900">{s.title}</h2>
                  <p className="text-sm font-semibold text-brand-600">{s.hi}</p>
                </div>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-600">{s.desc}</p>
              <Link href={`/book?topic=${encodeURIComponent(s.title)}`} className="kz-btn mt-5 w-full">
                Talk to Astrologer
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-gray-50 p-8 text-center">
          <h2 className="text-xl font-extrabold text-ink-900 sm:text-2xl">Popular questions people ask</h2>
          <div className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {popularQuestions.map((q) => (
              <Link key={q} href={`/book?topic=${encodeURIComponent(q)}`} className="kz-chip">
                {q}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
