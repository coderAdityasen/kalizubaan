type Faq = { readonly q: string; readonly a: string };

/** FAQPage structured data. Only pass the FAQs that are visibly rendered on the page. */
export function FaqJsonLd({ items }: { items: readonly Faq[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
