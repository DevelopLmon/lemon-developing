import { prisma } from "@/lib/prisma";
import type { InquiryFields } from "@/lib/inquiry";

// This module must only be imported by server routes and server components.
const testSender = "onboarding@resend.dev";
const mailbox = /^[a-z0-9_+.'%-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;

function settings() {
  const to = process.env.CONTACT_TO_EMAIL?.trim() || "";
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "";
  const key = process.env.RESEND_API_KEY?.trim() || "";
  const preview = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1";
  const sender = from || (preview ? testSender : "");
  const ready = Boolean(key && mailbox.test(to) && mailbox.test(sender) &&
    (preview || !sender.toLowerCase().endsWith("@resend.dev")));
  return { to, sender, key, ready, preview, legacy: !from && !to };
}

export function officeMailStatus() {
  const { ready, preview } = settings();
  if (!ready) return "inactive";
  return preview ? "test" : "active";
}

// One atomic daily allowance across server instances. A failed send still counts.
// No lead data is copied into the counter. Admin tests have a separate allowance.
async function reserve(test: boolean) {
  const day = new Date().toISOString().slice(0, 10);
  const slot = test ? 1 : 0;
  const limit = test ? 3 : 25;
  await prisma.$executeRaw`CREATE TABLE IF NOT EXISTS "OfficeMailQuota"
    ("slot" INTEGER PRIMARY KEY, "day" TEXT NOT NULL, "used" INTEGER NOT NULL)`;
  const changed = await prisma.$executeRaw`INSERT INTO "OfficeMailQuota" ("slot","day","used")
    VALUES (${slot}, ${day}, 1) ON CONFLICT("slot") DO UPDATE SET
    "used" = CASE WHEN "day" = excluded."day" THEN "used"+1 ELSE 1 END,
    "day" = excluded."day"
    WHERE "day" < excluded."day" OR ("day" = excluded."day" AND "used" < ${limit})`;
  return changed === 1;
}

const example: InquiryFields = {
  name: "Erika Beispiel", email: "erika@example.invalid", phone: "000 000000",
  company: "Musterbetrieb",
  message: "Paket Starter · KI-Chatbot · Monatliche Betreuung\n\nRückruf gewünscht · Mittwoch ab 14 Uhr\nAnliegen · Neue Website mit Chatbot",
};

function officeText(fields: InquiryFields, id: string, test: boolean) {
  return [
    test ? "TEST – Alle Angaben sind erfunden. Bitte niemanden kontaktieren." : "Neue Projektanfrage bei CoreSites Studio",
    "",
    "Name: " + fields.name,
    "Betrieb: " + (fields.company || "–"),
    "Telefon: " + (fields.phone || "–"),
    "E-Mail: " + fields.email,
    "",
    "Angaben aus dem Kontaktformular",
    fields.message || "Keine weiteren Angaben",
    "",
    test ? "Versandtest ohne Eintrag in der Kundenliste." : "Anfrage-ID: " + id,
  ].join("\n");
}

// Only a saved inquiry may supply contact data. The admin test accepts no input.
async function deliver(lead?: { id: string; fields: InquiryFields }) {
  const { to, sender, key, ready, preview, legacy } = settings();
  if (lead && preview) return "blocked";
  if (lead && legacy) return "legacy";
  if (!ready) return "inactive";
  const test = !lead;
  const fields = lead?.fields ?? example;
  try {
    if (!await reserve(test)) return "limit";
    const id = lead?.id ?? crypto.randomUUID();
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(5000),
      headers: {
        Authorization: "Bearer " + key, "Content-Type": "application/json",
        "Idempotency-Key": (test ? "office-test/" : "inquiry/") + id,
      },
      body: JSON.stringify({
        from: sender, to: [to],
        subject: test ? "[TEST] CoreSites Studio – Rückrufanfrage" : "CoreSites Studio – neue Projektanfrage",
        ...(!test && mailbox.test(fields.email) ? { reply_to: fields.email } : {}),
        text: officeText(fields, id, test),
      }),
    });
    if (response.ok && typeof (await response.json())?.id === "string") return "accepted";
  } catch {
    // Never log addresses, provider responses, tokens or message bodies.
  }
  return "unconfirmed";
}

export function notifyOffice(id: string, fields: InquiryFields) {
  return deliver({ id, fields });
}

export function testOfficeMail() {
  return deliver();
}
