# Übergabe: Datenmodell Training

Stand 04.12.2026. Nichts gebaut, nichts committet. `PROJEKTPLAN.md` ist unverändert.

**Update 10.12.:** Alle 6 Fragen aus Teil 2 entschieden (alle wie empfohlen, Pistol zählt zusätzlich als Quadrizeps) und in `PROJEKTPLAN.md` Abschnitt 4, 12 („Datenmodell Training“) und 13 eingetragen. Offen sind nur die Vorbedingungen aus Teil 3.

## 1. Stand
Der Entwurf ist fertig: `entwuerfe/datenmodell-training.md`. Er hat alle 7 Teile: Katalog und Auswahl, Plan und Woche, Aufwärmen, Läufe, Notizen und ⓘ-Links, Leistungsabfall, Migration und Backup. Dazu kommen Andockpunkte fürs Spiel und 21 Annahmen (Übersicht in Abschnitt 9). Kern des Entwurfs: Leiterstufen bekommen feste Namen statt Nummern, Läufe werden wie Einheiten in `sessions` gespeichert, der Plan steht im neuen Schlüssel `plan`, und die Migration ist eine einzige Funktion mit einer Sicherungskopie auf dem Gerät.

## 2. Zum Anklicken vorlegen (Empfehlung zuerst)
1. **„Heute“ zeigt …** (A9): **die nächste Einheit der Rotation (Empfohlen)**, verpasste Tage schieben nichts · die Einheit des Wochentags.
2. **Pistol ist …** (A2): **ein Skill am Beintag (Empfohlen)**, dann hat Quadrizeps 2 Übungen · eine normale Quadrizeps-Übung, dann gilt die Grenze von 2 nicht mehr.
3. **2 Übungen, aber nur 1 Termin pro Woche** (A6): **wochenweise abwechseln (Empfohlen)** · beide in derselben Einheit · nur Übung 1.
4. **Geplanter Lauf** (A13): **eine Aufgabe je Woche, die am Sonntag verfällt (Empfohlen)** · fester Platz in der Rotation.
5. **Nach dem Update** (A19): **einmal die Einrichtung, vorbelegt (Empfohlen)** · still auf Push/Pull/Beine umstellen · bei A–D bleiben.
6. **Leichte Woche: Tagesziel** (A18): **letztes Mal − 2 Wdh. bzw. − 20 % (Empfohlen)** · gleiches Ziel, nur höhere RIR.

Die übrigen Annahmen stehen in Abschnitt 9 der Entwurfsdatei.

## 3. Bau-Reihenfolge
1. Katalog mit festen Stufennamen, Migration und Backup-Format 2. Danach läuft die App mit A–D wie vorher.
2. Plan, Rotation, Zeitbudget, Einrichtung und „Plan anpassen“.
3. Aufwärmen, Läufe, ⓘ und Notizen, Leistungsabfall.

Vorher entschieden sein müssen:
- die Antworten aus Teil 2;
- die Durchsicht des Katalogs (Abschnitt 3) und alle Stufen der Leitern (Abschnitt 5). Für Schritt 1 sind die Positionen der neuen Pistol- und Dragon-Flag-Stufen nötig;
- die Mockup-Fragen 1 und 7 (Reihenfolge der Einrichtung, Gym einrichten) für Schritt 2;
- die Links (`entwuerfe/technik-links.md`, selbst anspielen) für Schritt 3.

Das Spiel (Phase 3) muss vorher nicht entschieden sein.

## 4. Startauftrag für die neue Session
> Lies `uebergaben/datenmodell.md` und danach nur die Abschnitte von `entwuerfe/datenmodell-training.md`, die du brauchst. Lege mir die sechs Fragen aus Teil 2 mit AskUserQuestion vor, die Empfehlung jeweils zuerst. Trage die Antworten und das Datenmodell in `PROJEKTPLAN.md` ein (Abschnitt 12 Technik und Abschnitt 13). Baue noch nichts und committe nichts. Sag mir am Ende, welche der Vorbedingungen aus Teil 3 noch offen sind.
