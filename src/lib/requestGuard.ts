import { createHmac } from "node:crypto";
import { prisma } from "@/lib/prisma";

export function sameSite(req: Request) {
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return false;
  const url = new URL(req.url);
  const host = req.headers.get("host") || url.host;
  const scheme = req.headers.get("x-forwarded-proto")?.split(",")[0].trim() || url.protocol.slice(0, -1);
  return req.headers.get("origin") === scheme + "://" + host;
}

// Bound streamed bodies as well as requests with Content-Length.
export async function readPost(req: Request, limit: number) {
  if (!sameSite(req)) return { status: 403 };
  if (req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") return { status: 415 };
  if (!req.body || Number(req.headers.get("content-length")) > limit) return { status: 413 };
  try {
    const reader = req.body.getReader();
    const decoder = new TextDecoder("utf-8", { fatal:true });
    let raw = "", size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) { await reader.cancel(); return { status: 413 }; }
      raw += decoder.decode(value, { stream:true });
    }
    const input: unknown = JSON.parse(raw + decoder.decode());
    if (!input || typeof input !== "object" || Array.isArray(input)) return { status: 400 };
    return { status: 200, input: input as Record<string, unknown> };
  } catch { return { status: 400 }; }
}

export function clientKey(req: Request) {
  // Trust only the proxy supplied by the deployment platform.
  return process.env.VERCEL === "1"
    ? req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "shared"
    : "shared";
}

// Use one atomic upsert per identifier. Expired entries are cleared on next use.
export async function allow(scope: string, value: string, seconds: number, limit: number) {
  const secret = process.env.RATE_LIMIT_SECRET || process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  const key = secret ? createHmac("sha256", secret).update(scope + ":" + value.toLowerCase()).digest("hex") : scope + "-shared";
  const now = Math.floor(Date.now() / 1000);
  await prisma.$executeRaw`CREATE TABLE IF NOT EXISTS "StudioQuota"
    ("key" TEXT PRIMARY KEY, "expires" INTEGER NOT NULL, "used" INTEGER NOT NULL)`;
  await prisma.$executeRaw`DELETE FROM "StudioQuota" WHERE "expires" <= ${now}`;
  return (await prisma.$executeRaw`INSERT INTO "StudioQuota" ("key","expires","used")
    VALUES (${key}, ${now + seconds}, 1) ON CONFLICT("key") DO UPDATE SET "used"="used"+1
    WHERE "used" < ${limit}`) === 1;
}
