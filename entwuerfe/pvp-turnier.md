# Beta: Wochen-Turnier (PvP als Auto-Battler)

Entwurf vom 18.12.2026, Thread „PvP-Wochen-Challenge als Auto-Battler planen“. Noch nichts gebaut.
Kurzfassung in `PROJEKTPLAN.md` Abschnitt 14. Offene Entscheidungen stehen unten (E1–E6), Empfehlung zuerst.

## 1. Idee in einem Satz

Zwei Spieler fordern sich für eine Trainingswoche (Mo–So) heraus. Jeder bringt ein kleines Heer aus seinen freigeschalteten Klassen mit. Am Sonntagabend kämpfen die beiden Heere automatisch gegeneinander wie in einem Auto-Battler (Schach-Brett, Einheiten kämpfen von selbst). **Wer in dieser Woche seinen eigenen Plan gut erfüllt hat, hat das stärkere Heer.**

## 2. Grundsätze (gelten für alle Entscheidungen unten)

1. **Das Spiel belohnt nur** (wie Abschnitt 9): Das Turnier ändert nie Sätze, Stufen oder Gewichte, und eine Niederlage kostet nichts im Abenteuer.
2. **Kein Anreiz zum Übertraining:** Die Wochenform zählt höchstens bis 100 % des eigenen Plans (plus Qualität). Mehr Sätze als geplant bringen nichts.
3. **Fair zwischen Einsteiger und Fortgeschrittenem:** gemessen wird gegen den **eigenen** Plan und das eigene Tagesziel, wie bei den Übungs-XP (9.2).
4. **Datenschutz bleibt Pflicht:** kein Server, keine externen Anfragen, CSP bleibt `default-src 'self'`. Ausgetauscht wird nur ein kurzer **Heerbanner-Code** ohne Trainingsdaten (Abschnitt 6).
5. **Optional und abschaltbar:** Beta-Schalter in den Einstellungen, Standard aus. Ist das Spiel aus, gibt es auch kein Turnier.

## 3. Das Heer

### 3.1 Welche Einheiten

| Einheit | Kommt von | Platz |
|---|---|---|
| eine Einheit je Klasse | Klassentor offen (9.4) | höchstens 6 |
| ein Held | freigeschaltete Sonderklasse (Klingentänzer, Templer, Runenritter, Schattenmagier, Waldläufer) | 1 zusätzlicher Platz, man wählt eine |
| Heerführer | die eigene Figur (Stand bzw. Charaktername) | steht nicht auf dem Brett, gibt eine Aura |

- Vor dem ersten offenen Klassentor (Bauer, Freibauer) gibt es eine **Bauernmiliz** aus 2 Mistgabel-Bauern, damit man ab dem ersten Tag mitmachen kann.
- **König** als Heerführer: + 10 % für alle Einheiten (Krönung des Langzeitziels, sonst nur Optik).

### 3.2 Stufe der Einheit = Titel der Klasse (die Aufwertung aus der Idee)

| Stufe | Ritter | Assassine | Magier | Bogenschütze | Paladin | Mönch | Was die Stufe bringt |
|---|---|---|---|---|---|---|---|
| 0 | Anwärter (Tor offen, noch kein Titel) | | | | | | Grundfähigkeit der Rolle |
| 1 | Ritter | Schattenläufer | Magier | Bogenschütze | Paladin | Mönch | + 10 % Werte |
| 2 | Edelritter | Assassine | Zauberer | Scharfschütze | Ordensritter | Kampfmönch | **Spezialattacke** des weitesten Asts als Ultimate |
| 3 | Bannerherr | Meister der Klinge | Erzmagier | Meisterschütze | Hochpaladin | Meister des Gleichgewichts | Ultimate verstärkt |
| 4 | **Prinz** | Schattenfürst | Hüter des Turms | Falkenauge | Großmeister des Ordens | Erleuchteter | Meister-Fähigkeit, eigenes Aussehen |

- Die Stufe kommt direkt aus der Engine (`classes[c].titleIdx`), wird also durch echte Skill-Fortschritte freigeschaltet.
- Die Pixel-Figuren der Titel gibt es schon (`js/art.js`), sie werden für das Brett nur verkleinert.

