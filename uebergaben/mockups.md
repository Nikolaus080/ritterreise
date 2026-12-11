# Übergabe: Mockups

Stand 04.12.2026. Für eine neue Session, die an den Mockups weiterarbeitet.

## 1. Stand

18 Handy-Bildschirme (390 × 844, Design „Pergament“) in einem Design-Canvas. Was jeder zeigt, die Annahmen und die Fragen stehen in `entwuerfe/mockups-training.md`.
- **Training (11):** Ersteinrichtung Plan, Übungsauswahl, Gym einrichten, Aufwärmen (Checkliste, Aufwärmsatz), Erholung prüfen, ⓘ und Notiz, Lauf (geplant, zusätzlich), Tab „Mehr“, Plan anpassen.
- **Spiel (7):** Stand-Aufstieg Knappe, Wegkreuzung (5 Klassentore), Siegel bricht, Ritual Halte-Zauber, Einheit beendet mit XP, Spiel aus (Einheit beendet, Fortschritt).

## 2. Links und Quelle

- Altes Mockup (Phase 1, nicht ändern): https://claude.ai/artifact/HAkfJt9xehyXhCPHAqQZDx
- Neues Mockup: https://claude.ai/artifact/JdxAixmE1HbiMPaxYs7TWg
- Figuren: https://claude.ai/artifact/Nm8rcBhKQdpkLZoNP8EuZd · Talentbaum-Probe: https://claude.ai/artifact/Dkg9zWwToGXsnMTV4RCDoP
- **Quelle:** `entwuerfe/mockups-quelle/`
  - `gen.cjs` und `spiel.cjs` erzeugen die Bildschirme nach `project/*.dc.html`.
  - `figs/` enthält die Pixel-Figuren als SVG.
  - `project/canvas.json` legt Lage und Titel der Artboards fest und wird von Hand gepflegt.
- **Erweitern:**
  1. Neuen Bildschirm als Funktion in `gen.cjs` oder `spiel.cjs` anlegen, dann `node gen.cjs` im Ordner `entwuerfe/mockups-quelle` ausführen.
  2. `project/canvas.json` vorher mit dem Artifact-Tool frisch lesen und den neuen Eintrag in `boards` und `order` ergänzen.
  3. Veröffentlichen: Artifact-Tool, `url` des neuen Mockups, `root` = `entwuerfe/mockups-quelle`. Nur geänderte Dateien schicken, `canvas.json` nur, wenn sich das Layout ändert.
  4. Testen: Bildschirme bei 390 × 844 im Browser-Bereich ansehen. Dafür einen lokalen Server über `.claude/launch.json` starten und den Eintrag danach wieder entfernen.

## 3. Offene Fragen (zum Anklicken, Empfehlung zuerst)

**Training**
1. Einrichtung, Reihenfolge? **Erst Plan, dann Übungen (Empfohlen)**, weil die Übungsauswahl dann die Termine zeigen kann · erst Übungen, dann Plan (wie in `ABLAUF.md`).
2. Aufwärmsätze? **Nur abhaken (Empfohlen)**, das geht schnell · Wiederholungen eintragen.
3. „Diese Woche leichter“ gilt? **Bis Sonntag (Empfohlen)**, passt zur Wochenrechnung · 7 Tage ab Klick.
4. Intervall-Lauf erfassen? **Ø Zeit je Intervall (Empfohlen)**, ein Feld · jede Runde einzeln.
5. Zusätzlichen Lauf eintragen über? **Knopf auf „Heute“ (Empfohlen)** · Tab „Fortschritt“ · beides.
6. Hauptskills zur Auswahl? **Alle Äste der Skillbäume (Empfohlen)**, das passt zu „alle Äste frei“ · nur die 4 Hauptskills plus wenige.
7. Gym einrichten wann? **Beim ersten Gym-Besuch automatisch, später über „Mehr“ (Empfohlen)** · nur über „Mehr“.

**Spiel** (8, 11–14 am 10.12. jeweils wie empfohlen entschieden, siehe `entwuerfe/mockups-training.md`. 9 und 10 laufen über Konsistenz Z2. Kampf, Truhe und Feldkarte sind seit 10.12. gezeichnet.)
8. Wegkreuzung? **Eigener Bildschirm beim Knappen-Aufstieg (Empfohlen)**, das macht den Moment sichtbar · nur Ansicht im Talentbaum.
9. XP-Boni (RIR, Level-up)? **Addieren (Empfohlen)**, leichter zu durchschauen · multiplizieren.
10. Wachfeuer-Bonus zählt auf? **Grund- und Klassen-XP (Empfohlen)** · nur Klassen-XP.
11. Ritual-Fortschritt sichtbar? **Kleines Abzeichen im Training, Ergebnis am Ende (Empfohlen)** · nur am Ende, damit das Training ruhig bleibt.
12. Siegel und Titel zugleich? **Ein gemeinsamer Bildschirm (Empfohlen)** · zwei Zeremonien hintereinander.
13. Spiel aus: Qualitätsstufe je Übung? **Behalten (Empfohlen)**, als Rückmeldung zum Tagesziel · weglassen.
14. Freibauer- und Waffenträger-Aufstieg? **Gleiches Muster wie Knappe (Empfohlen)** · schlichter Hinweis.

## 4. Fehlende Bildschirme

- Kampfbildschirm, Truhe öffnen, Feldkarte, Händler und Tauschhändler, Schmied, Magierhütte
- Prolog: Einstufungstest „Der Dorfälteste prüft den Neuen“, erste Truhe mit Mistgabel
- Einrichtung Schritt 1 (Spiel an/aus) und Schritt 2 (Orte, Inventar zuhause)
- Pause-Modus „Im Kloster gesund pflegen“, Niederlage (zurück an den Kartenanfang)
- Rituale der anderen Klassen (Ehrenkodex, Tempo-Metronom, Gelübde, Atem), Charakterbogen mit Netzdiagramm im Spiel
- Tab „Fortschritt“ mit Spiel an: Diagramme, Rekorde, Lauf-Log; Backup exportieren

## 5. Startauftrag für die neue Session

> Lies `CLAUDE.md`, dann `uebergaben/mockups.md` und `entwuerfe/mockups-training.md`. Leg dem Nutzer die 14 offenen Fragen aus der Übergabe mit AskUserQuestion vor, je bis zu 4 pro Runde, Empfehlung zuerst, und trag die Antworten in `entwuerfe/mockups-training.md` ein. Zeichne danach die fehlenden Spiel-Bildschirme, zuerst Kampfbildschirm, Truhe öffnen und Feldkarte, im Stil des neuen Mockups. Erweitere dafür die Quelle in `entwuerfe/mockups-quelle/` und veröffentliche ins selbe Artifact. Teste jeden Bildschirm bei 390 × 844, ändere `PROJEKTPLAN.md` nicht und committe nichts.
