import type { Metadata } from "next";
import { siteUrl } from "@/lib/studio";
import type { Prices } from "@/lib/offers";

type ServicePage = {
  nav: string; title: string; description: string; kicker: string; h1: string; lead: string;
  priceKey: keyof Prices; priceUnit: string; priceLabel: string; secondary: [string, string];
  sectionTitle: string; sectionIntro: string; cards: [string, string][];
  processTitle: string; steps: [string, string][]; faqs: [string, string][];
  cta: string; showPackages?: boolean;
};

export const servicePages = {
  "webdesign-zeven": {
    "nav": "Webdesign in Zeven",
    "title": "Webdesign in Zeven für lokale Unternehmen",
    "description": "Professionelle Websites für Betriebe in Zeven und Umgebung. Individuelles Webdesign für Handy und PC, lokale SEO-Grundlagen und persönliche Beratung.",
    "kicker": "Webdesign · Zeven und Umgebung",
    "h1": "Webdesign in Zeven, das deinen Betrieb sichtbar macht.",
    "lead": "Deine Kunden sollen sofort verstehen, was du anbietest, wo du tätig bist und wie sie dich erreichen. Ich gestalte eine Website, die zu deinem Betrieb passt – für Kunden in Zeven, Heeslingen, Sittensen und der Umgebung.",
    "priceKey": "starter",
    "priceUnit": "einmalig",
    "priceLabel": "Website",
    "secondary": [
      "Projekte ansehen",
      "/#portfolio"
    ],
    "sectionTitle": "Eine Website, die im Alltag funktioniert",
    "sectionIntro": "Nicht jede Website braucht dieselben Funktionen. Im Erstgespräch klären wir, welche Inhalte deinen Kunden wirklich helfen.",
    "cards": [
      [
        "Für Handwerksbetriebe",
        "Leistungen, Einsatzgebiet und ein Anfrageformular machen aus einer allgemeinen Nachricht eine konkrete Projektanfrage."
      ],
      [
        "Für lokale Geschäfte & Gastronomie",
        "Öffnungszeiten, Angebote, Standort und Kontaktmöglichkeiten sind schnell auffindbar – auch unterwegs."
      ],
      [
        "Für Selbstständige & Dienstleister",
        "Eine klare Leistungsübersicht, Arbeitsproben und persönliche Kontaktwege vermitteln, was du anbietest."
      ]
    ],
    "processTitle": "Von der Idee zur fertigen Website",
    "steps": [
      [
        "Ziel & Inhalte klären",
        "Wir sprechen über deinen Betrieb, bestehende Inhalte, deine Kunden und den gewünschten Umfang."
      ],
      [
        "Entwurf ansehen",
        "Du bekommst eine Vorschau für Handy und PC. Zwei Korrekturrunden sind in den Website-Paketen vorgesehen."
      ],
      [
        "Veröffentlichen & übergeben",
        "Nach deiner Freigabe richte ich die vereinbarte Domain und das Hosting ein und erkläre dir die Bedienung."
      ]
    ],
    "faqs": [
      [
        "Kann ich eine bestehende Website überarbeiten lassen?",
        "Ja. Ich prüfe, welche Inhalte, Funktionen und URLs erhalten bleiben können und welche Änderungen sinnvoll sind."
      ],
      [
        "Wird meine Website bei Google gefunden?",
        "Ich berücksichtige technische Grundlagen wie Seitentitel, Struktur und mobile Darstellung. Die Indexierung und konkrete Positionen bei Google kann niemand garantieren."
      ],
      [
        "Muss ich für das Erstgespräch nach Zeven kommen?",
        "Nein. Die Projektplanung kann online stattfinden. Wir klären gemeinsam, welcher Kontaktweg für dich am besten passt."
      ]
    ],
    "cta": "Deine Website für Zeven planen"
  },
  "website-erstellen-lassen": {
    "nav": "Website erstellen lassen",
    "title": "Website erstellen lassen – Kosten und Ablauf",
    "description": "Was kostet eine professionelle Website? Vergleiche Starter, Pro und Premium, erfahre mehr über laufende Kosten und den Projektablauf bei CoreSites Studio.",
    "kicker": "Website · Preise & Ablauf",
    "h1": "Eine Website erstellen lassen – mit klaren Kosten.",
    "lead": "Ob kompakte Unternehmensseite oder umfangreicher Internetauftritt: Wähle zunächst den passenden Rahmen. Den verbindlichen Preis erhältst du nach einem persönlichen, kostenlosen Erstgespräch.",
    "priceKey": "starter",
    "priceUnit": "einmalig",
    "priceLabel": "Starter-Paket",
    "secondary": [
      "Pakete vergleichen",
      "/#pakete"
    ],
    "sectionTitle": "Was beeinflusst den Preis?",
    "sectionIntro": "Die Startpreise geben Orientierung. Seitenumfang, vorhandene Inhalte und zusätzliche Funktionen bestimmen den tatsächlichen Aufwand.",
    "cards": [
      [
        "Umfang & Inhalte",
        "Eine einzelne Seite mit Kontaktmöglichkeit ist überschaubarer als mehrere eigenständige Leistungsseiten. Eigene Fotos und vorhandene Texte können die Vorbereitung erleichtern."
      ],
      [
        "Funktionen & Integration",
        "Ein einfacher Kontaktweg unterscheidet sich von einem individuell entwickelten Kundenbereich oder Buchungssystem. Sonderfunktionen werden separat vereinbart."
      ],
      [
        "Laufende Kosten",
        "Domain, Hosting und gegebenenfalls externe Dienste verursachen laufende Gebühren. Im Angebot stehen diese separat mit ihrem Abrechnungszeitraum."
      ]
    ],
    "processTitle": "So läuft dein Auftrag ab",
    "steps": [
      [
        "Kostenloses Erstgespräch",
        "Wir klären Ziele, Zielgruppe, Seitenzahl, Funktionen und den Zeitrahmen."
      ],
      [
        "Angebot & Entwurf",
        "Du erhältst ein individuelles Angebot. Nach Beauftragung entsteht die Website mit zwei Korrekturrunden."
      ],
      [
        "Freigabe & Übergabe",
        "Nach Abnahme wird die vereinbarte Website veröffentlicht. Support oder Wartung richten sich nach dem gewählten Paket."
      ]
    ],
    "faqs": [
      [
        "Was ist im Starter-Paket enthalten?",
        "Eine Seite für Handy und PC, Texte und Kontaktformular, lokale SEO-Grundlagen, Einrichtung von Hosting und verschlüsselter Verbindung sowie ein Monat Support."
      ],
      [
        "Kann ich die Seite selbst bearbeiten?",
        "Im Pro-Paket kannst du vereinbarte Inhalte selbst bearbeiten. Bei Premium klären wir den gewünschten Bearbeitungsumfang individuell."
      ],
      [
        "Muss ich einen monatlichen Vertrag abschließen?",
        "Nein. Eine Website kann ohne zusätzliche monatliche Betreuung beauftragt werden. Domain und Hosting haben jedoch eigene laufende Anbieterkosten."
      ]
    ],
    "cta": "Unverbindliches Website-Angebot besprechen",
    "showPackages": true
  },
  "ki-chatbots": {
    "nav": "Digitale Assistenten",
    "title": "KI-Chatbots und digitale Assistenten für Unternehmen",
    "description": "Finn beantwortet wiederkehrende Kundenfragen mit geprüften Antworten. Digitale Assistenten für Websites in Zeven und Umgebung – mit Demo und persönlicher Einrichtung.",
    "kicker": "Digitale Assistenten · Finn",
    "h1": "Häufige Kundenfragen beantworten – auch nach Feierabend.",
    "lead": "Mit Finn ergänzt du deine Website um einen digitalen Assistenten. Du bestimmst, welche Antworten dein Betrieb freigibt. Offene Anliegen lassen sich an deinen bestehenden Kontaktweg weiterleiten.",
    "priceKey": "chatbot",
    "priceUnit": "einmalig",
    "priceLabel": "Finn einrichten",
    "secondary": [
      "Finn ausprobieren",
      "/#finn"
    ],
    "sectionTitle": "Wobei Finn deinen Betrieb unterstützen kann",
    "sectionIntro": "Eine digitale Hilfe für wiederkehrende Fragen spart Suchwege. Sie ersetzt nicht die persönliche Entscheidung deines Betriebs.",
    "cards": [
      [
        "Informationen bereitstellen",
        "Öffnungszeiten, Bezahlmöglichkeiten, Leistungen oder Anfahrtsinformationen lassen sich mit vorher abgestimmten Antworten erklären."
      ],
      [
        "Anfragen vorbereiten",
        "Bei offenen Anliegen kann Finn eine Rückrufnotiz vorbereiten. Der Kunde entscheidet, ob er sie ins Formular übernimmt."
      ],
      [
        "Grenzen klar bestimmen",
        "Finn erteilt keine Aufträge und bestätigt keine Termine. Externe KI-Dienste, Buchungssysteme oder zusätzliche Integrationen müssen gesondert vereinbart werden."
      ]
    ],
    "processTitle": "Vom Fragenkatalog zum digitalen Assistenten",
    "steps": [
      [
        "Typische Fragen sammeln",
        "Wir ermitteln, was deine Kunden regelmäßig wissen möchten."
      ],
      [
        "Antworten abstimmen",
        "Du prüfst die Inhalte. Im Grundumfang sind bis zu zehn Fragen mit abgestimmten Antworten enthalten."
      ],
      [
        "Einrichten & testen",
        "Ich baue Finn auf einer Website ein, teste die vereinbarten Antworten und hinterlege einen Kontaktlink für offene Fragen."
      ]
    ],
    "faqs": [
      [
        "Ist Finn eine frei antwortende KI?",
        "Die Grundversion erkennt Themen und nutzt vorbereitete, abgestimmte Antworten. Eine externe KI ist nur nach gesonderter Vereinbarung Teil der Lösung."
      ],
      [
        "Kann Finn auf meiner bestehenden Website eingebaut werden?",
        "Ich prüfe die technische Einbindung anhand deiner vorhandenen Website. Eine monatliche Betreuung ist dafür nicht zwingend erforderlich."
      ],
      [
        "Entstehen laufende KI-Kosten?",
        "Die Grund-Einrichtung ist eine einmalige Leistung. Bei einem zusätzlichen externen KI-Dienst können Nutzungsgebühren anfallen, die ich vorab separat ausweise."
      ]
    ],
    "cta": "Finn für deinen Betrieb besprechen"
  },
  "website-betreuung": {
    "nav": "Website-Betreuung",
    "title": "Website-Wartung und Betreuung für Unternehmen",
    "description": "Persönliche Website-Betreuung für Betriebe in Zeven: Inhaltsänderungen, regelmäßige Link- und Formulartests sowie klare Konditionen für laufende Leistungen.",
    "kicker": "Website-Betreuung · Zeven",
    "h1": "Deine Website aktuell halten, ohne alles selbst zu machen.",
    "lead": "Preise, Öffnungszeiten und Fotos ändern sich. Mit einer vereinbarten Betreuung kannst du mir freigegebene Inhalte schicken und dich auf deinen Betrieb konzentrieren.",
    "priceKey": "care",
    "priceUnit": "pro Monat",
    "priceLabel": "Monatliche Betreuung",
    "secondary": [
      "Leistungen ansehen",
      "/#extras"
    ],
    "sectionTitle": "Was die laufende Betreuung umfasst",
    "sectionIntro": "Die monatliche Betreuung ist eine optionale, eigenständige Leistung. Vorab prüfen wir, was an deiner Website tatsächlich benötigt wird.",
    "cards": [
      [
        "Inhalte aktualisieren",
        "Bis zu 30 Minuten im Monat für freigegebene Text- und Bildänderungen auf bestehenden Seiten. Nicht genutzte Minuten verfallen am Monatsende."
      ],
      [
        "Kontaktwege testen",
        "Monatlicher Test von Links und Kontaktformular, damit Probleme auffallen. Umfangreichere Reparaturen oder neue Funktionen vereinbaren wir separat."
      ],
      [
        "Überblick behalten",
        "Du erhältst einen kurzen Bericht über die erledigten Arbeiten. Der genaue Leistungsumfang und Preis stehen im Angebot."
      ]
    ],
    "processTitle": "So organisieren wir die Betreuung",
    "steps": [
      [
        "Website prüfen",
        "Wir klären, wie die Website betrieben wird und welche Zugänge oder Änderungsmöglichkeiten bestehen."
      ],
      [
        "Umfang abstimmen",
        "Du erhältst ein Angebot. Wir legen fest, wie du Änderungen übermittelst und wie ich die Arbeiten dokumentiere."
      ],
      [
        "Laufende Pflege",
        "Ich setze vereinbarte, freigegebene Änderungen um und prüfe die Kontaktwege im vereinbarten Rahmen."
      ]
    ],
    "faqs": [
      [
        "Sind Wartung und Betreuung dasselbe?",
        "Nein. Die Premium-Wartung umfasst zwölf Monate Updates der eingebauten Komponenten, Link- und Formulartests sowie die Behebung von Fehlern daran. Neue Funktionen und laufende Inhaltsänderungen sind zusätzliche Leistungen."
      ],
      [
        "Kann ich eine fremd erstellte Website betreuen lassen?",
        "Ja, sofern die technischen Voraussetzungen passen. Vor dem Angebot prüfe ich deine bestehende Website und die Änderungsmöglichkeiten."
      ],
      [
        "Wie kann ich die Betreuung kündigen?",
        "Sie läuft unbefristet. Beide Seiten können mit 14 Tagen Frist zum Monatsende in Textform kündigen, zum Beispiel per E-Mail."
      ],
      [
        "Wann beginnt die Betreuung bei einer neuen Website?",
        "Frühestens nach dem im Paket enthaltenen Support oder der Wartung. Die Betreuung wird separat beauftragt und startet nicht automatisch."
      ]
    ],
    "cta": "Betreuung unverbindlich besprechen"
  }
} satisfies Record<string, ServicePage>;
export type ServiceSlug = keyof typeof servicePages;
export const serviceSlugs = Object.keys(servicePages) as ServiceSlug[];

export function serviceMetadata(slug: ServiceSlug): Metadata {
  const page = servicePages[slug];
  const url = siteUrl + "/" + slug;
  const title = page.title + " | CoreSites Studio";
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "de_DE", url, siteName: "CoreSites Studio",
      title, description: page.description,
      images: [{ url: siteUrl + "/opengraph-image", width: 1200, height: 630, alt: "CoreSites Studio in Zeven" }],
    },
    twitter: { card: "summary_large_image", title, description: page.description, images: [siteUrl + "/opengraph-image"] },
  };
}

export function detailPage(slug: ServiceSlug): ServicePage {
  return servicePages[slug];
}
