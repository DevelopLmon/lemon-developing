import { publishedPortrait } from "@/lib/studioPortrait";
import { studio } from "@/lib/studio";

export default async function About() {
  const photo = await publishedPortrait();
  return (
    <section id="ueber-uns" className="cs-section cs-about" aria-labelledby="about-title">
      <div className="cs-wrap cs-split">
        <div>
          <p className="cs-kicker">Über das Studio</p>
          <h2 id="about-title">Moin, ich bin Leon.</h2>
          <div className="cs-founder">
            <span data-photo={!!photo}>
              <img src={photo || "/core.svg"} width={72} height={72} alt={photo ? "Porträt von " + studio.owner : ""} loading="lazy" decoding="async" />
            </span>
            <div><strong>{studio.owner}</strong><p>Gründer und Inhaber · Zeven</p></div>
          </div>
        </div>
        <div className="cs-story">
          <p>Ich bin Leon Schächtel und führe CoreSites Studio in Zeven. Vom ersten Gespräch bis zur Übergabe bin ich dein persönlicher Ansprechpartner.</p>
          <p>Du zeigst mir, wie du heute arbeitest und wo es hakt. Wenn bei jeder Anfrage dieselben Angaben fehlen, kann zum Beispiel ein gezieltes Formular die Rückfragen verkürzen.</p>
          <p>Ich erkläre dir die Möglichkeiten und halte Leistungen, Kosten und Termine im Angebot fest. Du testest den Entwurf auf deinem eigenen Gerät und gibst ihn vor der Veröffentlichung frei.</p>
          <a className="cs-button cs-outline" href="#kontakt">Persönliches Erstgespräch anfragen</a>
        </div>
      </div>
    </section>
  );
}
