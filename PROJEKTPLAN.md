# Ritterreise – Projektplan (Übersicht)

Calisthenics- und Hypertrophie-App für das iPhone mit optionalem Ritter-Spiel.
Gemeinsam abgestimmt am 03.12.2026. Änderungen eintragen, bevor gebaut wird, und zwar in der Datei des passenden Abschnitts.

**So liest du den Plan:** erst diese Übersicht, dann nur die Datei zu deiner Aufgabe. Nicht alle Dateien auf einmal lesen, das kostet unnötig Kontext. Die Abschnittsnummern sind seit der Aufteilung (22.12.2026) unverändert: „`PROJEKTPLAN.md` Abschnitt 9.5“ steht in `plan/spiel.md`.

## Wo steht was

| Abschnitt | Thema | Datei |
|---|---|---|
| 1, 2, 10 | Ziel, Design, Plattform, Datenschutz, Phasen | hier |
| 3 | Orte, Ausrüstung, Übungskatalog, Pilates | [`plan/orte-uebungen.md`](plan/orte-uebungen.md) |
| 4 | Trainingsaufbau, Splits, Einheiten, Laufen | [`plan/training.md`](plan/training.md) |
| 5 | Stufenleitern | [`plan/orte-uebungen.md`](plan/orte-uebungen.md) |
| 6, 7 | Progressions-Logik, Timer | [`plan/training.md`](plan/training.md) |
| 8 | Statistik und Extras | [`plan/auswertung.md`](plan/auswertung.md) |
| 9 (9.1–9.8) | Spiel: XP, Stände, Klassen, Kampf, Karte, Truhen | [`plan/spiel.md`](plan/spiel.md) |
| 11 | Wissenschaftliche Grundlage | [`plan/auswertung.md`](plan/auswertung.md) |
| 12 | Festlegungen, Datenmodell, Technik, Befehle | [`plan/technik.md`](plan/technik.md) |
| 13 | Stand je Version, Verlauf der Entscheidungen, Offenes | [`plan/verlauf.md`](plan/verlauf.md) |
| 14 | Turnierplatz – PvP (Beta) | [`plan/turnier.md`](plan/turnier.md) |

**Neuer Stand?** Oben in `plan/verlauf.md` eintragen (Abschnitt 13). In `START-HIER.md` nur Version und Tabelle anpassen.

---

## 1. Ziel und Rahmen

- **Ziel:** Hypertrophie und funktionaler, ausgeglichener Körper, dazu Skills lernen.
- **Hauptskills:** Handstand-Liegestütz (HSPU), Muscle-up, Planche, L-Sit → V-Sit.
- **Umfang:** 5 Krafteinheiten pro Woche (Push, Pull, Beine, Push, Pull), je 45–60 Min., dazu 1 Lauf (geändert 03.12. abends, vorher 4 + 2). Einstellbar, siehe Abschnitt 4.
- **Bedienung:** schnell eintragen zwischen zwei Sätzen, ruhige Oberfläche, deutsch.
- **Design „Pergament“** (am 03.12. gewählt, hell, im Park in der Sonne gut lesbar):

| Rolle | Farbe |
|---|---|
| Hintergrund | `#F3ECDD` |
| Karten | `#FFFBF2`, Rand `#D6C9AF` |
| Sekundäre Flächen (Stepper, Balken-Hintergrund) | `#EAE1CF` |
| Text / gedämpfter Text | `#2A2118` / `#66584A` |
| Aktion, Auswahl, Timer, Fortschritt | `#2F5DA6` (Text darauf `#FFFFFF`); weich `#DCE6F5` mit Text `#234A86` |
| Logo, Spielüberschriften, Monster, Downgrade | `#8E2F2A`, `#B83A2C`, `#A3342A` |
| Spielbelohnungen (XP, Gold, Truhen) | Text `#8A5A12`, Rand/Balken `#C99A3E`, Fläche `#FBF1D9` |
| Erledigt | `#2E7D4F` |

  - Schriften: **Inter** für die Bedienung, **Cinzel** nur für Logo und Spielüberschriften. Beide als eigene Dateien im Repo (OFL-Lizenz), nicht über Google Fonts (CSP).
  - Pixel-Figuren 32 × 40 Pixel mit dunkler Kontur, nur ganzzahlig skaliert (32, 64, 96 px breit).

