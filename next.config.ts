import type { NextConfig } from "next";
import { siteUrl } from "./src/lib/studio";

// Preview deployments keep contact submissions and paid AI disabled.
// Outside Vercel, local tests also default to preview unless explicitly opted out.
const preview = process.env.VERCEL_ENV === "preview" ||
  process.env.VERCEL_GIT_COMMIT_REF?.startsWith("test/") ||
  process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1" ||
  (process.env.VERCEL_ENV !== "production" && process.env.NEXT_PUBLIC_STUDIO_PREVIEW !== "0");

// Only this Vercel-authenticated preview may use the separate public template ID.
// Never expose credentials here. The other preview builds stay offline.
const mailTest = process.env.VERCEL_ENV === "preview" &&
  process.env.VERCEL_GIT_COMMIT_REF === "test/coresites-finn-v3";
const nextConfig: NextConfig = {
  env: {
    // Public origin only. Never bundle any secrets. Keep local and preview origins separate.
    ...(process.env.VERCEL_ENV === "production" && !preview
      ? { AUTH_URL: siteUrl, NEXTAUTH_URL: siteUrl } : {}),
    NEXT_PUBLIC_STUDIO_PREVIEW: preview ? "1" : "0",
    NEXT_PUBLIC_STUDIO_TEST_TEMPLATE: mailTest ? process.env.EMAILJS_PREVIEW_TEMPLATE_ID?.trim() || "" : "",
  },
  async headers() {
    const noindex = { key:"X-Robots-Tag", value:"noindex, nofollow" };
    return [
      {source:"/:path*",headers:[
        {key:"X-Content-Type-Options", value:"nosniff"},
        {key:"Referrer-Policy", value:"strict-origin-when-cross-origin"},
        {key:"Permissions-Policy", value:"camera=(), microphone=(), geolocation=()"},
        ...(preview ? [noindex] : []),
      ]},
      ...["admin","portal","api","login","vorschau","finn"].map(route => ({
        source:"/"+route+"/:path*",headers:[noindex],
      })),
      ...["admin","portal","login","api"].map(route => ({
        source:"/"+route+"/:path*",
        headers:[
          { key:"Content-Security-Policy", value:"frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
          { key:"X-Frame-Options", value:"DENY" },
          { key:"Cache-Control", value:"private, no-store" },
        ],
      })),
    ];
  },
  async rewrites() {
    // The exported static demo and a Next.js preview share the same legal links.
    return preview ? [
      { source: "/impressum.html", destination: "/impressum" },
      { source: "/datenschutz.html", destination: "/datenschutz" },
    ] : [];
  },
  images: {
    remotePatterns: [],
  },
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
  compress: true,
  poweredByHeader: false,
};

export default nextConfig;
