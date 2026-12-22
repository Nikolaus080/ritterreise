# Projektplan: Orte, Übungen, Leitern

Teil von [`PROJEKTPLAN.md`](../PROJEKTPLAN.md). Dort steht, welcher Abschnitt in welcher Datei liegt. Pfade wie `entwuerfe/…` gelten ab dem Hauptordner.

## 3. Orte und Ausrüstung

Beim Start jeder Einheit wird der Ort gewählt. Die App tauscht dann die Übungen gegen die passende Variante.

**Geräte-Check je Ort** (entschieden 10.12., Konsistenz-Thread): Bei der Einrichtung hakt man für jeden Ort ab, was es gibt, wie bei „Gym einrichten“. Zuhause: Seilzug, Ringe (hoch genug für Stütz und Dips oder nur tief), Klimmzuggriffe (breit/schulterbreit), Liegestütz-Griffe, Hanteln/Gewichte, Stuhl. Park: Ringe ja/nein, Barren, Stange, Bank/Box, Sprossenwand. Fehlt ein Gerät, schlägt die App die nächste Alternative des Übungsplatzes vor (z. B. ohne Seilzug: Klimmzug statt Latzug, Reverse Fly oder Ring-Face-Pull statt Face Pull, Ring- oder Hammer-Curls statt Seilzug-Curls). Später unter „Mehr“ änderbar. Die Liste unten beschreibt die Ausstattung des Nutzers.

**Zuhause**
- Ringe an der Treppe, verstellbar von Knie- bis Schulterhöhe. Auf Schulterhöhe reicht der Platz für Ring-Stütz und Ring-Dips, für einen Muscle-up nicht (geklärt 10.12.).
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

