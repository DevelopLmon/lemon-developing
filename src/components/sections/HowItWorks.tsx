const steps = [
  ["Kostenloses Erstgespräch", "Du beschreibst mir dein Ziel und deine bisherigen Abläufe. Gemeinsam klären wir unverbindlich, was du brauchst."],
  ["Angebot und Planung", "Ich halte den Umfang, den Zeitplan und die einmaligen und laufenden Kosten im Angebot fest."],
  ["Design und Entwicklung", "Ich gestalte die Website und setze die vereinbarten Funktionen um. Du erhältst eine Vorschau für Handy und PC."],
  ["Feedback und Korrekturen", "Ich überarbeite den Entwurf in zwei Runden anhand deiner Rückmeldungen. Neue Funktionen kalkuliere ich vorab separat."],
  ["Veröffentlichung und Übergabe", "Ich prüfe Links und Formulare. Nach deiner Freigabe verbinde ich die Domain und zeige dir, wie du die Seite nutzt."],
  ["Betreuung auf Wunsch", "Du entscheidest, ob ich die Seite nach dem enthaltenen Support oder der Wartung weiter betreuen soll."],
];
export default function HowItWorks() {
  return (
    <section className="cs-section" id="ablauf" aria-labelledby="steps-title">
      <div className="cs-wrap">
        <p className="cs-kicker">Ablauf</p>
        <h2 id="steps-title">So arbeiten wir zusammen</h2>
        <ol className="cs-steps">
          {steps.map(([name, text], i) => (
            <li key={name}><span aria-hidden="true">{i + 1}</span><h3>{name}</h3><p>{text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
