// Add commissioned work only after the client has approved public use of the name and media.
type Project = {
  key: string; kind: "Demo" | "Kundenprojekt"; title: string; type: string;
  goal: string; feature: string; url: string; image: string; phone: string; alt: string;
  phoneAlt?: string;
};
export const projects: Project[] = [
  {
    key: "bademuehlen", kind: "Demo", title: "Bademühlen", type: "Dorfleben",
    goal: "Eigenständiges Demoprojekt von CoreSites Studio ohne Kundenauftrag. Der Entwurf zeigt, wie Einheimische und Gäste Termine und Ausflugsziele in Bademühlen finden.",
    feature: "Die Startseite führt vom Mühlenteich zur Ortsgeschichte. Der Kalender bündelt Veranstaltungen. Unter „Natur & Wandern“ lassen sich Spaziergänge planen. Die Vorschau zeigt beide Bildschirmgrößen.",
    url: "https://pony-mud-30754269.figma.site/",
    image: "/portfolio/bademuehlen-desktop.webp",
    phone: "/portfolio/bademuehlen-mobil.webp",
    phoneAlt: "Bademühlen auf dem Smartphone – Startseite des Demoprojekts mit dem Mühlenteich",
    alt: "Startseite der Bademühlen-Demo mit Blick über den Mühlenteich und Navigation zu Kalender, Natur und Geschichte",
  },
];
