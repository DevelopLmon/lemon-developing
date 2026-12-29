"use client";

import LinkArrow from "@/components/ui/LinkArrow";
import { useInquiry } from "./InquiryProvider";
import type { Subject } from "@/lib/studio";

const services = [
  ["web","Webdesign & Websites","Kunden finden auf dem Handy dein Angebot und erreichen dich mit einem Klick. Wir gestalten die Seite, schreiben die Texte und richten sie für die lokale Suche ein.","Speisekarte, Bildergalerie oder Anfrageformular","Website anfragen","M3 5h18v14H3z M3 9h18 M7 7h.2 M10 7h.2 M7 13h5 M7 16h9"],
  ["bot","KI-Chatbots & Assistenten","Finn beantwortet häufige Fragen mit abgestimmten Informationen. Bleibt etwas offen, kann er eine Rückrufnotiz vorbereiten.","Öffnungszeiten, Leistungen oder erste Preisfragen","Chatbot anfragen","M4 5h16v13H9l-5 3V5z M8 10h8 M8 14h5"],
  ["care","Hosting & Betreuung","Wir helfen beim Einrichten von Domain, Hosting und Verschlüsselung. Auf Wunsch kümmern wir uns später um Inhalte und prüfen die wichtigsten Funktionen.","Geänderte Preise, neue Fotos oder ein Formularcheck","Betreuung anfragen","M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5z M8 11l3 3 5-5"],
  ["software","Individuelle Software","Du brauchst einen gemeinsamen Überblick statt mehrerer Listen? Im Gespräch prüfen wir, ob sich eine eigene Webanwendung lohnt und was dafür nötig wäre.","Auftragsübersicht oder interner Kundenbereich","Softwareidee besprechen","M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18"],
  ["automation","Prozesse automatisieren","Wir gehen einen wiederkehrenden Arbeitsschritt mit dir durch und prüfen, welche Systeme sich verbinden lassen. Du entscheidest, wo eine Freigabe nötig bleibt.","Anfragen sortieren oder Rückrufe zuordnen","Ablauf prüfen lassen","M3 3h7v7H3z M14 14h7v7h-7z M14 6h4v4 M10 18H6v-4"],
] as const;

export function ServiceLink({ topic, children }: { topic:Subject; children:React.ReactNode }) {
  const { chooseTopic } = useInquiry();
  return <a className="cs-service-link" href="#kontakt" onClick={() => chooseTopic(topic)}>{children} <LinkArrow /></a>;
}

export default function Services() {
  return (
    <section className="cs-section" id="services" aria-labelledby="services-title">
      <div className="cs-wrap cs-service-grid">
        <div className="cs-service-intro">
          <p className="cs-kicker">Leistungen</p>
          <h2 id="services-title">Was würde dir im Alltag helfen?</h2>
          <p className="cs-lead">Von der ersten Website bis zur Frage, wie du weniger Zeit mit wiederkehrenden Anfragen verbringst.</p>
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
          </article>)}
      </div>
    </section>
  );
}
