"use client";

import LinkArrow from "@/components/ui/LinkArrow";
import { useInquiry } from "./InquiryProvider";
import type { Subject } from "@/lib/studio";

const services = [
  ["web","Webdesign & Websites","Ich gestalte deine Website für Handy und PC. Klare Texte und kurze Wege helfen Kunden, dein Angebot zu verstehen und dich zu erreichen.","Speisekarte, Bildergalerie oder Anfrageformular","Website anfragen","M3 5h18v14H3z M3 9h18 M7 7h.2 M10 7h.2 M7 13h5 M7 16h9"],
  ["bot","Digitale Assistenten","Finn beantwortet häufige Fragen mit abgestimmten Texten, auch nach Feierabend. Für offene Anliegen kann er eine Rückrufnotiz vorbereiten.","Öffnungszeiten, Leistungen oder erste Preisfragen","Finn anfragen","M4 5h16v13H9l-5 3V5z M8 10h8 M8 14h5"],
  ["care","Hosting & Betreuung","Ich helfe dir, deine Webadresse einzurichten und die Website sicher erreichbar zu machen. Auf Wunsch aktualisiere ich später auch Inhalte.","Preisänderungen, neue Fotos oder ein Formularcheck","Betreuung anfragen","M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5z M8 11l3 3 5-5"],
  ["software","Individuelle Webanwendungen","Eine gemeinsame Übersicht kann mehrere Listen ersetzen. Im Erstgespräch prüfe ich, ob sich die Idee mit deinen Daten und Programmen umsetzen lässt.","Auftragsübersicht oder interner Kundenbereich","Softwareidee besprechen","M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18"],
  ["automation","Prozesse automatisieren","Ich prüfe, ob deine Programme Daten austauschen können. So lässt sich doppelte Eingabe vermeiden. Du bestimmst, was du persönlich freigibst.","Anfragen sortieren oder Rückrufe zuordnen","Ablauf prüfen lassen","M3 3h7v7H3z M14 14h7v7h-7z M14 6h4v4 M10 18H6v-4"],
] as const;

export function ServiceLink({ topic, children }: { topic:Subject; children:React.ReactNode }) {
  const { chooseTopic } = useInquiry();
  return <a className="cs-service-link" href="#kontakt" onClick={() => chooseTopic(topic)}>{children} <LinkArrow /></a>;
}

const detailLinks: Partial<Record<Subject, readonly [string, string][]>> = {
  web: [["/webdesign-zeven", "Webdesign in Zeven"], ["/website-erstellen-lassen", "Kosten & Ablauf"]],
  bot: [["/ki-chatbots", "Mehr über digitale Assistenten"]],
  care: [["/website-betreuung", "Mehr zur Website-Betreuung"]],
};

export default function Services({ showServicePages = true }: { showServicePages?: boolean } = {}) {
  return (
    <section className="cs-section" id="services" aria-labelledby="services-title">
      <div className="cs-wrap cs-service-grid">
        <div className="cs-service-intro">
          <p className="cs-kicker">Leistungen</p>
          <h2 id="services-title">Was würde dir im Alltag helfen?</h2>
          <p className="cs-lead">Wähle die Leistung, die zu deinem Vorhaben passt. Im kostenlosen Erstgespräch klären wir den Umfang.</p>
        </div>
        {services.map(([topic,title,body,example,cta,icon]) =>
          <article key={topic} className="cs-service" id={"angebot-" + topic}>
            <div className="cs-service-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon}/></svg>
              {(topic === "automation" || topic === "software") && <span>Erstprüfung im Gespräch</span>}
            </div>
            <h3>{title}</h3>
            <p>{body}</p><p className="cs-examples">{example}</p>
            <ServiceLink topic={topic}>{cta}</ServiceLink>
            {showServicePages && detailLinks[topic]?.map(([url, label]) =>
              <a key={url} className="cs-inline-link cs-detail-home-link" href={url}>{label}</a>)}
          </article>)}
      </div>
    </section>
  );
}
