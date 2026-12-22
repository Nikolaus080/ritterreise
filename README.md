# Ritterreise

Calisthenics- und Hypertrophie-Trainer als Web-App für das iPhone: Rotation A–D, Orts-Varianten (zuhause/Park), Stufenleitern mit Level-up-Vorschlägen, Pausen- und Halte-Timer.

**Datenschutz:** Alle Trainingsdaten bleiben auf dem Gerät (IndexedDB). Kein Server, keine Konten, keine externen Anfragen (`Content-Security-Policy: default-src 'self'`). Sicherung über Export/Import als JSON-Datei.

## Installieren

Seite in Safari öffnen → Teilen → „Zum Home-Bildschirm“. Danach funktioniert die App auch offline.

## Entwickeln

Reines HTML, CSS und JavaScript (ES-Module), kein Build-Schritt.

```sh
npm test                  # Tests der Progressions-Logik (node --test)
node tools/serve.mjs      # lokal unter http://localhost:8799/
node tools/make-icons.mjs # Icons neu erzeugen
node tools/offline-check.mjs # Offline-Start in headless Edge/Chrome prüfen
```

Fachliche Vorgaben: [PROJEKTPLAN.md](PROJEKTPLAN.md) (Übersicht), Details in `plan/`.

Schriften: Inter und Cinzel, SIL Open Font License 1.1 (`fonts/OFL-Inter.txt`, `fonts/OFL-Cinzel.txt`).
