# tricomm-website

Website der triCOMM GmbH: Coaching. Consulting. Culture.

Statische Seite mit [Astro](https://astro.build), gehostet auf Vercel.

## Entwickeln

```
npm install
npm run dev
npm run build
```

## Aufbau

- `src/pages` Seiten. Jede Datei ist eine Adresse.
- `src/content/journal` Beiträge im Journal als Markdown. Neuer Beitrag = neue Datei mit `titel`, `datum`, `saeule`, `beschreibung`.
- `src/data/site.js` Kontaktangaben, Themen, Formen und der Beratungsprozess.
- `src/layouts/Base.astro` Kopf, Navigation, Fussbereich, Analytics.
- `src/styles/global.css` Farben, Schriften, Bausteine.
- `public/img` Bilder.
- `api/contact.js` Kontaktformular.
- `vercel.json` Weiterleitungen der alten Wix-Adressen.

## Kontaktformular

Das Formular sendet an `/api/contact`. Der Versand läuft über Resend, sobald in Vercel diese Umgebungsvariablen gesetzt sind:

- `RESEND_API_KEY` Schlüssel von resend.com
- `CONTACT_TO` Empfänger, Standard `ptributsch@tricomm.ch`
- `CONTACT_FROM` Absender, Standard `triCOMM Website <website@tricomm.ch>`. Die Domain muss bei Resend verifiziert sein.

Ohne Schlüssel öffnet das Formular das Mailprogramm der Besucherin oder des Besuchers.

## Analytics

Vercel Web Analytics und Speed Insights sind eingebunden. Beide müssen im Vercel-Projekt eingeschaltet sein.

## Kultur-Selbsttest

Seite `/kultur-selbsttest`: 48 Aussagen zu den zwölf Handlungsfeldern, ausgewertet als Spiderweb.

- `src/data/kulturtest.json` Aussagen, Reifegrade und erste Schritte. Nach Änderungen `npm run kulturtest:sync` ausführen und die Supabase-Funktion neu ausliefern.
- `src/lib/kulturtest.js` Auswertung und Spiderweb.
- `src/data/kulturtest-config.js` Adresse der Supabase-Funktion. Solange sie leer ist, läuft der Test ganz im Browser: Resultat ohne E-Mail-Schritt, nichts wird gespeichert.
- `supabase/migrations/0001_kulturtest.sql` Tabelle für die Anfragen.
- `supabase/functions/kulturtest` Edge Function: Code per E-Mail, Bestätigung, Versand des Resultats mit Kopie an triCOMM. Braucht das Geheimnis `RESEND_API_KEY` im Supabase-Projekt.
