# CoreSites Studio – die erste Testmail

Öffne das Next.js-Projekt auf Vercel. Die statische Designvorschau enthält keinen Adminbereich.

1. Wähle bei [Resend](https://resend.com/api-keys) ein eigenes Konto mit dem gewünschten Postfach. Erstelle einen Schlüssel mit Versandberechtigung. Der Testabsender funktioniert nur für die E-Mail-Adresse dieses Kontos.
2. Öffne in Vercel das Projekt und gehe zu **Settings → Environment Variables**. Beschränke beide Werte auf **Preview** und den Zweig `test/coresites-finn-v3`.

   | Name | Wert |
   | --- | --- |
   | `RESEND_API_KEY` | Privater Versandschlüssel aus Resend |
   | `CONTACT_TO_EMAIL` | E-Mail-Adresse des eigenen Resend-Kontos |

   Lass `CONTACT_FROM_EMAIL` für diesen Test frei. Die Vorschau verwendet dann `onboarding@resend.dev`. Halte den Schlüssel aus GitHub, Screenshots und Chats heraus. Verwende kein `NEXT_PUBLIC_` vor den Namen.
3. Erstelle für den Testzweig ein neues Preview-Deployment. Melde dich dort als Administrator an und öffne **Anfragen → Testmail senden**. Dafür müssen die Anmeldung und eine beschreibbare Testdatenbank eingerichtet sein. Das öffentliche Formular bleibt in der Vorschau gesperrt.
4. Suche im Posteingang und Spamordner nach **[TEST] CoreSites Studio – Rückrufanfrage**. Die Meldung „angenommen“ bestätigt nur den Empfang durch den Versanddienst. Bei fehlender Zustellung zuerst das Versandprotokoll in Resend prüfen.

Der Test verwendet feste Beispieldaten, legt keine Anfrage an und sendet nichts an Besucher. Pro UTC-Tag sind drei Testversuche möglich. Die Datenbank muss die kleine Zählertabelle `OfficeMailQuota` anlegen können.

## Für einen späteren Livebetrieb

- Erst die Absenderdomain in Resend verifizieren. Für den Livebetrieb ist zusätzlich `CONTACT_FROM_EMAIL` mit einer Absenderadresse dieser Domain erforderlich. Nur einzelne E-Mail-Adressen ohne Anzeigenamen verwenden.
- Datenbank, Zugriffsrechte, Datenschutzinformationen und die Verarbeitung der Kontaktdaten durch den Versanddienst vor der Freigabe prüfen. Test- und Produktivdaten getrennt halten.
- Das Formular bestätigt die Speicherung. Die Benachrichtigung enthält Kontaktdaten und die Nachricht mit der Auswahl und dem Rückrufwunsch. Die Besucheradresse kann als Antwortadresse dienen. Der Empfänger ist fest eingestellt.
- Bis zu 25 Versandversuche pro UTC-Tag für Anfragen. Bei Ausfall oder erreichtem Limit bleiben die Anfragen unter **Anfragen** einsehbar. Es gibt keinen automatischen Nachversand. Prüfe deshalb regelmäßig die Liste. Die Serverprotokolle melden unbestätigten Versand ohne Kontaktdaten.
- Solange beide `CONTACT_…`-Adressen fehlen, bleibt eine bestehende EmailJS-Einrichtung nutzbar. Sobald eine Adresse gesetzt ist, entfällt dieser Weg, auch bei Fehlern.
- Lokale Prüfung mit `node --test tests/*.test.mjs` nach Installation der Abhängigkeiten. Die Mailtests verwenden eine temporäre SQLite-Datenbank und einen simulierten Versanddienst.

[Versandtest bei Vercel](https://blog.vercel.com/academy/build-and-launch-with-ai/prepare-email) · [Resend API](https://resend.com/docs/api-reference/emails/send-email)
