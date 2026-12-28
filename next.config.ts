import type { NextConfig } from "next";

// Preview deployments keep contact submissions and paid AI disabled.
// Outside Vercel, local tests also default to preview unless explicitly opted out.
const preview = process.env.VERCEL_ENV === "preview" ||
  process.env.VERCEL_GIT_COMMIT_REF?.startsWith("test/") ||
  process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1" ||
  (process.env.VERCEL_ENV !== "production" && process.env.NEXT_PUBLIC_STUDIO_PREVIEW !== "0");

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_STUDIO_PREVIEW: preview ? "1" : "0" },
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
