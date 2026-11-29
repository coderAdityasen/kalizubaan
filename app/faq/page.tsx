import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { faqs } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  path: "/faq",
  title: "FAQ — First Session Free, Booking & Privacy",
  description:
    "Answers to common questions about Kalizubaan's astrology video consultation: is the first session free, how to book, language, privacy and the video call.",
});

export default function FaqPage() {
  return (
    <>
      <FaqJsonLd items={faqs} />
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