## 2. Plattform, Technik, Datenschutz

- **Installierbare Web-App (PWA):** In Safari öffnen → Teilen → „Zum Home-Bildschirm“. Vollbild, offline nutzbar.
- **Technik:** HTML, CSS und Vanilla-JavaScript (ES-Module) ohne Build-Schritt. Speicherung in IndexedDB, Service Worker für den Offline-Betrieb, Web Manifest, eigene Icons.
- **Hosting:** GitHub Pages, öffentliches Repo `Nikolaus080/ritterreise` → `https://nikolaus080.github.io/ritterreise/`.
- **Datenschutz (Pflicht):**
  - Trainings- und Körperdaten bleiben ausschließlich auf dem iPhone. Kein Server, kein Upload, keine Analyse-Tools. Einzige Ausnahme (18.12.): der Turnier-Server der Beta, nur bei eingeschaltetem Turnier und nur mit dem Heerbanner ohne Trainingsdaten (Abschnitt 14).
  - Keine externen Anfragen: keine CDNs, Webfonts oder Tracker. Content-Security-Policy `default-src 'self'`.
  - Commits nur mit `360362763+Nikolaus080@users.noreply.github.com` (lokal in `.git/config` gesetzt).
  - Repo enthält keine persönlichen Daten: keine Namen, keine E-Mail, keine Uni, keine Startwerte.
  - **Backup:** Export und Import als JSON-Datei. Die App erinnert wöchentlich an ein Backup.
- **iOS-Grenzen:**
  - Keine Vibration, Signale nur per Ton (Web Audio, erst nach dem ersten Antippen freigeschaltet).
  - Timer-Töne nur bei offener App, deshalb Bildschirm wach halten (Wake Lock, soweit iOS es zulässt).
- **Tests:** Die Progressions-Logik als reine Funktionen mit kleinen Node-Tests (`node --test`).

## 10. Phasen und Abnahme

| Phase | Inhalt | Abnahme |
|---|---|---|
| **1 – Grundversion** (vor dem 14.12.) | Rotation A–D, Ortswahl Zuhause/Park/Gym mit Ersatzübungen, Gym einrichten, Übung tauschen, Sätze eintragen mit Vorbefüllung, Pausen- und Halte-Timer, Leitern, Level-up/Downgrade, Einstufungstest, Gewichtsinventar, Export/Import, installierbar und offline | Eine Woche echtes Training zuhause und im Park. Daten überleben einen Neustart. Export und Import funktionieren. Offline funktioniert. |
| **2 – Auswertung** | Diagramme, Rekorde, Wochenvolumen, Lauf-Log, Aufwärmen, Technik-Hinweise, Erholungs-Hinweis mit „diese Woche leichter“ (kein Deload), Plan individualisieren (Krafttage, Läufe, Split, Zeit, Wochentage), Übungskatalog mit Auswahl bei der Einrichtung, eigene Übungen, Push/Pull/Beine-Split, Pause-Modus als Trainingsfunktion (Erinnerungen ruhen, sanfter Wiedereinstieg; A1 vom 10.12.), Netzdiagramm nach Muskelgruppen und Monatsrückblick | Eine Woche Test, danach Feedback |
| **3 – Ritterreise** | Prolog als Bauer, Spieler- und Klassenlevel, Stände, Skillbäume mit Siegeln und Spezialattacken, Kampfbildschirm, Feldkarte, Truhen, Ausrüstung mit Sets, Händler/Tausch/Schmied, Materialien, Wachfeuer, Spielwirkung des Pause-Modus (Monster, Wachfeuer), Schatzkammer, Schalter Spiel an/aus | Eine Woche Test, danach Feedback |

Gebaut wird nur nach dem Lernen. Für jede Phase gibt es eine eigene Session.
