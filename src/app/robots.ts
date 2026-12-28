import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/studio";

export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1") return { rules:{userAgent:"*", disallow:"/"} };
  return {
    rules: { userAgent:"*", allow:"/", disallow:["/admin","/portal","/login","/vorschau","/api/","/finn/demo.html"] },
    sitemap: siteUrl + "/sitemap.xml",
  };
}
