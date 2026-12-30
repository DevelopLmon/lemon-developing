import NextAuth from "next-auth";
import { siteUrl } from "@/lib/studio";
import { authConfig } from "@/lib/auth.config";
import { NextResponse } from "next/server";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { pathname } = req.nextUrl;
  // Auth.js may already have replaced the URL origin. Check the original Host
  // header and redirect only page visits, never form submissions or API calls.
  const legacyHost = req.headers.get("host")?.split(":")[0].toLowerCase() === "lemon-developing.vercel.app";
  const adminLogin = pathname === "/login" && req.nextUrl.searchParams.get("type") !== "portal";
  if (process.env.VERCEL_ENV === "production" && legacyHost &&
      (req.method === "GET" || req.method === "HEAD") &&
      (adminLogin || pathname === "/admin" || pathname.startsWith("/admin/"))) {
    const target = new URL(siteUrl);
    target.pathname = pathname;
    if (adminLogin) target.searchParams.set("type", "admin");
    if (req.nextUrl.searchParams.get("next") === "anfragen") target.searchParams.set("next", "anfragen");
    return NextResponse.redirect(target);
  }

  const session = req.auth;
  // Auth.js can rewrite req.url when there is a deployment URL in its environment.
  const base = process.env.VERCEL_ENV === "production" ? siteUrl : req.url;
  const go = (path: string) => NextResponse.redirect(new URL(path, base));
  const adminTarget = pathname === "/admin/anfragen" || req.nextUrl.searchParams.get("next") === "anfragen"
    ? "/admin/anfragen" : "/admin";

  if (pathname.startsWith("/admin")) {
    if (!session) return go(adminTarget === "/admin/anfragen" ? "/login?type=admin&next=anfragen" : "/login?type=admin");
    if ((session.user as { role?: string }).role !== "ADMIN") {
      return go("/portal");
    }
  }

  if (pathname.startsWith("/portal")) {
    if (!session) return go("/login?type=portal");
  }

  if (pathname === "/login" && session) {
    const role = (session.user as { role?: string }).role;
    const type = req.nextUrl.searchParams.get("type");
    if (type === "portal" && role !== "ADMIN") {
      return go("/portal");
    }
    if (!type || type === "admin") {
      return go(role === "ADMIN" ? adminTarget : "/portal");
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/portal/:path*", "/login"],
};
