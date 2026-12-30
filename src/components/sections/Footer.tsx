import LinkArrow from "@/components/ui/LinkArrow";
import { Brand } from "./Navbar";
import { navigation, studio } from "@/lib/studio";

export default function Footer() {
  const preview = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1";
  return (
    <footer className="cs-footer">
      <div className="cs-wrap">
        <div className="cs-foot-grid">
          <div><Brand /><p>Das Digitalstudio von Leon Schächtel in Zeven. Websites, digitale Assistenten und persönliche Betreuung für lokale Unternehmen.</p></div>
          <nav aria-label="Seitenbereiche">
            <strong>Studio</strong>
            {navigation.filter(([,id])=>!["services","finn"].includes(id)).map(([label,id]) =>
              <a key={id} href={"#" + id}>{label}</a>)}
          </nav>
          <nav aria-label="Leistungsübersicht">
            <strong>Leistungen</strong>
            <a href="#angebot-web">Webdesign</a><a href="#finn">Assistent Finn</a>
            <a href="#extras">Betreuung</a><a href="#angebot-software">Softwareideen</a>
            <a href="#angebot-automation">Automatisierung</a>
          </nav>
          <nav aria-label="Kontaktwege">
            <strong>Kontakt</strong>
            <a href={studio.tel}>{studio.phone}</a><a href={"mailto:" + studio.email}>{studio.email}</a>
            <a href={studio.whatsapp} rel="noreferrer">WhatsApp&nbsp;<LinkArrow /></a><a href="#kontakt">Projekt anfragen</a>
          </nav>
        </div>
        <div className="cs-legal-row">
          <span>© {new Date().getFullYear()} CoreSites Studio</span>
          <nav aria-label="Rechtliches">
            <a href={preview ? "/impressum.html" : "/impressum"}>Impressum</a>
            <a href={preview ? "/datenschutz.html" : "/datenschutz"}>Datenschutz</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
