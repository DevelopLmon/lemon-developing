"use client";

import { useEffect, useRef, useState } from "react";
import type { InquiryFields } from "@/lib/inquiry";
import { mailDesign, type Letter } from "@/lib/mailDesign";
import styles from "./MailPreview.module.css";

export default function MailPreview({ fields, templates = false }: {
  fields: InquiryFields; templates?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [kind, setKind] = useState<Letter>("office");
  const [copied, setCopied] = useState<"ok" | "manual" | "">("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  async function copyTemplate() {
    try {
      await navigator.clipboard.writeText(mailDesign(kind));
      setCopied("ok");
    } catch { setCopied("manual"); }
  }

  return <>
    <button className={styles.launch} type="button" aria-haspopup="dialog" onClick={() => {
      setCopied(""); setKind("office"); setOpen(true); dialog.current?.showModal();
    }}>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3 6 9 7 9-7"/>
      </svg>
      E-Mail-Entwürfe
    </button>
    <dialog ref={dialog} className={styles.dialog} aria-label="E-Mail-Entwürfe"
      onClose={() => setOpen(false)} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
      {open && <div className={styles.inner}>
        <div className={styles.heading}>
          <div><strong>E-Mail-Entwürfe</strong><span>Nur Vorschau · Kein Versand</span></div>
          <button type="button" aria-label="Schließen" onClick={() => dialog.current?.close()}>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
          </button>
        </div>
        <div className={styles.toggle}>
          {(["office", "receipt"] as const).map(item =>
            <button type="button" key={item} aria-pressed={kind === item}
              onClick={() => {setKind(item); setCopied("");}}>
              {item === "office" ? "Fürs Büro" : "Für Kunden"}
            </button>
          )}
        </div>
        <iframe title={kind === "office" ? "Büromail" : "Eingangsbestätigung"} sandbox=""
          srcDoc={`<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0;background:#fff">${mailDesign(kind, fields)}</body></html>`} />
        {templates && <div className={styles.tools}>
          <button type="button" onClick={copyTemplate}>EmailJS-Vorlage kopieren</button>
          <span role="status">{copied === "ok" ? "HTML ohne Kundendaten kopiert." : copied === "manual" ? "HTML markieren und kopieren." : "Ohne Kundendaten"}</span>
          {copied === "manual" && <textarea readOnly aria-label="HTML-Vorlage" value={mailDesign(kind)} onFocus={e => e.currentTarget.select()} />}
        </div>}
      </div>}
    </dialog>
  </>;
}
