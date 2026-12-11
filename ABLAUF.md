# Ritterreise – So funktioniert die App

Stand 04.12.2026. Zusammenfassung aus `PROJEKTPLAN.md` und den Ideen vom 03.12. abends. Alle Punkte sind inzwischen in `PROJEKTPLAN.md` übernommen. Offene Fragen stehen in `entwuerfe/konsistenz.md`.
Zeichen: ✅ entschieden.
Details zu jedem Punkt stehen im Projektplan (Abschnittsnummer in Klammern).

---

## 0. Grundidee

- Trainings-App für Hypertrophie, einen ausgeglichenen Körper und Calisthenics-Skills (HSPU, Muscle-up, Planche, L-Sit → V-Sit). ✅ (1)
- Drei Orte: **Zuhause, Calisthenics-Park, Gym.** ✅ (3)
- Das Spiel „Ritterreise“ ist optional und belohnt nur. Es ändert nie Sätze, Stufen oder Gewichte. ✅ (9)
- Alles bleibt auf dem iPhone: kein Server, Backup als JSON. ✅ (2)

---

## 1. Erster Start (Einrichtung)

> Reihenfolge seit 10.12. (Trainingsplan D1): erst **Plan anpassen** (Punkt 4), dann **Übungen wählen** (Punkt 3), damit die Übungswahl den Split kennt. Ablauf: Spiel, Orte, Plan, Übungen, Prolog.

1. **Spiel an oder aus.** Ist es aus, zeigt die App nur Statistik. ✅
2. **Orte einrichten**
   - Zuhause: Geräte und Gewichte (Inventar), daraus berechnet die App die möglichen Lasten. ✅ (3)
   - Park: Geräte abhaken. ✅
   - Gym: Geräte abhaken, Gewichtsschritte einstellen. ✅ (3)
3. **Übungen wählen ✅:** Für jeden Ort und jede Muskelgruppe wählst du aus einem Katalog, welche Übungen du machst.
   - **6 Muskelgruppen: Brust, Rücken, Arme, Schultern, Beine, Rumpf.** Laufen zählt extra. Intern zählt die App das Volumen feiner (Bizeps/Trizeps, Quadrizeps/Beinbizeps/Gesäß/Waden). ✅ E1
   - Park und Zuhause: klassische Calisthenics-Übungen. Gym: Geräte-Übungen. Die Calisthenics-Skills bleiben an allen Orten die Grundlage.
   - Vorschläge sind vorausgewählt (aus Abschnitt 3 und 4).
4. **Plan anpassen ✅** (schon beim ersten Start, später im Tab „Mehr“ änderbar):
   - Krafttage pro Woche (2–6) und Läufe pro Woche (eigener Wert)
   - Dauer pro Einheit (30 / 45 / 60 / 75 Min.)
   - Split ✅: Ganzkörper, Ober-/Unterkörper (A–D), **Push/Pull/Beine/Push/Pull + Lauf (Standard)**, Ober-/Unterkörper + Skill-Tag, Push/Pull/Beine. Die App wählt nach der Zahl der Tage vor. Kein Bro-Split.
   - Laufen zählt als Beintag für Spiel und Häufigkeit, nicht als harte Sätze. Bei 30 Min. nur 1 Skill pro Einheit, abwechselnd.
   - Die App füllt die Plätze der Split-Vorlage mit deinen Übungen (1–2 je Muskelgruppe und Ort, je Termin eine).
   - Schwerpunkt, Hauptskills, Läufe pro Woche ✅ (4)
5. **Prolog im Spiel:** Du beginnst als **Bauer** (Schuhe, Lederhose, Stofffetzen, keine Waffe). ✅ (9)

---

## 2. Ein Trainingstag

