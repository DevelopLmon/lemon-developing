"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { callbackMention, describeRequest, stageKeys, stages, type InboxItem, type Stage } from "@/lib/inbox";
import { takeDraft } from "@/lib/previewDraft";
import InquiryActions from "./InquiryActions";
import MailPreview from "./MailPreview";
import s from "./Inbox.module.css";

const paths = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  back: "M19 12H5m6 6-6-6 6-6",
  reset: "M3 4v6h6M3.3 10a9 9 0 1 1 .6 6",
  search: "M17 17l4 4M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Z",
  phone: "M6 3H4a2 2 0 0 0-2 2c1 9 8 16 17 17a2 2 0 0 0 2-2v-3l-5-2-2 2a19 19 0 0 1-7-7l2-2-2-5H6Z",
  mail: "M3 6v12q0 2 2 2h14q2 0 2-2V6q0-2-2-2H5Q3 4 3 6Zm1 0 8 6 8-6",
  check: "m5 12 4 4L19 6",
  external: "M6 18 18 6M6 6h12v12",
  close: "m6 6 12 12M6 18 18 6",
  stack: "m3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5M3 16l9 5 9-5",
};
function Icon({ name }: { name: keyof typeof paths }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

const time = (stamp: string, full = false) => new Date(stamp).toLocaleString("de-DE", {
  timeZone: "Europe/Berlin", day: "2-digit", month: "2-digit", ...(full ? {year: "numeric"} as const : {}),
  hour: "2-digit", minute: "2-digit",
});

function Avatar({ name }: { name: string }) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map(p => Array.from(p)[0]).join("");
  return <span aria-hidden="true" className={s.avatar} data-tone={name.charCodeAt(0) % 4}>{initials}</span>;
}

