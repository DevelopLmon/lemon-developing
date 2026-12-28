import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isStage } from "@/lib/inbox";

type Context = { params: Promise<{ id: string }> };
const fail = (status: number) => NextResponse.json({ ok: false }, { status });

async function change(req: Request, { params }: Context, remove: boolean) {
  if (process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1") return fail(403);
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") return fail(401);
  // Next can normalize the internal URL (for example 127.0.0.1 to localhost).
  // Compare the browser origin with the public host that received this request.
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return fail(403);
  const origin = req.headers.get("origin");
  const url = new URL(req.url);
  const host = req.headers.get("host") || url.host;
  const scheme = req.headers.get("x-forwarded-proto")?.split(",")[0].trim() || url.protocol.slice(0, -1);
  if (origin && origin !== scheme + "://" + host) return fail(403);
  const { id } = await params;
  if (!id) return fail(400);
  const status = remove ? null : (await req.json().catch(() => null))?.status;
  try {
    let result;
    if (remove) {
      result = await prisma.inquiry.deleteMany({ where: { id } });
    } else {
      if (!isStage(status)) return fail(400);
      result = await prisma.inquiry.updateMany({ where: { id }, data: { status } });
    }
    return result.count === 1 ? NextResponse.json({ ok: true }) : fail(404);
  } catch {
    return fail(500);
  }
}

export function PATCH(req: Request, context: Context) {
  return change(req, context, false);
}

export function DELETE(req: Request, context: Context) {
  return change(req, context, true);
}
