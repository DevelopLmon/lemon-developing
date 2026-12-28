import StudioPage, { Address } from "@/components/StudioPage";
import { onlineEnabled } from "@/lib/finnOnline";
import { officeMailStatus } from "@/lib/officeMail";
import { siteUrl } from "@/lib/studio";

export const metadata = { title:"Datenschutz", robots:{index:false}, alternates:{canonical:siteUrl+"/datenschutz"} };
export const dynamic = "force-dynamic";

export default function Datenschutz() {
  const preview = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1";
  const mail = officeMailStatus();
  const remote = process.env.DATABASE_URL?.startsWith("libsql:");
  return (
    <StudioPage title="Datenschutz">
      <h2>Wer ist verantwortlich?</h2>
      <Address />
      {preview && <><h2>Geschützte Vorschau</h2>
        <p>Verwende nur erfundene Angaben. Das Testformular zeigt deine Eingaben im aktuellen Tab und legt keine Kundenanfrage an. Ein gesonderter Versandtest verwendet ausschließlich einen vorgegebenen Mustertext. Wenn du auf Telefon, E-Mail, WhatsApp oder eine externe Demo klickst, öffnest du einen echten Kontaktweg oder eine fremde Website.</p></>}
      <h2>Besuch der Website</h2>
      <p>Für die Auslieferung der Seiten verarbeitet unser Hostinganbieter <a href="https://vercel.com/legal/privacy-policy">Vercel</a> technische Angaben wie IP-Adresse, Zeitpunkt, aufgerufene Adresse, Browser und Status des Abrufs. Unser berechtigtes Interesse liegt im sicheren, stabilen Betrieb und in der Fehleranalyse (Art. 6 Abs. 1 lit. f DSGVO). Die Schriften für die Startseite werden von dieser Website geladen.</p>
      <p>Bei der Anmeldung im geschützten Bereich werden Kontodaten und technisch notwendige Sitzungscookies verwendet, um Zugriffsrechte zu prüfen. Dies dient der Bereitstellung des Kundenbereichs und dem Schutz vor unberechtigtem Zugriff (Art. 6 Abs. 1 lit. b und f DSGVO). Grundlage für erforderliche Zugriffe auf das Endgerät ist § 25 Abs. 2 Nr. 2 TDDDG.</p>
      <h2>Projektanfragen und Rückrufe</h2>
      <p>Auf der öffentlichen Website nutzen wir deinen Namen und deine E-Mail-Adresse, damit wir deine Anfrage zuordnen und beantworten können. Ohne diese Angaben funktioniert das Formular nicht. Unternehmen, Telefonnummer, Projektwunsch, Paketauswahl und weitere Angaben sind freiwillig. Für einen Rückruf benötigen wir eine Telefonnummer. Bitte übermittle keine vertraulichen Zugangsdaten.</p>
      <p>Wir verarbeiten Projektanfragen zur Vorbereitung und Durchführung eines Vertrags (Art. 6 Abs. 1 lit. b DSGVO). Bei sonstigen Fragen oder Anfragen im Namen eines Betriebs ist unser berechtigtes Interesse die Bearbeitung deiner Nachricht (Art. 6 Abs. 1 lit. f DSGVO).</p>
      <p>Anfragen werden in der Projektdatenbank gespeichert und sind im geschützten Posteingang für die Verwaltung einsehbar. {remote && "Für die Datenbank nutzen wir einen externen libSQL-Datenbankdienst. "}
        {mail === "resend" && <>Für E-Mail-Benachrichtigungen nutzen wir <a href="https://resend.com/legal/privacy-policy">Resend</a>. </>}
        {(mail === "emailjs" || mail === "browser") && <>Für E-Mail-Benachrichtigungen nutzen wir <a href="https://www.emailjs.com/legal/privacy-policy/">EmailJS</a> und das damit verbundene Postfach. {mail === "browser" && "Hierfür stellt dein Browser nach dem Speichern eine Verbindung zu EmailJS her. "}</>}
        {mail !== "inactive" && "Die Bürobenachrichtigung enthält deine Formulardaten. Eine automatische Eingangsbestätigung geht, soweit aktiviert, an deine E-Mail-Adresse."}</p>
      <p>Zum Schutz vor Spam begrenzen wir Anfragen anhand technischer Kennungen aus der Netzwerkadresse und der E-Mail-Adresse. Die Zähler gelten je nach Funktion eine Minute bis eine Stunde. Abgelaufene Einträge werden bei der nächsten Nutzung des Schutzes entfernt. Dies dient unserem berechtigten Interesse am Schutz vor Missbrauch (Art. 6 Abs. 1 lit. f DSGVO).</p>
      <h2 id="finn">Chat mit Finn</h2>
      <p>Finn ordnet deine Fragen zunächst im Browser ein und antwortet mit hinterlegten Informationen. Mit „Neu starten“ löschst du den aktuellen Chatverlauf. Eine übernommene Auswahl oder Rückrufnotiz bleibt im Formular, bis du sie dort änderst oder entfernst. Erst wenn du das Formular absendest, gelten die Hinweise zu Projektanfragen. Das Café ist eine fiktive Demo.</p>
      {onlineEnabled() && <p>Bei einer offenen Frage kannst du optional auf „Diese Frage an OpenAI senden“ klicken. Nur dann erhält <a href="https://openai.com/de-DE/policies/privacy-policy/">OpenAI</a> diese einzelne Frage zur Beantwortung. Grundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Bitte nutze keine persönlichen oder sensiblen Angaben. Die Online-Antwort ist freiwillig und kann Fehler enthalten.</p>}
      <h2>WhatsApp und externe Links</h2>
      <p>Wenn du den WhatsApp-Link öffnest, verarbeitet <a href="https://www.whatsapp.com/legal/privacy-policy-eea">WhatsApp Ireland</a> Verbindungsdaten und bei Kontaktaufnahme unter anderem deine Telefonnummer. Du kannst uns auch über das Formular, telefonisch oder per E-Mail erreichen. Für externe Projektseiten gelten die dortigen Datenschutzhinweise.</p>
      <h2>Datenübermittlung und Speicherdauer</h2>
      <p>Bei internationalen Dienstleistern kann eine Verarbeitung außerhalb des Europäischen Wirtschaftsraums stattfinden, etwa in den USA. Als Garantien kommen je nach Anbieter ein Angemessenheitsbeschluss für zertifizierte Empfänger oder EU-Standardvertragsklauseln mit ergänzenden Maßnahmen in Betracht. Angaben zur jeweiligen Übermittlung und Kopien der Garantien erhältst du über die oben genannte Kontaktadresse.</p>
      <p>Wir löschen Anfragen, sobald ihre Bearbeitung abgeschlossen ist und wir die Angaben für die Vertragsabwicklung oder zur Wahrung von Rechtsansprüchen nicht mehr benötigen. Gesetzliche Aufbewahrungspflichten gehen vor (Art. 6 Abs. 1 lit. c DSGVO). Technische Protokolle dienen der Fehleranalyse und Sicherheit und werden nach Wegfall dieses Zwecks gelöscht.</p>
      <h2>Deine Rechte</h2>
      <p>Du kannst nach Maßgabe der DSGVO Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen. Eine Einwilligung kannst du jederzeit mit Wirkung für die Zukunft widerrufen. Du kannst einer Verarbeitung auf Basis berechtigter Interessen aus Gründen deiner besonderen Situation widersprechen. Melde dich dafür bei Leon über die Kontaktdaten oben.</p>
      <p>Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren, zum Beispiel beim <a href="https://www.lfd.niedersachsen.de/">Landesbeauftragten für den Datenschutz Niedersachsen</a>. Wir treffen keine automatisierten Entscheidungen mit rechtlicher oder vergleichbar erheblicher Wirkung über dich.</p>
    </StudioPage>
  );
}
