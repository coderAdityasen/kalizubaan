import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/terms",
  title: "Terms & Conditions",
  description:
    "The terms governing your use of Kalizubaan's astrology video consultation service, including the free first session.",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms & Conditions" />
      <article className="container-kz legal max-w-3xl py-12">
        <p className="text-sm text-slate-500">Last updated: 27 November 2026</p>
        <p>
          Welcome to {siteConfig.name}. By accessing this website and booking a
          session, you agree to these Terms &amp; Conditions. Please read them
          carefully.
        </p>

        <h2>1. The service</h2>
        <p>
          {siteConfig.name} connects visitors with a real astrologer for a live
          video consultation. Each user is entitled to one free session of up to{" "}
          {siteConfig.freeSessionMinutes} minutes. Any sessions beyond this are
          optional and may be chargeable, entirely at your discretion.
        </p>

        <h2>2. Bookings</h2>
        <ul>
          <li>
            Bookings are made by selecting an available time slot and providing
            your name and WhatsApp number. No account is required.
          </li>
          <li>
            Slots are offered on a first-come, first-served basis and are subject
            to availability and confirmation.
          </li>
          <li>
            We will confirm your booking and share the video-call link via
            WhatsApp. Please ensure the number you provide is correct and
            reachable.
          </li>
          <li>
            If you cannot attend, please let us know so your slot can be offered
            to someone else.
          </li>
        </ul>

        <h2>3. For guidance only</h2>
        <p>
          Astrology consultations provided through {siteConfig.name} are for
          guidance, reflection and entertainment purposes only. They are{" "}
          <strong>
            not a substitute for professional medical, legal, financial or
            psychological advice
          </strong>
          . Please consult a qualified professional for such matters. See our{" "}
          <a href="/disclaimer">Disclaimer</a> for more.
        </p>

        <h2>4. Your conduct</h2>
        <p>
          You agree to treat the astrologer with respect and to use the service
          lawfully. We reserve the right to end a session or decline service in
          cases of abusive, threatening or inappropriate behaviour.
        </p>

        <h2>5. No guarantees</h2>
        <p>
          While we strive to provide thoughtful and sincere guidance, we make no
          guarantees about specific outcomes, predictions or results. Any
          decisions you make based on a consultation are your own
          responsibility.
        </p>

        <h2>6. Availability</h2>
        <p>
          We aim to keep the service available but do not guarantee
          uninterrupted access. Slots, features and this offer may change or be
          withdrawn at any time.
        </p>

        <h2>7. Intellectual property</h2>
        <p>
          All content, branding and design on this website are the property of{" "}
          {siteConfig.name} and may not be copied or reused without permission.
        </p>

        <h2>8. Contact</h2>
        <p>
          Questions about these terms? Email{" "}
          <a href={`mailto:${siteConfig.author.email}`}>
            {siteConfig.author.email}
          </a>
          .
        </p>
      </article>
    </>
  );
}
