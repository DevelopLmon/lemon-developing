import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  return process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1" ? [] : [{url:siteUrl + "/",priority:1}];
}
