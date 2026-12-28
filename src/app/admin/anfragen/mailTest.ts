"use server";

import { auth } from "@/lib/auth";
import { officeMailStatus, testOfficeMail } from "@/lib/officeMail";

export async function sendExample(checkedTemplate = false) {
  const session = await auth();
  if ((session?.user as { role?: string } | undefined)?.role !== "ADMIN") {
    return "Bitte als Administrator anmelden.";
  }
  const mode = officeMailStatus();
  if ((mode === "browser" || mode === "emailjs") && checkedTemplate !== true) {
    return "Bitte prüfe zuerst die Empfänger und die automatische Antwort der EmailJS-Vorlage.";
  }
  const result = await testOfficeMail();
  if (typeof result === "object") return result;
  switch (result) {
    case "accepted":
      return "Der Maildienst hat den Test angenommen. Prüfe Posteingang und Spamordner.";
    case "limit":
      return "Die drei Testversuche für heute sind aufgebraucht. Ab 0 Uhr UTC kannst du es erneut versuchen.";
    case "inactive":
      return "Die Versandeinstellungen sind unvollständig.";
    default:
      return "Versand unbestätigt. Prüfe Posteingang und Versandprotokoll, bevor du es erneut versuchst.";
  }
}
