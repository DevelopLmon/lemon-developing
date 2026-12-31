import { legalMetadata } from "@/lib/legalMetadata";
import StudioPage, { Address } from "@/components/StudioPage";
import { taxNotice, studio } from "@/lib/studio";

export const metadata = legalMetadata(
  "/impressum", "Impressum",
  "Anbieter und Kontakt für CoreSites Studio in Zeven. Hier findest du die Anschrift und Kontaktdaten von Leon Schächtel.",
);
export default function Impressum() {
  return <StudioPage title="Impressum">
    <h2>Angaben gemäß § 5 DDG</h2>
    <p>{studio.name} ist die Geschäftsbezeichnung des Einzelunternehmens von {studio.owner}.</p>
    <h2>Inhaber und Kontakt</h2>
    <Address />
    <h2>Umsatzsteuer</h2>
    <p>{taxNotice}</p>
    <h2>Verantwortlich für die Inhalte</h2>
    <p>{studio.owner}, {studio.street}, {studio.postcode} {studio.city}, Deutschland.</p>
  </StudioPage>;
}
