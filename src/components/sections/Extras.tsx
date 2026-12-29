"use client";

import LinkArrow from "@/components/ui/LinkArrow";
import { taxNotice } from "@/lib/studio";

import { euro } from "@/lib/offers";
import { useInquiry } from "./InquiryProvider";
import Estimate from "./Estimate";

export default function Extras() {
  const { prices, extras, toggle } = useInquiry();
  return (
    <section className="cs-section cs-extras" id="extras" aria-labelledby="extras-title">
      <div className="cs-wrap">
        <p className="cs-kicker">Optionale Leistungen</p>
        <h2 id="extras-title">KI-Chatbot &amp; Betreuung</h2>
        <p className="cs-lead">Wähle die passende Ergänzung für dein Paket. Wenn du schon eine Website hast, prüfen wir zuerst, was sich dort umsetzen lässt.</p>
        <div className="cs-addon-grid">
          <article data-selected={extras.chatbot}>
            <div className="cs-addon-title">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <path d="M5 17 2 21V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3Z" /><path d="M7 8h10M7 12h6"/>
              </svg>
              <h3>KI-Chatbot</h3>
            </div>
            <div className="cs-addon-price">ab <strong>{euro(prices.chatbot)}</strong> einmalig</div>
            <p>Finn beantwortet wiederkehrende Fragen zu deinem Betrieb, etwa zu Öffnungszeiten, Leistungen und Bezahlung. <a className="cs-inline-link" href="#finn">Finn ausprobieren&nbsp;<LinkArrow /></a></p>
            <ul>
              <li>Einrichtung und Einbau auf einer Website</li>
              <li>Bis zu zehn Fragen mit von dir geprüften Antworten</li>
              <li>Test vor dem Start und Kontaktlink für offene Fragen</li>
            </ul>
            <p className="cs-note">Der Preis gilt für die Einrichtung. Mögliche laufende Gebühren des KI-Anbieters klären wir vorab. Buchungssysteme kalkulieren wir separat.</p>
            <button type="button" className="cs-button cs-outline" aria-label="KI-Chatbot auswählen" aria-pressed={extras.chatbot} onClick={() => toggle("chatbot")}>
              {extras.chatbot ? "Ausgewählt · entfernen" : "KI-Chatbot auswählen"}
            </button>
          </article>
          <article data-selected={extras.care}>
            <div className="cs-addon-title">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M9 15l2 2 4-4"/>
              </svg>
              <h3>Monatliche Betreuung</h3>
            </div>
            <div className="cs-addon-price">ab <strong>{euro(prices.care)}</strong> pro Monat</div>
            <p>Neue Preise, ein anderes Teamfoto oder geänderte Öffnungszeiten? Du schickst uns die Inhalte, wir aktualisieren deine Seite.</p>
            <ul>
              <li>Bis zu 30 Minuten Text- und Bildänderungen im Monat</li>
              <li>Monatlicher Test von Links und Kontaktformular</li>
              <li>Kurzer Bericht über die erledigten Arbeiten</li>
            </ul>
            <p className="cs-note">Bei einer neuen Website beginnt die Betreuung erst nach dem enthaltenen Support oder der Wartung. Größere Umbauten vereinbaren wir separat.</p>
            <button type="button" className="cs-button cs-outline" aria-label="Betreuung auswählen" aria-pressed={extras.care} onClick={() => toggle("care")}>
              {extras.care ? "Ausgewählt · entfernen" : "Betreuung auswählen"}
            </button>
          </article>
        </div>
        <p className="cs-caption">{taxNotice} Du kannst beide Leistungen einzeln oder zusammen unverbindlich anfragen.</p>
        <Estimate />

      </div>
    </section>
  );
}
