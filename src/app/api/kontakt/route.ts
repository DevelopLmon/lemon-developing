import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { readInquiry } from "@/lib/inquiry";

export async function POST(req: Request) {
  if (process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1") {
    return NextResponse.json({ error: "Nur Vorschau." }, { status: 403 });
  }
  const fields = readInquiry(await req.json().catch(() => null));
  if (!fields) {
    return NextResponse.json({ error: "Bitte prüfe deine Angaben." }, { status: 400 });
  }
  const { name, email, phone, company, message } = fields;
  try {
    const inquiry = await prisma.inquiry.create({
      data: { name, email, phone: phone || null, company: company || null, message: message || null },
    });
    return NextResponse.json({ ok: true, id: inquiry.id });
  } catch {
    return NextResponse.json({ error: "Serverfehler." }, { status: 500 });
  }
}
