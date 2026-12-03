# Ritterreise – Projektplan

Calisthenics- und Hypertrophie-App für das iPhone mit optionalem Ritter-Spiel.
Gemeinsam abgestimmt am 03.12.2026. Änderungen hier eintragen, bevor gebaut wird.

---

## 1. Ziel und Rahmen

- **Ziel:** Hypertrophie und funktionaler, ausgeglichener Körper, dazu Skills lernen.
- **Hauptskills:** Handstand-Liegestütz (HSPU), Muscle-up, Planche, L-Sit → V-Sit.
- **Umfang:** 4 Krafteinheiten pro Woche, je 45–60 Min., dazu 2 Läufe.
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
  - Trainings- und Körperdaten bleiben ausschließlich auf dem iPhone. Kein Server, kein Upload, keine Analyse-Tools.
  - Keine externen Anfragen: keine CDNs, Webfonts oder Tracker. Content-Security-Policy `default-src 'self'`.
  - Commits nur mit `360362763+Nikolaus080@users.noreply.github.com` (lokal in `.git/config` gesetzt).
  - Repo enthält keine persönlichen Daten: keine Namen, keine E-Mail, keine Uni, keine Startwerte.
  - **Backup:** Export und Import als JSON-Datei. Die App erinnert wöchentlich an ein Backup.
- **iOS-Grenzen:**
  - Keine Vibration, Signale nur per Ton (Web Audio, erst nach dem ersten Antippen freigeschaltet).
  - Timer-Töne nur bei offener App, deshalb Bildschirm wach halten (Wake Lock, soweit iOS es zulässt).
- **Tests:** Die Progressions-Logik als reine Funktionen mit kleinen Node-Tests (`node --test`).

## 3. Orte und Ausrüstung

Beim Start jeder Einheit wird der Ort gewählt. Die App tauscht dann die Übungen gegen die passende Variante.

**Zuhause**
- Ringe
- Klimmzug-Möglichkeit, nur mit breitem Griff
- Liegestütz-Griffe
- Seilzug: Umlenkrolle an der Decke, Gewichte werden angehängt (zieht nur von oben)
- Stühle, Isomatte, Wand

**Gewichte zuhause (in den Einstellungen änderbar)**

| Gewicht | Anzahl |
|---|---|
| Kurzhanteln 2 kg | 2 |
| Kurzhanteln 4 kg | 2 |
| Wasserflaschen 11 kg | 2 |

- Rucksack: höchstens 1 Flasche + 1 Hantel (≈ 15 kg)
- Seilzug: alles zusammen (≈ 34 kg)
- Einarmig: Hantel, Hanteln in einer Tüte oder Flasche

Die App berechnet aus dem Inventar alle möglichen Lasten und schlägt nur Gewichte vor, die es wirklich gibt.

**Calisthenics-Park**
- Klimmzugstangen in mehreren Höhen
- Hangelleiter
- Ringe
- Barren
- tiefe Dip- und Stützgriffe
- Sprossenwand
- Plyo-Boxen
- Laufbahn direkt daneben
- Gewicht nur, wenn ein Rucksack mitgenommen wird

## 4. Trainingsaufbau

- **Rotation statt fester Wochentage:** Die App zeigt immer die nächste Einheit (A → B → C → D). Wochenziel: 4 Einheiten.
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
- **Volumen:** Die App zählt harte Sätze (RIR ≤ 3) pro Muskelgruppe und Woche. Zielbereich 10–20.

### Einheit A – Oberkörper Push + HSPU

| # | Übung | Sätze × Bereich | Zuhause | Park |
|---|---|---|---|---|
| Skill | HSPU-Leiter | 3–4 × 3–6 | Wand | Stufen ohne Wand (Box, Barren) |
| A1 | Liegestütz mit Defizit + Rucksack | 3 × 6–12 | Griffe | Barren/tiefe Griffe |
| A2 | Rudern an den Ringen, eng | 3 × 8–15 | Ringe | Ringe/tiefe Stange |
| B1 | Dips | 3 × 6–12 | Ringe (Vorstufe: Ring-Stütz) | Barren |
| B2 | Latzug einarmig | 3 × 8–15 | Seilzug | Klimmzug schulterbreit |
| C1 | Trizeps über Kopf | 3 × 8–15 | Seilzug, Rücken zur Rolle | Körpergewichts-Extension an der Stange |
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
| Skill 1 | Muscle-up-Leiter | 3–4 × 3–5 | Ring-Übergang mit Füßen am Boden, explosiv breit | Stange (bevorzugt) |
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

