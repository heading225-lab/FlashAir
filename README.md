# Flash Air – Airline-Manager

Rundenbasiertes Wirtschafts-Strategiespiel: Du führst die Fluggesellschaft Flash Air ab dem Drehkreuz Zürich.
Vier Missionen mit eigener Startlage und Zielen des Verwaltungsrats (Start-up Zürich, Sanierungsfall, Langstrecken-Offensive, Ferienflieger), dazu der Klassik-Modus. Nach dem Abschluss lässt sich jedes Spiel endlos weiterspielen. 61 Ziele in sieben Regionen.

Die App ist eine Web-App (PWA): Sie läuft ohne Build-Schritt, funktioniert nach dem ersten Öffnen auch offline
und lässt sich auf dem iPad wie eine normale App auf den Home-Bildschirm legen.

## Auf GitHub veröffentlichen

1. Auf github.com ein neues Repository anlegen, zum Beispiel `flash-air` (öffentlich, sonst braucht GitHub Pages ein bezahltes Konto).
2. Alle Dateien aus der ZIP-Datei hochladen. Es gibt keine Ordner – alle Dateien liegen auf einer Ebene.
   Im Browser: „Add file“ → „Upload files“ → alle Dateien auswählen oder hineinziehen → „Commit changes“.
3. Im Repository unter **Settings → Pages** bei „Build and deployment“ als Quelle „Deploy from a branch“ wählen,
   Branch `main` und Ordner `/ (root)`, dann „Save“.
4. Nach ein bis zwei Minuten ist die App erreichbar unter `https://DEIN-NAME.github.io/flash-air/`.

Mit Git auf dem Computer geht es auch so:

```bash
cd flash-air
git init
git add .
git commit -m "Flash Air"
git branch -M main
git remote add origin https://github.com/DEIN-NAME/flash-air.git
git push -u origin main
```

## Auf dem iPad installieren

1. Die GitHub-Pages-Adresse in **Safari** öffnen.
2. Auf das Teilen-Symbol tippen (Quadrat mit Pfeil) → **„Zum Home-Bildschirm“** → „Hinzufügen“.
3. Flash Air erscheint mit eigenem Symbol auf dem Home-Bildschirm und startet im Vollbild ohne Browserleiste.
4. Einmal mit Internet öffnen – danach läuft die App auch offline.

## Spielstände

- Alles wird **nur lokal auf dem Gerät** gespeichert, nichts geht an einen Server.
- Das laufende Spiel sichert sich nach jeder Aktion automatisch.
- Unter **„Spielstände“** gibt es drei Speicherplätze zum Speichern, Laden und Löschen.
- **Exportieren** legt eine `.json`-Datei an, die du in „Dateien“ oder iCloud Drive aufbewahren kannst.
  **Importieren** lädt sie wieder – auch auf einem anderen Gerät.
- Die Home-Bildschirm-App hat ihren eigenen Speicher, getrennt von Safari. Löschst du die App vom Home-Bildschirm,
  sind ihre Spielstände weg. Vorher exportieren.

## Updates

Neue Dateien einfach ins Repository hochladen. Die App lädt bei bestehender Internetverbindung immer die neueste
Version und nutzt den Zwischenspeicher nur offline. Wenn du die Liste der Dateien änderst, die Versionsnummer
`CACHE` in `sw.js` erhöhen.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Seitengerüst: Kopf mit Logo und Zielanzeige, feste Kennzahlen-Kacheln, Reiter und Bereiche |
| `manifest.webmanifest` | App-Name, Symbole und Darstellung für die Installation |
| `sw.js` | Service Worker für die Offline-Nutzung |
| `style.css`, `fonts.css` | Gestaltung und lokal eingebundene Schriften |
| `fonts/` | Outfit und Inter (SIL Open Font License, über Fontsource) |
| `icons/` | Logo als SVG sowie App-Symbole in 32, 180, 192 und 512 Pixeln |
| `data.js` | Spieldaten: Flugzeugtypen, 61 Ziele in sieben Regionen, Regionen, Zusatzleistungen, Kampagnen, Ausbauten, Konstanten |
| `model.js` | Wirtschaftsmodell: Nachfrage mit Spill, Umsteiger, Fracht, Kosten, CO₂, Pünktlichkeit, Revenue Management |
| `ops.js` | Umlaufplanung: Wochenfrequenzen, Umläufe pro Flugzeug, manueller und halbautomatischer Modus, Reserveflugzeuge, Störungen, Annullierungen |
| `game.js` | Spielzustand, Ereignisse, Karriereziele, Aktionen |
| `ui.js` | Darstellung, Kennzahlen-Kacheln, Reiter, Berichte, Spielstände, Bedienung, Start |

## Kalibrierung

Die Stellschrauben stehen im Objekt `CAL` in `model.js` (Ticketpreisfaktor, Nachfragefaktor, Verwaltungskosten
pro Flugzeug, Abschreibungssatz). Sitzladefaktor, Stückerlöse, Stückkosten, Fracht-Nutzladefaktor und Marge sind an
den Passagier-Airlines der Lufthansa Group 2025 (Geschäftsbericht) ausgerichtet.
