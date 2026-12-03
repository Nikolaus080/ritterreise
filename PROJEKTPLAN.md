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

**Gym** (dritter Ort, Wunsch vom 03.12.)
- Typische Ausstattung: Langhantel, Kurzhanteln, Kabelzüge, Maschinen (Beinpresse, Beinbeuger, Beinstrecker, Brustpresse, Latzug, Rudern), Klimmzug- und Dip-Station, Bänke, Dip-Gürtel.
- Beim ersten Gym-Besuch: **„Gym einrichten“**. Abhaken, was es gibt, und für jeden Übungsplatz die Lieblingsübung wählen (der Vorschlag ist vorausgewählt). Danach gilt die Auswahl, bis sie getauscht wird.
- Gewichtsschritte einstellbar: Langhantel 2,5 kg, Kurzhanteln 2 kg, Kabel und Maschinen 5 kg (Standard).

| Einheit · Platz | Gym-Vorschlag | Alternativen |
|---|---|---|
| A · Skill | HSPU-Leiter (Wand, Box) | – |
| A · A1 Drücken | Schrägbankdrücken Kurzhanteln | Bankdrücken Langhantel, Brustpresse, Defizit-Liegestütz |
| A · A2 Rudern eng | Kabelrudern eng, sitzend | Brustgestütztes Rudern, Ringrudern |
| A · B1 Dips | Dips an der Station (ggf. mit Gürtel) | Ring-Dips, Dip-Maschine |
| A · B2 Latzug | Latzug einarmig am Kabel | Latzug breit, Klimmzug |
| A · C1 Trizeps | Trizeps über Kopf am Kabel | Kurzhantel über Kopf, SZ-Stirndrücken |
| A · C2 Seitheben | Seitheben einarmig am Kabel | Kurzhantel-Seitheben, Seitheben-Maschine |
| B · Skill | L-Sit-Leiter (Dip-Station) | – |
| B · 1 Knie | Kniebeuge Langhantel | Hackenschmidt, Beinpresse, Pistol-Leiter |
| B · 2 Beinbeuger | Beinbeuger sitzend | Beinbeuger liegend, Nordic Curl |
| B · 3 Quadrizeps | Beinstrecker | Sissy Squat |
| B · A1 Waden | Wadenheben stehend | Wadenheben an der Beinpresse |
| B · A2 Adduktoren | Copenhagen Plank | Adduktoren-Maschine |
| B · 4 Rumpf | Dragon-Flag-Leiter (Bank) | Kabel-Crunch |
| C · Skills | Muscle-up-Leiter (Stange), Planche-Leiter | – |
| C · A1 Klimmzug | Klimmzüge mit Gürtel | Latzug eng |
| C · A2 Drücken | Pseudo-Planche-Liegestütz | Schrägbankdrücken Kurzhanteln |
| C · B1 Rudern breit | Brustgestütztes Rudern breit | Reverse-Fly-Maschine, Ringrudern breit |
| C · B2 Face Pull | Face Pull am Kabel | Reverse Fly Kurzhanteln |
| C · C Bizeps | Bizeps am Kabel hinter dem Körper (Dehnung) | Schrägbank-Curls Kurzhanteln, SZ-Curls |
| D · Skill | Kompression / V-Sit-Vorstufen | – |
| D · 1 Einbeinig | Bulgarischer Split Squat Kurzhanteln | Ausfallschritte, einbeinige Beinpresse |
| D · 2 Hüfte | Rumänisches Kreuzheben Langhantel | einbeinig mit Kurzhantel |
| D · 3 Gesäß | Hip Thrust Langhantel | Hip-Thrust-Maschine, einbeinige Brücke |
| D · A1 Waden | Wadenheben sitzend | Wadenheben stehend |
| D · A2 Seitlicher Rumpf | Seitstütz | Kabel-Seitbeugen |
| D · 4 Rumpf | Hollow Hold | Kabel-Crunch |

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
- **Übung tauschen (alle Orte):**
  - Jeder Übungsplatz (z. B. „A1 Drücken“) hat je Ort eine Liste gleichwertiger Übungen für dieselben Muskeln.
  - In jeder Einheit: „Übung tauschen“ → Alternative wählen, „nur heute“ oder „ab jetzt an diesem Ort“.
  - Der Fortschritt wird je Übung gespeichert. Wer zurückwechselt, macht beim alten Stand weiter. Eine neue Übung startet mit dem Einstufungstest. Der Test setzt nur die Stufe dieser Übung; Level, Stand, Klasse, Werte und Items im Spiel bleiben unverändert.
  - Skill-Leitern werden nicht getauscht, nur ihre Ortsvariante. Das Wochenvolumen pro Muskelgruppe bleibt gleich.
