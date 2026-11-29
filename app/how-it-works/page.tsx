import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { steps } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  path: "/how-it-works",
  title: "How It Works — Book an Astrologer in 4 Easy Steps",
  description:
    "Book your free first astrology video session in under a minute: choose a time, share your name and WhatsApp number, get confirmation, and talk to the astrologer.",
});

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="How It Works"
        title="Talk to an astrologer in 4 easy steps"
        subtitle="No app, no account, no payment to book. कुछ ही मिनटों में बुकिंग करें।"
      />
      <section className="container-kz py-14">
        <ol className="relative ml-5 max-w-3xl space-y-6 border-l-2 border-dashed border-brand-400 pl-8 sm:mx-auto sm:pl-10">
          {steps.map((step) => (
            <li key={step.n} className="relative">
              <span className="absolute -left-[3.05rem] top-4 grid h-10 w-10 place-items-center rounded-full bg-brand-400 font-extrabold text-ink-900 shadow ring-4 ring-white sm:-left-[3.55rem]">
                {step.n}
              </span>
              <div className="kz-card flex gap-4">
                <span className="text-3xl">{step.icon}</span>
                <div>
                  <h2 className="text-lg font-bold text-ink-900">{step.title}</h2>
                  <p className="mt-1 text-ink-600">{step.desc}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl bg-brand-50 p-6 text-center ring-1 ring-brand-200">
          <p className="font-semibold text-ink-900">
            💡 Tip: Keep your date, time and place of birth ready for an accurate kundli reading.
          </p>
          <Link href="/book" className="kz-btn-dark mt-5">
            📹 Book Free Consultation
          </Link>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
