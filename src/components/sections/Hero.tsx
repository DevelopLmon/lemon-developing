import { euro } from "@/lib/offers";
import ProjectPreview from "@/components/ui/ProjectPreview";

export default function Hero({ starter }: { starter: number }) {
  return (
    <section className="cs-hero" aria-labelledby="headline">
      <div className="cs-wrap cs-stage">
        <div className="cs-intro">
          <p className="cs-kicker">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="2.8" />
            </svg>
            Zeven und Umgebung
          </p>
          <h1 id="headline">Websites für<br /><span>lokale Betriebe.</span></h1>
          <p className="cs-lead">Wir gestalten deine Website so, dass Kunden auf dem Handy sofort sehen, was du anbietest, wann du geöffnet hast und wie sie dich erreichen.</p>
          <div className="cs-buttons">
            <a className="cs-button" href="#kontakt">Projekt anfragen</a>
            <a className="cs-button cs-outline" href="#portfolio">Projekte ansehen</a>
          </div>
          <p className="cs-caption">
            <a href="#pakete">Website ab {euro(starter)} zzgl. MwSt.</a>
            <span>Erstgespräch kostenlos</span>
          </p>
        </div>
        <ProjectPreview />
      </div>
    </section>
  );
}
