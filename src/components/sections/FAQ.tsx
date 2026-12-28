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

export default function FAQ() {
  return (
    <section className="cs-section" id="faq" aria-labelledby="faq-title">
      <div className="cs-wrap cs-split">
        <div><p className="cs-kicker">FAQ</p><h2 id="faq-title">Häufige Fragen</h2></div>
        <div className="cs-rows">
          {faq.map(([q,a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