### Laufen
- 1 × locker (30–45 Min., Sprechen möglich)
- 1 × Intervalle (z. B. 6–8 × 400 m auf der Laufbahn, 90 s Pause)
- Nicht direkt vor Einheit B oder D

## 5. Stufenleitern (Startstufe kommt aus dem Einstufungstest)

**HSPU**
1. Pike-Liegestütz
2. Pike-Liegestütz, Füße erhöht
3. Pike-Liegestütz mit Defizit
4. Wand-Handstand halten (Brust zur Wand)
5. Wand-HSPU negativ
6. Wand-HSPU mit Teilbewegung
7. Wand-HSPU voll
8. Wand-HSPU mit Defizit
9. Freier HSPU

**Muscle-up**
1. Klimmzug bis zur Brust
2. Explosiver Klimmzug bis zur Hüfte
3. Dips an der geraden Stange
4. Muscle-up negativ
5. Muscle-up mit Band oder Schwung
6. Strikter Muscle-up

**Planche**
1. Planche Lean
2. Frog Stand
3. Tuck Planche
4. Advanced Tuck Planche
5. Straddle Planche

Dynamischer Partner: Pseudo-Planche-Liegestütz.

**L-Sit → V-Sit**
1. Tuck L-Sit
2. Ein Bein gestreckt
3. L-Sit
4. L-Sit mit höheren Beinen
5. V-Sit

**Dragon Flag**
1. Hollow Hold
2. Beinheben im Liegen
3. Tuck Dragon Flag negativ
4. Dragon Flag negativ
5. Dragon Flag voll

**Pistol**
1. Auf Box absetzen
2. Mit Gegengewicht
3. Mit Festhalten
4. Freier Pistol
5. Pistol mit Rucksack

**Liegestütz** (wenn das Maximalgewicht erreicht ist)
1. Liegestütz mit Defizit + Rucksack
2. Archer-Liegestütz
3. Pseudo-Planche-Liegestütz

**Dips**
1. Ring-Stütz
2. Ring-Dips
3. Ring-Dips mit Rucksack

**Nordic Curl**
1. Negativ mit Abstützen
2. Negativ voll
3. Mit Teil-Hochdrücken
4. Voller Nordic Curl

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
- **Deload:** Vorschlag alle 6 Wochen oder wenn innerhalb einer Woche ≥ 2 Übungen schlechter werden. Dann halbe Sätze, RIR 3–4, keine Level-ups.

## 7. Timer

**Pausen-Timer**
- Startet automatisch, sobald ein Satz eingetragen ist.
- Dauer je nach Übungsart, mit ±15 s anpassbar.
- Ton 10 s vor Ende und am Ende.

**Halte-Timer**
- Countdown 3-2-1 mit Ton, dann läuft die Zeit hoch.
- Ton bei Erreichen der Zielzeit.
- Antippen stoppt, die Sekunden werden automatisch eingetragen.

## 8. Statistik und Extras

- Diagramme pro Übung, persönliche Rekorde, Wochenvolumen pro Muskelgruppe.
- Läufe erfassen: Strecke, Zeit, Art (locker/Intervall), Pace.
- **Aufwärmen (optional):** kurze geführte Routinen mit Timer.
  - Handgelenke + Schultern vor A und C
  - Hüfte + Sprunggelenk vor B und D
- **Technik-Hinweise:** nur ein kleines ⓘ pro Übung, aufgeklappt höchstens 3 Merksätze und ein geprüfter Videolink.

## 9. Spiel „Ritterreise“ (optional, in den Einstellungen abschaltbar)

Das Training bleibt ruhig: nach einem Satz höchstens ein kleines „+XP“. Das Spiel liegt im eigenen Tab **Abenteuer**. Ist das Spiel aus, zeigt die App nur nüchterne Statistik: Netzdiagramm und Wochen-Streak.

**Grundregel:** Das Spiel belohnt nur. Es verändert nie die Trainingsvorgaben (Sätze, Stufen, Gewichte bleiben wie in Abschnitt 4–6).

