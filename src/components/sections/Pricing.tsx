"use client";

import { ServiceLink } from "./Services";
import { useInquiry } from "./InquiryProvider";
import { euro, packages } from "@/lib/offers";
import { taxNotice } from "@/lib/studio";

export default function Pricing() {
  const { select, prices } = useInquiry();
  const plans = [
    {
      price: prices.starter,
      summary: "Dein Betrieb auf einer Seite.",
      features: ["Eine Seite für Handy und PC", "Texte und Kontaktformular", "Grundlagen für die lokale Suche", "Hosting einrichten und Verbindung verschlüsseln", "Ein Monat Support"],
    },
    {
      price: prices.pro,
      summary: "Für mehrere Angebote und regelmäßige Änderungen.",
      features: ["Bis zu acht Seiten", "Inhalte selbst bearbeiten", "Seitentitel und Struktur für die Suche", "Besucherstatistik auf Wunsch", "Drei Monate Support"],
    },
    {
      price: prices.premium,
      summary: "Für umfangreiche Websites mit besonderen Funktionen.",
      features: ["Seitenzahl nach Vereinbarung", "Vorab vereinbarte Funktionen", "Technische Prüfung für Suchmaschinen", "Ladezeiten und Darstellung prüfen", "Zwölf Monate Wartung"],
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
            const recommended = name === "Pro";
            return (
              <article key={name} className={recommended ? "cs-recommended" : undefined}>
                <div className="cs-plan-heading">
                  <h3>{name}</h3>
                  {recommended && <span>Empfohlen</span>}
                </div>
                <p>{summary}</p>
                <div className="cs-price">ab <strong>{euro(price)}</strong> einmalig</div>
                <ul>{[...features, "Zwei Korrekturrunden"].map(text => <li key={text}>{text}</li>)}</ul>
                <a className={recommended ? "cs-button" : "cs-button cs-outline"} href="#kontakt" onClick={() => select(name)}>
                  {name} anfragen
                </a>
              </article>
            );
          })}
        </div>
        <p className="cs-caption cs-price-notice">Alle Preise sind Startpreise. Den verbindlichen Gesamtpreis erhältst du im individuellen Angebot. {taxNotice}</p>
        <div className="cs-price-guide">
          <div>
            <h3>Was ist nach dem Start enthalten?</h3>
            <p><strong>Support</strong> hilft bei Fragen zur Bedienung. <strong>Wartung</strong> ist in Premium zwölf Monate enthalten. Ich aktualisiere die eingebauten Komponenten, teste Links und Formulare und behebe Fehler daran. Neue Funktionen und laufende Inhaltsänderungen sind separate Leistungen.</p>
            <p>Für die Webadresse (Domain) und den Betrieb der Website (Hosting) fallen laufende Gebühren an. Im Angebot stehen die Anbieterkosten und der jeweilige Abrechnungszeitraum separat.</p>
          </div>
          <div>
            <h3>Individuelle Software</h3>
            <strong>Preis auf Anfrage</strong>
            <p>Ich prüfe im Erstgespräch, ob eine eigene Anwendung oder Automatisierung für deinen Betrieb sinnvoll und technisch machbar ist. Deine Anfrage ist unverbindlich.</p>
            <ServiceLink topic="software">Idee besprechen</ServiceLink>
          </div>
        </div>
      </div>
    </section>
  );
}