- **Plan individualisieren (Tab „Mehr“, ab Phase 2):**
  - Einstellbar: Trainingstage pro Woche (2–6), Split, Zeit pro Einheit (30 / 45 / 60 / 75 Min.), Schwerpunkt (Hypertrophie, Skills oder ausgeglichen), Hauptskills, Läufe pro Woche, Orte.
  - Splits: Ganzkörper (2–3 Tage), Oberkörper/Unterkörper (4 Tage, Standard = Einheiten A–D), Push/Pull/Beine (3 oder 6 Tage), Oberkörper/Unterkörper + Skill-Tag (5 Tage).
  - Die App baut die Einheiten aus denselben Übungsplätzen und Leitern zusammen. Ziel: 10–20 harte Sätze pro Muskelgruppe und Woche, jeder Muskel mindestens 2 × pro Woche. Reicht die Zeit dafür nicht, zeigt die App einen Hinweis.
  - Weniger Zeit → zuerst weniger Isolationsübungen. Skills und Grundübungen bleiben.
  - Ein Planwechsel ändert keine Stufen, Gewichte oder Spielstände.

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
  6. Einstufungstests, Downgrades und Übungswechsel senken nie Level, Stand, Klasse oder Werte im Spiel.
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

- **XP pro abgeschlossener Übung**, je nachdem, wie gut sie war:
  - Grundwert je nach Übung und Stufe (schwerere Stufe → mehr XP).
  - Qualitätsfaktor: Tagesziel verfehlt × 0,5 · erreicht × 1,0 · übertroffen × 1,2 · persönlicher Rekord × 1,5. Alle Sätze im Ziel-RIR: + 10 %. Level-up: + 50 %.
  - Gemessen wird gegen das **eigene** Tagesziel, nicht gegen absolute Zahlen. Einsteiger und Trainierte bekommen für gleich gute Arbeit gleich viel XP.
- **Jede Übung hat ein eigenes XP-Profil**, also welche Werte sie wie stark steigert. Beispiele:

| Übung | XP-Verteilung |
|---|---|
| Klimmzüge | 80 % Kletterkraft, 20 % Balance |
| Dips | 80 % Stärke, 20 % Balance |
| HSPU-Leiter | 70 % Stärke, 30 % Balance |
| Muscle-up-Leiter | 50 % Kletterkraft, 40 % Stärke, 10 % Balance |
| Planche-Leiter | 60 % Stärke, 40 % Balance |
| L-Sit → V-Sit | 70 % Balance, 30 % Stärke |
| Pistol-Leiter | 70 % Standfestigkeit, 30 % Balance |
| Nordic Curl | 90 % Standfestigkeit, 10 % Balance |
| Laufen | 100 % Ausdauer, nach Dauer und Intensität |

- Die Profile für alle Übungen kommen in Phase 3 neben die Muskelgruppen-Zuordnung in `js/plan.js`.
- Der Charakterbogen zeigt die Werte als Netzdiagramm.
- **Ausgeglichenheit:** Der schwächste Wert bekommt Bonus-XP. Manche Orte und alle höheren Stände öffnen sich nur, wenn kein Wert weit zurückliegt.

