import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ — Free Astrology Consultation on Video Call",
  description:
    "Answers to common questions about Kalizubaan's free astrology video consultation: is it free, how to book, language, privacy and the video call.",
  alternates: { canonical: "/faq" },
};

function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export default function FaqPage() {
  return (
    <>
      <FaqJsonLd />
      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        subtitle="अक्सर पूछे जाने वाले सवाल — everything you need to know before booking."
      />
      <section className="container-kz py-14">
        <FaqAccordion items={faqs} />
      </section>
      <CtaBand />
    </>
  );
}
