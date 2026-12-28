import StudioPage, { Address } from "@/components/StudioPage";
import { taxNotice, siteUrl } from "@/lib/studio";

export const metadata = { title:"Impressum", robots:{index:false}, alternates:{canonical:siteUrl+"/impressum"} };
export default function Impressum() {
  return <StudioPage title="Impressum">
    <h2>Angaben gemäß § 5 DDG</h2>
    <Address />
    <h2>Umsatzsteuer</h2>
    <p>{taxNotice}</p>
    <h2>Inhaltlich verantwortlich</h2>
    <p>Leon Schächtel unter der oben angegebenen Anschrift.</p>
  </StudioPage>;
}
