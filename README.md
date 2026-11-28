# Promille-Planer

Rechnet live aus, wie viel man an einem Abend noch trinken kann, um nüchtern schlafen zu gehen. Nur Kacheln und Slider, Deutsch und Englisch je nach Gerätesprache, läuft offline vom Home-Bildschirm.

## Zwei Looks je nach Alter
- **Unter 30:** Pastell mit runden Strich-Figuren, Maskottchen Küken in der Eierschale
- **Ab 30:** Schwarz-Weiß mit Gold-Sticker und Marker-Schrift, Maskottchen ein struppiger Hund

Die Altersfrage kommt zuerst; der Look wechselt live, sobald ein Alter gewählt wird.

## So ist es aufgebaut
- `index.html`: die ganze App (Rechnung, Fragen, Ergebnis, Einwilligung, Statistik)
- `impressum.html`, `datenschutz.html`: rechtliche Seiten, gelb markierte Felder vor dem Teilen ausfüllen
- `sw.js`: Offline-Modus. Seiten kommen zuerst aus dem Netz, ohne Netz aus dem Speicher
- `fonts/`, `icons/`, `manifest.webmanifest`: Schriften lokal, App-Symbol, Home-Bildschirm

## Anonyme Statistik einschalten
1. In Supabase ein Projekt mit Region Frankfurt anlegen und `supabase.sql` im SQL Editor ausführen.
2. In `index.html` bei `const STATS` die Project URL und den Publishable Key eintragen.
3. Läuft die App unter einer eigenen Domain, diese bei `hosts` ergänzen.

Die Statistik ist nur aktiv, wenn Nutzer zustimmen. Ohne Eintrag bei `STATS` erscheint keine Abfrage.

## Updates
Änderungen an `index.html` sind nach dem Hochladen sofort für alle sichtbar. Ändern sich Schriften oder Symbole, in `sw.js` die Versionsnummer bei `CACHE` erhöhen.
