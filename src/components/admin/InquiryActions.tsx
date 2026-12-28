"use client";

import { useState } from "react";
import { stageKeys, stages, type InboxItem, type Stage } from "@/lib/inbox";
import styles from "./Inbox.module.css";

export default function InquiryActions({ item, demo, busy, onChange }: {
  item: InboxItem; demo: boolean; busy: boolean;
  onChange: (next: Stage | null) => void;
}) {
  const [confirm, setConfirm] = useState(false);
  return (
    <div className={styles.actions}>
      <label className={styles.select} data-status={item.status}>
        <span className="sr-only">Bearbeitungsstand</span>
        <select value={item.status} disabled={busy} onChange={event => {
          setConfirm(false);
          onChange(event.target.value as Stage);
        }}>
          {stageKeys.map(key => <option key={key} value={key}>{stages[key]}</option>)}
        </select>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </label>
      <button className={styles.trash} aria-label="Anfrage löschen" title="Anfrage löschen" type="button"
        disabled={busy} aria-expanded={confirm} onClick={() => setConfirm(!confirm)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" />
        </svg>
      </button>
      {confirm && <div role="group" aria-label="Löschen bestätigen" className={styles.confirm}>
        <span>{demo ? "Aus dieser Vorschau entfernen?" : "Diese Anfrage endgültig löschen?"}</span>
        <button type="button" disabled={busy} onClick={() => setConfirm(false)}>Abbrechen</button>
        <button type="button" disabled={busy} onClick={() => onChange(null)}>Ja, löschen</button>
      </div>}
    </div>
  );
}
