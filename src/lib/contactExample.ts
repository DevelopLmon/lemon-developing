import type { InquiryFields } from "@/lib/inquiry";
import { inquiryMessage, packages, type Choice, type Extras } from "@/lib/offers";

export const contactExample: Readonly<InquiryFields> = {
  name: "Erika Beispiel", email: "erika@example.com",
  company: "Musterbetrieb", phone: "000 000000",
  message: "Rückruf gewünscht · Mittwoch ab 14 Uhr\nAnliegen · Wir möchten unsere Website erneuern.",
};

// Rebuild the message from a fixed sample and listed services. Never forward
// arbitrary visitor input, including a callback previously filled in by Finn.
export function testExample(fields: InquiryFields, choice: Choice, extras: Extras): InquiryFields | null {
  if (choice !== "" && !packages.includes(choice)) return null;
  const sample = { ...contactExample, message: inquiryMessage(choice, extras, contactExample.message) };
  for (const key of Object.keys(sample) as (keyof InquiryFields)[]) {
    if (fields[key] !== sample[key]) return null;
  }
  return { ...sample, message: "[TEST] CoreSites-Kontaktformular · Nur Beispieldaten. Bitte nicht antworten.\n\n" + sample.message };
}