### 3.3 Wochenform = Sterne (das Auto-Chess-„Aufleveln“, aber durch Training)

Jede Einheit bekommt für die laufende Woche 0–3 Sterne aus der Muskelgruppe ihrer Klasse:

| Sterne | Bedingung (Woche Mo–So, gegen den eigenen Plan) | Werte |
|---|---|---|
| erschöpft | kein harter Satz der Gruppe | × 0,6 |
| ★ | mindestens 50 % der geplanten harten Sätze | × 1,0 |
| ★★ | 100 % der geplanten harten Sätze | × 1,4 |
| ★★★ | 100 % und mindestens einmal Tagesziel übertroffen oder Rekord | × 1,8 |

- **Lauf:** jeder Lauf der Woche gibt dem ganzen Heer + 15 % Start-Mana (höchstens 2 Läufe zählen), passend zu „Lauf gibt Mana“ in 9.2.
- **Pause-Modus** (Kloster): Wer im Pause-Modus ist, kann nicht herausgefordert werden; ein laufendes Duell endet unentschieden.
- Stufe (Titel) gibt Fähigkeiten, Sterne geben den größten Teil der Werte. So kann ein Einsteiger, der seine Woche voll durchzieht, einen Fortgeschrittenen schlagen, der faul war (Entscheidung E1).

### 3.4 Rollen auf dem Brett

| Klasse | Rolle | Reichweite | Grundfähigkeit | Ultimate ab Stufe 2 (Beispiel aus 9.4) |
|---|---|---|---|---|
| Ritter | Allrounder, vorne | nah | Schlag | Einhandschlag / Schildstoß / Lanzenstoß |
| Paladin | Tank, vorne | nah | Schild: zieht Angriffe auf sich | Standhaft / Hammerfall / Bollwerk |
| Mönch | Heiler, vorne oder hinten | nah | heilt die schwächste Einheit | Meditation / Drachenfaust / Sturmbanner / Gegenstrom |
| Assassine | springt in die hintere Reihe | nah | kritische Treffer, Ausweichen | Sprung aus dem Schatten / Schwebende Klinge / Todesstoß |
| Magier | Flächenschaden, hinten | weit | Zauber trifft 2 Felder | Umkehrzauber / Meteor / Schwebender Blitz |
| Bogenschütze | Erstschlag, hinten | weit | schießt vor der ersten Runde | Durchschlagspfeil / Doppelpfeil / Bannpfeil |

Welche Ultimate eine Einheit hat, bestimmt der Ast mit Talent 2. Bei mehreren gilt die Spezialattacke, die man im Abenteuer „bereitgelegt“ hat, sonst die des weitesten Asts.

### 3.5 Bündnisse (Synergien wie im Auto-Chess)

Gelten, wenn die Einheiten auf dem Brett nebeneinander stehen:

| Bündnis | Wer | Wirkung |
|---|---|---|
| Schildwall | Ritter + Paladin vorne nebeneinander | + 20 % Rüstung für beide |
| Feuerschutz | Bogenschütze hinter Ritter oder Paladin | Erstschlag trifft doppelt |
| Orden | Mönch neben Paladin | Heilung + 25 % |
| Schattenzauber | Assassine + Magier | erster Treffer des Magiers kritisch |
| Held | Sonderklasse neben einer ihrer beiden Klassen | + 15 % Werte für beide |

## 4. Der Kampf

- **Brett:** je Seite 2 Reihen × 4 Felder (passt hochkant aufs iPhone). Bis zu 7 Einheiten (6 Klassen + Held).
- **Aufstellung:** Einheiten antippen und auf ein Feld tippen (kein Ziehen, das ist auf dem iPhone fummelig). Die App schlägt eine Aufstellung vor.
- **Ablauf:** Bogenschützen-Erstschlag, dann Runden. Jede Einheit greift die nächste Gegnereinheit an (Assassine die hinterste), lädt Mana durch Treffer und Getroffenwerden, bei vollem Mana kommt die Ultimate. Ende, wenn eine Seite keine Einheiten mehr hat, höchstens 30 Runden; danach gewinnt, wer mehr Lebenspunkte in Prozent übrig hat.
- **Gleiches Ergebnis auf beiden Handys:** Der Kampf ist eine reine Funktion `battle(heerA, heerB, seed)`. Der Zufall kommt aus dem vorhandenen `rng(seed)`; der Seed wird aus beiden Codes und der Kalenderwoche gebildet. Beide Handys rechnen also denselben Kampf aus, ohne Server.
- **Wiedergabe:** Der Kampf wird vorab berechnet und dann als kurze Animation (etwa 20–30 Sekunden) mit den Pixel-Figuren abgespielt, überspringbar. Danach ein Kampfbericht wie nach einer Einheit.