1. **Heute-Bildschirm:** zeigt die nächste Einheit der Rotation (z. B. A → B → C → D), dazu Wochenziel und Wachfeuer. ✅
2. **Ort wählen** (Zuhause / Park / Gym). Die App setzt die Übungen ein, die du für diesen Ort gewählt hast. ✅
3. **Aufwärmen** (optional): Checkliste mit 3 Punkten je Tag-Typ (ca. 3 Min.), danach automatische Aufwärmsätze vor dem ersten Skill bzw. der ersten schweren Übung. ✅
4. **Skills zuerst** (frisch, 10–15 Min.): Leiterstufe, Halte- oder Wiederholungs-Sätze mit RIR ≥ 2. ✅ (4, 5)
5. **Hypertrophie in Supersätzen** mit Gegenspielern (z. B. Drücken + Rudern), RIR 1–2. ✅ (4)
6. **Satz eintragen:** Wdh. bzw. Sekunden, kg, RIR. Vorbefüllt mit dem letzten Mal plus Tagesziel („letztes Mal 3 × 9 → heute 10“). ✅ (6, 12)
7. **Timer:** Die Pause startet automatisch, der Halte-Timer läuft mit 3-2-1-Countdown. ✅ (7)
8. **Erstes Mal einer Übung → Einstufungstest** („Der Dorfälteste prüft den Neuen“). ✅ (6, 12)
9. **Übung tauschen** jederzeit: nur heute oder dauerhaft an diesem Ort. Der Fortschritt bleibt je Übung gespeichert. ✅ (4)
10. **Einheit beenden:** Zusammenfassung mit Vorschlägen für Steigerung, Level-up oder Downgrade, die du bestätigst oder ablehnst. ✅ (6)
11. **Dann das Spiel** (wenn an): XP, Kampfrunde, Truhe. Siehe Abschnitt 4.

**Laufen:** 1 geplanter Lauf pro Woche, abwechselnd locker und Intervalle. Weitere Läufe optional eintragbar. Strecke, Zeit und Pace werden erfasst. ✅

**Ruhetag:** kein Training. Geplante Ruhetage schützt das Wachfeuer, das Monster greift nicht an. ✅ E3

---

## 3. Woche und Monat

- **Wochenvolumen:** Die App zählt harte Sätze je Muskelgruppe (Ziel 10–20, jeder Muskel ≥ 2 × pro Woche) und warnt, wenn die Zeit nicht reicht. ✅ (4)
- **Wachfeuer (Wochen-Streak):** Eine Woche zählt ab zwei Dritteln der geplanten Trainings (Standard 4 von 6), 1 Joker pro Monat. ✅ (9)
- **Kein geplanter Deload.** Werden in einer Woche ≥ 2 Übungen schlechter, gibt es einen Hinweis mit der Option „diese Woche leichter“. ✅
- **Boss der Region** kommt, wenn die Karte geschafft ist. Der Bosskampf ist eine normale Einheit, Rekorde zählen besonders. Kein eigener Maximaltest (10.12., T11). ✅ (9)
- **Backup-Erinnerung** wöchentlich. ✅ (2)

---

## 4. Das Spiel

### 4.1 Erfahrung und Level
- **XP pro Übung**, abhängig von der Qualität (Tagesziel verfehlt × 0,5 … Rekord × 1,5), gemessen am eigenen Tagesziel. ✅ (9)
- **XP aus zwei Quellen** ✅ E4: Grund-XP für jede abgeschlossene Einheit (→ Spielerlevel) **plus** Qualitäts-XP pro Übung. Die Übungs-XP gehen an die **Klasse ihrer Muskelgruppe**.
- **Level-Kurve:** Jedes Level braucht mehr XP als das letzte. ✅ Richtwerte (9.2): 50 Grund-XP pro Training, Spielerlevel 50 + 25 × (n − 1), Klassenlevel 100 + 50 × (n − 1).
- **Streak-Bonus:** Wochen-Streak (Woche zählt ab zwei Dritteln der geplanten Trainings), z. B. +5 % XP pro Woche, höchstens +25 %. Ein Abbruch setzt den Bonus **auf null**, Joker schützen. ✅ E5 Alle dauerhaften XP-Boni zusammen höchstens +50 %. ✅
- ~~Werte (Stärke, Kletterkraft, Standfestigkeit, Balance, Ausdauer)~~ → ersetzt durch die **Klassenlevel** im Netzdiagramm (seit dem Bogenschützen sechs Klassen; ob sechs Achsen, ist offen, `entwuerfe/spielzahlen.md` Abschnitt 7). Übungen für mehrere Muskelgruppen teilen ihre XP nach einem XP-Profil. ✅ (9.2)

