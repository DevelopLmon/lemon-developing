"use client";

import { taxNotice } from "@/lib/studio";

import { ServiceLink } from "./Services";
import { useInquiry } from "./InquiryProvider";
import { euro, packages } from "@/lib/offers";

export default function Pricing() {
  const { select, prices } = useInquiry();
  const plans = [
    {
      price: prices.starter,
      summary: "Dein Betrieb auf einer Seite.",
      features: ["Eine Seite für Handy und PC", "Texte und Kontaktformular", "Grundlagen für die lokale Suche", "Einrichtung von Hosting und SSL", "Ein Monat Support"],
    },
    {
      price: prices.pro,
      summary: "Für mehrere Angebote und regelmäßige Änderungen.",
      features: ["Bis zu acht Seiten", "Inhalte selbst bearbeiten", "Optimierung für Suchmaschinen", "Besucherstatistik auf Wunsch", "Drei Monate Support"],
    },
    {
      price: prices.premium,
      summary: "Für individuelle Funktionen und größere Vorhaben.",
      features: ["Umfang nach Vereinbarung", "Individuelle Webfunktionen", "Technische Suchoptimierung", "Ladezeiten und Darstellung prüfen", "Zwölf Monate Wartung"],
    },
  ];
  return (
    <section className="cs-section" id="pakete" aria-labelledby="plans-title">
      <div className="cs-wrap">
        <p className="cs-kicker">Preise</p>
        <h2 id="plans-title">Welches Paket passt zu dir?</h2>
        <div className="cs-prices">
          {plans.map(({ summary, price, features }, i) => {
            const name = packages[i];
            return (
              <article key={name}>
                <h3>{name}</h3>
                <p>{summary}</p>
                <div className="cs-price">ab <strong>{euro(price)}</strong></div>
                <ul>{[...features, "Zwei Korrekturrunden"].map(text => <li key={text}>{text}</li>)}</ul>
                <a className={"cs-button" + (i ? " cs-outline" : "")} href="#kontakt" onClick={() => select(name)}>
                  {name} anfragen
                </a>
              </article>
            );
          })}
        </div>
        <div className="cs-price-guide">
          <div>
            <h3>Was läuft nach dem Start weiter?</h3>
            <p><strong>Support</strong> hilft bei Fragen zur Bedienung. Die <strong>Premium-Wartung</strong> umfasst zwölf Monate lang technische Updates der eingebauten Komponenten, die Prüfung von Links und Formularen und die Behebung von Fehlern daran. Neue Funktionen und laufende Inhaltsänderungen vereinbaren wir separat.</p>
            <p>Domain und Hosting haben eigene laufende Gebühren. Du bekommst die Beträge und das Zahlungsintervall des Anbieters vor der Beauftragung separat ausgewiesen.</p>
          </div>
          <div>
            <h3>Individuelle Software</h3>
            <strong>Preis auf Anfrage</strong>
            <p>Wir prüfen zuerst, ob eine eigene Anwendung sinnvoll und umsetzbar ist. Mit deiner Anfrage entsteht kein Auftrag.</p>
            <ServiceLink topic="software">Idee besprechen</ServiceLink>
          </div>
        </div>
        <p className="cs-caption">{taxNotice}</p>
        <a className="cs-extra-link" href="#extras">KI-Chatbot und Betreuung ansehen</a>
      </div>
    </section>
  );
}
