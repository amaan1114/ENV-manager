import type { Metadata } from "next";

// The public address, used in canonical links, the sitemap and share cards.
export const siteUrl = "https://keynest.devclubxnst.com";
export const siteName = "Keynest";

// Title, description, canonical link and share card for one public page.
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "Keynest: a secrets manager for Node.js developers",
  };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