**Prolog: vom Bauern zum Prinzen**
- Man beginnt als **Bauer**: einfache Schuhe, Lederhose, ein Stofffetzen als Oberteil, keine Waffe.
- Der Einstufungstest (Abschnitt 6) ist die erste Geschichte: „Der Dorfälteste prüft den Neuen.“ Jede getestete Übung ist eine kleine Prüfung.
- Sind alle Übungen einmal getestet, gibt es die erste Truhe mit garantierter **Mistgabel**.

**Werte**

| Wert | Trainingsbereich |
|---|---|
| Stärke | Push |
| Kletterkraft | Pull |
| Standfestigkeit | Beine |
| Balance | Rumpf und Halteübungen |
| Ausdauer | Laufen |

- Harte Sätze (RIR ≤ 3) und Läufe geben XP für den jeweiligen Wert.
- Der Charakterbogen zeigt die Werte als Netzdiagramm.
- **Ausgeglichenheit:** Der schwächste Wert bekommt Bonus-XP. Manche Orte und alle höheren Stände öffnen sich nur, wenn kein Wert weit zurückliegt.

**Stände (Aufstieg)** – Zahlen werden in Phase 3 feinjustiert

| Stand | Voraussetzung (Beispiel) |
|---|---|
| 1 Bauer | Start |
| 2 Freibauer | Einstufungstest fertig + 2 Wochen Wachfeuer |
| 3 Knappe | Level 5 + erstes Level-up einer Übung → **Klassenwahl** |
| 4 Waffenträger | Level 10 + erste Region abgeschlossen |
| 5 Klassentitel (Ritter, Assassine, Paladin, Mönch, Magier) | Level 15 + je ein Level-up in 2 Hauptskills + kein Wert unter 60 % des stärksten |
| 6 Meistertitel (Edelritter, Schattenklinge, Hochpaladin, Großmeister, Erzmagier) | Level 25 + Drache besiegt + kein Wert unter 70 % |
| 7 Fürst | Level 35 + ein Hauptskill-Ziel erreicht (z. B. erster strikter Muscle-up) |
| 8 Prinz | Level 50 + zwei Hauptskill-Ziele + kein Wert unter 80 % |

- Jeder Aufstieg ist eine **Ständeprüfung** mit kleiner Zeremonie und neuem Kleidungsstück.

**Klassen (ab Knappe)**

| Klasse | Stärkster Wert | Waffe | Klassen-Talent (Beispiel) |
|---|---|---|---|
| Ritter | Stärke | Schwert und Schild | Schildwall: alle 4 Wochen ein Joker-Amulett |
| Assassine | Kletterkraft | Dolche und Enterhaken | Meuchelstoß: Rekord-Sätze machen dreifachen Schaden |
| Paladin | Standfestigkeit | Kriegshammer und Turmschild | Unerschütterlich: Wachfeuer erlischt erst nach 2 verpassten Wochen |
| Mönch | Balance | Kampfstab | Innere Ruhe: Halteübungen geben doppelte XP |
| Magier | Ausdauer (Mana) | Stab und Zauberbuch | Teleport: Lauf-Kilometer zählen doppelt auf der Karte |
| Geheim: Hüter des Gleichgewichts | alle Werte innerhalb von 10 % | wechselnd | alle Klassen-Talente in abgeschwächter Form |

- Die App schlägt die Klasse nach dem stärksten Wert vor, die Wahl ist frei. Später Umschulung gegen Gold.
- **Skillpunkte:** 1 pro Spielerlevel für den Talentbaum der Klasse (3 Äste à 4 Talente). Talente wirken nur im Spiel.

**Ausrüstung und Inventar**
- 8 Plätze: Kopf, Oberkörper, Hose, Schuhe, Waffe, Nebenhand, Umhang, Amulett. Alles sichtbar an der Pixel-Figur (Ebenen).
- Seltenheit: abgenutzt → gewöhnlich → selten → episch → legendär.
- Jedes Teil hat einen kleinen Bonus auf einen Wert (z. B. „Lederstiefel: +5 % XP Standfestigkeit“). Sets geben Zusatzbonus.
- Rucksack mit 20 Plätzen, erweiterbar durch Taschen.
- **Tauschen** im Dorf jeder Region:
  - Händler: kaufen und verkaufen gegen Gold.
  - Tauschhändler: 3 Teile gleicher Seltenheit → 1 Teil der nächsten Seltenheit.
  - Schmied: Teil + Materialien → verbessertes Teil.
