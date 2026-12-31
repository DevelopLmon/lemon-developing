import { legalMetadata } from "@/lib/legalMetadata";
import StudioPage, { Address } from "@/components/StudioPage";
import { onlineEnabled } from "@/lib/finnOnline";
import { officeMailStatus } from "@/lib/officeMail";

export const metadata = legalMetadata(
  "/datenschutz", "Datenschutz",
  "Wie CoreSites Studio Daten beim Besuch der Website, bei Anfragen und bei der Nutzung des digitalen Assistenten Finn verarbeitet.",
);
export const dynamic = "force-dynamic";

export default function Datenschutz() {
  const preview = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1";
  // The review build has no production credentials. Show the observed public configuration
  // as a dated snapshot and explain separately what the preview actually does.
  const mail = preview ? "browser" : officeMailStatus();
  const database = process.env.DATABASE_URL || "";
  const remote = /^(libsql|https?):/i.test(database);
  const turso = preview || /^(?:libsql|https?):\/\/[a-z0-9.-]+\.turso\.io(?::\d+)?(?:[/?]|$)/i.test(database);
  const emailJS = mail === "emailjs" || mail === "browser";
  const online = onlineEnabled();
  return (
    <StudioPage title="Datenschutz">
      <p>Stand 30. Dezember 2026</p>
      {preview && <p><strong>Vorschau.</strong> Die folgenden Angaben beschreiben die öffentliche Website zum angegebenen Stand. In dieser Vorschau bleiben deine Formulareingaben im aktuellen Tab. Es wird keine Kundenanfrage gespeichert. Verwende nur Beispieldaten. Ein gesonderter Versandtest nutzt, falls verfügbar, einen festen Mustertext. Externe Links und Kontaktwege führen zu echten Diensten.</p>}
      <h2>Verantwortlicher</h2>
      <Address />
      <p>Für Fragen zum Datenschutz und zur Ausübung deiner Rechte erreichst du mich unter den oben genannten Kontaktdaten.</p>

      <h2>Aufruf der Website</h2>
      <p>Die Domain verwalte ich bei <a href="https://www.hostinger.com/legal/privacy-policy">Hostinger</a>. Bei der Auflösung der Webadresse über das Domain Name System (DNS) können die beteiligten Dienste den Domainnamen, die Uhrzeit und die IP-Adresse des anfragenden Systems verarbeiten.</p>
      <p><a href="https://vercel.com/legal/privacy-notice">Vercel</a> liefert die Website aus. Dabei fallen technische Daten wie IP-Adresse, Zeitpunkt, aufgerufene Adresse, Browser und Antwortstatus an. Diese Daten dienen dem sicheren Betrieb, der Erreichbarkeit und der Fehleranalyse. Das sind meine berechtigten Interessen nach Art. 6 Abs. 1 Buchst. f DSGVO.</p>
      <p>Für die Serverfunktionen der Website ist bei Vercel die Region Washington, D.C. (USA) eingestellt. Wenn du das Kontaktformular auf der öffentlichen Website abschickst, werden deine Angaben dort verarbeitet. Die Region der Serverfunktionen sagt nichts darüber aus, wo die Datenbank betrieben wird.</p>
      <p>Schriften und Projektbilder werden mit der Website ausgeliefert. Bei GitHub liegt der Quellcode. Das Kontaktformular überträgt deine Eingaben nicht in das GitHub-Projekt.</p>

      <h2>Anfragen und persönliche Beratung</h2>
      <p>Für eine Anfrage per Formular brauche ich deinen Namen und deine E-Mail-Adresse, damit ich dir antworten kann. Betrieb, Telefonnummer, Projektdetails und Leistungsauswahl sind freiwillig. Für einen Rückruf benötige ich außerdem eine Telefonnummer. Bitte übermittle keine Passwörter oder vertraulichen Unterlagen.</p>
      <p>Bei deiner eigenen Vertragsanbahnung oder einem bestehenden Vertrag gilt Art. 6 Abs. 1 Buchst. b DSGVO. Bei allgemeinen Fragen und wenn du für ein Unternehmen schreibst, ist mein berechtigtes Interesse, deine Anfrage zu beantworten und den geschäftlichen Austausch zu organisieren (Art. 6 Abs. 1 Buchst. f DSGVO). Das gilt auch bei Kontakt per Telefon oder E-Mail.</p>
      <p>Das Formular speichert deine Angaben mit Eingangszeit und Bearbeitungsstatus in der Projektdatenbank. {turso ? <>Für die Datenbank nutze ich <a href="https://turso.tech/privacy-policy">Turso</a>. </> : remote && "Dafür ist ein externer libSQL-Datenbankdienst eingebunden. "}Der Posteingang ist nur mit Administrationsrechten zugänglich. Die Wörter „Rückruf“ und „Rueckruf“ sowie eine übernommene Rückrufnotiz markieren die Anfrage für eine persönliche Prüfung. Die Markierung löst weder einen Anruf noch eine Beauftragung aus.</p>
      <p>Zur Abwehr von Spam prüft der Server die Herkunft und Größe der Anfrage sowie ein für Besucher ausgeblendetes Feld. Zeitlich begrenzte Zähler beruhen auf pseudonymen Kennungen aus der Netzwerk- oder E-Mail-Adresse oder auf einer gemeinsamen Kennung. Rechtsgrundlage ist mein berechtigtes Interesse am Schutz vor Missbrauch (Art. 6 Abs. 1 Buchst. f DSGVO).</p>

      <h2>E-Mail und Benachrichtigungen</h2>
      <p>Mein Geschäftspostfach und die zugehörigen Alias-Adressen liegen bei Hostinger. Bei E-Mails werden Absender, Empfänger, Zeitpunkt, Betreff, Inhalt und gegebenenfalls Anhänge verarbeitet.</p>
      {emailJS && <p>Für die Benachrichtigung nutze ich <a href="https://www.emailjs.com/legal/privacy-policy/">EmailJS</a> mit einem verbundenen <a href="https://privacy.microsoft.com/de-de/privacystatement">Microsoft-Outlook-Postfach</a>. {mail === "browser" ? "Nach der Speicherung sendet dein Browser die Formulardaten und den Zeitpunkt direkt an EmailJS. Dabei erhält der Dienst auch technische Verbindungsdaten wie deine IP-Adresse." : "Der Server übermittelt die Formulardaten und den Zeitpunkt an EmailJS."}</p>}
      {mail === "resend" && <p>Der Server übermittelt die Angaben für die Benachrichtigung an <a href="https://resend.com/legal/privacy-policy">Resend</a>.</p>}
      {mail !== "inactive" && <p>Die Büromail enthält deine Anfrage und bei einer Paketauswahl eine unverbindliche Kostenschätzung. Die automatische Eingangsbestätigung an deine E-Mail-Adresse enthält keine Kopie deines Freitextes. Sie bestätigt keinen Auftrag und keinen Termin.</p>}

      <h2 id="finn">Der digitale Assistent Finn</h2>
      <p>Finn ordnet Fragen im Browser mithilfe von Beispieltexten und Regeln einem Thema zu. Er zeigt vorbereitete Antworten und berechnet Preise aus der Preisliste. Die Verarbeitung dient der von dir gewünschten Vertragsanbahnung oder meinem berechtigten Interesse, allgemeine Fragen direkt zu beantworten (Art. 6 Abs. 1 Buchst. b oder f DSGVO). Es findet keine automatisierte Entscheidung mit rechtlicher oder vergleichbar erheblicher Wirkung statt.</p>
      <p>„Neu starten“ setzt den Chat zurück. Bereits übernommene Angaben bleiben im Formular, bis du sie änderst, entfernst oder die Seite verlässt. Erst beim Absenden werden die Formulardaten übertragen. Die Café-Demo ist fiktiv. Wenn du eine Notiz kopierst, landet sie in der Zwischenablage deines Geräts.</p>
      {online ? <p>Nur wenn du „Diese Frage an OpenAI senden“ wählst, übermittelt der Server den Text dieser einzelnen Frage mit den öffentlichen Studioinformationen an <a href="https://openai.com/de-DE/policies/privacy-policy/">OpenAI</a>. Das erfolgt mit deiner Einwilligung nach Art. 6 Abs. 1 Buchst. a DSGVO. Die Antwort kann Fehler enthalten. Bitte nutze keine persönlichen Daten. Die Anfrage erfolgt ohne Speicherung als abrufbare Antwort. Sicherheitsprotokolle des Anbieters können dennoch anfallen.</p> : <p>Für Finn ist hier kein externer generativer KI-Dienst aktiviert. Die Chatnachrichten bleiben im Browser, solange du daraus keine Angaben ins Formular übernimmst und dieses versendest.</p>}

      <h2>Cookies und Speicher auf deinem Gerät</h2>
      <p>Für die öffentliche Startseite, das Formular und den lokalen Chat setze ich keine Analyse- oder Werbe-Cookies ein. Die Anwendung speichert Chat und Formulareingaben weder im dauerhaften Browserspeicher (Local Storage) noch im Sitzungsspeicher (Session Storage). Die Auswahl bleibt im Arbeitsspeicher der Seite.</p>
      <p>Für den geschützten Bereich verwende ich Auth.js. Beim Anmelden werden Zugangsdaten geprüft und die Kontorolle für den Zugriff ausgewertet. Technisch notwendige Cookies schützen vor gefälschten Anfragen (csrf-token), merken sich das Rücksprungziel (callback-url) und halten die Anmeldung aufrecht (session-token). Die ersten beiden sind Sitzungscookies. Die Anmeldung gilt regulär bis zu 30 Tage, kann bei Nutzung verlängert werden und lässt sich durch Abmelden beenden.</p>
      <p>Grundlage für unbedingt erforderliche Zugriffe auf dein Gerät ist § 25 Abs. 2 Nr. 2 TDDDG. Die Kontoverarbeitung dient der Vertragserfüllung und dem berechtigten Interesse am Schutz vor unbefugtem Zugriff (Art. 6 Abs. 1 Buchst. b und f DSGVO).</p>

      <h2>WhatsApp und Projektlinks</h2>
      <p>Erst wenn du den WhatsApp-Link öffnest, erhält <a href="https://www.whatsapp.com/legal/privacy-policy-eea?lang=de">WhatsApp Ireland</a> Verbindungsdaten wie deine IP-Adresse und Browserangaben. Wenn du mir dort schreibst, verarbeite ich deine Telefonnummer, gegebenenfalls deinen Profilnamen, Zeitpunkte, Nachrichten und gesendete Dateien zur Beantwortung deiner Anfrage. Dafür gelten die oben genannten Rechtsgrundlagen für Anfragen. WhatsApp verarbeitet auch Nutzungs- und Gerätedaten in eigener Verantwortung und kann dabei weitere Meta-Unternehmen einbinden.</p>
      <p>Alternativ erreichst du mich per Telefon, E-Mail oder Kontaktformular. Die Bademühlen-Vorschau lädt keine externe Seite. Erst beim Öffnen der Demo wird eine Verbindung zu <a href="https://www.figma.com/legal/privacy/">Figma</a> hergestellt.</p>

      <h2>Übermittlungen außerhalb des Europäischen Wirtschaftsraums</h2>
      <p>Bei der Verarbeitung in den USA kann für erfasste Übermittlungen an zertifizierte Empfänger der Angemessenheitsbeschluss der EU zum Data Privacy Framework gelten (Art. 45 DSGVO). Für andere Übermittlungen kommen insbesondere EU-Standardvertragsklauseln als Garantien in Betracht (Art. 46 DSGVO).</p>
      <p>Die <a href="https://vercel.com/legal/dpa">Vereinbarung zur Auftragsverarbeitung von Vercel</a> nennt für die Verarbeitung im Auftrag die Tarife Pro und Enterprise. Sie beschreibt unter anderem Standardvertragsklauseln für die erfassten Übermittlungen.</p>
      {preview && <p><strong>Vor der Freigabe zu klären.</strong> Das Projekt nutzt derzeit Vercel Hobby. Für diesen Tarif ist die Vereinbarung zur Auftragsverarbeitung nicht belegt. Vor der Veröffentlichung sind der geschäftliche Tarif, die tatsächlich geltenden Garantien und der Datenbankstandort zu prüfen.</p>}
      <p>Die <a href="https://www.hostinger.com/legal/dpa">Vertragsunterlagen von Hostinger</a> enthalten Standardvertragsklauseln für die erfassten Übermittlungen. {turso && <>Die <a href="https://turso.tech/docs/turso-dpa.pdf">Bedingungen von Turso</a> sehen für Übermittlungen aus dem EWR das Data Privacy Framework und ersatzweise Standardvertragsklauseln vor. </>}{emailJS && <><a href="https://www.emailjs.com/legal/data-protection-agreement/">EmailJS</a> betreibt seine Server in den USA und nennt für den Transfer EU-Standardvertragsklauseln. Microsoft beschreibt in seinen Datenschutzhinweisen ebenfalls Standardvertragsklauseln. </>}WhatsApp erläutert die Garantien für seine eigenen Übermittlungen in der verlinkten Richtlinie.</p>
      <p>Du kannst bei mir über die genannten Kontaktdaten Auskunft über die für dich einschlägigen Garantien und eine Kopie anfordern.</p>

      <h2>Speicherdauer und Löschung</h2>
      <p><strong>Anfragen und Datenbank.</strong> Nach Abschluss der Anfrage prüfe ich, ob der Eintrag für Rückfragen, einen Vertrag oder die Klärung konkreter Ansprüche noch erforderlich ist. Entfällt der Zweck, lösche ich den Eintrag. Der Status „Erledigt“ löst keine automatische Löschung aus.</p>
      <p><strong>Korrespondenz.</strong> Für Nachrichten in den Postfächern und in WhatsApp prüfe ich die Erforderlichkeit gesondert nach Abschluss des Vorgangs. Kopien und Anhänge lösche ich, sobald die Bearbeitung und eine gegebenenfalls erforderliche Nachweisführung abgeschlossen sind. Gesetzlich aufzubewahrende Unterlagen bleiben bis zum Ablauf der jeweiligen Frist erhalten (Art. 6 Abs. 1 Buchst. c DSGVO).</p>
      {emailJS && <p>Für aktive Konten nennt EmailJS in seiner Datenschutzerklärung eine Speicherdauer von 30 Tagen. Die Postfächer und die Projektdatenbank haben davon unabhängige Löschregeln.</p>}
      <p><strong>Protokolle.</strong> Die Zähler des Spamschutzes gelten je nach Funktion eine Minute bis eine Stunde. Abgelaufene Einträge werden bei der nächsten Nutzung des Schutzes entfernt. Tageszähler für den Versand enthalten nur Datum und Anzahl. Wie lange ich <a href="https://vercel.com/docs/logs/runtime">Laufzeitprotokolle bei Vercel</a> einsehen kann, hängt vom Tarif ab. Vercel nennt für Hobby eine Stunde und für Pro ohne Erweiterung einen Tag. Für die Fehleranalyse gesicherte Auszüge lösche ich nach Klärung des Vorfalls, sofern keine weitere Aufbewahrung erforderlich ist.</p>

      <h2>Deine Rechte</h2>
      <p>Du kannst im Rahmen der gesetzlichen Voraussetzungen Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen. Eine Einwilligung kannst du jederzeit mit Wirkung für die Zukunft widerrufen. Die Verarbeitung bis zum Widerruf bleibt davon unberührt.</p>
      <p>Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren, etwa beim <a href="https://www.lfd.niedersachsen.de/">Landesbeauftragten für den Datenschutz Niedersachsen</a>.</p>
      <h2>Dein Widerspruchsrecht</h2>
      <p><strong>Wenn die Verarbeitung auf einem berechtigten Interesse beruht, kannst du ihr aus Gründen deiner besonderen Situation jederzeit widersprechen.</strong> Ich verarbeite die Daten dann nur weiter, wenn ich zwingende schutzwürdige Gründe nachweisen kann, die deine Interessen, Rechte und Freiheiten überwiegen, oder wenn die Verarbeitung der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen dient. Gegen Direktwerbung kannst du jederzeit ohne Begründung Widerspruch einlegen. Dafür reicht eine Nachricht an die oben genannte Kontaktadresse.</p>
    </StudioPage>
  );
}
