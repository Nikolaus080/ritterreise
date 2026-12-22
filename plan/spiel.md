# Projektplan: Spiel „Ritterreise“

Teil von [`PROJEKTPLAN.md`](../PROJEKTPLAN.md). Dort steht, welcher Abschnitt in welcher Datei liegt. Pfade wie `entwuerfe/…` gelten ab dem Hauptordner.

## 9. Spiel „Ritterreise“ (optional, in den Einstellungen abschaltbar)

Neu gefasst am 03.12. spät: Entscheidungen aus `ABLAUF.md` (E1–E8, Karte, alle Klassen gleichzeitig) und das Konzept des Bereichs Skilltree & Klassen. Alle Zahlen sind Richtwerte, feinjustiert wird in Phase 3. Klickbare Probe: [Talentbaum-Probe](https://claude.ai/artifact/Dkg9zWwToGXsnMTV4RCDoP) (privat, Version 6 vom 04.12.: Äste als Leitern, Siegel je Ast, Entwurf aller Talente).

Das Training bleibt ruhig: nach einem Satz höchstens ein kleines „+XP“. Das Spiel liegt im eigenen Tab **Abenteuer**. Ist das Spiel aus, zeigt die App nur nüchterne Statistik (entschieden 10.12., `entwuerfe/konsistenz.md` A1): ein Netzdiagramm aus harten Sätzen je Muskelgruppe der letzten 4 Wochen, **keine Serie**, dafür einen Monatsrückblick (Auswertung-Vorlage 6 B). Klassen tauchen bei Spiel aus nicht auf.

**Grundregel:** Das Spiel belohnt nur. Es verändert nie die Trainingsvorgaben (Sätze, Stufen, Gewichte bleiben wie in Abschnitt 4–6).

**Prolog: vom Bauern zum König**
- Die Stände sind für alle Klassen neutral. Rot und Gold sind die Farben der Ritterreise, nicht der Ritter-Klasse; der Ritter auf dem Pixel-Blatt ist nur ein Beispiel (entschieden 10.12., `entwuerfe/konsistenz.md` P1).
- Man beginnt als **Bauer**: einfache Schuhe, Lederhose, ein Stofffetzen als Oberteil, keine Waffe.
- Der Einstufungstest (Abschnitt 6) ist die erste Geschichte: „Der Dorfälteste prüft den Neuen.“ Jede getestete Übung ist eine kleine Prüfung.
- Sind alle Übungen einmal getestet, **schenkt der Dorfälteste die Mistgabel** (entschieden 10.12., `entwuerfe/konsistenz.md` W2). Es gibt dafür keine Truhe, Truhen bleiben ohne Ausnahme bei Monstern und Schatzfeldern. „Alle Übungen“ heißt: alle Übungen der ersten Planwoche am gewählten Ort (Annahme, damit der Prolog auch ohne Gym endet).

### 9.1 Drei Schlüssel

| Schlüssel | Kommt von | Gibt |
|---|---|---|
| **Spielerlevel** – wie oft du trainierst | Grund-XP pro Einheit bzw. Lauf | Lebenspunkte, Stände, Punkte für die Bauern-Talente |
| **Klassenlevel** – was und wie gut du trainierst | Übungs-XP der Muskelgruppe | Skillpunkte für genau diese Klasse, Stärke im Kampf |
| **Gemeisterter Skill** – das Hindernis | Leiterstufe bzw. Gym-Rekord | bricht ein Siegel im Ast, öffnet das nächste Talent, gibt Titel |

### 9.2 Erfahrung (XP)

**Grund-XP → Spielerlevel**
- **50 Grund-XP** pro abgeschlossener Einheit und pro Lauf. Pro Tag zählen höchstens eine Einheit und ein Lauf.
- Von Level n nach n + 1 braucht man **50 + 25 × (n − 1)** XP.
- Tempo bei 6 Trainings pro Woche (5 Einheiten + 1 Lauf): Level 2 nach der ersten Einheit, Level 10 nach gut 4 Wochen, Level 20 nach etwa 4 Monaten, Level 30 nach etwa 9 Monaten, Level 50 nach etwa 2 Jahren.

**Übungs-XP → Klassenlevel**
- XP pro abgeschlossener Übung, je nachdem, wie gut sie war:
  - Grundwert je nach Übung und Stufe (schwerere Stufe → mehr XP).
  - Qualitätsfaktor: Tagesziel verfehlt × 0,5 · erreicht × 1,0 · übertroffen × 1,2 · persönlicher Rekord × 1,5. Alle Sätze im Ziel-RIR: + 10 %. Level-up: + 50 %.
  - Gemessen wird gegen das **eigene** Tagesziel, nicht gegen absolute Zahlen. Einsteiger und Trainierte bekommen für gleich gute Arbeit gleich viel XP.
- Die Übungs-XP gehen an die **Klasse ihrer Muskelgruppe** (Abschnitt 3):

| Muskelgruppe | Klasse |
|---|---|
| Brust | Ritter |
| Rücken | Assassine |
| Schultern | Magier |
| Rumpf | Mönch |
| Arme | Bogenschütze |
| Beine | Paladin |

- Arme und Rumpf sind seit dem 04.12. getrennt: Der Mönch bleibt Rumpf, die Arme bekommen die sechste Klasse **Bogenschütze** (entschieden 04.12., `entwuerfe/spielzahlen.md` Abschnitt 2).

- Übungen für mehrere Muskelgruppen verteilen ihre XP nach einem **XP-Profil**. Beispiele: Dips 70 % Ritter, 30 % Bogenschütze (Trizeps) · Klimmzüge 80 % Assassine, 20 % Bogenschütze (Bizeps) · HSPU-Leiter 70 % Magier, 30 % Bogenschütze (Trizeps) · Planche-Leiter 70 % Magier, 30 % Mönch (Rumpf). Die Profile für alle Übungen kommen in Phase 3 neben die Muskelgruppen-Zuordnung in `js/plan.js`.
- **Lauf:** gibt Grund-XP, **Paladin-XP** (Beine, nach Dauer und Intensität) und **Mana**: eine Ladung für eine Spezialattacke deiner Wahl. Zusätzliche Läufe zählen auch (Abschnitt 4).
- Von Klassenlevel n nach n + 1 braucht man **100 + 50 × (n − 1)** Klassen-XP. Bei etwa 120 Klassen-XP pro Klasse und Woche: Klassenlevel 5 nach etwa 6 Wochen, 10 nach etwa 5 Monaten, 15 nach etwa einem Jahr.
- **Ausgeglichenheit:** Die schwächste Klasse bekommt + 20 % Bonus-XP. Der Split bestimmt, welche Klasse vorn liegt (Paladin beim 4-Tage-Split so lassen) (entschieden 04.12., `entwuerfe/spielzahlen.md` Abschnitt 2).
- Der Charakterbogen zeigt die Klassenlevel als Netzdiagramm (sechs Achsen, eine je Klasse, entschieden 10.12., `entwuerfe/spielzahlen.md` F2). Sie ersetzen die früheren Werte (Stärke, Kletterkraft, Standfestigkeit, Balance, Ausdauer).

**XP-Boni**
- Wachfeuer: + 5 % pro Woche in Folge, höchstens + 25 % (siehe 9.8).
- Alle dauerhaften XP-Boni zusammen (Wachfeuer, Talente, Items) **höchstens + 50 %**, damit niemand zu schnell levelt. Alle Boni werden addiert, auch der Ausgleich zählt zur Grenze; das Wachfeuer wirkt auf Grund- und Klassen-XP, das Ritual nur auf Klassen-XP (entschieden 22.12., Konsistenz Z2). Ein XP-Trank gilt einmalig zusätzlich.
- „Diese Woche leichter“ (Abschnitt 6) zählt als normales Training.

### 9.3 Stände

| Stand | Voraussetzung |
|---|---|
| 1 Bauer | Start |
| 2 Freibauer | Level 2. Das erste Monster erscheint. |
| 3 Knappe | alle 4 Bauern-Talente gesetzt (frühestens Level 5). Die Klassentore werden sichtbar. |
| 4 Waffenträger | Level 10 + erster Endboss besiegt |

- Die Level-Kurve bleibt (entschieden 04.12.): Freibauer kommt nach dem ersten Training, Knappe in Woche 2. Der frühere Wunsch „erste Level länger“ ist damit erledigt.

- **Bauern-Talente** (der gemeinsame Stamm im Skilltree): Spielerlevel 2–5 geben je 1 Punkt dafür. Jedes gesetzte Talent zeigt das nächste.
  - Fleiß: + 5 % Spieler-XP
  - Zähigkeit: + 10 % Lebenspunkte
  - Feldscher: Training heilt 10 % mehr
  - Glückspilz: Truhen öfter selten
- Danach gibt das Spielerlevel keine Punkte mehr, nur noch Lebenspunkte.
- Ab Knappe laufen **alle sechs Klassen gleichzeitig**. Es gibt keine Klassenwahl, keinen Klassenwechsel, keine Gilde und keine Zweitklasse.

### 9.4 Klassen und Skillbäume

**Rollen im Kampf**

| Klasse | Muskelgruppe | Rolle | Fähigkeit bei jeder Übung |
|---|---|---|---|
| Ritter | Brust | Allrounder | Schlag: Schaden, etwas Abwehr, Resistenzen |
| Paladin | Beine | Tank | Schild: viele Lebenspunkte, fängt Schaden ab |
| Assassine | Rücken | Kritischer Schaden | Klinge: Chance auf kritischen Treffer, Ausweichen |
| Mönch | Rumpf | Heiler | Faust: etwas Schaden, heilt Lebenspunkte |
| Magier | Schultern | Elementarschaden | Zauber: Feuer, Eis, Blitz, nutzt Verwundbarkeiten |
| Bogenschütze | Arme | Erstschlag | Pfeil: schießt zu Beginn jedes Kampfs, bevor die erste Runde läuft, Fernschaden (neu 04.12.) |

**Aufbau eines Skillbaums** (Grundlage: Tabelle „Skillbäume je Klasse“ in Abschnitt 3, Leitern in Abschnitt 5)
- **Klassentor = Wurzel-Skill**, z. B. Ritter: 30 saubere Liegestütz. Das Tor ist ab Knappe sichtbar und öffnet sich, sobald die Wurzel geschafft ist. Wer sie schon in der Einstufung schafft, hat das Tor sofort offen.
- Hinter dem Tor liegen die **Äste**, alle frei wählbar. **Jeder Ast ist eine Leiter**, z. B. Ritter: Einarmiger Liegestütz, Dips, Pseudo-Planche-Liegestütz. Der Mönch hat 4 Äste (L-Sit → V-Sit, Dragon Flag, Human Flag, Back Lever).
- Jeder Ast hat **4 Talente hinter 4 Siegeln**. Ein Siegel bricht, wenn die Leiter des Asts 25 / 50 / 75 / 100 % erreicht (Leiterstufe aufgerundet). Das sind die Talent-Caps: Weiterskillen geht nur mit echtem Fortschritt im Training.

| Talent | Siegel | Inhalt | Ränge |
|---|---|---|---|
| 1 | 25 % | Grundbonus der Rolle | bis 3 |
| 2 | 50 % | die **Spezialattacke** des Asts | bis 3 |
| 3 | 75 % | verstärkt Spezialattacke oder Rolle | bis 3 |
| 4 | 100 %, Skill gemeistert | Meistertalent | 1 |

- Ein gebrochenes Siegel bleibt offen, auch nach einem Downgrade oder Übungswechsel.
- **Querverbindungen** zeigt der Baum als Linie zwischen den Klassen: Muscle-up braucht zusätzlich 8 Ring-Dips (Ritter, Dips-Leiter Stufe 3), Planche braucht Pseudo-Planche-Liegestütz ab Stufe 2 (Ritter).
- **Gym** (entschieden 03.12. spät: passender Ast): Ein Gym-Rekord zählt für den Ast mit ähnlicher Bewegung. Ein Siegel bricht, sobald die Leiter die Schwelle erreicht **oder** das passende Rekordziel geschafft ist (Siegel 1 = 1. Rekordziel, Siegel 2 = 2. usw.). Die Ziele berechnet die App aus dem eigenen Einstiegsgewicht (siehe „Persönliche Rekordziele im Gym“).

| Gym-Rekord | zählt für den Ast |
|---|---|
| Bankdrücken | Ritter: Einarmiger Liegestütz |
| Dips an der Station (mit Gewicht) | Ritter: Dips |
| Gewichteter Klimmzug | Assassine: Einarmiger Klimmzug |
| Schulterdrücken | Magier: HSPU |
| Kabel-Crunch | Mönch: Dragon Flag |
| Kniebeuge | Paladin: Pistol |
| Rumänisches Kreuzheben | Paladin: Nordic Curl |

  - Ohne Gym-Gegenstück wachsen nur über ihre Leiter: Pseudo-Planche, Muscle-up, Front Lever, Handstand frei, Planche, L-Sit → V-Sit, Human Flag, Back Lever, Shrimp Squat. Curls geben nur Klassen-XP.
- **Pilates** (entschieden 22.12., Tabelle in `entwuerfe/pilates.md` Abschnitt 3): Pilates-Leitern zählen wie Gym-Rekorde für einen verwandten Ast, z. B. Pilates-Push-up → Einarmiger Liegestütz, Teaser → L-Sit/V-Sit, Side Bend → Human Flag, Latzug mit Band → Front Lever, Pilates-Ausfallschritt → Pistol, Thigh Stretch → Shrimp Squat, Leg Pull Back → Tiger Bend, Curls mit Band → Einarmiger Curl. Stufen werden auf die vier Siegel umgerechnet. Umsetzung (22.12., `PILATES_BRANCH` in `js/game/world.js`): Eine Stufe zählt ab der ersten Einheit damit (nicht in leichten Einheiten), bei Band-Übungen ist die höchste geschaffte Bandstärke 1–4 = Siegel I–IV. Bei Leitern mit 3 Stufen öffnet Stufe 3 die Siegel III und IV zusammen. Pilates lädt auch die Spezialattacke des verwandten Asts. Querverbindungen (Muscle-up, Planche) brauchen weiter die echte Leiter. Handstand frei, Planche, Back Lever und Einarmig hängen wachsen nur über ihre Leiter; Sonderklassen brauchen weiter den echten Brückenskill.
- Welche Äste wachsen, entscheidet das Training. Die Hauptskills in den Einstellungen legen fest, welche Leitern trainiert werden.

**Skillpunkte und Umskillen**
- **1 Skillpunkt je Klassen-Aufstieg (ab Klassenlevel 2, also Klassenlevel − 1 Punkte), nur für diese Klasse.** Punkte sammeln sich auch schon vor dem Klassentor und warten dort.
- Bei etwa 14 Punkten pro Klasse im ersten Jahr und 30 Talent-Rängen pro Klasse (Mönch 40) muss man wählen, wo man stark sein will.
- Punkte dürfen sich stauen und auf Siegel warten, das ist gewollt (entschieden 04.12., `entwuerfe/spielzahlen.md` Abschnitt 2).
- Ein gesetzter Punkt lässt sich nicht einzeln zurücknehmen. Tippt man ein aktives Talent an, zeigt die App, was es bewirkt.
- **Umskillen:** Ein „Trank des Vergessens“ (in der Magierhütte oder aus Kräutern gebraut) setzt die Klassen-Talente zurück. Die Bauern-Talente bleiben.

**Spezialattacken** (eine je Ast)
- Frei mit Talent 2, also ab der Mitte des Asts.
- **Aufgeladen**, wenn ihr Skill in der Einheit trainiert wurde. Ein Lauf lädt eine Spezialattacke deiner Wahl (Mana).
- Pro Einheit lässt sich **eine** geladene Spezialattacke einsetzen.
- „Angriff“ heißt hier immer der Schaden für ein verpasstes Training, denn im Kampf selbst greift das Monster nicht an (9.5).

| Klasse | Ast → Spezialattacke |
|---|---|
| Ritter | Einarmiger Liegestütz → Einhandschlag (hoher Einzelschaden) · Dips → Schildstoß (Schaden + Abwehr) · Pseudo-Planche → Lanzenstoß (durchbricht Rüstung) |
| Assassine | Muscle-up → Sprung aus dem Schatten (immer kritisch) · Front Lever → Schwebende Klinge (weicht den nächsten 2 Angriffen aus) · Einarmiger Klimmzug → Todesstoß (Sieg unter 15 % Lebenspunkten, nie gegen Endbosse) |
| Magier | Handstand → Umkehrzauber (wirft den nächsten Angriff zurück) · HSPU → Meteor (großer Feuerschaden) · Planche → Schwebender Blitz (trifft immer) |
| Mönch | L-Sit → Meditation (heilt 30 %) · Dragon Flag → Drachenfaust (Schaden + Heilung) · Human Flag → Sturmbanner (der nächste Angriff fällt aus) · Back Lever → Gegenstrom (Konter auf den nächsten Angriff) |
| Paladin | Pistol → Standhaft (Schild 50 %) · Nordic Curl → Hammerfall (doppelter Bossschaden) · Shrimp Squat → Bollwerk (mehr Lebenspunkte für eine Karte) |
| Bogenschütze | Trizeps-Extension → Durchschlagspfeil (ignoriert Rüstung) · Ring-Curl → Doppelpfeil (trifft zweimal) · Hängen → Bannpfeil (das Monster setzt eine Runde aus) (entschieden 10.12., `entwuerfe/spielzahlen.md` B5) |

**Titel**
- **Überholt am 22.12.: 5 Titel, Titel 2–5 erst mit allen Leitern, siehe §13 „Titel erst mit allen Leitern“.** Alter Stand: Jede Klasse hat 4 Titel. Es zählt der Ast der Klasse, in dem man am weitesten ist: ab 25 % der Leiter Titel 1, ab 50 % Titel 2, ab 75 % Titel 3, gemeistert Titel 4. Im Gym zählen die persönlichen Rekorde. Titel gibt es erst, wenn das Klassentor offen ist (so in der Probe umgesetzt).

| Klasse | Titel 1 → 4 |
|---|---|
| Ritter | Ritter → Edelritter → Bannerherr → **Prinz** |
| Assassine | Schattenläufer → Assassine → Meister der Klinge → **Schattenfürst** |
| Magier | Magier → Zauberer → Erzmagier → **Hüter des Turms** |
| Mönch | Mönch → Kampfmönch → Meister des Gleichgewichts → **Erleuchteter** |
| Paladin | Paladin → Ordensritter → Hochpaladin → **Großmeister des Ordens** |
| Bogenschütze | Bogenschütze → Scharfschütze → Meisterschütze → **Falkenauge** (04.12.) |

- **Charaktername** = der Titel der Klasse, in der man am weitesten ist (z. B. „Edelritter“). Ist eine passende Sonderklasse freigeschaltet und die zweite Klasse fast gleich weit, trägt man deren Namen.
- Jeder neue Titel ist eine kleine Zeremonie mit dem ersten Teil seines Item-Sets.

**Sonderklassen** – nur dort, wo ein Skill wirklich zwei Muskelgruppen verbindet. Freigeschaltet durch Meistern des Brückenskills, mit eigener Kombi-Attacke und eigenem Set. Die Kombi-Attacke braucht beide Skills in derselben Woche.

| Brückenskill | Klassen | Sonderklasse | Kombi-Attacke (Idee) |
|---|---|---|---|
| Muscle-up | Assassine + Ritter | Klingentänzer | Doppelschlag |
| Back Lever | Ritter + Mönch | Templer | Schlag, der heilt |
| Planche | Magier + Ritter | Runenritter | Waffe mit Element |
| Human Flag | Assassine + Magier | Schattenmagier | kritischer Elementartreffer |

- Sonderklasse mit dem Bogenschützen: Assassine + Bogenschütze über den Archer-Klimmzug (entschieden 10.12., `entwuerfe/spielzahlen.md` F3; Name siehe Abschnitt 13, S1).

**Geheimer Weg: König**
- Sichtbar, sobald alle Klassen Titel 1 haben.
- Endziel **König**: alle Klassen mit dem höchsten Titel (seit 22.12. Titel 5, vorher 4). Dafür braucht man alle sechs Klassen mit Titel 4, auch den Bogenschützen (entschieden 10.12., `entwuerfe/spielzahlen.md` F1). Nur mit dem ausgeglichensten Training erreichbar.

**Persönliche Rekordziele im Gym – abhängig vom Startniveau**
- Die App berechnet die Ziele aus dem Einstiegsgewicht bzw. der letzten Leistung, nicht aus festen Zahlen.
- Grundidee: Jedes Ziel soll für alle etwa gleich lange dauern (Richtwert 6–10 Wochen regelmäßiges Training). Einsteiger machen schnell große Sprünge, Trainierte nur noch kleine.

| Erfahrung | Abstand zum nächsten Ziel |
|---|---|
| Einsteiger | etwa + 60–100 % Leistung |
| Fortgeschritten | etwa + 25–40 % |
| Erfahren | + 2–3 Wdh. oder nächste Gewichtsstufe (etwa + 10–15 %) |

- Nach jedem erreichten Ziel berechnet die App das nächste aus dem dann aktuellen Stand neu.
- **Umsetzung (Phase 4, 11.12., `js/logic/gymgoals.js`):** Leistung = geschätztes 1RM nach Epley, Last × (1 + (Wdh. + RIR) / 30); Reserve zählt also mit. Bei Dips an der Station und Klimmzug ist die Last Zusatzgewicht + 75 kg Bezugsgewicht (die App kennt das Körpergewicht nicht). Start = beste Leistung der ersten Gym-Einheit der Übung. Abstand je Ziel: Einsteiger + 60 %, Fortgeschritten + 25 %, Erfahren + 10 % (jeweils das untere Ende der Tabelle, damit 6–10 Wochen realistisch bleiben). Die Start-Erfahrung wählt man im Fortschritt-Tab (Standard Fortgeschritten, gespeichert als `plan.gymLevel`), nach je 2 geschafften Zielen rückt sie eine Stufe weiter. Höchstens 4 Ziele je Übung = 4 Siegel. Es zählen nur Einheiten am Ort Gym, ohne leichte Woche. Anzeige im Fortschritt-Tab mit Beispiel-Satz („92,5 kg × 10 Wdh. oder gleichwertig“), Balken und Siegeln. Die Engine liest `gymSeals(sessions, plan)` → `{ Ast: 0–4 }`.

### 9.5 Kampf

- **Ab Freibauer (Level 2)** wartet auf der Karte ein Monster. Gekämpft wird rundenbasiert im Pokémon-Stil.
- **Ablauf nach „Einheit beenden“:**
  1. Kampfbildschirm: oben rechts das Monster mit Lebenspunkte-Balken, unten links deine Figur mit ihrem Balken.
  2. Jede abgeschlossene Übung ist eine Runde und löst die Fähigkeit ihrer Klasse aus (9.4). Schaden ≈ Übungs-XP × Boni.
  3. Danach eine geladene Spezialattacke einsetzen.
  4. Die XP-Balken für Spielerlevel und Klassen füllen sich.
  5. Ist das Monster besiegt: Truhe (9.7) und ein Feld weiter auf der Karte.
- **Du:** Lebenspunkte **(100 + 10 × Spielerlevel) × (1 + 2 % × Paladin-Klassenlevel)**. Deine Stärke je Klasse wächst mit ihrem Klassenlevel. Jedes Training (Einheit oder Lauf) heilt **15 %** (entschieden 10.12., `entwuerfe/spielzahlen.md` K2).
- **Monster:** Lebenspunkte und Kampfkraft. Jedes Monster ist gegen einen Trainingsbereich verwundbar (Schaden × 1,5), z. B. „Steintroll: kritischer Schaden durch Bein-Übungen“. So lenkt das Spiel auf schwache Bereiche.
- **Kampflänge:** Spätere Regionen haben weniger, aber längere Kämpfe. Die Lebenspunkte der Monster werden so eingestellt, dass eine Karte etwa 4 Wochen dauert. Bessere Ausrüstung und Talente machen Kämpfe kürzer.

- **Ein Lauf ist keine Kampfrunde** (entschieden 10.12., `entwuerfe/konsistenz.md` W5): Er heilt 15 % (K2), gibt Deckung, Mana und XP. Die Kampflänge zählt nur Krafteinheiten. Damit das Tempo bleibt, sind die Karten 20 % kürzer (entschieden 10.12., `entwuerfe/spielzahlen.md` K1).

| Region | Kämpfe | Krafteinheiten pro Kampf (× 0,8, K1) | Monster-Angriff je Tag (K2) |
|---|---|---|---|
| Dorf | ~10 | 1,6 | 20 |
| Wald | ~8 | 2 | 26 |
| Gebirge | ~7 | 2,4 | 32 |
| Sümpfe | ~6 | 3,2 | 38 |
| Drachenburg | ~5 | 3,6 | 44 |
| Wüste | Zahlen in Phase 3 | | 50 |
| Eislande | Zahlen in Phase 3 | | 56 |
| Unterwelt | Zahlen in Phase 3 | | 62 |
| Endlos-Modus | zufällig gemischte, stärkere Karten | | + 6 je Karte |

- **Das Monster greift jeden Tag an** (Kampfmodell S7 und Stärke K2, entschieden 10.12.; Rechnung in `entwuerfe/spielzahlen.md`):
  - Angriff je Tag nach der Tabelle oben: 20 im Dorf, + 6 je Region. **Endboss:** doppelter Angriff. **Geplanter Ruhetag:** halber Angriff.
  - **Rüstung blockt einen festen Wert** von jedem Angriff: 2 + Paladin-Klassenlevel / 3, dazu Items und Talente. Schaden = Angriff − Rüstung, nie unter 0 (Rüstung 20, Angriff 25 → 5 Schaden).
  - **Ein Training gibt Deckung** für den Angriff am selben Abend: Sie blockt **den halben Angriff** zusätzlich zur Rüstung. Ein verpasster Trainingstag: voller Angriff ohne Deckung.
  - Die Trainingstage wählt man bei der Einrichtung (Abschnitt 4). Ein ausgefallenes Training zählt nicht als verpasst, wenn man es am nächsten Tag nachholt.
  - **Rückstand zählt** (entschieden 10.12., `entwuerfe/konsistenz.md` W4): Ein Training gilt erst als verpasst, wenn am Ende des Folgetags weniger Trainings gemacht sind als bis dahin geplant. Die Rotation verschiebt sich, ein Ruhetag kann Nachholtag sein. Höchstens eine Einheit pro Tag bleibt.
  - Konter (Umkehrzauber, Gegenstrom, Schattenklon) wirken nur, wenn ein Angriff ganz geblockt wird, nie an verpassten Tagen.
  - **Ergebnis im Simulator:** Wer nach Plan trainiert, gewinnt jede Woche Lebenspunkte dazu (auch mit nur 2 Krafttagen und 1 Lauf). Ganz ohne Training ist man nach etwa 12 Tagen besiegt, beim Endboss nach etwa 6 Tagen. Das gilt in allen Regionen gleich, weil die Monster mit der Region wachsen.
- **Niederlage (0 Lebenspunkte):** zurück an den **Anfang der Karte**, der Fortschritt im aktuellen Spielerlevel fällt auf den Levelanfang zurück. Klassen-XP, Level, Skillpunkte, Items und Gold bleiben.
- **Pause-Modus „Im Kloster gesund pflegen“:** für krank, verletzt, Urlaub und Prüfungszeiten. Unbegrenzt, mit Bestätigung. Monster greifen nicht an, das Wachfeuer pausiert und fällt nicht auf null. Nach 3 Tagen ohne Training bietet die App ihn von selbst an, mit Bestätigung (entschieden 04.12., `entwuerfe/spielzahlen.md` Abschnitt 2). Nach mehr als 7 Tagen schlägt die App einen sanften Wiedereinstieg vor.

**Bosse und Prüfungen**
- Ein Level-up einer Übung = „Prüfung beim Waffenmeister“.
- Endboss der Region (z. B. der Drache): Er kommt, wenn die Kämpfe der Karte geschafft sind, nicht an einem Kalendertag. Der Bosskampf ist eine normale Einheit, Rekorde zählen dabei besonders. Einen eigenen Maximaltest gibt es nicht (entschieden 10.12., `entwuerfe/konsistenz.md` T11).

**Kampf-Animationen (Wunsch 22.12., gebaut in Version 2.4):** Monsterkampf und Turnier bekommen Animationen im Pixel-Art-Stil. Sie zeigen nur, was die Engine gerechnet hat, und ändern keine Spielzahl.
- **Nach der Einheit** läuft der Kampf im Bericht einmal von selbst ab: jede Übung ein Zug mit der Waffe ihrer Klasse (höchstens 6 Züge), dazu Erstschlag, kritische Treffer, Spezialattacke, Sieg und das nächste Monster. „Überspringen“ und „Noch einmal“ gehören dazu.
- **Im Abenteuer** stehen Figur und Monster vor der Landschaft der Region. Noch nicht gesehene Angriffe des Monsters laufen beim Öffnen ab (höchstens die letzten 3), „Letzter Kampf“ wiederholt die letzte Einheit.
- **Endbosse (Wunsch 22.12.)** stehen doppelt so groß im Kampf wie gezeichnet, im selben Pixelraster (`enlarge` in `js/battle/pose.js`); die Bühne zeigt dafür etwas mehr Umgebung.
- **Unterwelt (Wunsch 22.12.):** türkises Totenreich nach seinem Inspirationsbild statt Lava, damit sie sich von der Drachenburg abhebt: Schädel in dunklem, ziehendem Nebel (keine hellen Ringe oder Blitzlinien), Ruinen, Styx mit Fährmann im Kahn.
- **Turnierplatz:** Dieselbe Bühne trägt zwei Heere mit je 6 Figuren in einer Arena. Gezeigt in der Vorschau, eingebaut wird sie mit dem Turnier.
- Bei „Bewegung reduzieren“ (iPhone-Einstellung) steht das Bild, der Kampf startet nur auf Knopfdruck.

### 9.6 Welt und Karte

- Regionen: Dorf → Wald → Gebirge → Sümpfe → Drachenburg → Wüste → Eislande → Unterwelt → Endlos-Modus. **Jede Region ist eine Feldkarte** mit 3–4 Gebieten von links nach rechts und dem Endboss am Ende (Vorbild: verzweigte Feldkarte, eigener Stil).
- Etwa 4 Wochen pro Karte bei regelmäßigem Training. Der Endboss kommt, wenn die Karte geschafft ist (kein Maximaltest, T11).
- Pro besiegtem Monster reist man ein Feld weiter und wählt das nächste verbundene Feld. Felder ohne Kampf werden sofort besucht, danach geht es weiter.
- **Lauf-Kilometer bewegen die Figur nicht** (entschieden 03.12. spät). Ein Lauf gibt Grund-XP, Paladin-XP und Mana, das reicht.
- **Nach der Drachenburg kommen neue Regionen** (entschieden 03.12. spät, Anzahl 04.12.): Wüste, Eislande, Unterwelt, danach ein Endlos-Modus mit zufällig gemischten, stärkeren Karten. Die Drachenburg ist nach etwa 5 Monaten erreicht, die höchsten Titel dauern etwa ein Jahr. Jede neue Region braucht eigene Pixel-Art (Monster, Felder, Endboss).

| Feld | Was passiert |
|---|---|
| Monster | normaler Kampf |
| Elite-Route | stärkeres Monster, bessere Beute |
| Schatz | Truhe ohne Kampf |
| Dorf | Händler und Tauschhändler |
| Magierhütte | Tränke brauen, Umskillen, seltene Tauschgeschäfte |
| Burg | Schmied, Quests |
| Lagerfeuer | Lebenspunkte heilen |
| Ereignis | kleine Geschichte mit Wahl, manchmal eine freiwillige Trainings-Herausforderung (z. B. Rekord → Abkürzung) |
| Endboss | sehr stark, besondere Beute (Set-Teile, legendäre Items) |

**Monster** (Auswahl entschieden 04.12., Bereich Pixel-Art, `entwuerfe/pixel-staende.md`)

| Region | normal | Elite | Endboss (Entwurf 11.12.) |
|---|---|---|---|
| Dorf | Grauwolf | Schattenwolf | Wolfskönig |
| Wald | Ork-Krieger | Ork-Hauptmann | Orkhäuptling |
| Gebirge | Steintroll | Kristalltroll | Bergkönig |
| Sümpfe | Irrlichtschleim | Moorhexe | Moorkönigin |
| Drachenburg | Lavageist | Jungdrache | Roter Drache (Schwarzer Drache verworfen) |
| Wüste | Riesenskorpion | Mumienwächter | Pharao |
| Eislande | Frostgeist | Yeti | Frostriese |
| Unterwelt | Skelettkrieger | Dämon | Dämonenfürst |

- **Drachenburg (Wunsch 22.12.):** Lavageist (hüpft hin und her) und Jungdrache ersetzen Kristalltroll und Moorhexe, die schon in Gebirge und Sümpfen vorkommen. Jedes Monster gibt es jetzt nur noch in einer Region. Zeichnungen in `entwuerfe/pixel-art/drachenburg.js`.
- Regionen von Wolf, Ork und Troll bestätigt, Sümpfe gewählt (10.12.). Wüste, Eislande, Unterwelt und die Endbosse sind Entwürfe vom 11.12. (`entwuerfe/pixel-staende.md`), die letzte Auswahl trifft der Nutzer auf dem Übersichtsblatt.

### 9.7 Truhen, Ausrüstung, Händler

**Truhen** – nur für besiegte Monster und auf Schatzfeldern. Nach einer Einheit gibt es Materialien, aber keine Truhe. So bleibt die Truhe etwas Besonderes.

| Truhe | Wann |
|---|---|
| Holz | normales Monster (sonst) |
| Silber | normales Monster mit fester Chance von 25 % (entschieden 04.12., ersetzt „ohne Schaden besiegt“), Schatzfeld |
| Gold | Elite-Monster |
| Legendär | Endboss (garantiert episch oder besser) |

- **Öffnen wie bei Zelda:** antippen, die Truhe wackelt und springt auf, das Item steigt im Lichtstrahl hoch, dazu Name und Farbe der Seltenheit.
- **Inhalt:** Ausrüstung, Gold, Handelswaren (z. B. Wolfsfell, Orkzahn), Verbrauchsgegenstände: Heiltrank, XP-Trank (doppelte XP für die nächste Einheit), Joker-Amulett (schützt das Wachfeuer einmal). Die Seltenheit steigt mit der Region.

**Ausrüstung und Inventar**
- 8 Plätze: Kopf, Oberkörper, Hose, Schuhe, Waffe, Nebenhand, Umhang, Amulett. Alles sichtbar an der Pixel-Figur (Ebenen).
- Seltenheit und Bonus: abgenutzt + 3 % · gewöhnlich + 5 % · selten + 8 % · episch + 12 % · legendär + 15 % plus ein Zweiteffekt.
- **Bis einschließlich Waffenträger gibt es nur allgemeine Items** (Bauernkleidung, Amulette, Tränke).
- **Kleidung der Stände = Ausrüstung** (entschieden 04.12., Bereich Pixel-Art): Die Kleidung jedes Stands ist selbst Ausrüstung, die man bekommt und verbessern kann. Gefundene Ausrüstung ersetzt sie Platz für Platz. Startausrüstung je Stand (Entwurf `entwuerfe/pixel-staende.md`):

| Stand | Kopf | Oberkörper | Hose | Schuhe | Waffe | Nebenhand |
|---|---|---|---|---|---|---|
| Bauer | – | Stofffetzen | Lederhose | Einfache Schuhe | – (Mistgabel als Geschenk des Dorfältesten am Ende des Prologs) | – |
| Freibauer | Gugel | Tunika | Wollhose | Stiefel | Eichenknüppel | – |
| Knappe | – | Gambeson (mit Handschuhen) | Rote Beinlinge | Reitstiefel | Kurzschwert | Faustschild |
| Waffenträger | Eisenhut mit Kettenhaube | Kettenhemd mit Waffenrock | Lederhose mit Kniekacheln | Schaftstiefel | Schwert | Holzschild |

  - **Herkunft (entschieden 10.12., W3):** Stand-Aufstieg und Titel-Zeremonie geben ihre Teile als feste Belohnung. „Nur allgemeine Items bis einschließlich Waffenträger“ gilt für Truhen; bessere Stufen der Teile gibt es beim Schmied.
- **Item-Sets je Titel:** Jeder Titel und jede Sonderklasse hat ein komplettes Set für alle 8 Plätze. Es fallen vor allem Teile aus dem Set des aktuellen Charakternamens, daneben Teile früherer Titel. Set-Teile geben Boni für ihre Klasse, ein komplettes Set gibt einen Set-Bonus.
  - Aufwand Pixel-Art: 20 Titel-Sets + 4 Sonderklassen-Sets × 8 Teile ≈ 190 Teile, mit den 4 Bogenschützen-Sets (entschieden 10.12., B8) und der fünften Sonderklasse (F3) 24 + 5 Sets ≈ 232 Teile. Dazu kommen die Stand-Teile (4 Stände, je 4–6 Teile) mit ihren Verbesserungsstufen sowie Monster, Felder und Endboss für 8 Regionen (Abschnitt 9.6). Die Gesamtzahl hängt noch an der Zahl der Sonderklassen (`entwuerfe/konsistenz.md` S1).
- Rucksack mit 20 Plätzen, erweiterbar durch Taschen.
- **Tauschen** auf den Feldern der Karte:
  - Händler (Dorf): kaufen und verkaufen gegen Gold, Handelswaren verkaufen.
  - Tauschhändler (Dorf): 3 Teile gleicher Seltenheit → 1 Teil der nächsten Seltenheit.
  - Schmied (Burg): Teil + Materialien → verbessertes Teil.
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

**Arten von Boni** (für Talente und Items)

| Art | Beispiele |
|---|---|
| XP | + 5 % Spieler-XP, Bonus für die schwächste Klasse |
| Schaden | Brust-Übungen + 20 %, Rekorde × 2, über dem Tagesziel + 30 %, gegen Endbosse + 30 % |
| Spezial | mehr Schaden, 2 Ladungen, trifft zweimal |
| Verteidigung | + 20 % Lebenspunkte, 20 % weniger Schaden für verpasste Trainings |
| Heilung | Training heilt mehr, Heiltränke, Rettung vor einer Niederlage |
| Beute | bessere Truhen, mehr Gold, mehr Kräuter oder Material |
| Sofort-Sieg | Todesstoß, Meteor-Meistertalent (nie gegen Endbosse) |

### 9.8 Wachfeuer, Schatzkammer, Grundsätze

**Wachfeuer (Wochen-Streak)**
- Eine Woche zählt ab zwei Dritteln der geplanten Trainings, aufgerundet (Standard: 4 von 6). Einstellbar.
- Streak-Bonus: + 5 % XP pro Woche in Folge, höchstens + 25 %. Bricht die Serie, fällt der Bonus auf null (bestätigt 10.12. vom Nutzer: Joker und Joker-Amulette reichen als Schutz).
- 1 Joker je Kalendermonat, nicht ansparbar (verfällt am Monatsende). Joker-Amulette aus Truhen lassen sich aufheben (entschieden 10.12., `entwuerfe/konsistenz.md` Z4). Der Pause-Modus hält das Wachfeuer an.
- **Joker-Einsatz (entschieden 10.12.):** Fehlt am Sonntag die 2/3-Marke und ist ein Joker da, fragt die App: „Joker einsetzen“ oder „Wachfeuer ausgehen lassen“. Ohne Antwort setzt sie den Joker automatisch ein, zuerst den Monats-Joker, dann ein Joker-Amulett. Ohne Joker fällt das Wachfeuer auf null.

**Schatzkammer:** Echte, selbst festgelegte Belohnungen, die mit Gold freigeschaltet werden. Preise: **klein 300, mittel 1 000, groß 3 000 Gold** (entschieden 04.12., `entwuerfe/spielzahlen.md` Abschnitt 2).

**Kein Vergleich mit anderen Personen.**

**Rituale** (entschieden 03.12. spät: „Der Charakter bestimmt das Ritual“)
- Aktiv ist immer nur **ein** Ritual: das der Klasse, deren Titel gerade der Charaktername ist. Wechselt der Name, wechselt das Ritual. Vor dem ersten Titel gibt es kein Ritual.
- Trägt man den Namen einer Sonderklasse, wählt man eines der beiden Rituale (Vorschlag).

| Klasse | Ritual |
|---|---|
| Ritter | „Ehrenkodex“: nach jedem Satz kurz „sauber?“ antippen |
| Assassine | „Lautlose Präzision“: Tempo-Metronom (3 s Absenken) bei Rücken-Übungen |
| Paladin | „Gelübde“: jeden Montag ein Wochengelübde wählen (z. B. „alle 6 Trainings“ oder „Beintag geschafft“) |
| Mönch | „Atem“: geführte Atmung im Pausen-Timer (4 s ein, 4 s halten, 4 s aus, 4 s halten) |
| Bogenschütze | „Spannung“: letzter Arm-Satz der Einheit bis RIR 0–1 (entschieden 04.12.; ob das zu Abschnitt 4 und 6 passt, ist offen: `entwuerfe/konsistenz.md` N5) |
| Magier | „Halte-Zauber“: Im Halte-Timer (Handstand, Planche) leuchtet jede Sekunde eine Rune auf, bei der Zielzeit ist der Zauber gewirkt. Bei HSPU und Schulterdrücken gibt jede saubere Wiederholung eine Rune. Keine zusätzliche Eingabe. (entschieden 03.12. spät, ersetzt die Zauberspruch-Intervalle beim Lauf) |

- **Belohnung** (entschieden 03.12. spät): Ein gehaltenes Ritual gibt **+ 10 % Klassen-XP** für die Klasse des Rituals. Das zählt zur + 50 %-Grenze. Gehalten heißt: Ritter alle Sätze als sauber markiert · Assassine alle Rücken-Sätze im Tempo · Mönch die geführte Atmung in den Pausen genutzt · Magier alle Halte- bzw. Skill-Sätze mit vollen Runen · Paladin das Gelübde der Woche erfüllt (der Bonus gilt dann rückwirkend für die Paladin-XP dieser Woche) · Bogenschütze den letzten Arm-Satz bis RIR 0–1 trainiert.

- **Umsetzung (Phase 4, 11.12., `js/logic/rituals.js`):** Das Ritual wird beim Öffnen der Einheit festgelegt (Klasse des Charakternamens, bei Spiel aus keins) und steht oben in der Einheit mit Stand. Ritter: Knopf „Sauber“ im Satz-Editor. Assassine (S9): Knopf „Volle Bewegung, kein Schwung“ bei Rücken-Übungen (Hauptmuskel Rücken), kein Tempo. Bogenschütze (N5): gilt nur bei Arm-Isolationsübungen; der zuletzt eingetragene Arm-Isolationssatz ist der Ritual-Satz, gehalten bei RIR 0–1, und dort zählt RIR 0 für „Steigerung bereit“ wie RIR 1. Magier: Runen im Halte-Timer (eine je Sekunde, bei Zielen über 20 s gebündelt auf höchstens 20 Runen) und im Satz-Editor bei HSPU-Leiter und Schulterdrücken (eine je Wiederholung bis zum Tagesziel); gilt bei den Leitern Handstand, HSPU, Planche und beim Schulterdrücken. Mönch: Atemführung im Pausen-Timer; eine Pause zählt, wenn ein voller Zyklus (16 s) lief; gehalten bei mindestens der Hälfte der Pausen. Paladin: Gelübde-Wahl oben in der Einheit, sobald in der Woche noch keins gewählt ist (auch nach Montag möglich): alle Trainings der Woche · alle Krafteinheiten · Beintag (eine Einheit mit 2 Bein-Übungen) · alle Läufe. Gespeichert: Krafteinheit `session.ritual = { cls, kept }` (nicht beim Paladin), Gelübde in kv `game.vows[isoWeek]`. Wo kein passender Satz in der Einheit vorkommt, ist das Ritual nicht gehalten. Sonderklassen-Rituale (Wahl zwischen zwei) folgen, sobald die Engine Sonderklassen-Namen vergibt.

**Wichtig:** Klassen, Talente, Spezialattacken und Rituale ändern nie Sätze, Stufen oder Gewichte. Alle Siegel sind Ziele, die im normalen Plan ohnehin vorkommen.

**Passt alles zusammen?**
- Ein Wert für alles: Leistung gegen das eigene Tagesziel ergibt Übungs-XP, Klassen-XP und Schaden. Wer gut trainiert, kommt weiter, egal auf welchem Niveau.
- Wer nach Plan trainiert, nimmt keinen Schaden. Druck entsteht nur durch echtes Aussetzen. Krankheit, Verletzung und Klausuren deckt der Pause-Modus, damit niemand krank trainiert, um seinen Spielstand zu retten.
- Mehr als eine Einheit und ein Lauf pro Tag zählen nicht.

**Grafik:** eigener Pixel-Stil als SVG (32 × 40 Pixel pro Figur, Kleidung als Ebenen), keine fremden Grafiken.

**Für Phase 1 schon wichtig:** Jeder Satz wird mit Übung, Muskelgruppe, Wdh./Sekunden, kg, RIR und Datum gespeichert. Daraus kann Phase 3 XP, Klassenlevel und Materialien rückwirkend berechnen, sodass kein Training verloren geht. Dazu gehört auch das **Tagesziel je Eintrag** (`entry.goal`), weil die Qualitäts-XP (9.2) dagegen messen. Für ältere Einheiten ohne gespeichertes Tagesziel berechnet Phase 3 es so gut wie möglich aus dem vorherigen Eintrag (Regel in Abschnitt 12). Umsetzung in der nächsten Bau-Session (`entwuerfe/konsistenz.md` N8).
