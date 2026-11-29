import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/privacy-policy",
  title: "Privacy Policy",
  description:
    "How Kalizubaan collects, uses and protects your information when you book an astrology consultation.",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <article className="container-kz legal max-w-3xl py-12">
        <p className="text-sm text-slate-500">Last updated: 27 November 2026</p>
        <p>
          At {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
          &ldquo;our&rdquo;), your privacy and trust matter deeply to us. This
          Privacy Policy explains what information we collect when you book a
          free astrology consultation, how we use it, and the terms of our free
          session offer.
        </p>

        <h2>The free session offer</h2>
        <p>
          <strong>
            Each user is entitled to one (1) free astrology consultation of up
            to {siteConfig.freeSessionMinutes} minutes
          </strong>
          , conducted live over a video call with a real astrologer. This free
          session is provided at no cost and requires no payment details.
        </p>
        <p>
          After this one free {siteConfig.freeSessionMinutes}-minute session, any
          further consultations or extended sessions may be offered as a{" "}
          <strong>paid service</strong>. Continuing with a paid consultation is
          entirely <strong>optional and at your sole discretion</strong> — you
          are under no obligation to continue with us, and you are free to decide
          whether our guidance is right for you. Pricing for optional paid
          sessions, where applicable, will be communicated to you clearly and
          transparently before any charge.
        </p>

        <h2>Information we collect</h2>
        <p>
          To schedule and conduct your session, we collect only what is
          necessary:
        </p>
        <ul>
          <li>
            <strong>Your name</strong> — so the astrologer can address you
            personally.
          </li>
          <li>
            <strong>Your WhatsApp / phone number</strong> — to confirm your
            booking and send your video-call link.
          </li>
          <li>
            <strong>Your concern or question</strong> (optional) — so your
            session can be focused and helpful.
          </li>
          <li>
            <strong>Booking details</strong> — the time slot you select and the
            status of your session.
          </li>
        </ul>
        <p>
          We do <strong>not</strong> require you to create an account, and we do{" "}
          <strong>not</strong> collect payment information for the free session.
        </p>

        <h2>How we use your information</h2>
        <ul>
          <li>To schedule, confirm and conduct your astrology session.</li>
          <li>
            To contact you on WhatsApp regarding your booking, reminders and the
            video-call link.
          </li>
          <li>
            To improve our service and, only if you consent, to share optional
            offers or updates.
          </li>
        </ul>

        <h2>WhatsApp communication</h2>
        <p>
          By providing your WhatsApp number and booking a session, you consent to
          us contacting you on that number regarding your consultation. You can
          ask us to stop messaging you at any time by replying to any message.
        </p>

        <h2>How we protect and share your data</h2>
        <p>
          We treat your information as confidential. We do{" "}
          <strong>not sell, rent or trade</strong> your personal information to
          third parties. Your data may be processed using trusted
          infrastructure providers solely to operate this service, and is
          retained only for as long as necessary to provide and improve the
          service or as required by law.
        </p>

        <h2>Your rights</h2>
        <p>
          You may request access to, correction of, or deletion of your personal
          information at any time by emailing us at{" "}
          <a href={`mailto:${siteConfig.author.email}`}>
            {siteConfig.author.email}
          </a>
          .
        </p>

        <h2>Children</h2>
        <p>
          Our service is intended for users aged 18 and above. We do not
          knowingly collect information from children.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. The latest version
          will always be available on this page.
        </p>

        <h2>Contact</h2>
        <p>
          For any privacy-related questions, please contact{" "}
          <a href={`mailto:${siteConfig.author.email}`}>
            {siteConfig.author.email}
          </a>
          .
        </p>
      </article>
    </>
  );
}
