import type { InquiryFields } from "@/lib/inquiry";

// Only browser-safe EmailJS identifiers. The recipient is fixed in the template.
export function emailJsConfig() {
  const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
  const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();
  return service && template && publicKey ? { service, template, publicKey } : null;
}

export function emailJsParams({ name, email, phone, company, message }: InquiryFields) {
  return { from_name: name, from_email: email, phone, company, message };
}
