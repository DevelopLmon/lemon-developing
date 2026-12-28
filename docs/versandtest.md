# CoreSites Studio – die erste Testmail

Öffne die Next.js-Vorschau des Testzweigs auf Vercel. Die statische Designvorschau enthält keinen Adminbereich. Für den Test brauchst du einen Adminzugang und eine beschreibbare Datenbank. Das öffentliche Vorschauformular bleibt gesperrt.

## Vorhandenes EmailJS nutzen

1. Prüfe in Vercel unter **Settings → Environment Variables** die drei öffentlichen Kennungen `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` und `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`. Falls du eine neue Kennung brauchst, lege sie nur für **Preview** und den Zweig `test/coresites-finn-v3` an. Ändere keine gemeinsam mit der öffentlichen Seite genutzte Vorlage für einen Test.
2. Prüfe im [EmailJS-Dashboard](https://dashboard.emailjs.com/) unter **Email Templates** die passende Vorlage. In **To Email** muss ausschließlich deine feste Büroadresse stehen. Lass **Cc** und **Bcc** leer und prüfe, dass keine automatische Antwort oder Weiterleitung eingerichtet ist. Kundenadressen gehören nur in **Reply To** und in den Text. Der Browser kann die Empfänger der Vorlage nicht überprüfen.
3. Verwende die Felder unten. Die Testdaten tragen die Markierung **[TEST]** in Name und Nachricht. Der Betreff richtet sich nach der Vorlage.
4. Öffne in der Vercel-Vorschau **Admin → Anfragen**. Prüfe den angezeigten Versandweg, bestätige die Vorlagenprüfung und wähle einmal **Testmail senden**. Kontrolliere Posteingang und Spamordner. Die Meldung „angenommen“ bestätigt nur den Empfang durch den Versanddienst. Bei Problemen erst im Versandprotokoll nachsehen.

| Feld in EmailJS | Inhalt |
| --- | --- |
| `{{from_name}}` | Name |
| `{{from_email}}` | E-Mail-Adresse für Antworten |
| `{{company}}` | Betrieb |
| `{{phone}}` | Telefonnummer |
| `{{message}}` | Paketauswahl, Anliegen und gewünschter Rückruf |

### Optionaler Serverversand mit EmailJS

Mit den drei öffentlichen Kennungen übernimmt der Browser den Versand nach dem Speichern. Er muss dazu offen bleiben. Für den Serverversand braucht EmailJS den API-Zugriff **Hybrid** oder **Server-side**. Wenn die bestehende Live-Seite über den Browser versendet, muss dieser Zugriff erhalten bleiben. Prüfe die Auswirkungen auf das gesamte Konto vor einer Umstellung. Hinterlege den privaten Schlüssel nur als `EMAILJS_PRIVATE_KEY` auf dem Server. Setze nach einer Änderung der Vercel-Einstellungen die Vorschau neu auf. Prüfe dann unter **Anfragen**, ob „EmailJS über den Server“ angezeigt wird.

## Alternative mit Resend

Nur falls Resend gewünscht ist, setze `RESEND_API_KEY` und `CONTACT_TO_EMAIL` in der Vorschau. Die Adresse muss für den Testabsender `onboarding@resend.dev` zum eigenen Resend-Konto gehören. Für einen späteren Livebetrieb sind eine verifizierte Absenderdomain und `CONTACT_FROM_EMAIL` mit einer Absenderadresse dieser Domain nötig. Sobald eine der beiden `CONTACT_…`-Adressen gesetzt ist, hat Resend Vorrang. Bei einem Fehler findet kein zweiter Versand über einen anderen Anbieter statt.

## Schutz und Kontrolle

- Halte private Schlüssel aus GitHub, Screenshots und Chats heraus. Stelle ihnen niemals `NEXT_PUBLIC_` voran.
- Der Test verwendet feste Beispieldaten und legt keine Kundenanfrage an. Der Adminbereich erlaubt drei Testversuche pro UTC-Tag. Die Datenbank muss die Zählertabelle `OfficeMailQuota` anlegen können. Bei einer gemeinsamen Datenbank teilen sich Vorschau und Live-Seite die Zähler.
- In der Live-Version bestätigt das Formular die Speicherung. Der Serverversand für Kundenanfragen hat ein separates Limit von 25 Versuchen pro UTC-Tag. Die direkte Browseranbindung unterliegt den Grenzen des Anbieters. Bei einem Ausfall bleiben gespeicherte Anfragen unter **Anfragen** einsehbar. Es gibt keinen automatischen Nachversand.
- Vor der Freigabe Empfänger, Datenbank, Zugriffsrechte, Datenschutzinformationen und die Verarbeitung der Kontaktdaten durch den Versanddienst prüfen.
- Lokale Prüfung mit `node --test tests/*.test.mjs` nach Installation der Abhängigkeiten. Die Mailtests verwenden eine temporäre SQLite-Datenbank und einen simulierten Versanddienst.

[EmailJS für Node.js](https://www.emailjs.com/docs/examples/nodejs/) · [EmailJS REST-API](https://www.emailjs.com/docs/rest-api/send/) · [Versandtest bei Vercel](https://blog.vercel.com/academy/build-and-launch-with-ai/prepare-email)
