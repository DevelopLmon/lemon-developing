import LinkArrow from "@/components/ui/LinkArrow";
import { Brand } from "./Navbar";
import { navigation, studio } from "@/lib/studio";

export default function Footer({ homeHref = "", showServicePages = true }: { homeHref?: string; showServicePages?: boolean } = {}) {
  const preview = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1";
  return (
    <footer className="cs-footer">
      <div className="cs-wrap">
        <div className="cs-foot-grid">
          <div><Brand href={homeHref || "#start"} /><p>Das Digitalstudio von Leon Schächtel in Zeven. Websites, digitale Assistenten und persönliche Betreuung für lokale Unternehmen.</p></div>
          <nav aria-label="Seitenbereiche">
            <strong>Studio</strong>
            {navigation.filter(([,id])=>!["services","finn"].includes(id)).map(([label,id]) =>
              <a key={id} href={homeHref + "#" + id}>{label}</a>)}
          </nav>
          <nav aria-label="Leistungsübersicht">
            <strong>Leistungen</strong>
            <a href={showServicePages ? "/webdesign-zeven" : homeHref + "#angebot-web"}>Webdesign in Zeven</a>
            {showServicePages && <a href="/website-erstellen-lassen">Website-Kosten &amp; Ablauf</a>}
            <a href={showServicePages ? "/ki-chatbots" : homeHref + "#finn"}>Digitale Assistenten</a>
            <a href={showServicePages ? "/website-betreuung" : homeHref + "#extras"}>Website-Betreuung</a>
            <a href={homeHref + "#angebot-software"}>Softwareideen</a>
            <a href={homeHref + "#angebot-automation"}>Automatisierung</a>
          </nav>
          <nav aria-label="Kontaktwege">
            <strong>Kontakt</strong>
            <a href={studio.tel}>{studio.phone}</a><a href={"mailto:" + studio.email}>{studio.email}</a>
            <a href={studio.whatsapp} rel="noreferrer">WhatsApp&nbsp;<LinkArrow /></a><a href={homeHref + "#kontakt"}>Projekt anfragen</a>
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