**Übungskatalog je Ort und Muskelgruppe** (entschieden 03.12. abends)
- Für jeden Ort (Zuhause, Park, Gym) gibt es einen Katalog, sortiert nach **6 Muskelgruppen: Brust, Rücken, Arme, Schultern, Beine, Rumpf.** Laufen zählt extra (Ausdauer).
- Bei der Einrichtung (erster Start bzw. erster Besuch eines Orts) wählt man je Muskelgruppe die Übungen, die man nutzt. Die Vorschläge aus den Tabellen hier und in Abschnitt 4 sind vorausgewählt. Daraus baut die App den Plan.
- Park und Zuhause: klassische Calisthenics-Übungen. Gym: Geräte-Übungen. Die Skill-Leitern bleiben an allen Orten die Grundlage.
- Intern zählt die App das Wochenvolumen feiner (z. B. Bizeps/Trizeps, Quadrizeps/Beinbizeps/Gesäß/Waden, seitliche/hintere Schulter).
- Gym-Übungen haben statt Leiterstufen andere Hürden: **persönliche Rekorde**, berechnet aus dem Einstiegsgewicht.
- **Aufbau:** Split-Vorlagen mit festen Plätzen je Muskelgruppe und Supersatz-Paaren (Abschnitt 4). Die gewählten Übungen füllen die Plätze. Skills stehen am Anfang des Tages, an dem ihre Muskelgruppe dran ist.
- **Anzahl:** je Muskelgruppe (bzw. Untergruppe) und Ort **1–2 Übungen**. Bei 2 Übungen und 2 Terminen pro Woche: Termin 1 → Übung 1, Termin 2 → Übung 2. So läuft jede Übung 1 × pro Woche und bleibt steigerbar ([Kassiano 2022](https://pubmed.ncbi.nlm.nih.gov/35438660/)).
- **Skillbäume je Klasse** (entschieden 03.12. abends; Orientierung: [gymnasetips.com/calisthenics-skills](https://www.gymnasetips.com/calisthenics-skills/)). Jede Klasse hat eine **Wurzel** (Voraussetzung) und danach **Äste**. Jeder Ast ist eine Leiter (Abschnitt 5), die Leiterstufen sind die Talent-Caps. Ist die Wurzel geschafft, sind **alle Äste offen und frei wählbar**. Welche Skills trainiert werden, legen die Hauptskills in den Einstellungen fest. Jeder Ast ist als Hauptskill wählbar, höchstens 2 Skills pro Tag (Abschnitt 4, T5 vom 10.12.).

| Klasse (Muskelgruppe) | Wurzel | Äste |
|---|---|---|
| Ritter (Brust) | 30 saubere Liegestütz | Einarmiger Liegestütz · Dips · Pseudo-Planche-Liegestütz |
| Assassine (Rücken) | 10 strikte Klimmzüge | Muscle-up (braucht zusätzlich 8 Ring-Dips, Dips-Leiter Stufe 3) · Front Lever · Einarmiger Klimmzug |
| Magier (Schultern) | Wand-Handstand 60 s | Handstand frei · HSPU · Planche (braucht Pseudo-Planche-Liegestütz) |
| Mönch (Rumpf) | Hollow Hold 30 s | L-Sit → V-Sit · Dragon Flag · Human Flag · Back Lever |
| Paladin (Beine) | tiefe Kniebeuge, Sprunggelenk beweglich | Pistol · Nordic Curl · Shrimp Squat |
| Bogenschütze (Arme, neu 04.12.) | 10 saubere Ring-Curls (10.12.) | Trizeps-Extension an der Stange → Tiger-Bend-Liegestütz · Ring-Curl → einarmiger Curl an der Stange · Hängen → einarmig hängen (je 5 Stufen, entschieden 10.12., `entwuerfe/spielzahlen.md` B6) |

  - Querverbindungen: Muscle-up braucht 8 Ring-Dips (Ritter, Dips-Leiter Stufe 3), Planche braucht Pseudo-Planche ab Stufe 2 (Ritter). (Seitstütz 60 s ist Stufe 1 der Human-Flag-Leiter, keine Querverbindung.)
  - **Gym:** statt Leitern persönliche Rekorde, die für den Ast mit ähnlicher Bewegung zählen. Zuordnung in der Tabelle „Gym-Rekord → Ast“ in Abschnitt 9.4 (Bankdrücken, Dips an der Station, gewichteter Klimmzug, Schulterdrücken, Kabel-Crunch, Kniebeuge, Rumänisches Kreuzheben). Curls geben nur Klassen-XP.

**Katalog (03.12., übernommen 04.12.; fett = vorausgewählt)**
- **Eigene Übungen:** In der App lassen sich zusätzlich eigene Übungen anlegen (Name, Muskelgruppe bzw. Untergruppe, Ort, Wiederholungs- oder Haltebereich, mit oder ohne Gewicht). Sie werden wie Katalog-Übungen gesteigert, haben aber keine Leiter.

*Brust*
- Zuhause: **Liegestütz mit Defizit + Rucksack**, **Ring-Dips (Leiter)**, Ring-Liegestütz, Archer-Liegestütz, Pseudo-Planche-Liegestütz
- Park: **Dips am Barren**, **Liegestütz mit Defizit am Barren**, Ring-Liegestütz, Ring-Dips, Archer-Liegestütz
- Gym: **Schrägbankdrücken Kurzhanteln**, **Dips an der Station**, Bankdrücken Langhantel, Brustpresse, Butterfly/Kabel-Fly

*Rücken* (Breite = Latissimus · oberer Rücken = Rudern)
- Zuhause: Breite **Klimmzug breit**, **Latzug einarmig am Seilzug** · oberer Rücken **Ring-Rudern eng**, **Ring-Rudern breit**
- Park: Breite **Klimmzug schulterbreit**, Klimmzug breit, Chin-up · oberer Rücken **Ring-Rudern**, Australian Pull-up an tiefer Stange
- Gym: Breite **Latzug einarmig am Kabel**, **Klimmzug mit Gürtel**, Latzug breit/eng · oberer Rücken **Kabelrudern eng**, **Brustgestütztes Rudern breit**, Rudermaschine, Kurzhantel-Rudern einarmig

*Schultern* (vordere Schulter arbeitet beim Drücken und bei HSPU mit)
- Zuhause: seitlich **Seitheben Hantel/Flasche** (Seitheben am Seilzug entfällt, die Deckenrolle zieht nur von oben; entschieden 10.12., D8) · hinten **Face Pull am Seilzug**, Reverse Fly Kurzhanteln vorgebeugt
- Park: seitlich **Y-Heben an den Ringen** · hinten **Face Pull an den Ringen**, T-Heben an den Ringen
- Gym: seitlich **Seitheben einarmig am Kabel**, Kurzhantel-Seitheben, Seitheben-Maschine · hinten **Face Pull am Kabel**, Reverse-Fly-Maschine · Drücken Kurzhantel-Schulterdrücken

*Arme*
- Zuhause: Bizeps **Curls am Seilzug, liegend**, Ring-Curls, Hammer-Curls Flasche · Trizeps **Trizeps über Kopf im Sitzen (Hantel oder Flaschen in einer Tüte)** (Wunsch 10.12.), Trizeps über Kopf am Seilzug, Ring-Trizeps-Extension, Diamant-Liegestütz
- Park: Bizeps **Ring-Curls**, Chin-up eng · Trizeps **Körpergewichts-Extension an der Stange**, Bank-Dips, Diamant-Liegestütz
- Gym: Bizeps **Kabel hinter dem Körper**, Schrägbank-Curls Kurzhanteln, SZ-Curls, Bizeps-Maschine · Trizeps **Kabel über Kopf**, Kurzhantel über Kopf, SZ-Stirndrücken, Trizeps-Drücken am Kabel, Trizeps-Maschine

*Beine*
- Zuhause: Quadrizeps **Pistol-Leiter**, **Bulgarischer Split Squat**, **Sissy Squat**, Step-up auf Stuhl · Beinbizeps **Nordic Curl (Leiter)**, **Rumänisches Kreuzheben einbeinig**, Gleit-Beincurl auf Handtuch · Gesäß **Brücke einbeinig, Fersen erhöht** · Waden **Wadenheben einbeinig** · Adduktoren **Copenhagen Plank**
- Park: wie zuhause mit Box, Bank und Sprossenwand (Pistol an der Box, Split Squat an der Bank, Nordic an der Sprossenwand, Kreuzheben mit Rucksack), dazu Box-Step-up
- Gym: Quadrizeps **Kniebeuge Langhantel**, **Beinstrecker**, Hackenschmidt, Beinpresse, Bulgarischer Split Squat Kurzhanteln · Beinbizeps **Beinbeuger sitzend**, **Rumänisches Kreuzheben Langhantel**, Beinbeuger liegend · Gesäß **Hip Thrust Langhantel**, Hip-Thrust-Maschine · Waden **Wadenheben stehend**, Wadenheben sitzend · Adduktoren **Copenhagen Plank**, Adduktoren-Maschine

*Rumpf*
- Zuhause: **L-Sit-Leiter**, **Dragon-Flag-Leiter**, **Kompression / V-Sit-Vorstufen**, **Hollow Hold**, **Seitstütz**, Hängendes Knieheben (Stange)
- Park: wie zuhause am Barren bzw. an der Bank, dazu Hängendes Beinheben
- Gym: Leitern an der Dip-Station bzw. Bank, **Kabel-Crunch**, Beinheben an der Station, Kabel-Seitbeugen, Pallof Press

**Gym** (dritter Ort, Wunsch vom 03.12.)
- Typische Ausstattung (abhakbar in „Gym einrichten“, abgeleitet aus dem Katalog; Ergänzung 04.12.):
  - Freie Gewichte: Langhantel, SZ-Stange, Kurzhanteln, Bänke (flach und schräg), Dip-Gürtel
  - Stationen: Klimmzug-Station, Dip-Station, Beinheben-Station
  - Kabelzüge: Kabelzug (verstellbare Rolle), Latzug, Kabelrudern
  - Maschinen Oberkörper: Brustpresse, Butterfly, Dip-Maschine, Rudermaschine, Seitheben-Maschine, Reverse-Fly-Maschine, Bizeps-Maschine, Trizeps-Maschine
  - Maschinen Beine: Beinpresse, Hackenschmidt, Beinstrecker, Beinbeuger sitzend, Beinbeuger liegend, Hip-Thrust-Maschine, Adduktoren-Maschine, Wadenheben stehend, Wadenheben sitzend
  - Fehlt ein Gerät, schlägt die App die nächste Alternative des Übungsplatzes vor.
- Beim ersten Gym-Besuch: **„Gym einrichten“**. Abhaken, was es gibt, und für jeden Übungsplatz die Lieblingsübung wählen (der Vorschlag ist vorausgewählt). Danach gilt die Auswahl, bis sie getauscht wird. Kommt automatisch beim ersten Gym-Besuch und ist jederzeit über „Mehr“ erreichbar (bestätigt 10.12., D7).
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

**Pilates** (vierter Ort, entschieden 18.–22.12., Details `entwuerfe/pilates.md`)
- Pilates verhält sich wie Park oder Gym: Die Split-Vorlage bleibt, jede Rolle bekommt eine Pilates-Übung (z. B. Drücken → Pilates-Push-up, Rudern → Rudern mit Band, Beinbizeps → Shoulder Bridge einbeinig). Wählt man beim Start den Ort Pilates, läuft der fällige Tag als Pilates-Version, die Rotation geht normal weiter.
- Jede Pilates-Übung hat Haupt- und Hilfsmuskeln (Tabelle im Entwurf) und zählt für Volumen und Klassen-XP wie jede andere Übung (**volle Klassen-XP**, Wunsch: mit nur Pilates gleicher Spielfortschritt).
- Ausrüstung: Matte, optional Ball, Pilates-Ring, Theraband, Rolle (Geräte-Check). Ohne Band fehlen gute Übungen für Latissimus, Rudern, Bizeps und hintere Schulter; die App weist darauf hin.
- Einheit 30 Min., über das Zeitbudget 20 oder 45 Min. Einstimmen (Atmung, Pelvic Curl, Cat-Cow) und Ausklang (Spine Stretch, Mermaid) als Checkliste.
- Steigerung über Stufen (Leitern) und Bandstärke, Bewertung „sauber / wackelig“ zusätzlich zu RIR. Pilates-Leitern werden getrennt von Hollow, Seitstütz und Brücke geführt, nur mit Hinweis „verwandt mit …“.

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
5. Muscle-up mit Band
6. Muscle-up mit Schwung
7. Strikter Muscle-up

**Planche**
1. Planche Lean
2. Frog Stand
3. Tuck Planche
4. Advanced Tuck Planche
5. Planche ein Bein
6. Straddle Planche
7. Planche voll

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
3. Hängendes Knie-/Beinheben
4. Tuck Dragon Flag negativ
5. Dragon Flag ein Bein
6. Dragon Flag negativ
7. Dragon Flag voll

**Pistol**
1. Auf Box absetzen
2. Mit Gegengewicht
3. Mit Festhalten
4. Ferse erhöht
5. Pistol negativ
6. Freier Pistol
7. Pistol mit Rucksack

**Liegestütz:** keine eigene Leiter mehr (entschieden 10.12., `entwuerfe/konsistenz.md` T7). A1 bleibt Liegestütz mit Defizit + Rucksack: erst mehr Gewicht, beim Maximalgewicht Tempo, danach der Hinweis „oberes Ende erreicht“ (Abschnitt 12). Archer und Pseudo-Planche gibt es nur noch in den Ast-Leitern „Einarmiger Liegestütz“ und „Pseudo-Planche-Liegestütz“. Für Phase 2: `ladder:liegestuetz` in `js/plan.js` entfernen bzw. bestehende Stände übernehmen (Stufe 2 → Einarm-Stufe 1, Stufe 3 → Pseudo-Planche-Leiter).

**Dips** (verlängert 04.12.)
1. Ring-Stütz (Zielzeit 30 s)
2. Ring-Dips negativ (3 × 3–6, 5 s Absenken)
3. Ring-Dips
4. Ring-Dips mit Rucksack
5. Ring-Dips RTO (Ringe oben nach außen gedreht)
6. Bulgarische Ring-Dips (Ringe weit geführt, tiefere Dehnung)

**Pseudo-Planche-Liegestütz** (eigene Leiter für den Ritter-Ast, 04.12.)
1. Planche Lean im Liegestütz halten (Zielzeit 30 s)
2. Pseudo-Planche-Liegestütz, Hände auf Höhe der unteren Rippen
3. Pseudo-Planche-Liegestütz, Hände auf Hüfthöhe
4. Auf Griffen bzw. Barren mit mehr Vorlage
5. Mit Rucksack
6. Tuck-Planche-Liegestütz (3 × 3–6)

- Bereiche, wo nicht anders angegeben: wie die Übung im Plan (Dips 3 × 6–12, Pseudo-Planche 3 × 6–12).
- ⚠️ Für die Bau-Session: Die Dips-Stufen verschieben sich (alt 2 Ring-Dips → neu 3, alt 3 mit Rucksack → neu 4). Gespeicherte Stufen beim Update umrechnen.

**Nordic Curl**
1. Negativ mit Abstützen
2. Negativ voll
3. Mit Teil-Hochdrücken
4. Voller Nordic Curl
5. Voll, Arme über dem Kopf (längerer Hebel, 3 × 3–6; ergänzt 04.12.)

**Weitere Leitern für die Skillbäume** (03.12. abends, Stufen nach gymnasetips.com; Zahlen übernommen 04.12.)
- Zielzeiten Halten (leicht → voll): Front Lever, Back Lever und Human Flag je Stufe 15 / 12 / 10 / 8 / 5 s (Vorstufen wie Seitstütz, Skin the Cat, German Hang: 60 / 5 Wdh. / 20 s), Handstand frei 30 s, Wand-Handstand (Brust bzw. Rücken zur Wand) 60 s. Bereich = 50–100 % der Zielzeit wie in Abschnitt 12.
- Bereiche dynamisch: Einarmiger Liegestütz (alle Stufen) 3 × 3–8 je Seite, Einarmiger Klimmzug (alle Stufen) 3 × 3–6 (je Seite, wo einseitig), Shrimp Squat 3 × 5–10 je Seite, Wall Walks 3 × 3–5.

- **Einarmiger Liegestütz:** Archer-Liegestütz → ungleicher Liegestütz (Hand erhöht) → einarmig, Füße breit → einarmig, Füße schulterbreit → einarmig, Füße zusammen
- **Front Lever:** Tuck → Advanced Tuck → ein Bein → Straddle → voll
- **Einarmiger Klimmzug:** gewichteter Klimmzug → Archer-Klimmzug → Typewriter-Klimmzug → unterstützt (Band/Seil) → negativ → voll
- **Handstand frei:** Wand, Brust zur Wand 60 s → Wand, Rücken zur Wand 60 s → Wall Walks 3 × 5 → Aufschwingen üben → frei 30 s
- **Bogenschütze** (Arme, je 5 Stufen nach B6, Stufen 2–4 festgelegt 10.12., Thread Skilltree & Klassen; zuhause an der Klimmzugstange/Ringen und im Park machbar):
  - **Tiger Bend** (Trizeps): Trizeps-Extension an hoher Stange (Brusthöhe) → Trizeps-Extension an Hüfthöhe → Trizeps-Extension an tiefer Stange (Kniehöhe) → Tiger-Bend negativ (vom Unterarmstütz langsam absenken, 3–5 s) → Tiger-Bend-Liegestütz. Bereiche: Extensions 3 × 8–15, negativ 3 × 3–5, voll 3 × 3–8.
  - **Einarmiger Curl** (Bizeps): Ring-Curl steil (Körper fast aufrecht) → Ring-Curl flach (Körper fast waagerecht) → Ring-Curl, Füße erhöht → einarmiger Curl an der Stange, unterstützt (freie Hand hilft am Handgelenk) → einarmiger Curl an der Stange. Bereiche: Ring-Curls 3 × 8–15, einarmig 3 × 3–8 je Seite. Gym-Rekord: Langhantel-Curl.
  - **Einarmig hängen** (Griff): beidarmig hängen 60 s → beidarmig hängen mit Rucksack 30 s → einarmig hängen mit Hilfe (zweite Hand nur mit zwei Fingern oder am Handtuch) → einarmig hängen 15 s → einarmig hängen 30 s. Bereich = 50–100 % der Zielzeit wie in Abschnitt 12, einarmig je Seite.
- **Human Flag:** Seitstütz 60 s → senkrechtes Halten an der Stange → gehockte Flagge → ein Bein → Straddle → voll
- **Back Lever:** Skin the Cat → German Hang → Tuck → Advanced Tuck → ein Bein → Straddle → voll
- **Shrimp Squat:** unterstützt → auf erhöhtem Knie → voll → mit Rucksack
- Ergänzungen bestehender Leitern (Muscle-up „mit Schwung“; Pistol „Ferse erhöht“ und „negativ“; Dragon Flag „hängendes Knie-/Beinheben“ und „ein Bein“; Planche „ein Bein“ und „voll“) sind seit 10.12. oben eingereiht, Reihenfolge wie in den Technik-Links (`entwuerfe/konsistenz.md` T8). Damit haben Muscle-up, Planche, Dragon Flag und Pistol je 7 Stufen.
