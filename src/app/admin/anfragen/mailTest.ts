"use server";

import { auth } from "@/lib/auth";
import { testOfficeMail } from "@/lib/officeMail";

export async function sendExample() {
  const session = await auth();
  if ((session?.user as { role?: string } | undefined)?.role !== "ADMIN") {
    return "Bitte als Administrator anmelden.";
  }
  switch (await testOfficeMail()) {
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
