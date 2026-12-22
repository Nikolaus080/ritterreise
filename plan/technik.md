# Projektplan: Festlegungen, Datenmodell, Technik

Teil von [`PROJEKTPLAN.md`](../PROJEKTPLAN.md). Dort steht, welcher Abschnitt in welcher Datei liegt. Pfade wie `entwuerfe/…` gelten ab dem Hauptordner.

## 12. Festlegungen für Phase 1 (03.12.2026)

Beim Bauen von Phase 1 festgelegt, wo der Plan offen war. Änderungen hier eintragen.

**Zielzeiten der Halte-Stufen** (Level-up, wenn alle Sätze sie sauber erreichen; Bereich = 50–100 % davon)

| Leiter | Stufe | Zielzeit |
|---|---|---|
| HSPU | 4 Wand-Handstand halten | 60 s (wie Magier-Wurzel und Handstand frei Stufe 1, entschieden 10.12., T9) |
| Planche | Lean / Frog Stand / Tuck / Adv. Tuck / ein Bein / Straddle / voll | 30 / 30 / 15 / 12 / 10 / 10 / 5 s |
| L-Sit → V-Sit | Tuck / ein Bein / L-Sit / höhere Beine / V-Sit | 20 / 20 / 20 / 15 / 10 s |
| Dragon Flag | 1 Hollow Hold | 45 s |
| Dips | 1 Ring-Stütz (Park: Stütz am Barren) | 30 s |

**Training**
- Einheit D, Skill „Kompression / V-Sit-Vorstufen“: 3 × 8–15 Wdh.
- Pause zwischen Supersatz-Partnern: 90 s (oberes Ende von 60–90 s). Gilt nicht für Skills.
- Der Verlauf jeder Übung wird **je Ort** geführt (Zuhause und Park getrennt), die Leiterstufe gilt für beide Orte. Gibt es am Ort noch keinen Eintrag, nimmt die App den letzten Eintrag vom anderen Ort.
- Vorbefüllung: Werte vom letzten Mal. Bei neuem Gewicht, neuer Tempo-Variante oder neuer Stufe: unteres Bereichsende.
- Tagesziel: schwächster Satz vom letzten Mal + 1 Wdh. (Halten: + 10 % des oberen Endes, mindestens 2 s), nie über das obere Ende.
- Satzzahl bei Halte-Skills: 60 s ÷ letzte Durchschnittszeit, 3 bis höchstens 5 Sätze (bzw. Höchstzahl der Übung).

**Progression**
- RIR für „Steigerung bereit“ und Level-up: Skills RIR ≥ 2, alle anderen RIR ≥ 1.
- Dynamische Skills (HSPU, Muscle-up): Level-up bei 3 Sätzen mit ≥ 5 Wdh. und RIR ≥ 2.
- Tempo-Variante nur bei Wiederholungs-Übungen. Körpergewichts-Übungen ohne Leiter bekommen ebenfalls erst Tempo, danach den Hinweis „oberes Ende erreicht“.
- „Unter dem Bereich“ heißt: mehr als die Hälfte der Sätze unter dem unteren Ende. Downgrade nur, wenn die zwei letzten Einheiten derselben Übung mit gleichem Gewicht und Tempo beide darunter lagen. Reihenfolge: erst ein Gewicht tiefer, dann Tempo weg, dann eine Stufe tiefer.
- Neue Stufe mit Gewicht (z. B. „Ring-Dips mit Rucksack“) startet mit der leichtesten verfügbaren Last.
- Pistol Stufe 2 „mit Gegengewicht“: kein kg-Feld (mehr Gewicht wäre leichter).
- Einstufungstest: Liegt die Leistung zwischen zwei Stufen (eine darüber, die nächste darunter), wird die leichtere gesetzt.

**Gewichte**
- Rucksack: je Art höchstens so viele Stücke wie eingestellt (Standard 1 Flasche + 1 Hantel) → 0, 2, 4, 11, 13, 15 kg.
- Eine Hand (Seitheben): Hanteln, auch mehrere in einer Tüte, oder genau eine Flasche.
- Seilzug und „beide Hände“ (Rumänisches Kreuzheben zuhause): alle Gewichte zusammen, bis 34 kg.
- Im Park gibt es Gewicht nur bei „Rucksack dabei“ und nur für Rucksack-Übungen.

