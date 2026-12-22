# Pilates als neuer Ort – Entwurf (18.12.2026, überarbeitet 22.12.)

Idee des Nutzers (18.12.): Pilates als zusätzlicher Ort in der App, mit auswählbaren Übungen für verschiedene Muskelgruppen.
Wunsch 22.12.: „Pilates-Übungen sollen auch nach Muskelgruppen trainiert werden. Jede Pilates-Übung wird einer oder mehreren Muskelgruppen zugeordnet, so dass man mit nur Pilates denselben Spielfortschritt macht wie mit den anderen Übungen.“

Status: **gebaut.** Entschieden (der Nutzer per Auswahl): P1 vierter Ort statt Krafttag (18.12.), P2 Matte + optional Ball/Ring/Band, P3 30 Min. anpassbar 20/45, P5 volle Klassen-XP (22.12.). P7 Siegel wie Gym-Rekorde (22.12.), P4 wie empfohlen. **Alles entschieden**, Kurzfassung in `PROJEKTPLAN.md` Abschnitt 3 und 9.4. Gebaut in Version 2.3 (22.12.), siehe Abschnitt 4.1.

## 1. Was Pilates leistet

- **Stark:** Rumpfkontrolle, Gleichgewicht, Beweglichkeit von Wirbelsäule und Hüfte, Körperspannung (hilft bei Hollow Body, L-Sit, Dragon Flag, Handstand, Front Lever).
- **Schwach:** Muskelaufbau. Matten-Pilates war nicht besser als andere Trainingsformen für Magermasse oder Körperfett ([Cavina 2020](https://doi.org/10.1123/jpah.2019-0171)).
- Belegt: bessere Balance und Mobilität ([Casonatto 2020](https://doi.org/10.1016/j.ctim.2019.102232), [da Silva 2021](https://doi.org/10.3389/fmed.2021.708883)), bessere Ausdauerleistung ab etwa 2 × pro Woche über 3 Monate ([Pessôa 2023](https://doi.org/10.1016/j.ctcp.2023.101772)). Studienqualität meist niedrig.
- Folge für die App: Im Spiel zählt Pilates voll (Wunsch 22.12.). In der **Auswertung** gilt dieselbe Regel wie für alle Sätze (Abschnitt 4: zählt bei RIR ≤ 3, Hauptmuskel 1, Hilfsmuskel ½). Leichte Pilates-Stufen erreichen das selten, die harten (Teaser, Leg Pull, Side Bend mit Drehung, Push-up) schon. Die App zeigt das ehrlich und warnt ruhig, wenn eine Muskelgruppe unter das Volumen-Band fällt.

## 2. Pilates als Ort: dieselben Muskelgruppen, dieselben Rollen

Pilates verhält sich wie Park oder Gym: **Die Split-Vorlage bleibt gleich, nur die Übungen wechseln.** Ist heute Push dran und man wählt den Ort Pilates, läuft ein Pilates-Push mit Pilates-Übungen für Brust, Schultern, Trizeps und Rumpf. Die Rotation geht danach normal weiter, weil der Tag erledigt ist.

- Einrichtung beim ersten Besuch: je Rolle 1–2 Übungen wählen, Vorschlag (fett) vorausgewählt, später unter „Mehr“ änderbar.
- Geräte-Check: Matte (Pflicht), Ball, Pilates-Ring, Theraband, Rolle. Ohne Band fallen die Band-Übungen weg, die App nimmt die Alternative.
- Reihenfolge innerhalb der Einheit wie im Matten-Ablauf: kurzes Einstimmen (Atmung, Pelvic Curl, Cat-Cow), dann die Plätze des Tages, Ausklang (Spine Stretch Forward, Mermaid). Supersatz-Paare der Vorlage bleiben.
- Dauer: 30 Min. Standard, 20 oder 45 Min. über das normale Zeitbudget (P3).
- Steigerung: Wiederholungen im Bereich, Bewertung „sauber / wackelig / nicht geschafft“ zusätzlich zu RIR. 2 × sauber am oberen Ende → Level-up-Vorschlag zur nächsten Stufe. Band-Übungen steigern über die Bandstärke.

### 2.1 Pilates-Übung je Rolle

| Rolle (Untergruppe) | Pilates-Vorschlag | Alternative |
|---|---|---|
| Drücken (Brust) | **Pilates-Push-up** (Knie → voll → langsam 3 s ab) | Leg Pull Front mit Liegestütz |
| Dips (Brust) | **Trizeps-Push-up, Ellbogen eng** | Leg Pull Back mit Ellbogenbeugen |
| Seitheben (Schulter seitlich) | **Seitheben mit Band** (Band) | Side Bend mit Armbogen |
| Trizeps | **Leg Pull Back mit Ellbogenbeugen** | Trizeps-Strecken mit Band über Kopf (Band) |
| Rumpf seitlich | **Side Bend** (Knie → gestreckt → mit Drehung) | Criss Cross, Saw |
| Breite (Latissimus) | **Latzug mit Band, kniend** (Band) | Swimming mit langen Armen |
| Rumpf vorn | **Roll-Up** (Band → halb → voll) / **Teaser** | Double Leg Stretch, Scissors |
| Rudern (oberer Rücken) | **Rudern mit Band** (Band) | Breaststroke in Bauchlage |
| Rumpf Halten | **The Hundred** (Knie 90° → 60° → tief) | Leg Pull Front (Plank) |
| Bizeps | **Curls mit Band** (Band) | Ring-Curls aus dem Katalog, falls Ringe da |
| Hintere Schulter | **Band Pull-Apart** (Band) | Swan Prep mit T-Armen |
| Quadrizeps einbeinig | **Pilates-Ausfallschritt mit Ring** | Standing Leg Press im Stand |
| Beinbizeps | **Shoulder Bridge einbeinig, Fersen weit** | Single Leg Kick mit Band |
| Quadrizeps Isolation | **Thigh Stretch** (kniend nach hinten lehnen) | Kneeling Side Kick |
| Waden | **Relevé im Pilates-Stand** (einbeinig später) | – |
| Adduktoren | **Inner Thigh Lift** | Ring-Squeeze (Ring/Ball) |
| Gesäß / Hüfte | **Shoulder Bridge** / **Side Kick Series** | Clam mit Band |

Ohne Band fehlen gute Übungen für Latissimus, Rudern, Bizeps und hintere Schulter. Die App weist bei der Einrichtung darauf hin („mit Theraband kannst du Rücken und Arme mittrainieren“).

### 2.2 Muskelzuordnung jeder Übung (für XP und Volumen)

Hauptmuskel zählt 1, Hilfsmuskel ½ (gleiche Regel wie bei allen Übungen). Klasse in Klammern.

| Übung | Hauptmuskel | Hilfsmuskeln |
|---|---|---|
| Pilates-Push-up | Brust (Ritter) | Trizeps (Bogenschütze), Rumpf vorn (Mönch), Schulter vorn (Magier) |
| Trizeps-Push-up eng | Trizeps (Bogenschütze) | Brust (Ritter) |
| Leg Pull Front | Rumpf vorn (Mönch) | Schulter (Magier), Gesäß (Paladin) |
| Leg Pull Back | Trizeps (Bogenschütze) | Gesäß, Beinbizeps (Paladin), hintere Schulter (Magier) |
| Seitheben mit Band | Schulter seitlich (Magier) | – |
| Side Bend | Rumpf seitlich (Mönch) | Schulter seitlich (Magier), Adduktoren (Paladin) |
| Latzug mit Band | Rücken Breite (Assassine) | Bizeps (Bogenschütze) |
| Rudern mit Band | Rücken oben (Assassine) | Bizeps (Bogenschütze), hintere Schulter (Magier) |
| Band Pull-Apart | hintere Schulter (Magier) | Rücken oben (Assassine) |
| Swimming | Rückenstrecker (Assassine) | Gesäß (Paladin), hintere Schulter (Magier) |
| Swan / Breaststroke | Rückenstrecker (Assassine) | hintere Schulter (Magier) |
| Curls mit Band | Bizeps (Bogenschütze) | – |
| Trizeps-Strecken mit Band | Trizeps (Bogenschütze) | – |
| The Hundred | Rumpf vorn (Mönch) | – |
| Roll-Up / Teaser | Rumpf vorn (Mönch) | Hüftbeuger |
| Double Leg Stretch / Scissors / Single Leg Stretch | Rumpf vorn (Mönch) | – |
| Criss Cross / Saw / Spine Twist | Rumpf seitlich (Mönch) | Rumpf vorn (Mönch) |
| Shoulder Bridge | Gesäß (Paladin) | Beinbizeps (Paladin), Rückenstrecker (Assassine) |
| Shoulder Bridge einbeinig, Fersen weit | Beinbizeps (Paladin) | Gesäß (Paladin) |
| Single Leg Kick | Beinbizeps (Paladin) | – |
| Side Kick Series / Clam | Gesäß (Paladin) | Rumpf seitlich (Mönch) |
| Pilates-Ausfallschritt | Quadrizeps (Paladin) | Gesäß, Adduktoren (Paladin) |
| Thigh Stretch | Quadrizeps (Paladin) | Rumpf vorn (Mönch) |
| Relevé | Waden (Paladin) | – |
| Inner Thigh Lift / Ring-Squeeze | Adduktoren (Paladin) | – |
| Single Leg Circles | Rumpf vorn (Mönch) | Adduktoren (Paladin) |

Damit hat **jede der sechs Klassen** mindestens zwei Pilates-Übungen als Hauptmuskel: Ritter (Push-up; Hilfsmuskel bei Trizeps-Push-up), Assassine (Latzug, Rudern, Swimming, Swan), Magier (Seitheben, Pull-Apart), Mönch (viele), Paladin (Brücke, Side Kick, Ausfallschritt, Thigh Stretch, Relevé, Inner Thigh), Bogenschütze (Trizeps-Push-up, Leg Pull Back, Curls). Am dünnsten ist der Ritter; als zweite Brust-Übung kommt „Pilates-Push-up mit Ring unter dem Brustbein“ dazu (Name nach der verlinkten Anleitung, 22.12.; der Ring stützt etwas).

## 3. Spiel (Ritterreise)

- **Grund-XP, Deckung, Heilung, Wachfeuer:** eine Pilates-Einheit zählt genau wie eine Krafteinheit.
- **Klassen-XP: voll** (P5, 22.12.), verteilt nach der Muskelzuordnung oben. Dieselbe Formel wie bei allen Übungen.
- **Siegel und Titel** (P7, entschieden 22.12.): Pilates-Leitern zählen wie die Gym-Rekorde für einen verwandten Ast:

| Pilates-Leiter | zählt für den Ast (Klasse) |
|---|---|
| Pilates-Push-up (bis langsam 3 s) | Einarmiger Liegestütz (Ritter) |
| Trizeps-Push-up eng | Dips (Ritter) |
| Teaser | L-Sit → V-Sit (Mönch) |
| Side Bend | Human Flag (Mönch) |
| The Hundred / Roll-Up | Dragon Flag (Mönch) |
| Leg Pull Front | Pseudo-Planche-Liegestütz (Ritter) |
| Band Pull-Apart / Seitheben mit Band | HSPU (Magier) |
| Latzug mit Band | Front Lever (Assassine) |
| Rudern mit Band | Einarmiger Klimmzug (Assassine) |
| Shoulder Bridge einbeinig | Nordic Curl (Paladin) |
| Pilates-Ausfallschritt | Pistol (Paladin) |
| Thigh Stretch | Shrimp Squat (Paladin) |
| Leg Pull Back | Tiger Bend (Bogenschütze) |
| Curls mit Band | Einarmiger Curl (Bogenschütze) |

Wie beim Gym: Ein Siegel bricht, wenn die Calisthenics-Leiter die Schwelle erreicht **oder** die Pilates-Leiter die passende Stufe. Echte Balance-Skills (Handstand frei, Planche, Back Lever, Einarmig hängen) und die Sonderklassen (Muscle-up, Planche, Human Flag als Brückenskill, Back Lever, Archer-Klimmzug) bleiben Calisthenics. Pilates-Leitern haben meist 3–5 Stufen; sie werden auf die vier Siegel (25/50/75/100 %) umgerechnet.

## 4. Was im Code dazukommt (grob)

- `js/catalog.js`: Ort `pilates` in `LOCATIONS`, `PLACES`, `EQUIPMENT`; neue Übungen und Leitern mit festen Stufen-IDs und Muskelzuordnung.
- `js/splits.js`: in jeder Rolle `opts.pilates` ergänzen; Aufwärm-Checkliste „Pilates“.
- `js/ui/run.js`: Bewertung „sauber / wackelig“ zusätzlich zu RIR, Bandstärke als Last.
- `js/game/engine.js` und die Tabelle „Gym-Rekord → Ast“ in Abschnitt 9.4: Pilates-Leiter → Ast .
- `entwuerfe/technik-links.md`: Bild/Video je Pilates-Übung.

### 4.1 Ablauf, wie gebaut (22.12.)

- **Einrichtung** beim ersten Besuch, später über „Heute“ oder „Mehr“: Geräte (Matte immer, Rest ab Werk aus), Bandstärken, Übungen je Rolle, Dauer. Gespeichert in `plan.pilates`, `plan.equipment.pilates`, `plan.selection.pilates`, `settings.bands`.
- **Dauer** 20/30/45 Min. gilt nur für Pilates, das Zeitbudget der Krafttage bleibt. Reicht die Zeit nicht, fallen Nebenübungen weg, zuletzt werden Sätze auf 2 gekürzt. Bei 45 Min. gibt es je Übung einen Satz mehr, weil die Skill-Plätze fehlen.
- **Pausen** beim Pilates 60 s, je Übung änderbar. Keine Aufwärmsätze, dafür Einstimmen und Ausklang als Checkliste (aus, wenn das Aufwärmen im Plan aus ist).
- **Bewertung** je Satz (`quality`), „sauber“ ist vorausgewählt. „2 × sauber“ heißt: zwei Einheiten nacheinander alle Sätze sauber am oberen Ende, dann kommt der Vorschlag (nächste Stufe oder nächstes Band). „nicht geschafft“ zählt wie ein Satz unter dem Bereich. Beim Ritter-Ritual ersetzt „sauber“ die Extra-Frage.
- **Bandstärke** leicht, mittel, stark, extra stark als Stufe 1–4 im Feld `kg` mit `loadMode: 'band'`; die Auswertung rechnet sie nie als Kilogramm.

## 5. Entscheidungen

| # | Frage | Stand |
|---|---|---|
| P1 | Wie kommt Pilates in die Woche? | **entschieden 18.12.: vierter Ort, ersetzt dann die Krafteinheit** |
| P2 | Ausrüstung | **entschieden 22.12.: Matte, optional Ball/Ring/Band** |
| P3 | Dauer | **entschieden 22.12.: 30 Min., anpassbar 20/45** |
| P4 | Gemeinsame Leitern mit Hollow, Seitstütz, Brücke? | **Empfehlung übernommen 22.12.: getrennt führen, nur Hinweis „verwandt mit …“** |
| P5 | Klassen-XP | **entschieden 22.12.: volle Klassen-XP, nach Muskelzuordnung** |
| P6 | Was passiert mit der ersetzten Krafteinheit? | **erledigt 22.12.:** der Pilates-Tag erfüllt dieselben Rollen, die Rotation geht normal weiter |
| P7 | Brechen Pilates-Leitern Siegel? | **entschieden 22.12.: ja, wie Gym-Rekorde für den verwandten Ast; Balance-Skills und Sonderklassen nur über Calisthenics** |
