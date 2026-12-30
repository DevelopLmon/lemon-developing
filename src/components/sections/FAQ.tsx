import Disclosure from "@/components/ui/Disclosure";
import { euro } from "@/lib/offers";
import { careTerms, careScope, maintenance } from "../../../public/finn/terms.mjs";

export default function FAQ({ care }: { care: number }) {
  const topics = [
    ["Was brauche ich für das Erstgespräch?", "Beschreibe kurz deinen Betrieb und das Ziel deiner Website. Ein Logo, eigene Fotos oder ein Link zu deiner bisherigen Seite helfen, sind aber keine Voraussetzung."],
    ["Wie lange dauert die Umsetzung?", "Das hängt von der Seitenzahl, den Funktionen und den verfügbaren Inhalten ab. Vor dem Start vereinbaren wir einen Zeitplan mit Platz für zwei Korrekturrunden."],
    ["Kann ich meine Website später selbst bearbeiten?", "Mit Pro kannst du vereinbarte Texte und Bilder ohne Programmierkenntnisse ändern. Bei Premium lege ich mit dir fest, welche Bereiche du selbst pflegen möchtest."],
    ["Kann ich meine Domain behalten?", "Ich prüfe, ob deine Webadresse weiterverwendet werden kann und wie bestehende Postfächer erreichbar bleiben. Vor einem Wechsel klären wir Kosten und Zuständigkeiten."],
    ["Was passiert nach der Veröffentlichung?", "Ich zeige dir, wie du die Website bedienst. Starter umfasst einen Monat Support, Pro drei Monate. Bei Premium sind zwölf Monate Wartung enthalten. Es beginnt kein automatisches Abo."],
    ["Passt Finn zu meiner bestehenden Website?", "Schick mir den Link und ein paar typische Kundenfragen. Ich prüfe, ob sich Finn einbauen lässt und welche technischen Voraussetzungen dafür nötig sind."],
    ["Brauche ich für Finn eine monatliche Betreuung?", "Nein. Die Einrichtung ist eine einmalige Leistung. Ein zusätzlicher KI-Dienst kann je nach Nutzung eigene Gebühren verursachen. Solche Kosten kläre ich vor einer Beauftragung mit dir."],
    ["Kann das ganze Projekt online stattfinden?", "Ja. Wir können die Details schriftlich oder per Video klären. Du erhältst eine Vorschau und schickst mir deine Rückmeldungen direkt."],
    ["Kann ich meine bisherige Website überarbeiten lassen?", "Ja. Zeig mir die Seite und sag mir, was besser funktionieren soll. Ich prüfe, welche Inhalte und Funktionen erhalten bleiben können."],
    ["Entwickelt CoreSites Studio individuelle Software?", "Ich prüfe deine Idee im Erstgespräch. Beschreibe dafür eine konkrete Aufgabe, die beteiligten Personen und deine bisherigen Programme. Erst nach dieser Prüfung kann ich dir sagen, ob ich die Umsetzung anbieten kann."],
    ["Welche Abläufe lassen sich automatisieren?", "Denkbar sind zum Beispiel das Sortieren von Anfragen und das Erstellen einer Rückrufliste. Vor einem Angebot prüfe ich, ob deine Programme die benötigten Daten austauschen dürfen und können."],
    ["Wie beantwortet Finn meine Fragen?", "Finn erkennt das Thema im Browser, zeigt vorbereitete Antworten und berechnet Preise aus der aktuellen Preisliste. Du entscheidest, ob du eine Auswahl oder eine Rückrufnotiz ins Formular übernimmst. Finn erteilt keine Aufträge und bestätigt keine Termine."],
    ["Welche laufenden Kosten entstehen?", "Für die Website und die Einrichtung von Finn zahlst du einmalig. Domain und Hosting rechnet der jeweilige Anbieter nach seinem Tarif ab. Eine zusätzliche KI-Anbindung kann laufende Kosten verursachen. Die freiwillige Betreuung beginnt bei " + euro(care) + " pro Monat."],
    ["Wem gehört meine fertige Website?", "Deine eigenen Inhalte bleiben deine. Welche Nutzungsrechte, Dateien und Zugänge du erhältst, steht im Angebot. Für eingebundene Fotos, Schriften und Software gelten die jeweiligen Lizenzen."],
    ["Wie unterscheiden sich Support und Wartung?", "Support hilft bei Fragen zur Bedienung. " + maintenance + " Inhaltsänderungen, neue Funktionen und größere Umbauten sind separate Leistungen."],
    ["Was umfasst die monatliche Betreuung?", careScope + " Sie verlängert die technische Wartung nicht automatisch. Zusätzliche Arbeiten stimme ich vorher mit dir ab."],
    ["Wie lange läuft die Betreuung und wie kündige ich?", careTerms],
    ["Wie werden meine Daten geschützt?", "Für die Anfrage brauche ich nur deinen Namen und deine E-Mail-Adresse. Der Posteingang ist durch eine Anmeldung mit Administrationsrechten geschützt. Bitte schick keine Passwörter. Die Datenschutzerklärung erläutert die eingesetzten Dienste und deine Rechte."],
    ["Ist meine Anfrage verbindlich?", "Nein. Das Absenden des Formulars ist keine Beauftragung. Die automatische E-Mail bestätigt nur den Eingang. Ich melde mich persönlich bei dir, um die nächsten Schritte zu klären."],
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