**Einstufung beim ersten Mal (umgesetzt 03.12., Version 1.1)**
- Gilt je Leiter bzw. je Übung, nicht je Stufe oder Ort. „Erstes Mal“ heißt: noch nie trainiert und noch nicht eingestuft. Nach einem Level-up gibt es keinen neuen Test.
- Leitern: Stufe wählen, Testsatz, bei Bedarf zweiter Test eine Stufe höher bzw. tiefer. Übungen mit Gewicht, aber ohne Leiter: getestet wird über die verfügbaren Lasten (darüber → nächstschwerere Last). Übungen ohne Gewicht und ohne Leiter: ein Testsatz.
- Nach 2 Testsätzen ohne Treffer: zuletzt darüber → diese Stufe, zuletzt darunter → eine Stufe tiefer.
- Startziel: Testergebnis − 2 Wdh., bei Halteübungen 65 % der Maximalzeit (Mitte von 50–80 %), nie über dem oberen Bereichsende. Gilt bis zum ersten echten Eintrag.
- „Ohne Test starten“ ist möglich (Start am unteren Bereichsende). „Neu einstufen“ in jeder Übung der Einheit.
- Testsätze werden getrennt gespeichert (`testSets`, mit `test: true`) und zählen nicht für Steigerung oder Downgrade.
- Der eigene Einstufungs-Assistent im Tab Leitern entfällt.

**Gespeicherte Daten je Satz (für Phase 2 und 3)**
- Satz: Wdh. bzw. Sekunden, kg, RIR, Zeitpunkt (`at`). Eintrag: Übung (Name, Schlüssel, Leiter und Stufe), Bereich (`area`: push, pull, beine, rumpf) und Muskelgruppen (`muscles`), Ort und Datum über die Einheit. Zuordnung in `js/plan.js`.
- Neu für Phase 2 (Auswertung, 10.12.): Jede Übung markiert ihren Hauptmuskel ausdrücklich (`primary`, auch bei eigenen Übungen). Die übrigen Einträge in `muscles` zählen als Hilfsmuskeln (½ Satz, Abschnitt 4).
- Neu für Phase 2: Lauf-Eintrag mit Art (`type`: locker, intervall), Dauer (s), Strecke (m), optional Anstrengung (`effort`, 0–10), bei locker „Sprechen möglich“ (`talk`, ja/nein), bei Intervallen Anzahl (`intervals`), Strecke je Intervall (`intervalDist`, m) und Ø Zeit je Intervall (`intervalAvg`, s), dazu geplant oder freiwillig (`planned`). Die Pace wird berechnet, nicht gespeichert.
- Neu (N8, umzusetzen in der nächsten Bau-Session): Tagesziel je Eintrag (`entry.goal`), bisher nur in der laufenden Einheit (`active`). Ältere Einheiten: Tagesziel aus dem vorherigen Eintrag nach der Regel oben nachrechnen.

**Design (umgesetzt 03.12., Version 1.1)**
- Farben wie in Abschnitt 1. Schriften als Latin-Ausschnitt der offiziellen Google-Fonts-Dateien in `fonts/` (Inter 400–700 variabel, Cinzel 700), Lizenzen `fonts/OFL-*.txt`.
- Einheit: immer eine Übung aufgeklappt (Satz-Editor mit Stepper, Gewichts- und RIR-Knöpfen), die anderen eingeklappt. Nach einem Satz springt die App zum Supersatz-Partner bzw. zur nächsten offenen Übung.
- Icon: Topfhelm mit roter Feder auf Pergament.
- Tab-Leiste in Phase 1 (`index.html`): Heute · Leitern · Einstellungen. Plan und Mockups nennen außerdem „Mehr“ (§4), „Abenteuer“ (§9) und „Fortschritt“ (Mockups). **Ziel ab Phase 2 (entschieden 10.12., `entwuerfe/konsistenz.md` N1): Heute · Leitern · Fortschritt · Abenteuer · Mehr.** „Leitern“ bleibt eigener Tab, „Fortschritt“ zeigt die Statistik, „Mehr“ ersetzt „Einstellungen“, „Abenteuer“ erscheint nur bei Spiel an (bei Spiel aus also 4 Tabs).

