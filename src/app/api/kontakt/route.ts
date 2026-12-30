import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { allow, clientKey, readPost } from "@/lib/requestGuard";
import { notifyOffice, sendReceipt } from "@/lib/officeMail";
import { getPrices } from "@/lib/studioPrices";
import { officeEstimate, validSelection } from "@/lib/offers";
import { readInquiry } from "@/lib/inquiry";

export async function POST(req: Request) {
  if (process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1") {
    return NextResponse.json({ error: "Nur Vorschau." }, { status: 403 });
  }
  const { status, input } = await readPost(req, 32768);
  if (!input) return NextResponse.json({ error: "Ungültige Anfrage." }, { status });
  const fields = input.website_url ? null : readInquiry(input);
  const selection = input.selection;
  if (!fields || (selection !== undefined && !validSelection(selection))) {
    return NextResponse.json({ error: "Bitte prüfe deine Angaben." }, { status: 400 });
  }
  const { name, email, phone, company, message } = fields;
  let inquiry;
  try {
    if (!await allow("form", clientKey(req), 600, 12) || !await allow("mail", fields.email, 600, 6)) {
      return NextResponse.json({ error: "Bitte warte einige Minuten vor der nächsten Anfrage." }, { status:429 });
    }
    inquiry = await prisma.inquiry.create({
      data: { name, email, phone: phone || null, company: company || null, message: message || null },
    });
  } catch {
    return NextResponse.json({ error: "Deine Anfrage konnte nicht gespeichert werden. Bitte versuche es später erneut." }, { status: 500 });
  }

  // The receipt confirms storage, independently of notification delivery.
  // Never take a price from a visitor. Recalculate from the same catalogue as Finn.
  const estimate = selection ? officeEstimate(await getPrices(), selection) : "";
  const notice = estimate ? { ...fields, message: [fields.message, estimate].filter(Boolean).join("\n\n") } : fields;
  const delivery = await notifyOffice(inquiry.id, notice).catch(() => "unconfirmed");
  if (delivery !== "accepted" && delivery !== "legacy") {
    console.warn("Bürobenachrichtigung nicht bestätigt", delivery);
  }
  if (delivery === "accepted") {
    const receipt = await sendReceipt(inquiry.id, email).catch(() => "unconfirmed");
    if (receipt === "unconfirmed") console.warn("Eingangsbestätigung nicht bestätigt");
  }
  return NextResponse.json({ ok: true, id: inquiry.id, legacyEmail: delivery === "legacy" });
}
