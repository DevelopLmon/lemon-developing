"use client";

import { useState } from "react";
import { sendBrowserMail } from "@/lib/browserMail";
import { sendExample } from "@/app/admin/anfragen/mailTest";

export default function OfficeMailTest({ mode }: { mode: "browser" | "emailjs" | "resend" | "inactive" }) {
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");
  const [checked, setChecked] = useState(false);
  const usesTemplate = mode === "emailjs" || mode === "browser";
  const preview = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1";

  async function send() {
    if (pending || (usesTemplate && !checked)) return;
    setPending(true);
    setNotice("");
    try {
      const result = await sendExample(checked);
      if (typeof result === "string") {
        setNotice(result);
      } else {
        await sendBrowserMail(result.browserExample);
        setNotice("EmailJS hat den Test angenommen. Prüfe Posteingang und Spamordner.");
      }
    } catch {
      setNotice("Versand unbestätigt. Prüfe dein Postfach, bevor du es erneut versuchst.");
    } finally {
      setPending(false);
      setChecked(false);
    }
  }

  return (
    <section className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <h2 className="font-semibold text-white">Bürobenachrichtigungen per E-Mail</h2>
      {mode === "inactive" ? (
        <p className="mt-2 text-sm text-slate-300">Der Versand ist noch nicht vollständig eingerichtet. Gespeicherte Anfragen findest du im Posteingang.</p>
      ) : (
        <>
          <p className="mt-2 text-sm text-slate-300">
            {mode === "browser" ? "EmailJS über den Browser" : mode === "emailjs" ? "EmailJS über den Server" : "Resend über den Server"}
            {preview && " · Vorschau mit gesperrtem Kundenformular"}
          </p>
          <p className="mt-2 text-sm text-slate-300">
            Der Test verschickt eine echte E-Mail mit erfundenen Daten. Er legt keine Anfrage an.
          </p>
          {usesTemplate && (
            <label className="mt-3 flex items-start gap-2 text-sm text-slate-200">
              <input type="checkbox" className="mt-1" checked={checked} disabled={pending}
                onChange={event => setChecked(event.currentTarget.checked)} />
              Ich habe die EmailJS-Vorlage geprüft. Nur mein Büro erhält die E-Mail, ohne Kopien oder automatische Antworten.
            </label>
          )}
          <button type="button" onClick={send} disabled={pending || (usesTemplate && !checked)}
            className="mt-3 rounded-lg bg-sky-300 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-sky-200 disabled:opacity-60">
            {pending ? "Wird gesendet …" : "Testmail senden"}
          </button>
          <p role="status" className="mt-2 text-sm text-sky-200">{notice}</p>
        </>
      )}
    </section>
  );
}