**Aufstieg** – Zahlen werden in Phase 3 feinjustiert

Gemeinsamer Weg (für alle gleich):

| Stand | Voraussetzung (Beispiel) |
|---|---|
| 1 Bauer | Start |
| 2 Freibauer | Einstufungstest fertig + 2 Wochen Wachfeuer |
| 3 Knappe | Level 5 + erstes Level-up einer Übung → **Klassenwahl** |
| 4 Waffenträger | Level 10 + erste Region abgeschlossen |

Ab Stand 5 hat jede Klasse ihren **eigenen Weg** mit eigenen Titeln, Zwischenzielen und einem eigenen Endziel. Jeder Aufstieg braucht:
1. Spielerlevel: Stand 5 ab Level 15, Stand 6 ab 25, Stand 7 ab 35, Stand 8 ab 50.
2. Eine **Klassenprüfung**: ein persönliches Trainingsziel aus den Stufenleitern bzw. beim Laufen (siehe unten).
3. Ausgeglichenheit: kein Wert unter 60 / 70 / 75 / 80 % des stärksten.

Jeder Aufstieg ist eine **Ständeprüfung** mit kleiner Zeremonie und einem neuen Klassen-Item.

**Persönliche Klassenprüfungen – abhängig vom Startniveau**
- Die Ziele berechnet die App bei der Klassenwahl aus dem aktuellen Stand (Einstufungstest bzw. letzte Leistung), nicht aus festen Zahlen.
- Grundidee: Jeder Titel soll für alle etwa gleich lange dauern (Richtwert 6–10 Wochen regelmäßiges Training). Einsteiger machen schnell große Sprünge, Trainierte nur noch kleine. Deshalb liegen die Prüfungen für Trainierte enger beieinander.

| Erfahrung (je Klassen-Leiter) | Erkennbar an (Beispiel Klimmzüge) | Abstand zur nächsten Prüfung |
|---|---|---|
| Einsteiger | unter 5 Wdh. bzw. untere Leiterstufen | + 2 Leiterstufen bzw. etwa + 60–100 % Leistung |
| Fortgeschritten | 5–12 Wdh. bzw. mittlere Stufen | + 1 Leiterstufe bzw. etwa + 25–40 % |
| Erfahren | über 12 Wdh. bzw. obere Stufen | innerhalb der Stufe: + 2–3 Wdh., + 5 s Haltezeit oder nächste Gewichtsstufe (etwa + 10–15 %) |

- Beispiel Klimmzüge: Start bei 2 → Prüfungen bei 4, 7, 10, 13. Start bei 10 → 13, 16, 18, 20.
- Nach jeder bestandenen Prüfung berechnet die App die nächste aus dem dann aktuellen Stand neu.
- Die Titel in den Tabellen unten sind fest. Die Zahlen in der Spalte „Klassenprüfung“ sind nur Beispiele für einen Einsteiger.

**Die fünf Klassenwege**

*Ritter* – Stärke (Push), Leiter HSPU

| Stand | Titel | Klassenprüfung |
|---|---|---|
| 5 | Ritter | HSPU Stufe 4: Wand-Handstand 45 s |
| 6 | Edelritter | HSPU Stufe 5: Wand-HSPU negativ 3 × 5 |
| 7 | Bannerherr | HSPU Stufe 7: Wand-HSPU voll 3 × 5 |
| 8 | **Prinz** (Endziel) | HSPU Stufe 9: erster freier HSPU |

- Ritual „Ehrenkodex“: Nach jedem Satz kurz „sauber?“ antippen. Saubere Sätze geben Ehre, Ehre zählt für die Prüfungen.
- Talentbaum: Schwert (Schaden gegen Monster) · Schild (Streak-Schutz, Joker) · Ehre (Gold, bessere Truhen).
- Klassen-Items: Langschwert, Wappenschild, Plattenpanzer, Banner-Umhang.

