const services = [
  ["Dein Angebot", "Was bietest du an und für wen? Wir ordnen Leistungen, Bilder und Preise so, dass sich Menschen ohne Vorwissen zurechtfinden."],
  ["Kurze Wege", "Öffnungszeiten, Anfahrt und ein direkter Anruf vom Handy aus. Wir richten die Seite danach aus, was deine Kunden zuerst brauchen."],
  ["Lokale Suche", "Wir schreiben aussagekräftige Seitentitel, benennen deinen Standort und sorgen für eine klare Struktur, die auch Suchmaschinen lesen können."],
];
export default function Services() {
  return (
    <section className="cs-section" id="services" aria-labelledby="services-title">
      <div className="cs-wrap cs-split">
        <div>
          <p className="cs-kicker">Leistungen</p>
          <h2 id="services-title">Was sollen deine Kunden zuerst finden?</h2>
        </div>
        <div className="cs-rows">
          {services.map(([title,text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
