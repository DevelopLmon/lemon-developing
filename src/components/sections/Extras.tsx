"use client";

import LinkArrow from "@/components/ui/LinkArrow";
import { taxNotice } from "@/lib/studio";

import { euro } from "@/lib/offers";
import { useInquiry } from "./InquiryProvider";
import { careTerms } from "../../../public/finn/terms.mjs";
import Estimate from "./Estimate";

export default function Extras() {
  const { prices, extras, toggle } = useInquiry();
  return (
    <section className="cs-section cs-extras" id="extras" aria-labelledby="extras-title">
      <div className="cs-wrap">
        <p className="cs-kicker">Optionale Leistungen</p>
        <h2 id="extras-title">Finn &amp; Betreuung</h2>
        <p className="cs-lead">Beide Leistungen kannst du auch einzeln anfragen. Bei einer bestehenden Website prüfe ich zuerst, was sich dort einbauen lässt.</p>
        <div className="cs-addon-grid">
          <article data-selected={extras.chatbot}>
            <div className="cs-addon-title">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <path d="M5 17 2 21V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3Z" /><path d="M7 8h10M7 12h6"/>
              </svg>
              <h3>Digitaler Assistent Finn</h3>
            </div>
            <div className="cs-addon-price">ab <strong>{euro(prices.chatbot)}</strong> einmalig</div>
            <p>Finn beantwortet wiederkehrende Fragen zu deinem Betrieb, etwa zu Öffnungszeiten, Leistungen und Bezahlung. <a className="cs-inline-link" href="#finn">Finn ausprobieren&nbsp;<LinkArrow /></a></p>
            <ul>
              <li>Einrichtung und Einbau auf einer Website</li>
              <li>Bis zu zehn Fragen mit von dir geprüften Antworten</li>
              <li>Test vor dem Start und Kontaktlink für offene Fragen</li>
            </ul>
            <p className="cs-note">Finn nutzt vorbereitete Antworten. Eine externe KI oder ein Buchungssystem erfordert eine eigene Vereinbarung. Mögliche Nutzungsgebühren weise ich vorab separat aus.</p>
            <button type="button" className="cs-button cs-outline" aria-pressed={extras.chatbot} onClick={() => toggle("chatbot")}>
              {extras.chatbot ? "Finn entfernen" : "Finn auswählen"}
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
            <p>Neue Preise oder Öffnungszeiten? Du schickst mir die freigegebenen Inhalte für deine bestehenden Seiten.</p>
            <ul>
              <li>Bis zu 30 Minuten Text- und Bildänderungen im Monat</li>
              <li>Monatlicher Test von Links und Kontaktformular</li>
              <li>Kurzer Bericht über die erledigten Arbeiten</li>
            </ul>
            <p className="cs-note">{careTerms}</p>
            <button type="button" className="cs-button cs-outline" aria-pressed={extras.care} onClick={() => toggle("care")}>
              {extras.care ? "Betreuung entfernen" : "Betreuung auswählen"}
            </button>
          </article>
        </div>
        <p className="cs-caption">Der verbindliche Preis steht im individuellen Angebot. {taxNotice}</p>
        <Estimate />

      </div>
    </section>
  );
}