*Assassine* – Kletterkraft (Pull), Leiter Muscle-up

| Stand | Titel | Klassenprüfung |
|---|---|---|
| 5 | Schattenläufer | Muscle-up Stufe 2: explosiver Klimmzug bis zur Hüfte 3 × 5 |
| 6 | Assassine | Muscle-up Stufe 4: negativ 3 × 3 |
| 7 | Meister der Klinge | Muscle-up Stufe 6: erster strikter Muscle-up |
| 8 | **Schattenfürst** (Endziel) | 5 strikte Muscle-ups am Stück |

- Ritual „Lautlose Präzision“: Tempo-Metronom (3 s Absenken) bei Pull-Übungen. Sätze im Tempo geben Schattenpunkte.
- Talentbaum: Klinge (kritischer Schaden bei Rekorden) · Schatten (Abkürzungen und geheime Orte auf der Karte) · Gift (Monster verlieren zwischen den Einheiten Lebenspunkte, wenn du regelmäßig trainierst).
- Klassen-Items: Zwillingsdolche, Enterhaken, Kapuzenmantel, Schleichstiefel.

*Paladin* – Standfestigkeit (Beine), Leitern Pistol und Nordic Curl

| Stand | Titel | Klassenprüfung |
|---|---|---|
| 5 | Paladin | Pistol Stufe 4: freier Pistol 3 × 5 pro Seite |
| 6 | Ordensritter | Nordic Curl Stufe 3: mit Teil-Hochdrücken 3 × 3 |
| 7 | Hochpaladin | Pistol Stufe 5: Pistol mit Rucksack 3 × 5 |
| 8 | **Großmeister des Ordens** (Endziel) | voller Nordic Curl 3 × 3 |

- Ritual „Gelübde“: Jeden Montag ein Wochengelübde wählen (z. B. „alle 4 Einheiten“ oder „beide Beintage“). Gehalten → Segen (doppelte Truhe).
- Talentbaum: Hammer (Bossschaden) · Glaube (Gelübde-Belohnungen) · Bollwerk (Wachfeuer erlischt später, Deload-Wochen zählen voll).
- Klassen-Items: Kriegshammer, Turmschild, geweihter Brustpanzer, Pilgerstiefel.

*Mönch* – Balance (Rumpf, Halteübungen), Leitern L-Sit → V-Sit, Dragon Flag, Planche

| Stand | Titel | Klassenprüfung |
|---|---|---|
| 5 | Mönch | L-Sit Stufe 3: L-Sit 3 × 20 s |
| 6 | Kampfmönch | Dragon Flag Stufe 4: negativ 3 × 5 |
| 7 | Meister des Gleichgewichts | Planche Stufe 3: Tuck Planche 3 × 15 s |
| 8 | **Erleuchteter** (Endziel) | V-Sit 3 × 10 s |

- Ritual „Atem“: geführte Atmung im Pausen-Timer (4 s ein, 4 s halten, 4 s aus, 4 s halten). Halte-Sätze zählen als Meditation.
- Talentbaum: Faust (mehr XP für Halteübungen) · Geist (Deload-Wochen geben XP statt Pause) · Körper (Bonus, wenn die Werte ausgeglichen sind).
- Klassen-Items: Kampfstab, Gebetskette, Leinenkutte, Faustbandagen.

*Magier* – Ausdauer (Laufen = Mana)

| Stand | Titel | Klassenprüfung |
|---|---|---|
| 5 | Magier | 5 km am Stück |
| 6 | Zauberer | 5 km unter 27 Min. |
| 7 | Erzmagier | 10 km am Stück |
| 8 | **Hüter des Turms** (Endziel) | 10 km unter 55 Min. |

- Ritual „Zauberspruch-Intervalle“: Jede Intervallrunde ist ein Zauberspruch und lädt Mana, mit Tempoziel je Runde.
- Talentbaum: Feuer (Schaden pro Laufkilometer) · Zeit (Teleport: Kilometer zählen doppelt auf der Karte) · Alchemie (aus Kräutern Tränke brauen).
- Klassen-Items: Zauberstab, Zauberbuch, Sternenrobe, Mondamulett.

