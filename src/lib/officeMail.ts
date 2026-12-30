import { allow } from "@/lib/requestGuard";
import { mailDesign, subjects } from "@/lib/mailDesign";
import { studio } from "@/lib/studio";
import { prisma } from "@/lib/prisma";
import { emailJsConfig, emailJsParams } from "@/lib/emailJs";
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
  // Explicit Resend settings take precedence. Never switch providers on error.
  if (from || to) {
    if (!key || !mailbox.test(to) || !mailbox.test(sender) ||
        (!preview && sender.toLowerCase().endsWith("@resend.dev"))) return null;
    return { kind: "resend" as const, to, sender, key };
  }
  const emailJs = emailJsConfig();
  if (!emailJs) return null;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY?.trim();
  if (privateKey) return { kind: "emailjs" as const, ...emailJs, privateKey };
  return { kind: "browser" as const };
}

export function officeMailStatus() {
  return settings()?.kind ?? "inactive";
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
  name: "[TEST] Erika Beispiel", email: "erika@example.invalid", phone: "000 000000",
  company: "Musterbetrieb",
  message: "[TEST] CoreSites Studio – alle Angaben sind erfunden. Bitte niemanden kontaktieren.\n\nPaket Starter · Finn · Monatliche Betreuung\n\nRückruf gewünscht · Mittwoch ab 14 Uhr\nAnliegen · Neue Website mit Chatbot",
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
  if (lead && process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1") return "blocked";
  const config = settings();
  if (!config) return "inactive";
  if (lead && config.kind === "browser") return "legacy";
  const test = !lead;
  const fields = lead?.fields ?? example;
  try {
    if (!await reserve(test)) return "limit";
    if (config.kind === "browser") return "browser";
    if (config.kind === "emailjs") {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(5000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: config.service, template_id: config.template, user_id: config.publicKey,
          accessToken: config.privateKey, template_params: emailJsParams(fields),
        }),
      });
      return response.status === 200 && (await response.text()).trim() === "OK" ? "accepted" : "unconfirmed";
    }
    const { to, sender, key } = config;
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

export async function testOfficeMail() {
  const result = await deliver();
  return result === "browser" ? { browserExample: example } : result;
}

// Explicit server-only opt-in. Never echo user-provided content into an auto-reply.
export async function sendReceipt(id: string, address: string) {
  if (process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1" || process.env.CONTACT_RECEIPTS_ENABLED !== "1") return "off";
  const config = settings();
  if (!config || config.kind === "browser") return "unconfirmed";
  const to = address.trim().toLowerCase();
  if (!mailbox.test(to) || to === studio.email || (config.kind === "resend" &&
      [config.to.toLowerCase(), config.sender.toLowerCase()].includes(to))) return "skip";
  const template = process.env.EMAILJS_RECEIPT_TEMPLATE_ID?.trim();
  if (config.kind === "emailjs" && (!template || template === config.template ||
      template === process.env.EMAILJS_PREVIEW_TEMPLATE_ID?.trim())) return "unconfirmed";
  if (!await allow("receipt", to, 3600, 1)) return "skip";
  if (config.kind === "emailjs") {
    // EmailJS accepts at most one call per second for this service.
    await new Promise(resolve => setTimeout(resolve, 1100));
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method:"POST", cache:"no-store", redirect:"error", signal:AbortSignal.timeout(3500),
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({ service_id:config.service, template_id:template, user_id:config.publicKey,
        accessToken:config.privateKey, template_params:{ to_email:to } }),
    });
    return response.status === 200 && (await response.text()).trim() === "OK" ? "accepted" : "unconfirmed";
  }
  const response = await fetch("https://api.resend.com/emails", {
    method:"POST", cache:"no-store", redirect:"error", signal:AbortSignal.timeout(3500),
    headers:{ Authorization:"Bearer " + config.key, "Content-Type":"application/json", "Idempotency-Key":"receipt/" + id },
    body:JSON.stringify({
      from:config.sender, to:[to], reply_to:config.to, subject:subjects.receipt,
      html:mailDesign("receipt"), text:"Vielen Dank für deine Anfrage bei CoreSites Studio. Ich melde mich persönlich bei dir. Diese automatische Nachricht bestätigt nur den Eingang deiner Anfrage. Ein Auftrag oder Termin kommt dadurch noch nicht zustande. Viele Grüße aus Zeven, Leon Schächtel.",
    }),
  });
  return response.ok && typeof (await response.json())?.id === "string" ? "accepted" : "unconfirmed";
}