### 4.2 Stände und Klassen
- Gemeinsamer Weg: Bauer → Freibauer → Knappe → Waffenträger. ✅ (9) Eine Klassenwahl gibt es nicht mehr, alle Klassen laufen gleichzeitig.
- **Titel je Klasse nach Zwischenstufe** ✅ 03.12.: Es zählt der Ast der Klasse, in dem man am weitesten ist. Ab 25 % der Leiter Titel 1, ab 50 % Titel 2, ab 75 % Titel 3, gemeistert Titel 4. Im Gym zählen die persönlichen Rekorde.

| Klasse | Titel 1 → 4 |
|---|---|
| Ritter | Ritter → Edelritter → Bannerherr → Prinz |
| Assassine | Schattenläufer → Assassine → Meister der Klinge → Schattenfürst |
| Magier | Magier → Zauberer → Erzmagier → Hüter des Turms |
| Mönch | Mönch → Kampfmönch → Meister des Gleichgewichts → Erleuchteter |
| Paladin | Paladin → Ordensritter → Hochpaladin → Großmeister des Ordens |
| Bogenschütze | Bogenschütze → Scharfschütze → Meisterschütze → Falkenauge (04.12.) |

- **Charaktername** ✅: der aktuelle Titel der Klasse, in der man am weitesten ist (z. B. „Edelritter“). Ist eine passende Sonderklasse freigeschaltet und die zweite Klasse fast gleich weit, trägt man deren Namen.
- **Sonderklassen** ✅ nur dort, wo ein Skill wirklich zwei Muskelgruppen verbindet. Alle anderen Skillbäume bleiben für sich. Freigeschaltet durch Meistern des Brückenskills, mit eigener Kombi-Attacke und eigenem Set:

| Brückenskill | Klassen | Sonderklasse | Kombi-Attacke (Idee) |
|---|---|---|---|
| Muscle-up | Assassine + Ritter | Klingentänzer | Doppelschlag |
| Back Lever | Ritter + Mönch | Templer | Schlag, der heilt |
| Planche | Magier + Ritter | Runenritter | Waffe mit Element |
| Human Flag | Assassine + Magier | Schattenmagier | kritischer Elementartreffer |

- Der **König** (geheimer Weg, alle Klassen ausgeglichen) bleibt wie in Abschnitt 9.
- **Jede Muskelgruppe gehört zu einer Klasse** ✅ E2:

| Muskelgruppe | Klasse | Äste des Skillbaums (alle frei wählbar, nach einer Wurzel-Voraussetzung; Details PROJEKTPLAN Abschnitt 3 und 5) |
|---|---|---|
| Brust | Ritter | Einarmiger Liegestütz, Dips, Pseudo-Planche-Liegestütz |
| Rücken | Assassine | Muscle-up, Front Lever, Einarmiger Klimmzug |
| Schultern | Magier | Handstand frei, HSPU, Planche |
| Rumpf | Mönch | L-Sit → V-Sit, Dragon Flag, Human Flag, Back Lever |
| Arme | Bogenschütze (neu 04.12.) | Trizeps-Extension an der Stange → Tiger-Bend-Liegestütz, Ring-Curl → einarmiger Curl an der Stange, Hängen → einarmig hängen |
| Beine | Paladin | Pistol, Nordic Curl, Shrimp Squat |
| Laufen | Paladin + alle | gibt Paladin-XP (Beine) und Mana: 1 Ladung für eine Spezialattacke deiner Wahl ✅ 03.12. spät |

- **Rollen im Kampf** ✅:

| Klasse | Rolle | Fähigkeiten |
|---|---|---|
| Ritter | Allrounder | etwas Schaden, etwas Abwehr, Resistenzen |
| Paladin | Tank | viele Lebenspunkte, Schild |
| Assassine | Kritischer Schaden | Crit-Chance, Ausweichen |
| Mönch | Heiler | heilt Lebenspunkte |
| Magier | Elementarschaden | Feuer, Eis, Blitz … |
| Bogenschütze | Erstschlag | schießt zu Beginn jedes Kampfs, Fernschaden |

