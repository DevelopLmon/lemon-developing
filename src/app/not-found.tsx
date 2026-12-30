import StudioPage from "@/components/StudioPage";

export default function NotFound() {
  return <StudioPage title="Diese Seite fehlt." label="Fehler 404">
    <p>Der Link ist veraltet oder die Adresse stimmt nicht. Hier findest du ausgewählte Projekte und kannst Leon direkt erreichen.</p>
    <div className="cs-buttons">
      <a className="cs-button" href="/#portfolio">Projekte ansehen</a>
      <a className="cs-button cs-outline" href="/#kontakt">Projekt anfragen</a>
    </div>
  </StudioPage>;
}
