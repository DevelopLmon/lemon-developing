const steps = [
  ["Kennenlernen", "Du erzählst uns, was die Seite leisten soll. Dann bekommst du ein Angebot mit Preis, Zeitplan und allen laufenden Kosten."],
  ["Entwurf und Feedback", "Wir zeigen dir einen Entwurf. Du prüfst die Inhalte in Ruhe und gibst uns deine Änderungswünsche für die zwei Korrekturrunden."],
  ["Deine Seite geht online", "Wir testen Links und Formular auf Handy und PC. Nach deiner Freigabe verbinden wir die Domain und erklären dir die nächsten Schritte."],
];
export default function HowItWorks() {
  return (
    <section className="cs-section" id="ablauf" aria-labelledby="steps-title">
      <div className="cs-wrap">
        <p className="cs-kicker">Ablauf</p>
        <h2 id="steps-title">So arbeiten wir zusammen</h2>
        <ol className="cs-steps">
          {steps.map(([name, text], i) => (
            <li key={name}><span>{i + 1}</span><h3>{name}</h3><p>{text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