*Geheimer Weg: Hüter des Gleichgewichts → König*
- Öffnet sich frühestens ab Stand 5, wenn alle fünf Werte innerhalb von 10 % liegen.
- Prüfungen: pro Stand je eine Klassenprüfung aus zwei verschiedenen Klassenwegen.
- Endziel **König**: nur mit dem ausgeglichensten Training erreichbar.

**Skillpunkte und Umskillen**
- **Eine aktive Klasse:** Man spielt immer genau eine Klasse. Klassenprüfungen anderer Wege werden im Hintergrund **vorgemerkt**, wenn man sie im Training ohnehin schafft (z. B. als Ritter den ersten Muscle-up). Wechselt man die Klasse, gelten sie sofort. Titel gibt es nur in der aktiven Klasse.
- 1 Skillpunkt pro Spielerlevel. Jede Klasse hat ihren eigenen Talentbaum: 3 Äste à 4 Talente, je bis zu 3 Ränge.
- Das letzte Talent jedes Asts lässt sich erst wählen, wenn die passende Klassenprüfung bestanden ist. So hängen auch die Talente am echten Training.
- **Umskillen:** Ein „Trank des Vergessens“ (beim Alchemisten oder aus Kräutern gebraut) setzt die Skillpunkte zurück.
- **Klasse wechseln:** in der Gilde gegen Gold. Titel, bestandene Prüfungen und Klassen-Items jeder Klasse bleiben gespeichert. Wer zurückwechselt, macht dort weiter.
- **Zweitklasse (optional, ab Stand 6):** Eine zweite Klasse mit halbem Talentbaum ergibt einen Doppeltitel, z. B. Ritter + Paladin = Kreuzritter, Ritter + Mönch = Templer, Assassine + Magier = Schattenmagier.

**Klassen-Items**
- **Bis einschließlich Waffenträger (Stand 1–4) sind alle Items allgemein** und für alle gleich. Klassen-Items gibt es erst ab Stand 5.
- Jede Klasse hat eigene Items (siehe Klassenwege). Sie fallen häufiger in der eigenen Klasse und lassen sich nur von ihr anlegen.
- Fremde Klassen-Items bleiben im Rucksack und lassen sich beim Tauschhändler gegen Items der eigenen Klasse tauschen.
- Allgemeine Items (Bauernkleidung, Amulette, Tränke) kann jede Klasse nutzen.

**Wichtig:** Klassenwege, Rituale und Talente ändern nie Sätze, Stufen oder Gewichte. Alle Klassenprüfungen sind Ziele, die im normalen Plan ohnehin vorkommen. Die Klasse entscheidet nur, welches davon im Spiel dein Hauptziel ist.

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
| **1 – Grundversion** (vor dem 14.12.) | Rotation A–D, Ortswahl Zuhause/Park/Gym mit Ersatzübungen, Gym einrichten, Übung tauschen, Sätze eintragen mit Vorbefüllung, Pausen- und Halte-Timer, Leitern, Level-up/Downgrade, Einstufungstest, Gewichtsinventar, Export/Import, installierbar und offline | Eine Woche echtes Training zuhause und im Park. Daten überleben einen Neustart. Export und Import funktionieren. Offline funktioniert. |
| **2 – Auswertung** | Diagramme, Rekorde, Wochenvolumen, Lauf-Log, Aufwärmen, Technik-Hinweise, Deload-Logik, Plan individualisieren (Tage, Split, Zeit) | Eine Woche Test, danach Feedback |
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

