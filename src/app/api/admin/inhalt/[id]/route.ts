import { portraitKey } from "@/lib/studioPortrait";
import { parsePrice } from "@/lib/offers";
import { readPost } from "@/lib/requestGuard";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function requireAdmin() {
  const session = await auth();
  return session && (session.user as { role?: string }).role === "ADMIN" ? session : null;
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!await requireAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  if (process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1") return NextResponse.json({error:"Vorschau"},{status:403});
  const { input, status } = await readPost(req, 32768);
  if (!input) return NextResponse.json({ error:"Ungültige Eingabe." },{status});
  const value = input.value;
  if (typeof value !== "string" || value.length > 8000) return NextResponse.json({error:"Eingabe prüfen."},{status:400});
  const current = await prisma.siteContent.findUnique({where:{ id },select:{key:true}});
  if (!current || current.key === portraitKey) return NextResponse.json({error:"Eintrag fehlt."},{status:404});
  if (current.key.startsWith("pricing_") && !parsePrice(value, 0))
    return NextResponse.json({error:"Bitte gib einen positiven Eurobetrag ein, zum Beispiel 499,50."},{status:400});
  const content = await prisma.siteContent.update({ where: { id }, data: { value } });
  if (content.key.startsWith("pricing_")) revalidatePath("/");
  return NextResponse.json(content);
}
