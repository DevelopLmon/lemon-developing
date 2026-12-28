// Freigegebene Fakten und Trainingsbeispiele. Alle Einträge sind öffentlich.
export const cafe = {
  title: "Café Bohne · fiktiv", demo: true,
  welcome: "Hallo! Ich bin Finn, der digitale Assistent von Café Bohne. Frag mich nach unseren Öffnungszeiten, der Bezahlung oder einem Tisch.",
  ideas: ["Wann habt ihr samstags auf?", "Geht Kartenzahlung?", "Ist ein Tisch für vier frei?"],
  topics: {
    hours: {
      samples: ["Öffnungszeiten", "wann habt ihr auf", "geöffnet","offen heute","schon auf","am Samstag","habt ihr auf","wann habt ihr samstags auf","Wann kann ich samstags kommen","Samstag auf","wie spät", "ab wann seid ihr da", "welche Uhrzeit", "offen", "wann macht ihr zu", "bis wann kann ich kommen", "wie lange hat das Café auf", "wie lang habt ihr geöffnet", "Wann schließt ihr", "ab wie viel Uhr ist auf", "Öffnungszeit", "wann öffnet das Café", "wann geht es bei euch los", "wie lange geht die Küche"],
      answer: "Samstags ist von 9 bis 16 Uhr geöffnet. Die Küche schließt um 15 Uhr. Für andere Tage habe ich keine bestätigten Zeiten.",
    },
    pay: {
      samples: ["Karte", "Kartenzahlung", "bezahlen", "Bezahlung", "bar zahlen", "bargeldlos", "geht auch mit Karte", "nehmt ihr Bargeld", "Zahlungsarten", "Zahlung", "kann ich mit Karte zahlen", "wie bezahle ich", "nur Bares", "EC Karte", "Kreditkarte"],
      answer: "Du kannst bar oder mit Karte bezahlen. Welche Karten im Einzelnen akzeptiert werden, müsste das Team bestätigen.",
    },
    table: {
      samples: ["reservieren", "Tisch buchen", "Tisch frei", "Reservierung", "Platz für zwei", "habt ihr Plätze", "für drei Leute", "Tisch für vier", "Platz reservieren", "zum Frühstück anmelden", "Tische verfügbar", "etwas vorbestellen"],
      answer: "Ich habe keinen Zugriff auf den Belegungsplan. Eine Reservierung kann nur das Team bestätigen. Für welchen Tag und wie viele Personen möchtest du anfragen?",
    },
  },
};

