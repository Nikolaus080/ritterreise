# Projektplan: Trainingsaufbau, Progression, Timer

Teil von [`PROJEKTPLAN.md`](../PROJEKTPLAN.md). Dort steht, welcher Abschnitt in welcher Datei liegt. Pfade wie `entwuerfe/…` gelten ab dem Hauptordner.

## 4. Trainingsaufbau

- **Rotation statt fester Wochentage:** Die App zeigt immer die nächste Einheit (A → B → C → D). Wochenziel: die geplanten Trainings (Standard 5 Kraft + 1 Lauf). **Entschieden 10.12. (`entwuerfe/konsistenz.md` T1, Datenmodell A9):** „Heute“ zeigt immer die nächste Einheit der Rotation, nicht die Einheit des Wochentags. Fällt Montag aus, kommt Push am Dienstag. Die festgelegten Wochentage dienen nur dem Spiel (verpasst, Rückstand nach W4 in 9.5) und Hinweisen wie „morgen Beintag“. Die Einheiten A–D sind der Split Ober-/Unterkörper; Standard ist Push/Pull/Beine/Push/Pull + Lauf.
- **Ablauf jeder Einheit:**
  1. Aufwärmen (optional, ca. 5 Min.)
  2. Skill (frisch, ca. 10–15 Min.)
  3. Hypertrophie als Supersätze mit Gegenspieler-Muskeln (A1/A2)
- **Pausen (Standard, je Übung änderbar):**

| Übungsart | Pause |
|---|---|
| Skill | 150 s |
| Grundübung | 120 s |
| Isolation | 90 s |
| zwischen Supersatz-Partnern | 60–90 s |

- **Anstrengung:**
  - Hypertrophie: RIR 1–2. Bei Isolationsübungen darf der letzte Satz RIR 0–1 sein.
  - Skills: immer RIR ≥ 2 und saubere Technik, nie bis zum Versagen.
- **Volumen (Zählweise entschieden 10.12., Details `entwuerfe/auswertung-vorlage.md` Abschnitt 1):** Die App zählt harte Sätze (RIR ≤ 3) pro Muskelgruppe und Woche (Mo–So). Zielbereich 10–20 je feinem Muskel.
  - Der Hauptmuskel (`primary`) zählt 1 Satz, jeder Hilfsmuskel ½ Satz (fraktionale Zählung, Pelland 2025). Gerechnet wird genau, angezeigt gerundet.
  - Es zählen alle Arbeitssätze mit RIR ≤ 3, auch Skill- und Halte-Sätze. Aufwärm- und Testsätze sowie Läufe zählen nicht. Nach 4 Wochen echten Trainings prüfen: Liegen Schultern oder Rumpf auffällig hoch, zählen Halte-Sätze künftig nur ½.
  - Anzeige: 6 Gruppen als Balken mit Zielband, Arme, Beine und Schultern aufklappbar; die Rumpf-Gruppe zeigt Hüftbeuger und Adduktoren nur aufgeklappt. In der laufenden Woche zeigt ein heller Balkenteil, was laut Plan noch kommt. Unter 10: neutraler Text „unter dem Zielband“, kein Rot. Über 20: nur die Markierung „über dem Band“, keine Warnung.
- **Übung tauschen (alle Orte):**
  - Jeder Übungsplatz (z. B. „A1 Drücken“) hat je Ort eine Liste gleichwertiger Übungen für dieselben Muskeln.
  - In jeder Einheit: „Übung tauschen“ → Alternative wählen, „nur heute“ oder „ab jetzt an diesem Ort“.
  - Der Fortschritt wird je Übung gespeichert. Wer zurückwechselt, macht beim alten Stand weiter. Eine neue Übung startet mit dem Einstufungstest. Der Test setzt nur die Stufe dieser Übung; Level, Stand, Klassenlevel, Titel, gebrochene Siegel und Items im Spiel bleiben unverändert.
  - Skill-Leitern werden nicht getauscht, nur ihre Ortsvariante. Das Wochenvolumen pro Muskelgruppe bleibt gleich.
