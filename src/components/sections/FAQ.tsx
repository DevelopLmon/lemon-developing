import Disclosure from "@/components/ui/Disclosure";
import { euro } from "@/lib/offers";

const faq = [
  ["Was brauche ich für den Start?", "Für das erste Gespräch reicht eine kurze Beschreibung deines Betriebs. Hast du schon ein Logo, eigene Bilder und Texte, können wir darauf aufbauen."],
  ["Wie lange dauert die Umsetzung?", "Das hängt von der Anzahl der Seiten und den verfügbaren Inhalten ab. Wir vereinbaren den Termin vor dem Start mit dir und planen Zeit für deine Rückmeldungen ein."],
  ["Kann ich meine Seite später selbst ändern?", "Ab dem Pro-Paket richten wir ein Redaktionssystem ein. Damit kannst du zum Beispiel Öffnungszeiten und Bilder ohne Programmierkenntnisse ändern."],
  ["Was ist mit meiner bestehenden Domain?", "Wenn du bereits eine Domain hast, prüfen wir, wie wir sie weiterverwenden können. Falls du eine neue brauchst, stimmen wir Anbieter und laufende Kosten mit dir ab."],
  ["Was passiert nach der Veröffentlichung?", "Beim Starter-Paket ist ein Monat Support enthalten, bei Pro sind es drei Monate. Premium umfasst zwölf Monate Wartung. Danach kannst du weitere Betreuung separat vereinbaren."],
  ["Kann ich den Chatbot für meine bestehende Website anfragen?", "Ja. Wähle im Formular nur den KI-Chatbot aus und schick uns den Link zu deiner Website. Wir prüfen, wie sich Finn einbauen lässt und welche laufenden Kosten beim KI-Anbieter entstehen können."],
  ["Muss ich zum Chatbot eine Betreuung buchen?", "Nein. Die Betreuung ist unabhängig vom Chatbot. Die monatliche Pauschale deckt kleine Änderungen an der Website und einen Funktionstest ab. Gebühren für den Betrieb des Chatbots hängen vom gewählten KI-Dienst ab."],
  ["Geht das auch komplett online?", "Ja. Wir können das Projekt schriftlich oder per Video besprechen. Du bekommst eine Vorschau und kannst deine Rückmeldung direkt an uns schicken."],
];

export default function FAQ({ care }: { care: number }) {
  const topics = [...faq,
    ["Könnt ihr meine bestehende Website überarbeiten?", "Ja. Schick uns den Link und beschreibe, was dich stört. Wir prüfen, welche Inhalte und Funktionen wir behalten können."],
    ["Entwickelt CoreSites Studio individuelle Software?", "Wir prüfen deine Idee im Erstgespräch. Dafür brauchen wir einen konkreten Anwendungsfall, die beteiligten Personen und deine bisherigen Werkzeuge. Ob wir die Umsetzung anbieten können, klären wir danach."],
    ["Welche Prozesse lassen sich automatisieren?", "Denkbar sind etwa das Zuordnen neuer Anfragen oder das Vorbereiten von Rückruflisten. Ob das mit deinen Systemen geht, hängt von den Schnittstellen, Zugriffsrechten und den Daten ab."],
    ["Wie funktioniert der KI-Chatbot?", "Finn erkennt das Thema einer Frage und nutzt Antworten, die du vorher geprüft hast. Offene Anliegen kann er für einen Rückruf vorbereiten. Verbindliche Zusagen macht dein Betrieb selbst."],
    ["Welche monatlichen Kosten entstehen?", "Die Website-Pakete und die Einrichtung von Finn sind einmalige Leistungen. Optionale Betreuung gibt es ab " + euro(care) + " im Monat. Hosting, Domain und mögliche KI-Nutzung werden je nach Anbieter separat berechnet."],
    ["Wem gehört die fertige Website?", "Eigene Inhalte bleiben deine. Welche Nutzungsrechte, Dateien und Zugänge du erhältst, halten wir im Angebot fest. Für fremde Fotos, Schriften und Software gelten die jeweiligen Lizenzen."],
    ["Was gehört zur Wartung?", "Bei Premium kümmern wir uns zwölf Monate um technische Updates, die Funktion von Links und Formularen und Fehler daran. Support beantwortet Fragen zur Nutzung. Änderungen an Texten und Bildern gehören zur separat wählbaren Betreuung."],
    ["Wie schützt ihr Kundendaten?", "Für eine Anfrage genügen Name und E-Mail. Zugriff auf gespeicherte Anfragen haben angemeldete Administratoren. Finn verarbeitet Fragen zunächst im Browser. Einzelheiten zu Dienstleistern, Speicherdauer und deinen Rechten findest du im Datenschutz."],
  ];
  return (
    <section className="cs-section" id="faq" aria-labelledby="faq-title">
      <div className="cs-wrap cs-split">
        <div><p className="cs-kicker">FAQ</p><h2 id="faq-title">Häufige Fragen</h2></div>
        <div className="cs-rows">
          {topics.map(([q,a]) => (
            <Disclosure key={q} title={q}><p>{a}</p></Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
}
