import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { OG_ALT, OG_SIZE } from "@/lib/og-image";

type PageSeo = {
  /** Route path, e.g. "/about". Used for canonical + og:url. */
  path: string;
  title: string;
  description: string;
  /** Use the title exactly as given (skip the "· Kalizubaan" template). */
  absoluteTitle?: boolean;
  noindex?: boolean;
};

/**
 * Builds consistent per-page metadata: unique title/description, a self-referencing
 * canonical, and matching Open Graph / Twitter tags (images come from the
 * app/opengraph-image + app/twitter-image file conventions).
 */
export function pageMetadata({
  path,
  title,
  description,
  absoluteTitle,
  noindex,
}: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: path,
      title: fullTitle,
      description,
      // Nested routes don't inherit the root file-convention image once
      // openGraph is overridden, so reference it explicitly.
      images: [{ url: "/opengraph-image", ...OG_SIZE, alt: OG_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: "/twitter-image", ...OG_SIZE, alt: OG_ALT }],
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