## 5. Ablauf einer Turnier-Woche

| Wann | Was |
|---|---|
| beliebig, bis Montag | Herausforderung: A schickt B einen **Einladungs-Code** (enthält nur KW und Duell-Kennung). B fügt ihn ein, damit gilt das Duell für diese Woche. |
| Mo–So | ganz normal trainieren. Im Turnier-Bildschirm sieht man die eigenen Sterne wachsen („Ritter ★★, noch 3 Brust-Sätze bis ★★★“). |
| Sonntag ab 18 Uhr | Aufstellung festlegen, **Heerbanner-Code** erzeugen und dem Gegner schicken. Der Code ist ab dann eingefroren. |
| sobald beide Codes da sind | Kampf auf beiden Handys, Ergebnis, Bilanz. |
| Montag | Neue Woche, Revanche mit einem Tipp. |

- Wer bis Montag 12 Uhr keinen Code schickt, verliert kampflos (Entscheidung E5).
- Spätere Erweiterung: **Liga** mit mehreren Freunden (jeder gegen jeden über mehrere Wochen), **Schattenduell** gegen das eigene Heer der Vorwoche (zum Testen allein und gut gegen sich selbst).

## 6. Datenaustausch ohne Server

- Der **Heerbanner-Code** ist ein kurzer Text (etwa 80–120 Zeichen, Base64url), z. B. `RR1-…`. Er enthält:
  - Code-Version und App-Version des Kampfs (bei unterschiedlicher Version: „Bitte beide die App aktualisieren“)
  - Kalenderwoche und Duell-Kennung
  - je Einheit: Klasse, Stufe, Sterne, Ultimate, Feld
  - Heerführer-Aura, Start-Mana, frei gewählter Kampfname (optional, kein echter Name nötig)
  - Prüfsumme gegen Tippfehler
- **Nicht** im Code: Datum einzelner Einheiten, Sätze, Wiederholungen, Gewichte, Körperdaten.
- Hinweis an den Nutzer: Die Sterne verraten grob, wie vollständig man eine Muskelgruppe in der Woche trainiert hat. Das steht beim Teilen dabei.
- **Weg:** Teilen-Knopf (Web Share, öffnet z. B. WhatsApp oder iMessage) bzw. „Kopieren“; beim Gegner Code in ein Feld einfügen. Kein Link zum Antippen, weil ein Link in Safari aufgeht und nicht in der App auf dem Home-Bildschirm (getrennter Speicher bei iOS).
- **Schummeln:** Ohne Server lässt sich ein Code nicht beweisen. Die Beta ist für Freunde gedacht; die Prüfsumme verhindert nur Tippfehler. Das steht ehrlich im Turnier-Bildschirm.
- Speicherung lokal in IndexedDB, neuer kv-Schlüssel `pvp`: eigene Codes, Gegner-Codes, Ergebnisse, Bilanz. Kommt ins Backup.

## 7. Belohnungen (nur Ehre, nichts, was das Abenteuer kippt)

- Sieg: **Turnierbanner** der Woche in der Schatzkammer, Bilanz (Siege / Niederlagen / Serie) im Turnier-Bildschirm.
- 3 Siege in Folge: kosmetischer Umhang „Turnierritter“ (Set-Optik, keine Werte).
- Beide Spieler: + 1 Kristall, wenn sie die Woche mit mindestens ★★ in allen trainierten Klassen beenden (belohnt Training, nicht Sieg).
- Niederlage: nichts Negatives.

## 8. Technik (passt zur bestehenden App)

