import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/disclaimer",
  title: "Disclaimer",
  description:
    "Important disclaimer regarding the astrology guidance provided by Kalizubaan.",
});

export default function DisclaimerPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Disclaimer" />
      <article className="container-kz legal max-w-3xl py-12">
        <p className="text-sm text-slate-500">Last updated: 27 November 2026</p>
        <p>
          The astrology consultations and content offered by {siteConfig.name}{" "}
          are provided for <strong>guidance, reflection and entertainment
          purposes only</strong>.
        </p>
        <h2>Not professional advice</h2>
        <p>
          Nothing shared during a session or on this website should be taken as
          professional medical, psychological, legal or financial advice. For
          any such matters, please consult an appropriately qualified
          professional. Never disregard or delay seeking professional advice
          because of something discussed in an astrology session.
        </p>
        <h2>No guaranteed outcomes</h2>
        <p>
          Astrology is an interpretive practice. We do not guarantee the
          accuracy of any reading or any specific result, outcome or prediction.
          Any action you take based on a consultation is your own
          responsibility and at your own discretion.
        </p>
        <h2>Your decisions are your own</h2>
        <p>
          {siteConfig.name}, its astrologers and its creators accept no liability
          for any decision made or action taken based on guidance received. You
          remain fully responsible for your own choices.
        </p>
        <p>
          By using this service, you acknowledge and accept this disclaimer. If
          you have any questions, contact{" "}
          <a href={`mailto:${siteConfig.author.email}`}>
            {siteConfig.author.email}
          </a>
          .
        </p>
      </article>
    </>
  );
}
