import type { Metadata } from "next";
import { siteUrl, studio } from "./studio";

export function legalMetadata(path: "/impressum" | "/datenschutz", title: string, description: string): Metadata {
  const url = siteUrl + path;
  const shareTitle = title + " | " + studio.name;
  return {
    title, description,
    robots: { index: false },
    alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "de_DE", siteName: studio.name,
      url, title: shareTitle, description,
      images: [{ url: siteUrl + "/opengraph-image", width: 1200, height: 630, alt: studio.name + " in Zeven" }],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [siteUrl + "/opengraph-image"] },
  };
}
