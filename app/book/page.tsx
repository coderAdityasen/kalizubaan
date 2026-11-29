import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BookingFlow } from "@/components/BookingFlow";
import { getAvailableSlots } from "@/lib/slots-server";

export const metadata: Metadata = pageMetadata({
  path: "/book",
  title: "Book Astrologer Video Call — First Session Free",
  description:
    "Book your free first video consultation (up to 15 minutes) with an experienced Vedic astrologer. Ask about marriage, love, career, kundli and more. No sign-up — just your name and WhatsApp number.",
});

// Served instantly from cache; rebuilt every 30s and immediately whenever a
// booking is made or the admin changes slots (see lib/revalidate.ts).
export const revalidate = 30;

export default async function BookPage() {
  const slots = await getAvailableSlots();

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-300 to-brand-400">
        <div className="kz-dots absolute inset-0" />
        <div className="container-kz relative py-10 text-center md:py-12">
          <h1 className="text-3xl font-extrabold text-ink-900 sm:text-4xl">
            Book Your Free Astrology Consultation
          </h1>
          <p lang="hi" className="mt-2 text-lg font-semibold text-ink-800">
            ज्योतिषी से वीडियो कॉल पर बात करें — पहला सेशन मुफ़्त
          </p>
        </div>
      </section>
      <section className="container-kz pb-8 pt-10">
        <BookingFlow initialSlots={slots} />
      </section>
    </>
  );
}
