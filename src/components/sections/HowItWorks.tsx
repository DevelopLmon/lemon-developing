const steps = [
  ["Kostenloses Erstgespräch", "Du zeigst uns deinen Betrieb und erzählst, was sich ändern soll. Das erste Gespräch ist unverbindlich."],
  ["Angebot und Planung", "Du erhältst einen Vorschlag mit Umfang, Zeitplan, einmaligem Preis und laufenden Kosten."],
  ["Design und Entwicklung", "Wir gestalten deine Seite und bauen die vereinbarten Funktionen ein. Du bekommst eine Vorschau für Handy und PC."],
  ["Feedback und Korrekturen", "In zwei Korrekturrunden sammeln wir deine Wünsche und passen den Entwurf an. Erweiterungen stimmen wir vorab ab."],
  ["Veröffentlichung und Übergabe", "Wir testen Links und Formulare. Nach deiner Freigabe verbinden wir die Domain und erklären dir die Bedienung."],
  ["Betreuung auf Wunsch", "Nach dem enthaltenen Support oder der Wartung entscheidest du, ob wir deine Seite weiter betreuen sollen."],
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