| Datei | Inhalt |
|---|---|
| `js/pvp/army.js` | `armyFromState(sim, weekSessions, plan)` → Einheiten mit Stufe, Sternen, Ultimate. Reine Funktion. |
| `js/pvp/battle.js` | `battle(a, b, seed)` → `{ winner, log }`. Reine Funktion, nutzt `rng` aus `engine.js`. |
| `js/pvp/code.js` | `encode(army)` / `decode(text)` mit Version und Prüfsumme. |
| `js/ui/turnier.js` | Turnier-Bildschirm im Tab Abenteuer: Herausforderung, Sterne, Aufstellung, Code, Wiedergabe, Bilanz. |
| `tests/pvp.test.js` | `node --test`: gleiche Codes → gleiches Ergebnis, Code hin und zurück, Sterne-Grenzen, kein Bonus über 100 % Plan. |

- Version 2.3.0-beta über `node tools/sw-files.mjs`. Neue Dateien in die Dateiliste des Service Workers.
- Keine neue Bibliothek, kein QR-Scanner (Safari hat keinen eingebauten Barcode-Leser, eine Scan-Bibliothek wäre viel Code).

## 9. Projektplan (eine Phase pro Session, nach dem Lernen)

| Phase | Inhalt | Ergebnis / Abnahme |
|---|---|---|
| **B0** Entscheidungen | E1–E6 unten zum Anklicken klären, Abschnitt 14 im Projektplan anpassen | alle Fragen entschieden |
| **B1** Logik + Tests | `army.js`, `battle.js`, `code.js`, `tests/pvp.test.js` | Tests grün; gleiche Codes geben auf zwei Läufen dasselbe Ergebnis; Code ≤ 120 Zeichen |
| **B2** Balancing-Simulator | `entwuerfe/pvp-simulator.html` (iPhone-tauglich wie der Spielzahlen-Simulator): zwei Heere einstellen, 1000 Kämpfe, Siegquoten | ein Heer ★★ ohne Titel schlägt ein erschöpftes Heer mit Titel 3 in mindestens 70 % der Kämpfe; keine Klasse in mehr als 60 % der Siege ausschlaggebend |
| **B3** Mockups | HTML-Seite fürs iPhone: Turnier-Übersicht, Aufstellung, Code teilen/einfügen, Kampf, Ergebnis | Nutzer klickt sie auf dem iPhone durch und gibt sie frei |
| **B4** Bau | Turnier-Bildschirm, Beta-Schalter, kv `pvp`, Backup, Pixel-Art fürs Brett (verkleinerte Titel-Figuren + Treffer-Effekte) | Version 2.3.0-beta auf GitHub Pages |
| **B5** Beta-Test | 2 Wochen gegen einen Freund (oder Schattenduell), Rückmeldungen hier eintragen | Liste der Änderungen für Version 2.3.1 |

Später (nicht Teil der Beta): Liga mit mehreren Freunden, Schattenduell, saisonale Turnier-Sets.

## 10. Offene Entscheidungen (Empfehlung zuerst)

- **E1 Fairness – was macht ein Heer stark?** A) Titel geben Fähigkeiten, Wochen-Sterne den Großteil der Werte (empfohlen) · B) nur die Wochen-Sterne, Titel sind reine Optik · C) voller Spielstand zählt (Klassenlevel, Ausrüstung, Titel).
- **E2 Code-Austausch:** A) Text-Code per Teilen/Kopieren (empfohlen) · B) zusätzlich QR-Code zum Zeigen und Scannen (mehr Bau, Scan-Bibliothek nötig) · C) kleiner Server (bricht die Datenschutz-Regel, nicht empfohlen).
- **E3 Aufstellung:** A) eine Aufstellung am Sonntag, ein Kampf (empfohlen) · B) drei Aufstellungen, Best-of-3 · C) Aufstellung automatisch.
- **E4 Belohnung:** A) nur Ehre: Banner, Bilanz, kosmetischer Umhang (empfohlen) · B) zusätzlich Gold oder Truhe für den Sieger.
- **E5 Kein Code bis Montag 12 Uhr:** A) kampflose Niederlage (empfohlen) · B) Kampf gegen den letzten bekannten Code des Gegners.
- **E6 Name der Erweiterung:** A) Wochen-Turnier (empfohlen) · B) Turnierplatz · C) Heerschau.
