import { euro } from "@/lib/offers";
import ProjectPreview from "@/components/ui/ProjectPreview";

export default function Hero({ starter }: { starter: number }) {
  return (
    <section className="cs-hero" aria-labelledby="headline">
      <div className="cs-wrap cs-stage">
        <div className="cs-intro">
          <p className="cs-kicker cs-location">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="2.8" />
            </svg>
            Zeven und Umgebung
          </p>
          <h1 id="headline">Webdesign & KI{" "}<br /><span>für lokale Betriebe</span></h1>
          <p className="cs-lead">Ich entwickle Websites, auf denen deine Kunden direkt anfragen oder Termine buchen können. Auf Wunsch ergänze ich einen KI-Chatbot und betreue deine Website.</p>
          <div className="cs-buttons">
            <a className="cs-button" href="#kontakt">Projekt anfragen
              <svg className="cs-arrow" aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12h16m-7-7 7 7-7 7"/>
              </svg>
            </a>
            <a className="cs-button cs-outline" href="#portfolio">Projekte ansehen</a>
          </div>
          <p className="cs-caption">
            <a href="#pakete">Website ab {euro(starter)}</a>
            <span>Erstgespräch kostenlos und unverbindlich</span>
          </p>
        </div>
        <ProjectPreview />
      </div>
    </section>
  );
}