- **Talentbäume:** je Klasse 3 Äste (Mönch 4) × 4 Talente hinter Siegeln. ✅ (9.4)
  - **Caps:** Weiterleveln nur nach einem echten Ziel. ✅ 03.12.
    - Jede Klasse hat **Calisthenics-Skills ihrer Muskelgruppe, geordnet von leicht nach schwer** (ihre Leitern). Erst wenn der nächste Skill gemeistert ist, lässt sich im Talentbaum weiterskillen.
    - Wer im **Gym** trainiert, muss stattdessen **persönliche Rekorde** überwinden, berechnet aus dem eigenen Einstiegsgewicht (Einsteiger größere Sprünge, Trainierte kleinere; PROJEKTPLAN 9.4 „Persönliche Rekordziele im Gym“).
- **Alle Klassen laufen gleichzeitig** ✅ 03.12. Jede Klasse wird über Skillpunkte gelevelt. Es gibt **keinen Klassenwechsel** und keine Gilde mehr. **Skillpunkte** ✅ E8: Jede Klasse hat ein eigenes **Klassenlevel** aus den XP ihrer Muskelgruppe (Brust → Ritter, Beine → Paladin …). Je Klassen-Aufstieg 1 Skillpunkt für genau diese Klasse (Klassenlevel − 1 Punkte).

### 4.3 Kampf ✅
- **Ab Level 2** begegnet man Monstern, rundenbasiert wie bei Pokémon.
- **Du:** Lebenspunkte und Stärke, beides levelbar.
- **Monster:** Lebenspunkte und Kampfkraft.
- **Das Monster greift nur an, wenn eine geplante Einheit ausfällt.** Geplante Ruhetage schützt das Wachfeuer. ✅ E3
- **Du greifst mit dem Training an:** Jede abgeschlossene Übung löst eine Fähigkeit ihrer Muskelgruppe bzw. Klasse aus (Brust → Ritter-Schlag, Beine → Paladin-Schild …).
- **Spezialattacken** ✅: Jeder Ast hat eine, frei ab der Mitte des Asts. **Aufgeladen**, wenn ihr Skill in der Einheit trainiert wurde. Pro Einheit eine geladene Attacke einsetzen. Kombi-Attacken der Sonderklassen brauchen beide Skills in derselben Woche.

| Klasse | Ast → Spezialattacke |
|---|---|
| Ritter | Einarmiger Liegestütz → Einhandschlag (hoher Einzelschaden) · Dips → Schildstoß (Schaden + Abwehr) · Pseudo-Planche → Lanzenstoß (durchbricht Rüstung) |
| Assassine | Muscle-up → Sprung aus dem Schatten (immer kritisch) · Front Lever → Schwebende Klinge (weicht den nächsten 2 Angriffen aus) · Einarmiger Klimmzug → Todesstoß (Sieg unter 15 % Lebenspunkten, nie gegen Endbosse) |
| Magier | Handstand → Umkehrzauber (wirft den nächsten Angriff zurück) · HSPU → Meteor (großer Feuerschaden) · Planche → Schwebender Blitz (trifft immer) |
| Mönch | L-Sit → Meditation (heilt 30 %) · Dragon Flag → Drachenfaust (Schaden + Heilung) · Human Flag → Sturmbanner (der nächste Angriff fällt aus) · Back Lever → Gegenstrom (Konter auf den nächsten Angriff) |

„Angriff“ heißt hier immer der Schaden für ein verpasstes Training, denn im Kampf selbst greift das Monster nicht an (PROJEKTPLAN 9.4). Ob Abwehr und Konter so bleiben, ist offen (`entwuerfe/konsistenz.md` S7).
| Paladin | Pistol → Standhaft (Schild 50 %) · Nordic Curl → Hammerfall (doppelter Bossschaden) · Shrimp Squat → Bollwerk (mehr Lebenspunkte für eine Karte) |

