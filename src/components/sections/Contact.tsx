"use client";

import LinkArrow from "@/components/ui/LinkArrow";
import { useState, useRef, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import MailPreview from "@/components/admin/MailPreview";
import { stageDraft } from "@/lib/previewDraft";
import { useInquiry } from "./InquiryProvider";
import { studio, subjects, type Subject } from "@/lib/studio";
import { euro, inquiryMessage, officeEstimate, packages } from "@/lib/offers";
import Estimate from "./Estimate";
import { limits, readInquiry, saveInquiry, type InquiryFields } from "@/lib/inquiry";
import { emailJsConfig } from "@/lib/emailJs";
import { contactExample, testExample } from "@/lib/contactExample";
import { sendBrowserMail } from "@/lib/browserMail";

const contactMethods = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.19h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    label: studio.phone,
    sub: "Anruf oder SMS",
    color: "#3a96ed",
    href: studio.tel,
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    ),
    label: "WhatsApp",
    sub: "Direkt schreiben",
    color: "#22c55e",
    href: studio.whatsapp,
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <polyline points="2,4 12,13 22,4" />
      </svg>
    ),
    label: studio.email,
    sub: "E-Mail schreiben",
    color: "#7C3AED",
    href: "mailto:" + studio.email,
  },
];

const preview = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1";
const mailTestEnabled = preview && !!emailJsConfig();
const inputs = [
  ["name", "Name", "text", "name"],
  ["email", "E-Mail", "email", "email"],
  ["company", "Betrieb", "text", "organization"],
  ["phone", "Telefon", "tel", "tel"],
] as const;