**Datenmodell Training (entschieden 10.12., Details `entwuerfe/datenmodell-training.md`)**
- Grundlage für Phase 2 ist der Entwurf `entwuerfe/datenmodell-training.md`: Leiterstufen mit festen Namen statt Nummern, Nutzerplan im kv-Schlüssel `plan` (gespeichert wird die Wochenleiste Mo–So), Zeiger der Rotation in `meta.cursor`, Läufe als Einheiten mit `kind: "run"` in `sessions`, Migration als eine reine Funktion `migrate()` mit Sicherungskopie `preMigration`, Backup Format 2. Die übrigen Annahmen (Abschnitt 9 des Entwurfs) prüft die Bau-Session.
- **Rotation (A9):** „Heute“ zeigt die nächste Einheit der Rotation, verpasste Tage schieben nichts (Abschnitt 4). Eine andere Einheit kann man vorziehen, der Zeiger springt dann hinter sie.
- **Pistol (A2):** Pistol ist ein Skill auf dem Skill-Platz am Beintag (Level-ups wie ein Skill). Seine Sätze zählen **zusätzlich als Quadrizeps-Sätze** im Wochenvolumen und für die Muskelgruppe Beine (Wunsch des Nutzers 10.12.). Die Grenze von 2 normalen Quadrizeps-Übungen bleibt daneben bestehen. Nordic Curl und Dragon Flag bleiben Übungs-Leitern.
- **2 Übungen, aber nur 1 Termin pro Woche (A6, `entwuerfe/konsistenz.md` T6):** wochenweise abwechseln. Woche 1 Übung 1, Woche 2 Übung 2 (Formel `pickIndex` im Entwurf 1.4). Beim Standard-Split betrifft das vor allem die Beine.
- **Geplanter Lauf (A13, `entwuerfe/konsistenz.md` N10):** Wochenaufgabe, nicht Teil der Rotation. „Heute“ zeigt den Lauf ab seinem Wochentag, bis er in dieser Kalenderwoche (Mo–So) erledigt ist. Erst am Sonntagabend gilt er als verpasst, ohne Folgen fürs Training. Ein ausgelassener Lauf blockiert keine Krafteinheit.
- **Nach dem Update (A19):** Beim ersten Start nach der Umstellung zeigt die App einmal die Einrichtung, vorbelegt mit dem Standard. Der Nutzer bestätigt oder ändert. Stufen, Gewichte, Verlauf und Spielstand bleiben.
- **Leichte Woche: Tagesziel (A18):** letztes Mal − 2 Wdh. bzw. − 20 % Haltezeit, nie unter dem unteren Bereichsende. Gewicht und Satzzahl bleiben, der RIR-Knopf ist auf 3 vorbelegt. Leichte Einträge tragen `light: true`, lösen keine Level-ups, Steigerungen oder Downgrades aus und zählen nicht als Leistungsabfall (Entwurf 6.3).

**Technik**
- Speicher: IndexedDB, Speicher „kv“ (Einstellungen, Stufen, Übungszustand, Einstufung, Meta, laufende Einheit) und „sessions“ (abgeschlossene Einheiten). Die laufende Einheit wird nach jeder Eingabe gespeichert.
- Offline: Service Worker mit fester Dateiliste (`sw.js`). Bei jeder Änderung `VERSION` in `sw.js` und `js/version.js` erhöhen (Test prüft beides).
- Lokal testen: `npm test`, Server `node tools/serve.mjs` → http://localhost:8799/. Icons neu erzeugen: `node tools/make-icons.mjs`. Offline-Start prüfen: `node tools/offline-check.mjs` (headless Edge, da der eingebaute Browser von Claude keine Service Worker zulässt). Port 8765 ist von AnkiConnect belegt.