- Verwundbarkeiten lenken auf schwache Bereiche (z. B. Steintroll: kritischer Schaden durch Bein-Übungen). ✅ (9)
- **Endboss** ist besonders stark und macht für ausgefallene Einheiten deutlich mehr Schaden (Vorschlag × 3). ✅
- **Schaden je verpasstem Training** ✅ (9.5): etwa 17 % der Lebenspunkte, eine Woche ohne Training = besiegt; Endboss etwa 50 %, besiegt nach 2–3 verpassten Trainings. Die Wochentage legt man bei der Einrichtung fest; Nachholen am nächsten Tag zählt nicht als verpasst. Jedes Training heilt 30 %.
- **Tod (0 Lebenspunkte):** zurück an den **Anfang der Karte**, der XP-Fortschritt im aktuellen Spielerlevel fällt auf den Levelanfang zurück. Klassen-XP, Level, Skillpunkte, Items und Gold bleiben. ✅ E7
- **Pause-Modus „Im Kloster gesund pflegen“:** für **krank, verletzt oder Urlaub**, unbegrenzt, mit Bestätigung. Monster greifen nicht an, das Wachfeuer pausiert (fällt nicht auf null). Nach mehr als 7 Tagen schlägt die App einen sanften Wiedereinstieg vor. Auch für Prüfungszeiten. ✅

### 4.4 Beute, Items, Händler
- **Besiegte Monster droppen Truhen** ✅ 03.12. spät: Truhen nur für Monster und Schatzfelder, nach jeder Einheit gibt es Materialien statt Truhe. Öffnen mit Zelda-Animation. Inhalt je nach Level:
  - Verbrauchsgegenstände: Trank, XP-Trank, Joker-Amulett.
  - Ausrüstung für 8 Plätze, Seltenheit abgenutzt → legendär. ✅ (9)
- **Monster droppen Handelswaren** (z. B. Wolfsfell, Orkzahn). Im nächsten Ort beim **Händler** verkaufen oder tauschen. ✅ Händler, Tauschhändler, Schmied (9)
- **Item-Sets je Titel** ✅ 03.12.: Jeder Titel (und jede Sonderklasse) hat ein **komplettes Set für alle 8 Plätze**. Solange man einen Titel als Charakternamen trägt, fallen vor allem Teile aus seinem Set, daneben weiterhin Teile aus früheren Titeln. Komplettes Set → Set-Bonus. Set-Teile geben Boni für ihre Klasse.
  - Bis Waffenträger nur allgemeine Items. ✅
  - Aufwand Pixel-Art: ≈ 190 Set-Teile, dazu Stand-Teile mit Verbesserungsstufen und Monster für 8 Regionen (PROJEKTPLAN 9.7).
- **Materialien** aus harten Sätzen (Eisenerz, Leder und Seil, Holz und Stein, Kristalle, Kräuter) für Rezepte beim Schmied. ✅ (9)
- **Schatzkammer:** echte, selbst gewählte Belohnungen gegen Gold. ✅

### 4.5 Welt und Karte ✅ 03.12. (Vorbild: verzweigte Feldkarte, eigener Stil)
- Regionen: Dorf → Wald → Gebirge → Sümpfe → Drachenburg → Wüste → Eislande → Unterwelt → Endlos-Modus. **Jede Region ist eine Karte** mit 3–4 Gebieten von links nach rechts und dem **Endboss** am Ende.
- **Dauer:** etwa 4 Wochen pro Karte bei regelmäßigem Training, rund 8–10 Kämpfe. Der Endboss kommt, wenn die Karte geschafft ist (kein Maximaltest).
- **Bewegung:** Pro besiegtem Monster reist man ein Feld weiter und wählt das nächste verbundene Feld. Felder ohne Kampf werden sofort besucht, danach geht es weiter.
- **Felder:**

| Feld | Was passiert |
|---|---|
| Monster | normaler Kampf |
| Elite-Route | stärkeres Monster, bessere Beute |
| Schatz | Truhe ohne Kampf |
| Dorf | Händler: Handelswaren verkaufen, Items kaufen |
| Magierhütte | Tränke brauen, Umskillen, seltene Tauschgeschäfte |
| Burg | Schmied, Quests (keine Gilde, da kein Klassenwechsel) |
| Lagerfeuer | Lebenspunkte heilen |
| Ereignis | kleine Geschichte mit Wahl, manchmal freiwillige Trainings-Herausforderung (z. B. Rekord → Abkürzung) |
| Endboss | sehr stark, besondere Beute (Set-Teile, legendäre Items) |