export function studio(prices) {
  function eur(value) { return value.toLocaleString("de-DE", {maximumFractionDigits:2}) + " €"; }
  return {
    title: "CoreSites Studio", contact:"#kontakt", prices,
    welcome: "Moin, ich bin Finn. Ich helfe dir bei der Auswahl deiner Website, rechne die Kosten aus oder bereite eine Rückrufnotiz vor.",
    ideas: ["Website mit Chatbot und Betreuung?", "Was kostet nur Finn?", "Ich möchte einen Rückruf"],
    topics: {
      web: {
        samples: ["Website", "Webseite","Hompage","Internetauftritt für meinen Betrieb","Webdesign", "Homepage", "ich brauche eine seite", "neue internetseite", "internetauftritt", "mein Geschäft online", "online gehen", "neue Webseite erstellen lassen", "lokaler betrieb webauftritt", "ich möchte eine Homepage", "landingpage", "onepager", "einfache seite", "einen webauftritt gestalten", "Starter", "was ist im Starter enthalten", "preis für eine seite", "eine Website für meinen Laden", "wie teuer wird eine website", "kleine Seite erstellen lassen"],
        answer: "Starter umfasst eine Seite für Handy und PC, Texte, Kontaktformular, lokale Suchgrundlagen und einen Monat Support. Zwei Korrekturrunden sind inklusive.",
      },
      pro: {
        samples: ["Pro", "pro paket", "mehrere Seiten", "fünf unterseiten", "cms", "selber pflegen", "selbst bearbeiten", "Inhalte selbst ändern", "mehrseitige Webseite", "blog selbst verwalten", "acht Seiten", "Bilder später selbst ändern", "kann ich die Seite selber aktualisieren"],
        answer: "Pro bietet bis zu acht Seiten, ein Redaktionssystem für eigene Änderungen und drei Monate Support. Zwei Korrekturrunden sind inklusive.",
      },
      premium: {
        samples: ["Premium", "Premium Website", "individuelle Funktionen", "spezielle funktionen", "maßgeschneidert", "umfangreiche Seite", "Sonderfunktionen", "mehr als acht seiten", "spezielle Webanwendung"],
        answer: "Bei Premium vereinbaren wir Seitenzahl und individuelle Funktionen vorab. Enthalten sind zwei Korrekturrunden und zwölf Monate Wartung mit technischen Updates, Link- und Formulartests und zugehörigen Fehlerbehebungen.",
      },
      bot: {
        samples: ["Finn", "KI Chatbot", "Chat Bot", "Chatbot","wie teuer ist so ein bot","Bot","Chatbot monatlich", "bot einbauen", "automatisch antworten", "KI Assistent", "was kostet nur Finn", "digitaler Assistent", "fragen beantworten lassen", "automatische Kundenbetreuung im Chat", "Kundenanfragen automatisieren", "Chat auf bestehender Seite integrieren", "was kann Finn", "wie funktioniert der chatbot", "KI Kosten", "Laufende Kosten für die KI", "Chatfunktion", "einrichten von Finn", "wie teuer ist der bot"],
        answer: "Die Einrichtung umfasst einen Chatbot auf einer Website mit bis zu zehn abgestimmten Fragen, Test und Kontaktlink. Eine laufende KI-Gebühr kann je nach Anbieter hinzukommen. Buchungssysteme sind separat.",
      },
      care: {
        samples: ["Betreuung", "monatlich", "monatliche Betreuung", "pro Monat", "was kostet die Pflege", "Websitepflege", "Pflegepaket", "Wartung", "laufende Kosten", "was zahle ich monatlich", "macht ihr Updates", "Preise ändern lassen", "Texte aktualisieren", "Bilder austauschen", "Support", "was passiert nach dem Start", "wieviel kostet der monatliche Service", "was ist enthalten bei der Betreuung", "Pflege pro Monat"],
        answer: "Die optionale Betreuung umfasst monatlich bis zu 30 Minuten Text- oder Bildänderungen, einen Link- und Formulartest und einen Kurzbericht. Sie beginnt nach dem enthaltenen Support bzw. der Wartung.",
      },
      timing: {
        samples: ["Dauer", "wie lang braucht ihr dafür", "wie lang dauert es", "Zeitplan", "Termin bis zur Fertigstellung", "wie schnell seid ihr", "wann fertig", "Lieferzeit", "wann ist die Seite online", "wie viel Zeit braucht ihr", "wann könnt ihr anfangen", "wie viele Tage", "in zwei Wochen fertig"],
        answer: "Wir stimmen den Zeitplan vorab ab. Wie viele Seiten brauchst du und wann soll die Website online gehen?",
      },
      start: {
        samples: ["wie läuft das ab", "Ablauf", "erster Schritt", "was muss ich vorbereiten", "was braucht ihr von mir", "wie fange ich an", "Erstgespräch", "zusammenarbeiten", "wie starten wir","wann kann ich loslegen","wann können wir loslegen", "was muss ich liefern", "welche Informationen braucht ihr", "anforderungen"],
        answer: "Im kostenlosen Erstgespräch klären wir dein Ziel. Danach bekommst du ein Angebot mit Preis und Termin. Hast du schon eigene Texte und Fotos?",
      },
      domain: {
        samples: ["Domain", "Hosting", "Webadresse behalten", "meine eigene domain", "vorhandene Domain mitnehmen", "Hoster", "umziehen", "Domainkosten", "Adresse übernehmen"],
        answer: "Wir prüfen, ob sich deine bestehende Domain weiterverwenden lässt. Laufende Domain- und Hostingkosten stehen getrennt im Angebot.",
      },
      overview: {
        samples: ["Wie viel kostet es", "Preis", "Preise", "Kosten", "was kostet das", "Kostenvoranschlag","Was macht ihr genau","Preisliste", "wie teuer", "wie viel Geld muss ich ausgeben", "Pakete", "Leistungen", "Angebote", "was bietet ihr an", "was macht ihr", "was habt ihr", "wie teuer seid ihr", "welches paket ist das richtige"],
        answer: "Eine Website startet bei " + eur(prices.starter) + ", die Chatbot-Einrichtung bei " + eur(prices.chatbot) + " und die Betreuung bei " + eur(prices.care) + " im Monat. Gemäß § 19 UStG fällt keine Umsatzsteuer an. Was davon brauchst du?",
      },
    },
  };
}

export const shared = {
  greet: ["Hallo", "Moin", "Hey", "Hi", "Guten Tag", "Hallo Finn", "Servus", "wer bist du", "Guten Abend", "Grüß dich"],
  thanks: ["Danke", "vielen Dank", "Dankeschön", "alles klar", "passt danke", "bis bald", "tschüss"],
  callback: ["Rückruf", "bitte zurückrufen", "ruf mich mal an", "könnt ihr mich anrufen", "ruft mich bitte zurück", "Rückrufwunsch", "telefonisch melden", "kann mich jemand kontaktieren", "zurückgerufen werden", "bitte rufen Sie mich zurück", "mit mir telefonieren", "kannst du mich morgen anrufen", "telefontermin"],
  human: ["Kontakt", "mit einem Menschen sprechen", "Mitarbeiter", "Kundenservice", "Telefonnummer", "wie erreiche ich euch", "an wen wenden", "E Mail", "mit dem Team sprechen", "Beratung", "persönlicher Ansprechpartner"],
};
