# CoreSites Studio – Versand prüfen

## Kontaktformular in der geschützten Vercel-Vorschau

1. Öffne den Zweig `test/coresites-finn-v3` auf Vercel und gehe zu **Kontakt**. Die Vorschau ist für das Projektteam bestimmt. Lass den Vercel-Anmeldeschutz eingeschaltet und erstelle für den Test keine öffentlichen Freigabelinks.
2. Wähle bei Bedarf ein Paket und Zusatzleistungen. Klicke im leeren Formular auf **Beispiel testen**. Die Seite zeigt dir die Nachricht, ohne sie zu versenden. Eigene Angaben und Rückrufnotizen von Finn bleiben erhalten und sperren den Versand, wenn sie vom festen Beispiel abweichen.
3. Kontrolliere die separate Testvorlage in EmailJS wie unten beschrieben. Klicke anschließend einmal auf **Testmail senden**. Der Browser schickt das markierte Beispiel direkt über EmailJS. Das Formular legt keinen Kundeneintrag an. Kontrolliere den Eingang im Testpostfach. Bei unklarer Rückmeldung zuerst das Versandprotokoll prüfen.

Die Testvorlage wird über `EMAILJS_PREVIEW_TEMPLATE_ID` in Vercel nur für diesen Vorschauzweig hinterlegt. Ihre öffentliche Kennung wird beim Build an den Browser übergeben. Sie muss sich von der Standardvorlage unterscheiden. Bei fehlender oder identischer Kennung bleibt der EmailJS-Versand in der Vorschau aus. Änderungen erfordern eine neue Bereitstellung. Die statische Designvorschau versendet keine E-Mails.

Die Sperre gegen Doppelklicks gilt für die geöffnete Seite. Sie ersetzt weder den Zugriffsschutz von Vercel noch die Versandlimits von EmailJS. Die Kundenspeicherung unter `/api/kontakt` bleibt in der Vorschau gesperrt.

## Vorhandenes EmailJS nutzen

