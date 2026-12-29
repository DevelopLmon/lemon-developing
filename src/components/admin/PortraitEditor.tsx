"use client";

import { useState } from "react";

async function thumbnail(file:File) {
  if (file.size > 10*1024*1024 || !["image/jpeg","image/png","image/webp"].includes(file.type)) throw Error();
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src=url;
    await img.decode();
    const w=img.naturalWidth, h=img.naturalHeight;
    if (!w || !h || w*h>50000000) throw Error();
    // Same right-anchored 8% zoom and vertical alignment as the private preview.
    const short=Math.min(w,h), side=short/1.08;
    const x=(w-short)/2+(short-side), y=(h-short)*.53+(short-side)/2;
    const canvas=document.createElement("canvas");
    canvas.width=canvas.height=240;
    const ctx=canvas.getContext("2d");
    if(!ctx) throw Error();
    ctx.fillStyle="#101b2c";
    ctx.fillRect(0,0,240,240);
    ctx.imageSmoothingQuality="high";
    ctx.drawImage(img,x,y,side,side,0,0,240,240);
    return canvas.toDataURL("image/jpeg",.94);
  } finally { URL.revokeObjectURL(url); }
}

export default function PortraitEditor({initial}:{initial:string|null}) {
  const [saved,setSaved]=useState(initial);
  const [draft,setDraft]=useState<string|null>(null);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  async function choose(file?:File) {
    if(!file || busy) return;
    setBusy(true);setDraft(null);setMessage("");
    try { setDraft(await thumbnail(file)); }
    catch { setMessage("Bitte ein JPG, PNG oder WebP bis 10 MB auswählen."); }
    finally { setBusy(false); }
  }
  async function save(photo:string|null) {
    if (busy) return;
    setBusy(true);setMessage("");
    try {
      const r=await fetch("/api/admin/portraet",{
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({photo}),signal:AbortSignal.timeout(20000)
      });
      if(!r.ok) throw Error();
      const result=await r.json();
      setSaved(result.photo); setDraft(null);
      setMessage(photo ? "Dein Profilbild ist veröffentlicht." : "Die Website zeigt wieder das Logo.");
    } catch {setMessage("Speichern fehlgeschlagen. Prüfe deine Anmeldung und versuche es erneut.");}
    finally {setBusy(false);}
  }
  const image=draft||saved;
  const button="px-4 py-3 rounded-xl text-sm font-semibold disabled:opacity-50";
  return <section id="profilfoto" className="p-6 mb-6 rounded-2xl bg-white/5 border border-white/10 scroll-mt-24">
    <h2 className="text-white font-bold text-lg">Über uns · Profilbild</h2>
    <div className="flex items-center gap-4 my-4">
      <img width={72} height={72} className={"rounded-full shrink-0 bg-slate-900 w-[72px] h-[72px] object-cover "+(image?"":"p-3")} src={image||"/core.svg"} alt="Vorschau des Profilbilds"/>
      <p className="text-sm text-slate-300 max-w-md">Das Foto erscheint öffentlich neben deinem Namen. Nur der kleine Bildausschnitt wird übertragen, sobald du ihn veröffentlichst.</p>
    </div>
    <div className="flex gap-3 flex-wrap items-center">
      <label className={button+" bg-white/10 text-white cursor-pointer focus-within:ring-2"}>
        Foto auswählen
        <input type="file" className="sr-only" disabled={busy} accept="image/jpeg,image/png,image/webp" onChange={event=>{
          const file=event.target.files?.[0];event.target.value="";void choose(file);
        }}/>
      </label>
      {draft ? <>
        <button type="button" className={button+" bg-sky-300 text-slate-950"} disabled={busy} onClick={()=>void save(draft)}>Foto veröffentlichen</button>
        <button type="button" className={button+" text-white"} disabled={busy} onClick={()=>setDraft(null)}>Abbrechen</button>
      </> : saved && <button type="button" className={button+" text-white"} disabled={busy} onClick={()=>{if(window.confirm("Profilbild von der Website entfernen und das Logo anzeigen?")) void save(null);}}>Foto entfernen</button>}
    </div>
    <p role="status" className="text-sky-200 mt-3 text-sm">{busy?"Bitte warten …":message}</p>
  </section>;
}