**Design (umgesetzt 03.12., Version 1.1)**
- Farben wie in Abschnitt 1. Schriften als Latin-Ausschnitt der offiziellen Google-Fonts-Dateien in `fonts/` (Inter 400–700 variabel, Cinzel 700), Lizenzen `fonts/OFL-*.txt`.
- Einheit: immer eine Übung aufgeklappt (Satz-Editor mit Stepper, Gewichts- und RIR-Knöpfen), die anderen eingeklappt. Nach einem Satz springt die App zum Supersatz-Partner bzw. zur nächsten offenen Übung.
- Icon: Topfhelm mit roter Feder auf Pergament.

**Technik**
- Speicher: IndexedDB, Speicher „kv“ (Einstellungen, Stufen, Übungszustand, Einstufung, Meta, laufende Einheit) und „sessions“ (abgeschlossene Einheiten). Die laufende Einheit wird nach jeder Eingabe gespeichert.
- Offline: Service Worker mit fester Dateiliste (`sw.js`). Bei jeder Änderung `VERSION` in `sw.js` und `js/version.js` erhöhen (Test prüft beides).
- Lokal testen: `npm test`, Server `node tools/serve.mjs` → http://localhost:8799/. Icons neu erzeugen: `node tools/make-icons.mjs`. Offline-Start prüfen: `node tools/offline-check.mjs` (headless Edge, da der eingebaute Browser von Claude keine Service Worker zulässt). Port 8765 ist von AnkiConnect belegt.

## 13. Stand der Planung (Übergabe für neue Sessions)

Stand 03.12.2026. Wer hier weitermacht, liest zuerst diesen Abschnitt.

**Was es gibt**
- **App, Phase 1:** Version 1.1 gebaut (Design Pergament, Einstufung beim ersten Mal, vollständige Satzdaten). Gym als dritter Ort und „Übung tauschen“ sind nachbeauftragt (Abschnitt 3 und 4).
- **Mockup** (privates Claude-Artifact): https://claude.ai/artifact/HAkfJt9xehyXhCPHAqQZDx
  - Bildschirme: Heute, Satz eintragen, Halte-Timer, Einheit beendet (Level-up/Downgrade), Übung tauschen, Abenteuer, Charakterbogen, Inventar, drei Farbvarianten.
  - Pixel-Figuren Ritter, Ork-Hauptmann und Bauer (32 × 40 Pixel). Der Zeichen-Code in `project/Knight.dc.html`, `Ork.dc.html` und `Farmer.dc.html` lässt sich für Phase 3 übernehmen: Rechtecke füllen, Kontur automatisch, ein SVG-Pfad pro Farbe.

**Entschieden am 03.12.**
- Design Pergament (Abschnitt 1).
- Einstufungstest beim ersten Mal jeder Übung. Er senkt nie den Spielstand (Abschnitt 6).
- Gym mit Einrichtung und Übungsauswahl, „Übung tauschen“ an allen Orten (Abschnitt 3 und 4).
- Plan individualisieren über den Tab „Mehr“ in Phase 2 (Abschnitt 4).
- Spiel (Abschnitt 9): Start als Bauer, 4 gemeinsame Stände, danach 5 Klassenwege und ein geheimer Weg. Persönliche Klassenprüfungen nach Startniveau. XP pro Übung nach Qualität, jede Übung mit eigenem XP-Profil. Eine aktive Klasse, Prüfungen anderer Wege werden vorgemerkt. Bis Stand 4 nur allgemeine Items.

**Offen**
- Zahlen feinjustieren: XP-Grundwerte, Level-Kurve, Prüfungsabstände (Phase 3).
- Talentbäume aller Klassen ausformulieren (je 3 Äste × 4 Talente).
- Mockups für: Tab „Mehr“ (Plan individualisieren), Gym einrichten, Klassenwahl, Talentbaum, Händler.
- Pixel-Figuren für Freibauer, Knappe, Waffenträger und die fünf Klassen.

**Nächste Schritte**
1. Phase 1 eine Woche zuhause und im Park testen, Rückmeldungen hier eintragen.
2. Danach Phase 2 in einer neuen Session.
