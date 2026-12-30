import { siteUrl } from "@/lib/studio";
import type { InquiryFields } from "@/lib/inquiry";

export type Letter = "office" | "receipt";
export const subjects = {
  office: "Neue Projektanfrage",
  receipt: "Deine Anfrage ist angekommen",
} as const;

function escapeHtml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

// Copying an EmailJS template never copies a customer's data. Only the local
// office preview uses interpolated fields. No third-party image requests.
export function mailDesign(kind: Letter, preview?: InquiryFields) {
  const logo = preview ? "/coresites-mail.png" : siteUrl + "/coresites-mail.png";
  const value = (key: keyof InquiryFields, token: string) => preview
    ? escapeHtml(preview[key] || "Keine Angabe") : "{{" + token + "}}";
  const entry = (title: string, text: string) =>
    `<tr><td style="padding:6px 12px 6px 0;vertical-align:top;color:#637088;width:74px">${title}</td><td style="padding:6px 0;font-weight:600;overflow-wrap:anywhere">${text}</td></tr>`;
  const office = kind === "office";
  const body = office ? `
    <table role="presentation" width="100%" style="border-collapse:collapse;table-layout:fixed;color:#18233b;font:15px/1.5 Arial,sans-serif">
      ${entry("Name", value("name", "from_name"))}
      ${entry("Betrieb", value("company", "company"))}
      ${entry("E-Mail", value("email", "from_email"))}
      ${entry("Telefon", value("phone", "phone"))}
    </table>
    <div style="background:#eff5ff;padding:18px;border-radius:12px;margin:18px 0 0">
      <strong style="font-size:13px;color:#365486">Projekt und Wünsche</strong>
      <div style="white-space:pre-wrap;overflow-wrap:anywhere;margin-top:8px">${value("message", "message")}</div>
    </div>
    ${preview ? "" : `<p style="margin:18px 0 0"><a href="${siteUrl}/admin/anfragen" style="color:#244078">Anfragen öffnen</a></p>`}` : `
    <p style="margin:0 0 18px">Vielen Dank für deine Nachricht. Ich sehe mir dein Anliegen an und melde mich persönlich bei dir.</p>
    <div style="background:#eff5ff;padding:18px;border-radius:12px">
      <strong style="color:#244078">Wie geht es weiter?</strong>
      <p style="margin:6px 0 0">Im kostenlosen Erstgespräch klären wir Ziel, Umfang und Zeitplan. Den verbindlichen Gesamtpreis erhältst du mit meinem individuellen Angebot.</p>
    </div>
    <p style="margin:20px 0 0">Viele Grüße aus Zeven<br><strong>Leon Schächtel</strong></p><p style="font-size:14px">Diese automatische E-Mail bestätigt nur den Eingang deiner Anfrage. Sie ist weder eine Auftrags- noch eine Terminbestätigung.</p>`;
  return `<div lang="de" style="background:#f1f5fc;color:#263550;font:16px/1.55 Arial,sans-serif">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:white;table-layout:fixed">
      <tr><td bgcolor="#090f1f" style="padding:22px 6%;background:#090f1f;color:white">
        <img src="${logo}" alt="CoreSites Studio" width="189" height="35" style="display:block;color:white">
      </td></tr>
      <tr><td style="height:4px;background:#55abff;background-image:linear-gradient(90deg,#00d7fa,#467cff,#913afa);font-size:0"></td></tr>
      <tr><td style="padding:26px 6%;font:16px/1.55 Arial,sans-serif;color:#31405b">
        <div style="font-size:11px;letter-spacing:1.6px;font-weight:bold;color:#31549d">${office ? "KONTAKTFORMULAR" : "BESTÄTIGUNG"}</div>
        <h1 style="font-size:25px;line-height:1.18;color:#101933;letter-spacing:-.7px;margin:9px 0 18px">${subjects[kind]}${office ? "" : "."}</h1>
        ${body}
      </td></tr>
      <tr><td style="border-top:1px solid #e4e9f4;padding:15px 6%;font:13px/1.6 Arial,sans-serif;color:#59697e">
        CoreSites Studio &nbsp;·&nbsp; Zeven &nbsp;·&nbsp; info@coresites-studio.de
      </td></tr>
    </table>
  </div>`;
}