export default function Contact({ customerView = false }:{customerView?:boolean}) {
  const router = useRouter();
  const { choice, select, extras, toggle, clear, prices, topic, chooseTopic, replace } = useInquiry();
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "preview">("idle");
  const [error, setError] = useState("");
  const [delivery, setDelivery] = useState<"idle" | "sending" | "accepted" | "unknown">("idle");
  const testStarted = useRef(false);
  const loading = status === "saving" || delivery === "sending";

  const formRef = useRef<HTMLFormElement>(null);
  const successTitle = useRef<HTMLHeadingElement>(null);
  const returnToForm = useRef(false);
  useEffect(() => {
    if (status === "saved") successTitle.current?.focus();
    else if (status === "idle" && returnToForm.current) {
      returnToForm.current = false;
      formRef.current?.querySelector("select")?.focus();
    }
  }, [status]);
  const [officePreview, setOfficePreview] = useState<InquiryFields | null>(null);
  const sampleMail = !customerView && mailTestEnabled && officePreview ? testExample(officePreview, choice, extras) : null;
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOfficePreview(null);
  }, [choice, extras.chatbot, extras.care, topic]);

  useEffect(() => {
    if (!officePreview || status !== "preview") return;
    previewRef.current?.focus({ preventScroll: true });
    previewRef.current?.scrollIntoView({ block: "center" });
  }, [officePreview, status]);

  function tryExample() {
    const form = formRef.current;
    if (!preview || !form || loading) return;
    // Keep previously typed data and any callback already prepared by Finn.
    for (const [key, value] of Object.entries(contactExample)) {
      const field = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement;
      if (!field.value.trim()) field.value = value;
    }
    form.requestSubmit();
  }

  async function sendSample() {
    if (!sampleMail || loading || testStarted.current) return;
    testStarted.current = true;
    setDelivery("sending");
    try {
      await sendBrowserMail(sampleMail);
      setDelivery("accepted");
    } catch {
      setDelivery("unknown");
    }
  }

  useEffect(() => {
    function receive(event: Event) {
      const form = formRef.current;
      if (!form || loading || !(event instanceof CustomEvent)) return;
      const data = event.detail;
      const name = form.elements.namedItem("name") as HTMLInputElement;
      const phone = form.elements.namedItem("phone") as HTMLInputElement;
      const message = form.elements.namedItem("message") as HTMLTextAreaElement;
      const email = form.elements.namedItem("email") as HTMLInputElement;
      if (event.type === "finn-callback") {
        if (![data?.person, data?.phone, data?.note].every(v => typeof v === "string" && v.trim())) return;
        if (data.person.length > name.maxLength || data.phone.length > phone.maxLength || data.note.length > message.maxLength) return;
        if (((name.value && name.value !== data.person) || (phone.value && phone.value !== data.phone) ||
            (message.value && message.value !== data.note)) &&
            !window.confirm("Name, Telefonnummer und Projekttext im Kontaktformular durch deine Rückrufnotiz ersetzen?")) return;
        name.value = data.person;
        phone.value = data.phone;
        message.value = data.note;
      } else {
        if (!Array.isArray(data) || !data.length || !data.every(v => ["web","pro","premium","care","bot"].includes(v))) return;
        const plan = data.includes("web") ? "Starter" : data.includes("pro") ? "Pro" : data.includes("premium") ? "Premium" : "";
        if ((choice || extras.care || extras.chatbot) &&
            (choice !== plan || extras.care !== data.includes("care") || extras.chatbot !== data.includes("bot")) &&
            !window.confirm("Bisherige Paketauswahl durch Finns Vorschlag ersetzen?")) return;
        replace(plan, { chatbot: data.includes("bot"), care: data.includes("care") });
      }
      event.preventDefault();
      setStatus("idle");
      setError("");
      const target = event.type === "finn-callback" ? email : form.querySelector<HTMLButtonElement>(".cs-options button");
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "center" });
    }
    window.addEventListener("finn-callback", receive);
    window.addEventListener("finn-selection", receive);
    return () => {
      window.removeEventListener("finn-callback", receive);
      window.removeEventListener("finn-selection", receive);
    };
  }, [choice, extras, select, toggle, loading]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const summary = inquiryMessage(choice, extras, String(raw.message ?? ""));
    const custom = topic !== "open" && !(topic === "care" && extras.care) && !(topic === "web" && choice) && !(topic === "bot" && extras.chatbot);
    const message = (custom ? "Thema · " + subjects[topic] + "\n\n" : "") + summary;
    const fields = readInquiry({ ...raw, message });
    if (raw.website_url || !fields) {
      setError("Bitte prüfe deinen Namen, deine E-Mail-Adresse und die Telefonnummer, falls du sie angegeben hast.");
      return;
    }
    setError("");
    if (preview) {
      if (customerView) {
        setStatus("saved");
        clear();
        return;
      }
      setOfficePreview(fields);
      setStatus("preview");
      return;
    }
    setStatus("saving");
    let legacyEmail;
    try {
      legacyEmail = await saveInquiry(fields, String(raw.website_url || ""), { choice, extras });
    } catch (cause) {
      setStatus("idle");
      setError(cause instanceof Error && cause.message === "limit" ? "Zu viele Versuche. Bitte warte einige Minuten oder schreib mir direkt per E-Mail." : "Der Eingang wurde nicht bestätigt. Deine Eingaben bleiben erhalten. Bitte prüfe zuerst dein Postfach oder melde dich per E-Mail bei mir.");
      return;
    }
    setStatus("saved");
    clear();

    // Keep an existing EmailJS setup only until server delivery is configured.
    if (!legacyEmail) return;
    try {
      const estimate = officeEstimate(prices, { choice, extras });
      await sendBrowserMail({ ...fields, message: [fields.message, estimate].filter(Boolean).join("\n\n") });
    } catch {
      console.warn("Anfrage gespeichert. E-Mail-Benachrichtigung nicht bestätigt.");
    }
  }

  return (
    <section className="cs-section cs-contact" id="kontakt" aria-labelledby="contact-title">
      <div className="cs-wrap cs-split">
        <div>
          <p className="cs-kicker">Kontakt</p>
          <h2 id="contact-title">Dein persönliches Erstgespräch</h2>
          <p className="cs-lead">Was soll für dich oder deine Kunden einfacher werden? Beschreibe kurz dein Vorhaben. Ich melde mich persönlich bei dir. Das erste Gespräch ist kostenlos und unverbindlich.</p>
          <div className="cs-methods">
            {contactMethods.map(m => (
              <a href={m.href} key={m.href} rel="noopener noreferrer">
                {m.icon}<span>{m.label}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="cs-form">
          {status === "saved" ? (
            <div role="status">
              <h3 ref={successTitle} tabIndex={-1}>{preview ? "Vorschau abgeschlossen." : "Deine Anfrage ist angekommen."}</h3>
              <p>{preview ? "Die Eingaben waren gültig. Es wurde nichts gespeichert oder verschickt." : "Vielen Dank! Ich melde mich persönlich bei dir. Damit ist noch kein Auftrag erteilt und kein Termin vereinbart."}</p>
              <button type="button" className="cs-button cs-outline" onClick={() => {
                returnToForm.current = true;
                setStatus("idle");
              }}>Weitere Anfrage</button>
            </div>
          ) : (
            <form ref={formRef} aria-labelledby="contact-title" method="post" onSubmit={handleSubmit} onChange={() => {
              if (status === "preview") { setStatus("idle"); setOfficePreview(null); }
              if (error) setError("");
            }}>
              {preview && !customerView && (
                <div className="cs-demo cs-test-panel">
                  <p>{mailTestEnabled
                    ? "Testversion · Eigene Angaben bleiben im Browser. Nur das unveränderte Beispiel lässt sich als Testmail senden."
                    : "Testversion · Nutze Beispieldaten. Das Formular speichert und versendet hier nichts."}</p>
                  <button type="button" className="cs-sample" disabled={loading} onClick={tryExample}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="3" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                    Beispiel testen
                  </button>
                  {preview && process.env.NEXT_PUBLIC_STUDIO_TEST_TEMPLATE && <a className="cs-inbox-link" href="/vorschau/anfragen">Posteingang testen <LinkArrow direction="right" /></a>}
                </div>
              )}
              <fieldset disabled={loading}>
                <legend className="sr-only">Projektanfrage</legend>
                <label>Worum geht es?
                  <select value={topic} onChange={event => chooseTopic(event.target.value as Subject)}>
                    {Object.entries(subjects).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                  </select>
                </label>
                {(topic === "software" || topic === "automation") &&
                  <p className="cs-note">Ich prüfe zuerst die Machbarkeit. Den Preis erhältst du auf Anfrage. Die folgenden Pakete und Extras sind optional und werden getrennt kalkuliert.</p>}
                <div className="cs-pick">
                  <span id="choose-package">Website-Paket</span>
                  <div className="cs-options" role="group" aria-labelledby="choose-package">
                    {(["", ...packages] as const).map(item =>
                      <button key={item} type="button" onClick={() => {
                        select(item);
                        if (status === "preview") { setStatus("idle"); setOfficePreview(null); }
                      }} aria-pressed={choice === item}>{item || (extras.chatbot || extras.care ? "Kein Paket" : "Noch offen")}</button>
                    )}
                  </div>
                </div>
                <div className="cs-pick">
                  <span>Optionale Leistungen</span>
                  <label>
                    <input type="checkbox" checked={extras.chatbot} onChange={() => toggle("chatbot")} />
                    <span>Finn · ab {euro(prices.chatbot)} einmalig</span>
                  </label>
                  <label>
                    <input type="checkbox" checked={extras.care} onChange={() => toggle("care")} />
                    <span>Betreuung · ab {euro(prices.care)} pro Monat</span>
                  </label>
                  <Estimate compact />
                </div>
                <label className="cs-trap" aria-hidden="true">Dieses Feld bitte leer lassen
                  <input type="text" name="website_url" tabIndex={-1} autoComplete="off" />
                </label>
                <div className="cs-fields">
                  {inputs.map(([name, label, type, autoComplete]) => {
                    const required = name === "name" || name === "email";
                    return (
                      <label key={name}>
                        {label}{required ? " *" : ""}
                        <input name={name} type={type} autoComplete={preview ? "off" : autoComplete}
                          required={required} maxLength={limits[name]} />
                      </label>
                    );
                  })}
                </div>
                <label>Dein Projekt
                  <textarea rows={4} name="message" maxLength={limits.message - 190}
                    placeholder="Was möchtest du erreichen?" />
                </label>
                <p className="cs-note">Deine Anfrage ist unverbindlich. * Pflichtfelder · <a href={preview ? "/datenschutz.html" : "/datenschutz"} target="_blank" rel="noopener noreferrer">Datenschutzhinweise</a></p>
                {error && <p role="alert">{error}</p>}
                {preview && status === "preview" && officePreview && (
                  <div ref={previewRef} className="cs-mail-preview" tabIndex={-1} role="region" aria-labelledby="office-title">
                    <div className="cs-kicker">E-Mail-Vorschau</div>
                    <h3 id="office-title">Neue Projektanfrage</h3>
                    <dl>
                      <div><dt>Name</dt><dd>{officePreview.name}</dd></div>
                      <div><dt>Betrieb</dt><dd>{officePreview.company || "Keine Angabe"}</dd></div>
                      <div><dt>Telefon</dt><dd>{officePreview.phone || "Keine Angabe"}</dd></div>
                      <div><dt>E-Mail</dt><dd>{officePreview.email}</dd></div>
                    </dl>
                    {officePreview.message && <p className="cs-mail-text">{sampleMail?.message ?? [officePreview.message, officeEstimate(prices, { choice, extras })].filter(Boolean).join("\n\n")}</p>}
                    <div className="cs-mail-actions">
                      <MailPreview fields={officePreview}/>
                      {process.env.NEXT_PUBLIC_STUDIO_TEST_TEMPLATE && <button className="cs-inbox-link" type="button" onClick={() => {
                        stageDraft(officePreview);
                        router.push("/vorschau/anfragen");
                      }}>Im Posteingang ansehen <LinkArrow direction="right" /></button>}
                    </div>
                    <p role="status" aria-live="polite">
                      {!sampleMail ? "Diese Vorschau bleibt im Browser." :
                        delivery === "sending" ? "Testmail wird gesendet …" :
                        delivery === "accepted" ? "EmailJS hat die Testmail angenommen. Prüfe dein Testpostfach." :
                        delivery === "unknown" ? "Versand unbestätigt. Prüfe zuerst dein Testpostfach und das EmailJS-Protokoll." :
                        "„Testmail senden“ nutzt die bisherige EmailJS-Testvorlage. Nur das Testpostfach erhält eine echte E-Mail."}
                    </p>
                    {sampleMail && delivery === "idle" && (
                      <button className="cs-button cs-test-send" type="button" onClick={sendSample}>
                        Testmail senden
                      </button>
                    )}
                    <button className="cs-sample" type="button" onClick={() => {
                      setOfficePreview(null);
                      setStatus("idle");
                      const target = formRef.current?.querySelector<HTMLInputElement>("input[name=name]");
                      target?.focus({ preventScroll: true });
                      target?.scrollIntoView({ block: "center" });
                    }}>Angaben bearbeiten</button>
                  </div>
                )}
                <button className="cs-button" disabled={loading} type="submit" hidden={preview && status === "preview" && !!officePreview}>
                  {preview && !customerView ? "Eingaben testen" : loading ? "Anfrage wird gespeichert …" : "Unverbindlich anfragen"}
                </button>
              </fieldset>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