- Kein Tausch mit anderen Personen (bräuchte einen Server, widerspricht dem Datenschutz).

**Materialien: so hängt die Ausrüstung am Training**

| Training | Material |
|---|---|
| Push-Sätze | Eisenerz |
| Pull-Sätze | Leder und Seil |
| Bein-Sätze | Holz und Stein |
| Rumpf-Sätze und Halteübungen | Kristalle |
| Laufen | Kräuter |

- Nur harte Sätze zählen. Rekorde geben seltene Materialien.
- Rezepte brauchen gemischte Materialien (z. B. Kettenhemd = Eisen + Leder + Kristall). Gute Ausrüstung gibt es also nur mit ausgeglichenem Training.

**Weltkarte**
- Regionen: Dorf → Wald → Gebirge → Sümpfe → Drachenburg, mit je 3–5 Orten.
- Jede Einheit ist eine Etappe.
- Lauf-Kilometer bewegen die Figur auf dem Weg voran.

**Monster**
- An jedem Ort wartet ein Monster: Wolf, Ork, Troll, Harpyie, Drache …
- Es hat Lebenspunkte. Jeder harte Satz der Woche macht Schaden.
- Jedes Monster ist gegen einen Wert verwundbar, z. B. „Steintroll: kritischer Schaden durch Bein-Sätze“. So lenkt das Spiel auf schwache Bereiche.
- Herausforderungen wie „Besiege den Ork-Hauptmann: 4 Einheiten diese Woche“ oder „Neuer Rekord bei Klimmzügen“.

**Bosse und Prüfungen**
- Ein Level-up einer Übung = „Prüfung beim Waffenmeister“.
- Der monatliche Maximaltest = Boss der Region (z. B. der Drache).

**Truhen nach jeder Einheit**

| Truhe | Wann |
|---|---|
| Holz | normale Einheit |
| Silber | alle Sätze im Ziel oder ein Rekord |
| Gold | Level-up |
| Legendär | Boss besiegt |

- **Inhalt:** Ausrüstung, Materialien, Gold. Eine Gold-Truhe enthält immer ein Ausrüstungsteil.
- **Verbrauchsgegenstände:** Joker-Amulett (schützt den Streak), XP-Trank (doppelte XP für die nächste Einheit).
- **Gold** für die Schatzkammer.

**Wachfeuer (Wochen-Streak)**
- Eine Woche zählt ab 3 von 4 Einheiten (einstellbar).
- 1 Joker pro Monat, weitere über Amulette.

**Schatzkammer:** Echte, selbst festgelegte Belohnungen, die mit Gold freigeschaltet werden.

**Kein Vergleich mit anderen Personen.**

**Grafik:** eigener Pixel-Stil als SVG (32 × 40 Pixel pro Figur, Kleidung als Ebenen), keine fremden Grafiken.

**Für Phase 1 schon wichtig:** Jeder Satz wird mit Übung, Muskelgruppe, Wdh./Sekunden, kg, RIR und Datum gespeichert. Daraus kann Phase 3 XP, Werte und Materialien rückwirkend berechnen, sodass kein Training verloren geht.

## 10. Phasen und Abnahme

| Phase | Inhalt | Abnahme |
|---|---|---|
| **1 – Grundversion** (vor dem 14.12.) | Rotation A–D, Ortswahl mit Ersatzübungen, Sätze eintragen mit Vorbefüllung, Pausen- und Halte-Timer, Leitern, Level-up/Downgrade, Einstufungstest, Gewichtsinventar, Export/Import, installierbar und offline | Eine Woche echtes Training zuhause und im Park. Daten überleben einen Neustart. Export und Import funktionieren. Offline funktioniert. |
| **2 – Auswertung** | Diagramme, Rekorde, Wochenvolumen, Lauf-Log, Aufwärmen, Technik-Hinweise, Deload-Logik | Eine Woche Test, danach Feedback |
| **3 – Ritterreise** | Prolog als Bauer, Werte, Stände, Klassen mit Talenten, Ausrüstung und Inventar, Händler/Tausch/Schmied, Materialien, Karte, Monster, Truhen, Bosse, Wachfeuer, Schatzkammer, Schalter Spiel an/aus | Eine Woche Test, danach Feedback |

