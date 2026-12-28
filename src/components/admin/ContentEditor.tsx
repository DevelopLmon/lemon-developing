"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ContentEditor({ id, label, value }: { id: string; label: string; value: string }) {
  const router = useRouter();
  const [val, setVal] = useState(value);
  const [saved, setSaved] = useState(false);
  const [error,setError] = useState("");
  const [loading, setLoading] = useState(false);

  const save = async () => {
    setLoading(true);
    setSaved(false);
    setError("");
    try {
      const result = await fetch(`/api/admin/inhalt/${id}`, {
        method: "PATCH", headers: { "Content-Type":"application/json" }, body: JSON.stringify({value:val}),
      });
      if (!result.ok) {
        const data = await result.json().catch(() => null);
        setError(result.status === 400 && data?.error || "Änderung konnte nicht gespeichert werden.");
        return;
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      router.refresh();
    } catch { setError("Keine Verbindung. Bitte erneut versuchen."); }
    finally { setLoading(false); }
  };

  const multiline = value.includes("\n") || value.length > 80;

  return (
    <div className="flex flex-col gap-1.5">
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
      <label htmlFor={id} className="text-xs font-semibold" style={{ color: "#8892A4" }}>{label}</label>
      <div className="flex flex-col sm:flex-row gap-2 sm:items-start">
        {multiline ? (
          <textarea
            id={id} disabled={loading} value={val}
            onChange={(e) => {setVal(e.target.value); setSaved(false); setError("");}}
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl text-sm outline-none resize-none transition-all"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#F0F0F8" }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(16,157,230,0.4)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
          />
        ) : (
          <input
            type="text"
            id={id} disabled={loading} value={val}
            onChange={(e) => {setVal(e.target.value); setSaved(false); setError("");}}
            className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#F0F0F8" }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(16,157,230,0.4)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
          />
        )}
        <button onClick={save} disabled={loading || val === value}
          className="w-full sm:w-auto sm:flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-40"
          style={{
            background: saved ? "rgba(34,197,94,0.15)" : "rgba(16,157,230,0.15)",
            color: saved ? "#22c55e" : "#3a96ed",
            border: `1px solid ${saved ? "rgba(34,197,94,0.3)" : "rgba(16,157,230,0.2)"}`,
          }}>
          {loading ? "..." : saved ? "✓ Gespeichert" : "Speichern"}
        </button>
      </div>
    </div>
  );
}
