import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Us — Book or Ask a Question",
  description:
    "Contact Kalizubaan to book your free first astrology video session, chat on WhatsApp, or email us for business queries.",
});

export default function ContactPage() {
  const waHref = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        "Namaste Kalizubaan, I'd like to know more about the free first astrology consultation.",
      )}`
    : `mailto:${siteConfig.author.email}`;

  const cards = [
    {
      icon: "📹",
      title: "Book a consultation",
      desc: "The quickest way to talk to our astrologer.",
      cta: <Link href="/book" className="kz-btn mt-5 w-full">Book Free First Session</Link>,
    },
    {
      icon: "💬",
      title: "WhatsApp us",
      desc: "Questions about booking or your consultation.",
      cta: (
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="kz-btn-green mt-5 w-full">
          Chat on WhatsApp
        </a>
      ),
    },
    {
      icon: "✉️",
      title: "Business queries",
      desc: "Partnerships and general enquiries.",
      cta: (
        <a href={`mailto:${siteConfig.author.email}`} className="kz-btn-outline mt-5 w-full break-all text-xs sm:text-sm">
          {siteConfig.author.email}
        </a>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We're here to help"
        subtitle="हमसे संपर्क करें — book a consultation or reach out to us anytime."
      />
      <section className="container-kz py-14">
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <div key={c.title} className="kz-card flex flex-col text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border-2 border-brand-400 bg-brand-50 text-3xl">
                {c.icon}
              </span>
              <h2 className="mt-4 text-lg font-bold text-ink-900">{c.title}</h2>
              <p className="mt-1 flex-1 text-sm text-ink-600">{c.desc}</p>
              {c.cta}
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-xl text-center text-sm text-ink-500">
          {siteConfig.name} is designed &amp; developed by{" "}
          <span className="font-semibold text-ink-800">{siteConfig.author.name}</span>.
        </p>
      </section>
    </>
  );
}
