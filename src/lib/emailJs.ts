import type { InquiryFields } from "@/lib/inquiry";

// Only browser-safe EmailJS identifiers. The recipient is fixed in the template.
export function emailJsConfig() {
  const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
  const live = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
  const preview = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1";
  const template = preview ? process.env.NEXT_PUBLIC_STUDIO_TEST_TEMPLATE?.trim() : live;
  if (preview && (!template || template === live)) return null;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();
  return service && template && publicKey ? { service, template, publicKey } : null;
}

export function emailJsParams({ name, email, phone, company, message }: InquiryFields) {
  const time = new Intl.DateTimeFormat("de-DE", {
    timeZone: "Europe/Berlin", dateStyle: "medium", timeStyle: "short",
  }).format(new Date());
  return { from_name: name, from_email: email, phone, company, message, time };
}