- Lauf-Kilometer bewegen die Figur nicht. ✅ 03.12. spät
- Nach der Drachenburg kommen 3 neue Regionen (Wüste, Eislande, Unterwelt), danach ein **Endlos-Modus** mit zufällig gemischten, stärkeren Karten. ✅ 04.12.
- Bosse: Level-up einer Übung = Waffenmeister, Regionsboss am Ende jeder Karte (normale Einheit, Rekorde zählen besonders). ✅
- Pixel-Figuren 32 × 40, Kleidung sichtbar. ✅

---

## 5. Auswertung (Phase 2)

- Diagramme je Übung, Rekorde, Wochenvolumen je Muskelgruppe, Lauf-Log. ✅ (8)
- Technik-Hinweise: ⓘ öffnet einen geprüften Link zu Video oder Bild je Leiterstufe bzw. Gym-Übung, dazu ein freies Notizfeld je Übung. ✅

---

## 6. Phasen

| Phase | Inhalt |
|---|---|
| 1 | Grundversion (gebaut, V 1.1), dazu Gym und „Übung tauschen“ (V 1.2, Zwischenstand) |
| 2 | Auswertung, Aufwärmen, Erholungs-Hinweis (kein Deload), Plan anpassen und Übungswahl (auch in der Einrichtung beim ersten Start) |
| 3 | Spiel |

---

## 7. Zu entscheiden

| # | Frage | Vorschlag |
|---|---|---|
| E1 | Rumpf | ✅ 6. Gruppe, Laufen extra |
| E2 | Klassen je Muskelgruppe | ✅ Rücken Assassine, Schultern Magier, Rumpf Mönch, Arme Bogenschütze (04.12., vorher Arme + Rumpf Mönch) |
| E3 | Monster an Ruhetagen | ✅ Schaden nur bei verpasster geplanter Einheit |
| E4 | XP pro Einheit oder pro Übung? | ✅ beides: Grund-XP pro Einheit + Qualitäts-XP pro Übung an die Klasse |
| E5 | Streak-Bonus | ✅ Wochen-Streak, fällt beim Abbruch auf null |
| E6 | Volumen-Zählung | ✅ intern feiner (mit E1 gewählt) |
| E7 | 0 Lebenspunkte im Kampf | ✅ zurück an den Kartenanfang, XP-Fortschritt im Level weg, alles andere bleibt |
| E8 | Skillpunkte je Klasse | ✅ eigenes Klassenlevel aus der Muskelgruppe, 1 Punkt je Klassen-Aufstieg |
| E9 | Lauf im Spiel | ✅ Paladin-XP + Mana für eine Spezialattacke |
| E10 | Wachfeuer bei 5 + 1 | ✅ zählt ab zwei Dritteln der geplanten Trainings (4 von 6) |
| E11 | Was heißt „verpasst“? | ✅ geplanter Wochentag ohne Training, Nachholen am nächsten Tag erlaubt |
| E12 | Truhe nach Einheit oder Monster | ✅ nur Monster und Schatzfelder, nach der Einheit Materialien |
| E13 | Grenze für XP-Boni | ✅ alle dauerhaften Boni zusammen höchstens +50 % |
| E14 | Was geht beim Tod verloren? | ✅ nur Spieler-XP im aktuellen Level, Klassen-XP bleiben |
| E15 | Rituale | ✅ bleiben, aktiv nur das Ritual der Klasse des Charakternamens; gehalten + 10 % Klassen-XP; Magier: „Halte-Zauber“ (Runen im Halte-Timer bzw. je sauberer Wiederholung) |
| E16 | Gym-Rekorde und Siegel | ✅ zählen für den Ast mit ähnlicher Bewegung (PROJEKTPLAN 9.4) |
| E17 | Lauf-Kilometer auf der Karte | ✅ nein, Lauf gibt nur XP und Mana |
| E18 | Nach der Drachenburg | ✅ neue Regionen |

E1–E18, die Karte und „alle Klassen gleichzeitig“ sind seit 03.12. spät in `PROJEKTPLAN.md` Abschnitt 9 übernommen (Arbeitsbereich Skilltree & Klassen), zusammen mit den Zahlen und dem Aufbau der Skillbäume (Äste = Leitern, Siegel bei 25/50/75/100 %).

Der Arbeitsbereich Trainingsplan ist fertig (03.12. abends).
