"use client";

import { useState } from "react";
import { sendExample } from "@/app/admin/anfragen/mailTest";

export default function OfficeMailTest({ mode }: { mode: "active" | "inactive" | "test" }) {
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");

  async function send() {
    if (pending) return;
    setPending(true);
    setNotice("");
    try {
      setNotice(await sendExample());
    } catch {
      setNotice("Versand unbestätigt. Prüfe dein Postfach, bevor du es erneut versuchst.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <h2 className="font-semibold text-white">Bürobenachrichtigungen per E-Mail</h2>
      {mode === "inactive" ? (
        <p className="mt-2 text-sm text-slate-300">Der Serverversand ist noch nicht eingerichtet. Gespeicherte Anfragen findest du unten.</p>
      ) : (
        <>
          <p className="mt-2 text-sm text-slate-300">
            {mode === "test" ? "Vorschau · Kundenanfragen sind gesperrt." : "Serverversand konfiguriert · bis zu 25 Benachrichtigungen pro Tag."}
            {" "}Der Test sendet eine E-Mail mit erfundenen Daten ans hinterlegte Büro und legt keine Anfrage an.
          </p>
          <button type="button" onClick={send} disabled={pending}
            className="mt-3 rounded-lg bg-sky-300 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-sky-200 disabled:opacity-60">
            {pending ? "Wird gesendet …" : "Testmail senden"}
          </button>
          <p role="status" className="mt-2 text-sm text-sky-200">{notice}</p>
        </>
      )}
    </section>
  );
}
