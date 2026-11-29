import type { Metadata } from "next";
import Link from "next/link";
import { GenieMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "This page could not be found. Go back to the Kalizubaan home page or book a free first astrology video session.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="container-kz flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <GenieMark size={96} className="animate-float" />
      <h1 className="mt-6 text-5xl font-extrabold text-ink-900">404</h1>
      <p className="mt-3 max-w-md text-ink-600">
        This page could not be found. Let&apos;s get you back on track.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="kz-btn-outline">← Back home</Link>
        <Link href="/book" className="kz-btn">Book Free Consultation</Link>
      </div>
    </section>
  );
}