const filters = ["Alle", ...stageKeys] as const;
type Filter = typeof filters[number];
export default function InquiryInbox({ initial, demo, standalone = false }: {
  initial: InboxItem[]; demo: boolean; standalone?: boolean;
}) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [selected, setSelected] = useState("");
  const [filter, setFilter] = useState<Filter>("Alle");
  const [calls, setCalls] = useState(false);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [opened, setOpened] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const detail = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!demo) setItems(initial);
    if (!standalone || !demo) return;
    const draft = takeDraft();
    if (draft) {
      setItems([draft, ...initial]);
      setSelected(draft.id);
      setOpened(true);
    }
  }, [demo, initial, standalone]);

  const needle = query.trim().toLocaleLowerCase("de");
  const rows = items.map(item => ({ ...item, ...describeRequest(item.message) }));
  const pending = rows.filter(row => row.callback && row.status !== "ABGESCHLOSSEN").length;
  const results = rows.filter(row =>
    (!calls || (row.callback && row.status !== "ABGESCHLOSSEN")) &&
    [row.name, row.phone, row.company, row.email, row.message].some(v => v.toLocaleLowerCase("de").includes(needle))
  );
  const matches = results.filter(row => filter === "Alle" || row.status === filter);
  const current = matches.find(row => row.id === selected) ?? matches[0];

  function clearFilters() {
    setCalls(false); setQuery(""); setFilter("Alle"); setSelected(""); setOpened(false);
    setError(""); setNotice("");
  }

  function goBack() {
    setOpened(false);
    requestAnimationFrame(() => list.current?.querySelector<HTMLButtonElement>('[aria-current=true]')?.focus({ preventScroll: true }));
  }

  useEffect(() => {
    if (opened && current) detail.current?.focus({ preventScroll: true });
  }, [opened, current?.id]);

  async function change(next: Stage | null) {
    if (busy || !current) return;
    const { id, name } = current;
    setBusy(true); setError(""); setNotice("");
    try {
      if (!demo) {
        const response = await fetch(`/api/admin/anfragen/${encodeURIComponent(id)}`, next ? {
          method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: next }),
        } : { method: "DELETE" });
        if (!response.ok || !(await response.json()).ok) throw Error();
      }
      setItems(old => next ? old.map(item => item.id === id ? { ...item, status: next } : item)
        : old.filter(item => item.id !== id));
      if (!next || (filter !== "Alle" && filter !== next) || (calls && next === "ABGESCHLOSSEN")) {
        setOpened(false); setSelected("");
      }
      setNotice(name + " · " + (next ? stages[next] : "Anfrage gelöscht"));
      if (!demo) router.refresh();
    } catch {
      setError("Änderung nicht bestätigt. Bitte lade die Seite neu und prüfe den Stand.");
    } finally { setBusy(false); }
  }

  const nextStatus = current?.status === "NEU" ? "IN_BEARBEITUNG" :
    current?.status === "IN_BEARBEITUNG" ? "ABGESCHLOSSEN" : "NEU";
  const active = opened && !!current;
  const mailto = current && /^[a-z0-9._%+'-]+@[a-z0-9.-]+$/i.test(current.email)
    ? "mailto:" + encodeURIComponent(current.email).replace("%40", "@") + "?subject=Deine%20Anfrage%20bei%20CoreSites%20Studio" : "";
  const number = current?.phone.replace(/[ ()/-]/g, "") ?? "";

  return <div className={s.shell} data-standalone={standalone}>
    {standalone && <header className={s.bar}>
      <div>
        <a href="/" aria-label="CoreSites Studio Startseite"><img src="/coresites-studio.svg" width="172" height="32" alt="CoreSites Studio" /></a>
        <div className={s.demo}><span /> Testversion</div>
        <a className={s.back} href="/"><Icon name="back"/> Zur Website</a>
      </div>
    </header>}
    <div className={s.wrap} data-detail={active}>
      <div className={s.heading}>
        <div>
          <h1>Anfragen</h1>
          <p>{demo ? "Beim Neuladen werden die Beispieldaten wiederhergestellt." : "Alle Projektanfragen aus deinem Kontaktformular."}</p>
        </div>
        {demo && <div className={s.topActions}>
          <button type="button" title="Beispieldaten wiederherstellen" aria-label="Vorschau zurücksetzen"
            onClick={() => { clearFilters(); setItems(initial); setNotice("Beispieldaten wiederhergestellt."); }}>
            <Icon name="reset" />
          </button>
          <a className={s.outline} href="/#kontakt">Formular testen <Icon name="external"/></a>
        </div>}
      </div>
      <div className={s.toolbar}>
        <div className={s.tabs} role="group" aria-label="Nach Status filtern">
          {filters.map(key => <button key={key} type="button" aria-pressed={key === filter} onClick={() => {
            setFilter(key); setSelected(""); setOpened(false); setNotice("");
          }}>{key === "Alle" ? key : stages[key]} <span>{key === "Alle" ? results.length : results.filter(item => item.status === key).length}</span></button>)}
        </div>
        <div className={s.filters}>
          <label className={s.search}><Icon name="search" /><input value={query} aria-label="Anfragen durchsuchen" placeholder="Suchen …"
            onChange={ev => { setQuery(ev.target.value); setOpened(false); setNotice(""); }} />
            {query && <button aria-label="Suche löschen" type="button" onClick={() => setQuery("")}><Icon name="close"/></button>}
          </label>
          <button className={s.calls} type="button" aria-pressed={calls} title="Nur offene Rückrufe"
            onClick={() => { setCalls(!calls); setFilter("Alle"); setOpened(false); setNotice(""); }}>
            <Icon name="phone"/> Rückrufe <span>{pending}</span>
          </button>
        </div>
      </div>
      {(notice || error) && <div className={error ? s.error : s.notice} role={error ? "alert" : "status"}>
        {!error && <Icon name="check"/>}<span>{error || notice}</span>
        <button type="button" aria-label="Hinweis schließen" onClick={() => { setNotice(""); setError(""); }}><Icon name="close" /></button>
      </div>}
      {!current ? <div className={s.empty}>
        <Icon name="stack" />
        <h2>{items.length ? "Keine passenden Anfragen" : "Dein Posteingang ist leer"}</h2>
        {items.length > 0 && <button className={s.outline} onClick={clearFilters}>Alle Anfragen zeigen</button>}
      </div> : <div className={s.grid}>
        <div className={s.list} ref={list} role="group" aria-label="Anfragen">
          {matches.map(row => <button key={row.id} type="button" aria-current={row.id === current.id}
            onClick={() => { setSelected(row.id); setOpened(true); setNotice(""); }}>
            <Avatar name={row.name}/>
            <span className={s.summary}>
              <span className={s.name}><strong>{row.name}</strong>
                <time dateTime={row.createdAt}>{time(row.createdAt)}</time>
              </span>
              <span className={s.company}>{row.company || row.email}</span>
              <span className={s.tags}>
                <span className={s.status} data-status={row.status}>{stages[row.status]}</span>
                {row.callback && row.status !== "ABGESCHLOSSEN" && <span className={s.callback}><Icon name="phone"/> Rückruf</span>}
                {row.id === "formular" && <span className={s.from}>Dein Test</span>}
              </span>
            </span>
          </button>)}
        </div>
        <article className={s.detail} ref={detail} tabIndex={-1} aria-label={`Anfrage von ${current.name}`}>
          <div className={s.detailTop}>
            <button type="button" className={s.toList} onClick={goBack}><Icon name="back"/> Alle Treffer</button>
            <span><Icon name="mail"/> {current.id === "formular" ? "Dein Formulartest" : "Projektanfrage"}</span>
            <time dateTime={current.createdAt}>{time(current.createdAt, true)} Uhr</time>
          </div>
          {/* Only the reading area starts at the top when a different request is opened. */}
          <div className={s.reading} key={current.id} tabIndex={0} role="region" aria-label="Anfragedetails">
            <div className={s.identity}>
              <Avatar name={current.name}/>
              <div><h2>{current.name}</h2>{current.company && <p>{current.company}</p>}</div>
              <InquiryActions item={current} demo={demo} busy={busy} key={current.id} onChange={change}/>
            </div>
            <div className={s.contacts}>
              <div><Icon name="mail"/>{!demo && mailto ? <a href={mailto}>{current.email}</a> : <span>{current.email}</span>}</div>
              {current.phone && <div><Icon name="phone"/>{!demo && /^\+?\d+$/.test(number)
                ? <a href={"tel:" + number}>{current.phone}</a> : <span>{current.phone}</span>}</div>}
            </div>
            {current.callback && <div className={s.reminder}>
              <Icon name="phone"/><div><strong>{current.callback === callbackMention ? "Rückruf" : "Rückruf gewünscht"}</strong>
                <span>{current.callback}{!current.phone && " · Kein Telefon im Kontaktfeld"}</span></div>
            </div>}
            {current.services.length > 0 && <div className={s.services}>
              <h3>Gewünschte Leistungen</h3>
              <div>{current.services.map((service, i) => <span key={i}>{service}</span>)}</div>
            </div>}
            <div className={s.note}>
              <h3>Nachricht</h3>
              <p>{current.note || "Keine weitere Nachricht."}</p>
            </div>
          </div>
          <div className={s.footer}>
            <MailPreview fields={current} templates key={current.id}/>
            <button type="button" className={s.primary} disabled={busy} onClick={() => change(nextStatus)}>
              {busy ? "Wird gespeichert …" : current.status === "NEU" ? "Bearbeitung starten" :
                current.status === "IN_BEARBEITUNG" ? "Abschließen" : "Wieder öffnen"}
              <Icon name={nextStatus === "ABGESCHLOSSEN" ? "check" : "arrow"}/>
            </button>
          </div>
        </article>
      </div>}
    </div>
  </div>;
}
