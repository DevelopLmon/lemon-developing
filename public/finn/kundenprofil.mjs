// Vorlage für eine eigene Website. Nur geprüfte, öffentliche Angaben eintragen.
// Gib jedem Thema mehrere unterschiedlich formulierte Beispielfragen.
export default {
  title: "Beispielbetrieb · Demo", demo: true,
  welcome: "Hallo! Ich bin Finn. Was möchtest du über unseren Betrieb wissen?",
  ideas: ["Welche Leistungen habt ihr?", "Wann kann ich vorbeikommen?"],
  topics: {
    service: {
      samples: ["Leistungen", "euer Angebot", "Was bietet ihr an", "Was macht ihr genau","Was macht ihr", "Welche Produkte habt ihr", "was kann ich bei euch machen lassen"],
      answer: "In diesem Beispiel bieten wir eine Beratung und einen Montageservice an. Wofür interessierst du dich?",
    },
    time: {
      samples: ["Öffnungszeiten", "Sprechzeiten", "wann habt ihr offen","wann habt ihr auf", "wann darf ich vorbeikommen", "habt ihr auf", "wann seid ihr da", "geöffnet", "wie lange ist geöffnet"],
      answer: "Unser fiktiver Betrieb ist montags bis freitags von 9 bis 16 Uhr geöffnet.",
    },
  },
  // Optional eine vorhandene Kontaktseite verlinken, z. B. "/kontakt".
  contact: "",
};
