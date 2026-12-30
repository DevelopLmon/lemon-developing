import type { Selection } from "@/lib/offers";

export const limits = { name: 100, email: 254, phone: 50, company: 160, message: 4000 };
export type InquiryFields = Record<keyof typeof limits, string>;

export function readInquiry(input: unknown): InquiryFields | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const raw = input as Record<string, unknown>;
  const fields: InquiryFields = { name: "", email: "", phone: "", company: "", message: "" };
  for (const key of Object.keys(limits) as Array<keyof InquiryFields>) {
    const value = raw[key] ?? "";
    if (typeof value !== "string" || value.length > limits[key]) return null;
    if (key !== "message" && /[\r\n\0]/.test(value)) return null;
    fields[key] = value.trim();
  }
  if (!fields.name || !/^[a-z0-9._%+'-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(fields.email)) return null;
  const [local, domain] = fields.email.split("@");
  if (local.length > 64 || local.startsWith(".") || local.endsWith(".") || local.includes("..") ||
      domain.split(".").some(part => part.length > 63 || part.startsWith("-") || part.endsWith("-"))) return null;
  if (fields.phone && (!/^\+?[\d ()\/.-]+$/.test(fields.phone) || !/^\d{6,16}$/.test(fields.phone.replace(/\D/g, "")))) return null;
  if (fields.message.includes("\0")) return null;
  return fields;
}

export async function saveInquiry(fields: InquiryFields, website_url = "", selection?: Selection) {
  const response = await fetch("/api/kontakt", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...fields, website_url, selection }),
    signal: AbortSignal.timeout(15000),
  });
  if (response.status === 429) throw new Error("limit");
  const result = response.ok ? await response.json() : null;
  if (result?.ok !== true) {
    throw new Error("Anfrage wurde nicht bestätigt.");
  }
  return result.legacyEmail === true;
}