1. Prüfe in Vercel unter **Settings → Environment Variables** die öffentlichen Kennungen `NEXT_PUBLIC_EMAILJS_SERVICE_ID` und `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`. Die Standardvorlage `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` bleibt für die Live-Seite reserviert.
2. Prüfe im [EmailJS-Dashboard](https://dashboard.emailjs.com/) unter **Email Templates** die passende Vorlage. In **To Email** muss ausschließlich deine feste Büroadresse stehen. Lass **Cc** und **Bcc** leer und prüfe, dass keine automatische Antwort oder Weiterleitung eingerichtet ist. Kundenadressen gehören nur in **Reply To** und in den Text. Der Browser kann die Empfänger der Vorlage nicht überprüfen.
3. Verwende die Felder unten. Die Testnachricht trägt die Markierung **[TEST]**. Der Betreff richtet sich nach der Vorlage.
4. Für den separaten Test unter **Admin → Anfragen** brauchst du Adminzugang und eine beschreibbare Datenbank. Prüfe den angezeigten Versandweg und die Vorlage vor dem Versand. Die Meldung „angenommen“ bestätigt nur den Empfang durch den Versanddienst.

| Feld in EmailJS | Inhalt |
| --- | --- |
| `{{from_name}}` | Name |
| `{{time}}` | Zeitpunkt des Versands in deutscher Ortszeit |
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

## Posteingang und E-Mail-Entwürfe testen

1. Öffne in der Vercel-Vorschau `/#kontakt`. Wähle ein Paket und klicke auf **Beispiel testen** und **Im Posteingang ansehen**. Das Beispiel erscheint als erster Eintrag mit dem Hinweis **Dein Test**. Bei einer eigenen Eingabe nutze **Eingaben testen**. Der Tab übergibt die Daten im Arbeitsspeicher. Ein Neuladen stellt die sechs Beispiele wieder her.
2. Unter `/vorschau/anfragen` kannst du Rückrufe filtern, einen Eintrag auswählen, die Bearbeitung starten und abschließen. Du kannst einen Eintrag auch über das Statusmenü zurücksetzen. Die Vorschau arbeitet ohne Kundendatenbank. Im Live-Build liefert dieser Pfad 404. Die Verwaltung unter `/admin/anfragen` ist für Administratoren vorgesehen.
3. **E-Mail-Entwürfe** öffnet die Vorschau für Büro und Kunden. **EmailJS-Vorlage kopieren** kopiert nur die jeweilige HTML-Vorlage. Die Bürovorlage enthält Platzhalter für die Formularfelder. Die Eingangsbestätigung enthält keine Angaben aus dem Formular. Beide Entwürfe sind unabhängig vom bisherigen Testversand.
4. Vor einer späteren Freigabe die Erreichbarkeit von `NEXT_PUBLIC_SITE_URL` mit dem Pfad `/coresites-mail.png` prüfen oder die Bildadresse an die tatsächliche öffentliche Domain anpassen. Das Logo ist in der geschützten Vorschau nur über die lokale Bildadresse sichtbar. Die neuen Vorlagen zunächst getrennt mit eigenen Testadressen prüfen. Empfänger, Absender, notwendige Geschäftsangaben und Schutz vor missbräuchlichen Bestätigungs-E-Mails vor Aktivierung prüfen. Die bestehende Bürovorlage hat weiterhin einen festen Empfänger, die Testvorlage bleibt ohne automatische Antwort.

## Abnahme vor dem Livegang

- `/vorschau/website` ist die Kundenansicht ohne Testwerkzeuge. Ihr Formular validiert nur lokal. Es bestätigt ausdrücklich, dass keine Daten gesendet wurden. Die normale Vorschau unter `/` behält das Musterformular. Beide Vorschau-Routen unter `/vorschau` liefern in der Produktion 404.
- Die öffentliche Adresse ist `https://www.coresites-studio.de`. Canonical, Sitemap, strukturierte Daten und geteilte Links verwenden `siteUrl` aus `src/lib/studio.ts`. Die produktiven Auth-URLs müssen denselben Ursprung verwenden.
- Unter `/admin/anfragen` muss der Login auf der Studio-Domain bleiben und nach erfolgreicher Anmeldung zum Posteingang zurückführen. In EmailJS die Links zu `/admin/anfragen` und `/coresites-mail.png` in den Vorlagen getrennt prüfen. Büroempfänger und Antwortadresse der Eingangsbestätigung sind `info@coresites-studio.de`.
- Vor der Freigabe den externen Bademühlen-Link, Preise, Korrekturrunden, tatsächlichen Wartungsumfang, Anbieter der Datenbank, Löschfristen, Auftragsverarbeitung und Drittlandtransfers mit den genutzten Diensten abgleichen. Hinweise im Datenschutz an die geprüfte Produktionskonfiguration anpassen.
- Eine dauerhafte, beschreibbare Projektdatenbank mit dem Prisma-Schema ist für Anfragen notwendig. Im Hosting keine flüchtige lokale SQLite-Datei für Kundendaten benutzen. Die Produktion benötigt einen eigenen starken `AUTH_SECRET`. Alternativ kann für Spamschutzkennungen zusätzlich `RATE_LIMIT_SECRET` gesetzt werden. Die Vorschau getrennt von Produktionsdaten und -schlüsseln betreiben.
- In zehn Minuten werden bis zu zwölf gültige Formulare pro Netzwerkkennung und sechs pro E-Mail-Adresse angenommen. Das Formular speichert vor dem Versand. Ein Mailfehler löscht keine Anfrage. Eingänge im Adminbereich kontrollieren. Die Vorschau nutzt Standardpreise. In der Produktion sind die fünf Werte unter **Admin → Inhalte → Preise** für Startseite, Rechner und Finn maßgeblich.

## Automatische Eingangsbestätigung

Die separate Bestätigung ist standardmäßig aus. Sie wird erst nach erfolgreicher Speicherung und Annahme der Büromail durch den serverseitigen Anbieter versucht. Pro Adresse wird höchstens eine Bestätigung pro Stunde versucht. Weder der Browsermodus noch der Musterversand lösen sie aus.

1. Bei EmailJS die private Serverberechtigung und `EMAILJS_PRIVATE_KEY` einrichten. Die Produktivvorlage für das Büro braucht eine feste Zieladresse. Für die Kundenvorlage den Entwurf **Eingangsbestätigung** aus der geschützten Vorschau kopieren. Als Empfänger ausschließlich `{{to_email}}` verwenden. Den Betreff und Inhalt fest hinterlegen. Keine weiteren vom Besucher gelieferten Felder einfügen. Die separate Vorlagenkennung in `EMAILJS_RECEIPT_TEMPLATE_ID` eintragen. Private Authentifizierung auf Anbieterseite erzwingen, bevor eine Vorlage mit variablem Empfänger genutzt wird. Bereits verknüpfte automatische Antworten vermeiden.
2. Bei Resend stattdessen einen bestätigten Absender mit `CONTACT_FROM_EMAIL`, das Büro mit `CONTACT_TO_EMAIL` und `RESEND_API_KEY` auf dem Server konfigurieren. Die Bestätigung nutzt das eingebaute Design.
3. Erst nach Freigabe und Prüfung der Versandkonfiguration `CONTACT_RECEIPTS_ENABLED=1` für den Server setzen. Im eigenen Postfach prüfen, ob genau eine Bürobenachrichtigung und eine Bestätigung ankommen. Bei Fehlern zuerst das Versandprotokoll und den Posteingang abgleichen. Nicht automatisch erneut senden.

[EmailJS-Versand](https://www.emailjs.com/docs/rest-api/send/) · [Vercel-Anfrageheader](https://vercel.com/docs/headers/request-headers) · [DDG](https://www.gesetze-im-internet.de/ddg/__5.html) · [UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html) · [DSGVO](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=de)