Gebaut wird nur nach dem Lernen. Für jede Phase gibt es eine eigene Session.

## 11. Wissenschaftliche Grundlage

| Thema | Ergebnis | Quelle |
|---|---|---|
| Volumen | Mehr Sätze → mehr Wachstum, mit abnehmendem Zusatznutzen | [Schoenfeld 2017](https://researchgate.net/profile/Brad-Schoenfeld/publication/305455324_Dose-response_relationship_between_weekly_resistance_training_volume_and_increases_in_muscle_mass_A_systematic_review_and_meta-analysis/links/59dc0269458515e9ab4527d6/Dose-response-relationship-between-weekly-resistance-training-volume-and-increases-in-muscle-mass-A-systematic-review-and-meta-analysis.pdf), [Pelland et al. (Preprint)](https://sportrxiv.org/index.php/server/preprint/download/537/1148/1071) |
| Nähe zum Versagen | Hypertrophie profitiert von wenig RIR, echtes Versagen ist nicht nötig | [Robinson 2024](https://pubmed.ncbi.nlm.nih.gov/38393985/), [Refalo 2023](https://pubmed.ncbi.nlm.nih.gov/36334240/) |
| Progressionsart | Wiederholungen und Gewicht steigern wirken etwa gleich | [Plotkin 2022](https://pubmed.ncbi.nlm.nih.gov/36199287/) |
| Satzpausen | > 60–90 s leicht besser, darüber kein Zusatznutzen nachgewiesen | [Singer 2024](https://pubmed.ncbi.nlm.nih.gov/39205815/) |
| Lange Muskellänge | Mindestens gleich gut, eher besser | [Wolf 2023](https://doaj.org/article/99e86b317bec40f5abc2f0008358737e), [Review Bewegungsweg](https://pubmed.ncbi.nlm.nih.gov/36662126/) |
| Isometrie | Kraftzuwachs vor allem im trainierten Gelenkwinkel | [Studie 2019](https://pubmed.ncbi.nlm.nih.gov/31522276/), [Review 2018](https://pubmed.ncbi.nlm.nih.gov/30580468/) |
| Deload | Expertenkonsens, kaum harte Daten | [Bell 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10511399/) |
| Motivation | Kompetenz und Selbstbestimmung stärken die Motivation, Wettbewerb erzeugt Stress, gebrochene Streaks demotivieren | [Sport-Apps & SDT](https://www.doi.org/10.1108/EJMBE-09-2019-0163), [Wettbewerb vs. Erkunden](https://eprints.lancs.ac.uk/236648/1/manuscript.pdf), [Gebrochene Streaks](https://www.psychologytoday.com/us/blog/ulterior-motives/202306/how-broken-streaks-sap-motivation) |

**Praxisregel ohne Studienbeleg:** Skill-Halteübungen mit etwa 60 s Gesamtzeit pro Einheit in Sätzen von 50–80 % der Maximalzeit.

## 12. Festlegungen für Phase 1 (03.12.2026)

Beim Bauen von Phase 1 festgelegt, wo der Plan offen war. Änderungen hier eintragen.

**Zielzeiten der Halte-Stufen** (Level-up, wenn alle Sätze sie sauber erreichen; Bereich = 50–100 % davon)

| Leiter | Stufe | Zielzeit |
|---|---|---|
| HSPU | 4 Wand-Handstand halten | 45 s |
| Planche | Lean / Frog Stand / Tuck / Adv. Tuck / Straddle | 30 / 30 / 15 / 12 / 10 s |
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

**Technik**
- Speicher: IndexedDB, Speicher „kv“ (Einstellungen, Stufen, Übungszustand, Einstufung, Meta, laufende Einheit) und „sessions“ (abgeschlossene Einheiten). Die laufende Einheit wird nach jeder Eingabe gespeichert.
- Offline: Service Worker mit fester Dateiliste (`sw.js`). Bei jeder Änderung `VERSION` in `sw.js` und `js/version.js` erhöhen (Test prüft beides).
- Lokal testen: `npm test`, Server `node tools/serve.mjs` → http://localhost:8799/. Icons neu erzeugen: `node tools/make-icons.mjs`. Offline-Start prüfen: `node tools/offline-check.mjs` (headless Edge, da der eingebaute Browser von Claude keine Service Worker zulässt). Port 8765 ist von AnkiConnect belegt.
