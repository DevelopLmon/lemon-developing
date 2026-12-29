import { publishedPortrait } from "@/lib/studioPortrait";
import { studio } from "@/lib/studio";

export default async function About() {
  const photo = await publishedPortrait();
  return (
    <section id="ueber-uns" className="cs-section cs-about" aria-labelledby="about-title">
      <div className="cs-wrap cs-split">
        <div>
          <p className="cs-kicker">Über uns</p>
          <h2 id="about-title">Moin, ich bin Leon.</h2>
          <div className="cs-founder">
            <span data-photo={!!photo}>
              <img src={photo || "/core.svg"} width={72} height={72} alt={photo ? "Porträt von " + studio.owner : ""} loading="lazy" decoding="async" />
            </span>
            <div><strong>{studio.owner}</strong><p>Gründer von CoreSites Studio · Zeven</p></div>
          </div>
        </div>
        <div className="cs-story">
          <p>Wer abends noch einen Tisch reservieren oder ein Angebot anfragen möchte, sollte auf dem Handy direkt den richtigen Weg finden. Dafür baue ich Websites für Betriebe aus Zeven und Umgebung.</p>
          <p>Im ersten Gespräch zeigst du mir, wo bei dir Zeit verloren geht. Manchmal reicht schon ein besseres Formular. Bei wiederkehrenden Fragen kann Finn helfen. Für eigene Software prüfen wir zuerst gemeinsam, ob sich die Entwicklung lohnt.</p>
          <p>Du sprichst direkt mit mir und kannst jeden Entwurf selbst ausprobieren, bevor er online geht.</p>
          <a className="cs-button cs-outline" href="#kontakt">Persönliches Erstgespräch anfragen</a>
        </div>
      </div>
    </section>
  );
}
