// Add commissioned work only after the client has approved public use of the name and media.
type Project = {
  key: string; kind: "Demo" | "Kundenprojekt"; title: string; type: string;
  goal: string; feature: string; url: string; image: string; phone?: string; alt: string;
  phoneAlt?: string;
};
export const projects: Project[] = [
  {
    key: "riva", kind: "Demo", title: "RIVA", type: "Restaurant",
    goal: "Speisekarte durchstöbern, Lieblingsgerichte merken und einen Tisch für den Abend auswählen.",
    feature: "Probier aus, wie sich die verfügbaren Tische mit der Gruppengröße ändern. Finn hilft bei Fragen zur Karte und zur Reservierung.",
    url: "https://riva.coresites-studio.de/",
    image: "/portfolio/riva.webp",
    alt: "RIVA – Die Osteria mit einem Teller frischer Pasta",
  },
  {
    key: "atelier-haar", kind: "Demo", title: "Atelier Haar", type: "Friseursalon",
    goal: "Vom Haarschnitt bis zur Balayage siehst du vor der Terminwahl, wie viel Zeit und Geld du einplanen solltest.",
    feature: "Kombiniere mehrere Leistungen und wähle anschließend eine Person aus dem Team. Die Terminauswahl berücksichtigt die Gesamtdauer.",
    url: "https://atelier-haar.coresites-studio.de/",
    image: "/portfolio/atelier-haar.webp",
    alt: "Atelier Haar – Salon mit einem Porträt in warmen Brauntönen",
  },
  {
    key: "werkraum", kind: "Demo", title: "WERKRAUM", type: "Heizung & Sanitär",
    goal: "Das neue Bad im Vorher-Nachher-Vergleich ansehen, Kosten schätzen und das Einsatzgebiet per Postleitzahl prüfen.",
    feature: "Verschiebe den Regler im Beispielprojekt und teste den Kostenrechner. Anschließend kannst du eine Terminanfrage durchspielen.",
    url: "https://werkraum.coresites-studio.de/",
    image: "/portfolio/werkraum.webp",
    alt: "WERKRAUM – Ein Monteur und sein Servicewagen vor einem Wohnhaus",
  },
  {
    key: "linde", kind: "Demo", title: "Linde", type: "Zahnarztpraxis",
    goal: "Eine Behandlung auswählen, die Dauer prüfen und einen passenden Termin finden.",
    feature: "Teste den Ablauf für eine Kontrolle oder Zahnreinigung. Die Praxis zeigt passende Uhrzeiten, ohne persönliche Daten abzufragen.",
    url: "https://linde.coresites-studio.de/",
    image: "/portfolio/linde.webp",
    alt: "Linde – Eine Zahnärztin im Gespräch mit einer Patientin",
  },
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