- **Plan individualisieren (beim ersten Start der App einstellen, später im Tab „Mehr“ änderbar; Wunsch 03.12. abends):**
  - **Reihenfolge der Einrichtung** (entschieden 10.12., D1): 1 Spiel an/aus, 2 Orte, 3 Plan, 4 Übungen, 5 Prolog. Erst der Plan, damit die Übungswahl den Split kennt und zeigt, an welchem Termin eine Übung dran ist.
  - Einstellbar: Krafttage pro Woche (2–6), Läufe pro Woche (eigener Wert), Split, Zeit pro Einheit (30 / 45 / 60 / 75 Min.), Schwerpunkt (Hypertrophie, Skills oder ausgeglichen), Hauptskills, Läufe pro Woche, Orte.
  - **Wochentage** (03.12. spät, für das Spiel): Man legt fest, an welchen Wochentagen trainiert wird. Die App schlägt sie aus dem Split vor (Standard: Mo–Sa, So Pause). Daran misst das Spiel verpasste Trainings; Nachholen am nächsten Tag zählt nicht als verpasst (Abschnitt 9.5).
  - Splits (entschieden 03.12. abends):

| Split | Krafttage | Wochenablauf |
|---|---|---|
| Ganzkörper | 2–3 | jede Einheit alle Muskelgruppen |
| Ober-/Unterkörper | 4 | Einheiten A–D |
| **Push/Pull/Beine/Push/Pull + Lauf** (Standard für den Nutzer) | 5 Kraft + 1 Lauf | Push, Pull, Beine, Push, Pull, Laufen, Pause |
| Ober-/Unterkörper + Skill-Tag | 5 | A–D plus kurzer Skill-Tag |
| Push/Pull/Beine | 3 oder 6 | bei 3 Tagen jeder Muskel nur 1 × pro Woche → Hinweis |
| Gym Ober-/Unterkörper klassisch (Profil, Wunsch 10.12.) | 4 (3 möglich) | Oberkörper, Unterkörper, Pause, Oberkörper, Unterkörper; nur Gym, ohne Skills, Cardio- und Rumpf-Block. Entwurf `entwuerfe/split-vorlagen.md` Abschnitt 5 |

  - Kein Bro-Split (ein Tag pro Muskelgruppe).
  - **Vorschlag nach Krafttagen:** Man wählt die Krafttage, die App wählt den Split vor (2–3 Ganzkörper, 4 Ober-/Unterkörper, 5 Push/Pull/Beine/Push/Pull + Lauf, 6 Push/Pull/Beine × 2). Änderbar.
  - Grundlage: jeder Muskel ≥ 2 × pro Woche ist etwas besser als 1 × ([Schoenfeld 2016](https://pubmed.ncbi.nlm.nih.gov/27102172/)).
  - **Laufen zählt als Beintag für Spiel und Häufigkeit,** nicht für das Volumen: Ein Lauf gibt Paladin-XP (Beine) und Mana für eine Spezialattacke (Abschnitt 9) und erfüllt „Beine 2 × pro Woche“. Im Wochenvolumen steht er getrennt und zählt nicht als harte Sätze. Grund: Laufen lässt die Beine bei Trainierten kaum wachsen ([Konopka & Harber 2014](https://pubmed.ncbi.nlm.nih.gov/24508740/)) und stört das Beinwachstum etwas ([Wilson 2012](https://pubmed.ncbi.nlm.nih.gov/22002517/)).
  - **Supersätze im Push/Pull/Beine-Split:** Partner ohne gemeinsame Hauptmuskeln, z. B. Brust + Seitheben, Trizeps + Rumpf, Rücken + Rumpf, Bizeps + hintere Schulter, Quadrizeps + Waden, Beinbizeps + Adduktoren.
  - **Skills je Tag (Push/Pull/Beine):** Push HSPU + Planche, Pull Muscle-up + L-Sit, Beine Pistol bzw. Nordic + Kompression/V-Sit. Dragon Flag und Hollow Hold an einem Pull-Tag.
  - **Hauptskills aus allen Ästen wählbar** (entschieden 10.12., `entwuerfe/konsistenz.md` T5): Die vier Hauptskills sind die Vorauswahl. In den Einstellungen lässt sich jeder Ast der Skillbäume (Abschnitt 3) als Hauptskill wählen. **Höchstens 2 Skills pro Tag**, ein gewählter Ast ersetzt einen Skill desselben Tag-Typs: Pull = Front Lever, Einarmiger Klimmzug, Back Lever, Human Flag · Push = Handstand frei, Einarmiger Liegestütz · Beine = Shrimp Squat. Dips und Pseudo-Planche laufen weiter als normale Übungen. Die Einheiten werden dadurch nicht länger. Wo die drei Bogenschützen-Leitern (Arme) laufen, klärt der Bereich Spielzahlen.
  - Die App baut die Einheiten aus den Plätzen der Split-Vorlage und den gewählten Übungen. Ziel: 10–20 harte Sätze pro Muskelgruppe und Woche. Reicht die Zeit nicht, zeigt die App einen Hinweis.
  - Weniger Zeit → zuerst weniger Isolationsübungen. **Bei 30 Min. nur 1 Skill pro Einheit** (ca. 8 Min.), die Skills wechseln sich ab.
  - Ein Planwechsel ändert keine Stufen, Gewichte oder Spielstände.
  - Phase 1 ist mit A–D gebaut, Push/Pull/Beine/Push/Pull kommt mit dem Plan-Anpassen dazu.
  - **Split-Vorlagen** (entschieden 10.12., `entwuerfe/konsistenz.md` T4): Alle übrigen Vorlagen (PPL + Lauf, Ganzkörper, Ober-/Unterkörper + Skill-Tag, PPL × 2 und PPL 3 Tage) sind nach diesen Regeln entworfen in `entwuerfe/split-vorlagen.md`. Die Standard-Vorlage PPL hat der Nutzer am 10.12. geprüft und übernommen (Abschnitt 1 dort gilt): **keine Bein-Übungen an Push- und Pull-Tagen**, am Beintag wechselt der letzte Platz wöchentlich zwischen Brücke einbeinig und Rumänischem Kreuzheben einbeinig, Waden 3 Sätze. Waden und Beinbizeps liegen damit bewusst unter dem Zielband.

### Einheit A – Oberkörper Push + HSPU

| # | Übung | Sätze × Bereich | Zuhause | Park |
|---|---|---|---|---|
| Skill | HSPU-Leiter | 3–4 × 3–6 | Wand | Stufen ohne Wand (Box, Barren) |
| A1 | Liegestütz mit Defizit + Rucksack | 3 × 6–12 | Griffe | Barren/tiefe Griffe |
| A2 | Rudern an den Ringen, eng | 3 × 8–15 | Ringe | Ringe/tiefe Stange |
| B1 | Dips | 3 × 6–12 | Ringe (Vorstufe: Ring-Stütz) | Barren |
| B2 | Latzug einarmig | 3 × 8–15 | Seilzug | Klimmzug schulterbreit |
| C1 | Trizeps über Kopf | 3 × 8–15 | im Sitzen, Hantel oder Flaschen in einer Tüte | Körpergewichts-Extension an der Stange |
| C2 | Seitheben | 3 × 10–25 | Hantel/Flasche | Y-Heben an den Ringen |

### Einheit B – Unterkörper Knie + L-Sit

| # | Übung | Sätze × Bereich | Zuhause | Park |
|---|---|---|---|---|
| Skill | L-Sit-Leiter | 3–5 Halte-Sätze | Griffe | Barren |
| 1 | Pistol-Leiter | 3 × 5–10 pro Seite | Stuhl/Türrahmen | Box/Stange |
| 2 | Nordic Curl negativ | 3 × 3–6 | Füße unter Sofa | Sprossenwand/tiefe Stange |
| 3 | Sissy Squat | 3 × 8–15 | Türrahmen | Sprossenwand |
| A1 | Wadenheben einbeinig | 3 × 8–20 | Rucksack | Rucksack |
| A2 | Copenhagen Plank | 2 × 20–40 s | Stuhl | Bank/Box |
| 4 | Dragon-Flag-Leiter | 3 × 3–6 | Boden, an schwerem Möbel halten | Bank/Stange |

### Einheit C – Oberkörper Pull + Muscle-up + Planche

| # | Übung | Sätze × Bereich | Zuhause | Park |
|---|---|---|---|---|
| Skill 1 | Muscle-up-Leiter | 3–4 × 3–5 | Stufe 1–2 an den Klimmzuggriffen, Übergang an den tiefen Ringen mit Füßen am Boden (10.12.) | Ringe, wenn der Park welche hat (Geräte-Check), sonst Stange (10.12.) |
| Skill 2 | Planche-Leiter | 3–4 Halte-Sätze | Griffe | Barren/Boden |
| A1 | Klimmzüge | 3 × 5–10 | breit | schulterbreit, ggf. mit Rucksack |
| A2 | Pseudo-Planche-Liegestütz | 3 × 6–12 | Griffe | Barren/Boden |
| B1 | Rudern an den Ringen, breit (Ellenbogen außen) | 3 × 8–15 | Ringe | Ringe |
| B2 | Face Pull | 3 × 12–20 | Seilzug | Ringe |
| C | Bizeps-Curls | 3 × 8–15 | Seilzug, liegend | Ring-Curls |

### Einheit D – Unterkörper Hüfte + Kompression

| # | Übung | Sätze × Bereich | Zuhause | Park |
|---|---|---|---|---|
| Skill | Kompression / V-Sit-Vorstufen | 3 Sätze | Boden | Barren |
| 1 | Bulgarischer Split Squat | 3 × 8–12 pro Seite | Stuhl, Rucksack | Box/Bank |
| 2 | Rumänisches Kreuzheben einbeinig | 3 × 8–12 pro Seite | Flasche/Hanteln | Rucksack |
| 3 | Brücke einbeinig, Fersen erhöht | 3 × 8–15 | Stuhl | Bank/Box |
| A1 | Wadenheben einbeinig | 2 × 8–20 | Rucksack | Rucksack |
| A2 | Seitstütz | 2 × 30–45 s | Matte | Matte |
| 4 | Hollow Hold | 2 × 30–45 s | Matte | Matte |

### Laufen (entschieden 03.12. abends)
- **1 geplanter Lauf pro Woche, abwechselnd:**
  - Woche 1: locker (30–45 Min., Sprechen möglich)
  - Woche 2: Intervalle (z. B. 6–8 × 400 m auf der Laufbahn, 90 s Pause)
- **Weitere Läufe optional eintragbar** (zusätzliches Training). Sie zählen für Ausdauer, Spiel und Lauf-Log, sind aber nie Pflicht. Eingetragen über einen Knopf auf „Heute“ (entschieden 10.12., D5), mit Etikett „freiwillig“.
- Laufen zählt als Beintag für Spiel und Häufigkeit, nicht als harte Sätze (siehe Plan individualisieren).
- Nicht am Tag direkt vor einem Beintag. Im Standard-Split liegt der Lauf vor dem Ruhetag.
- Weniger Laufen stört den Muskelaufbau weniger ([Wilson 2012](https://pubmed.ncbi.nlm.nih.gov/22002517/)).

## 6. Progressions-Logik

**Pro Satz eingetragen:** Wiederholungen oder Sekunden, Zusatzgewicht (kg), RIR (0–4). Vorbefüllt mit den Werten vom letzten Mal plus einem Tagesziel („letztes Mal 3 × 9 @ +10 kg → heute 10“).

**Steigerung (doppelte Progression):**
1. Alle Sätze am oberen Ende des Bereichs mit RIR ≥ 1 → „Steigerung bereit“.
2. Gewichtete Übung → nächstes **verfügbares** Gewicht aus dem Inventar des Orts.
3. Kein höheres Gewicht verfügbar → Tempo-Variante (3 s Absenken oder Pause in der Dehnung) → danach **Level-up-Vorschlag** zur nächsten Stufe.
4. Körpergewichts-Stufe ohne Gewicht → Level-up-Vorschlag.

**Level-up-Kriterien:**

| Übungsart | Kriterium |
|---|---|
| Dynamisch | alle Sätze ≥ oberes Bereichsende, RIR ≥ 1 |
| Skill dynamisch (HSPU, Muscle-up) | 3 × 5 sauber |
| Ast-Leitern am Skill-Platz (entschieden 10.12., T10) | Regel nach Platz: Steht eine Leiter am Skill-Platz am Tagesanfang, gelten Skill-Regeln: RIR ≥ 2, Level-up bei 3 Sätzen am oberen Bereichsende, 150 s Pause. Am Hypertrophie-Platz gelten die normalen Regeln (Dynamisch bzw. Halten). Gilt auch für Dragon Flag. |
| Halten | Zielzeit der Stufe in allen Sätzen sauber (z. B. 3 × 20 s) |

- Halte-Sätze mit 50–80 % der Maximalzeit, zusammen etwa 60 s gute Haltezeit, höchstens 5 Sätze.

**Downgrade:**
- Zwei Einheiten nacheinander unter dem unteren Bereichsende (bzw. < 50 % der Zielzeit) → Vorschlag: eine Stufe oder ein Gewicht tiefer.
- Eine einzelne schlechte Einheit zählt nicht.

**Allgemeine Regeln:**
- **Jeder Vorschlag wird bestätigt oder abgelehnt.** Manuelles Hoch- und Runterstufen geht jederzeit.
- Nach einem Level-up startet die neue Stufe am unteren Ende des Bereichs.
- **Einstufungstest – beim ersten Mal jeder Übung** (nicht nur in Woche 1), damit die App den aktuellen Stand kennt:
  1. Du wählst die Stufe, die du ungefähr kannst (vorausgewählt: die Stufe aus dem Plan).
  2. Ein leichter Aufwärmsatz, dann ein Testsatz bis RIR 0–1 mit sauberer Technik. Bei Halteübungen: maximale saubere Haltezeit. Abbruch, sobald die Technik bricht.
  3. Ergebnis über dem Bereich → nach der Pause die nächste Stufe testen. Darunter → eine Stufe tiefer. Höchstens 2 Testsätze pro Übung und Einheit.
  4. Die App setzt Stufe und Startgewicht. Startziel = Testergebnis minus 2 Wiederholungen (≈ RIR 2), bei Halteübungen 50–80 % der Maximalzeit.
  5. Der Test lässt sich jederzeit wiederholen, z. B. nach einer Pause oder Verletzung.
  6. Einstufungstests, Downgrades und Übungswechsel senken nie Level, Stand, Klassenlevel oder Titel im Spiel. Gebrochene Siegel bleiben offen.
- **Kein geplanter Deload** (entschieden 03.12. abends). Werden innerhalb einer Woche ≥ 2 Übungen schlechter, zeigt die App einmalig den Hinweis „Erholung prüfen: Schlaf, Essen, Stress“ mit der Option **„diese Woche leichter“** (RIR 3–4, keine Level-ups, Sätze normal), gültig bis Sonntag der laufenden Woche (entschieden 10.12., D3). Sonst greift nur der Downgrade je Übung. Für Krankheit, Verletzung oder Urlaub gibt es den Pause-Modus (`ABLAUF.md`).
  - **„Schlechter“ heißt (entschieden 10.12.):** gleiche Übung, gleiches Gewicht, gleiche Stufe, gleiches Tempo und gleicher Ort, und die Summe der Wdh. bzw. Sekunden liegt mindestens 10 % **und** mindestens 2 Wdh. (bzw. 3 s) unter dem Schnitt der letzten 2 Einheiten, oder gleiche Leistung mit RIR um 2 oder mehr niedriger. Der Hinweis kommt, wenn das in einer Woche (Mo–So) bei ≥ 2 verschiedenen Übungen passiert.
  - Zählt nie als schlechter: Einheiten direkt nach Level-up, neuem Gewicht oder neuer Tempo-Variante, Testsätze, die erste Einheit nach dem Pause-Modus, Einheiten in einer Woche „diese Woche leichter“.
  - Der Hinweis nennt die beiden Übungen mit Zahlen (z. B. „Klimmzug: 22 → 17 Wdh.“), erscheint höchstens einmal pro Woche und bietet „diese Woche leichter“ oder „normal weitertrainieren“. Keine tägliche Befindens-Abfrage. Die Schwellen sind Praxisregeln ohne Studie, nach einigen Wochen prüfen.

## 7. Timer

**Pausen-Timer**
- Startet automatisch, sobald ein Satz eingetragen ist.
- Dauer je nach Übungsart, mit ±15 s anpassbar.
- Ton 10 s vor Ende und am Ende.

**Halte-Timer**
- Countdown 3-2-1 mit Ton, dann läuft die Zeit hoch.
- Ton bei Erreichen der Zielzeit.
- Antippen stoppt, die Sekunden werden automatisch eingetragen.
