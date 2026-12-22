# Beta: Turnierplatz – PvP (Wochen-Turnier als Auto-Battler)

Entwurf vom 18.12.2026, Thread „PvP-Wochen-Challenge als Auto-Battler planen“. Phase B1 (Logik + Tests) gebaut am 22.12., noch ohne Bildschirm; die Festlegungen dazu stehen in Abschnitt 11.
Kurzfassung in `PROJEKTPLAN.md` Abschnitt 14. Offene Entscheidungen stehen unten (E1–E6), Empfehlung zuerst.

## 1. Idee in einem Satz

Zwei Spieler fordern sich für eine Trainingswoche (Mo–So) heraus. Jeder bringt ein kleines Heer aus seinen freigeschalteten Klassen mit. Am Sonntagabend kämpfen die beiden Heere automatisch gegeneinander wie in einem Auto-Battler (Schach-Brett, Einheiten kämpfen von selbst). **Wer in dieser Woche seinen eigenen Plan gut erfüllt hat, hat das stärkere Heer.**

## 2. Grundsätze (gelten für alle Entscheidungen unten)

1. **Das Spiel belohnt nur** (wie Abschnitt 9): Das Turnier ändert nie Sätze, Stufen oder Gewichte, und eine Niederlage kostet nichts im Abenteuer.
2. **Kein Anreiz zum Übertraining:** Die Wochenform zählt höchstens bis 100 % des eigenen Plans (plus Qualität). Mehr Sätze als geplant bringen nichts.
3. **Fair zwischen Einsteiger und Fortgeschrittenem:** gemessen wird gegen den **eigenen** Plan und das eigene Tagesziel, wie bei den Übungs-XP (9.2).
4. **Datenschutz bleibt Pflicht:** Training und Körperdaten verlassen nie das Handy. Einzige Ausnahme ist der kleine Turnier-Server, der nur das **Heerbanner** ohne Trainingsdaten tauscht (Abschnitt 6, entschieden 18.12.).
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
- Hinweis: Laut Skilltree-Probe vom 18.12. bekommt jede Klasse 5 Titel (neuer dritter Titel, z. B. Ritter → Edelritter → Ordensmarschall → Bannerherr → Prinz). Sobald das in der App ist, hat eine Einheit Stufen 1–5; die Tabelle oben wird dann angepasst, das Prinzip bleibt.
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
- Stufe (Titel) gibt Fähigkeiten, Sterne geben den größten Teil der Werte. So kann ein Einsteiger, der seine Woche voll durchzieht, einen Fortgeschrittenen schlagen, der faul war (entschieden 18.12., E1).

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

## 4. Der Kampf (neu gefasst 18.12. nach Nikolaus' Beispielbild)

Wunsch: Aussehen wie ein Seitenansicht-Auto-Battler (Pixel-Landschaft, beide Heere stehen sich auf dem Boden gegenüber, Zahlen-Plaketten unter den Figuren, Tempo-Knöpfe `>` und `>>` oben). **Mockup:** https://claude.ai/artifact/41KGKCKBB1jM8TuE2G2LYv (privat), Quelle `entwuerfe/pvp-autobattler-mockup.html`, gebaut mit `node entwuerfe/mockups-quelle/pvp-autobattler.mjs`.

- **Der Kampf läuft die ganze Woche**, wie gegen die Monster im Abenteuer: **Jede abgeschlossene Übung ist ein Zug** ihrer Klasse, Schaden ≈ Übungs-XP × Stufe × Sterne (9.5). Beide Spieler trainieren an ihren eigenen Tagen, ihre Züge laufen in zeitlicher Reihenfolge.
- **Was jede Klasse tut:** Ritter Schlag (Schaden) · Paladin Schild (fängt die nächsten Treffer ab) · Mönch heilt das Heer und schlägt leicht zu · Assassine trifft die hinterste Einheit, oft kritisch (doppelt) · Magier Element, durchschlägt Schild · Bogenschütze Pfeil, erster Pfeil der Woche × 1,5 (Erstschlag) · Lauf lädt Mana und löst eine Spezialattacke aus.
- **Oben ein Lebensbalken je Heer** (Du links, Gegner rechts), Schild als blauer Teil im Balken.
- **Beim Öffnen spielen sich nur die Züge ab, die man noch nicht gesehen hat**, langsam nacheinander, mit `>` normal, `>>` schnell, `>|` überspringen. Darunter steht der aktuelle Zug („Di · Freund · Klimmzug 4 × 7 → Assassine: KRIT 48“) und ein Kampfbericht, neue Züge markiert.
- **Sterne wachsen in der Woche** („★ Aufstieg“), sobald die Muskelgruppe trainiert wurde (Abschnitt 3.3).
- **Ende:** Sonntag um Mitternacht. Gewinner ist, wer mehr Lebenspunkte in Prozent übrig hat.
- **Auch gegen Monster:** Dieselbe Ansicht kann den Abenteuer-Kampf zeigen (Heer gegen Ork-Trupp, das Monster greift jeden Abend an, 9.5). Im Mockup als zweiter Knopf „Gegen Monster“; das Abenteuer bleibt aber wie gebaut (entschieden 22.12., E8).
- **Gleiches Ergebnis auf beiden Handys:** reine Funktion mit Seed aus Duell-Kennung und Kalenderwoche, Zufall aus `rng(seed)`. Der Server tauscht nur die Züge (Übung, Klasse, Wert), keine Sätze oder Gewichte.
- Aufstellung: Handy hochkant 3 Reihen à 2 Figuren je Seite, quer 2 Reihen à 3. Vorne steht der Tank (Paladin), hinten Fernkampf.

## 5. Ablauf einer Turnier-Woche

| Wann | Was |
|---|---|
| beliebig, bis Montag | Herausforderung: A schickt B einen **Einladungs-Code** (enthält nur KW und Duell-Kennung). B fügt ihn ein, damit gilt das Duell für diese Woche. |
| Mo–So | ganz normal trainieren. Im Turnier-Bildschirm sieht man die eigenen Sterne wachsen („Ritter ★★, noch 3 Brust-Sätze bis ★★★“). |
| nach jeder Einheit | Die App lädt die neuen Züge zum Server hoch; beim Öffnen des Turniers sieht man die neuen Züge beider Seiten. |
| Sonntag Mitternacht | Ende, Ergebnis, Bilanz. |
| Montag | Neue Woche, Revanche mit einem Tipp. |

- Spätere Erweiterung: **Liga** mit mehreren Freunden (jeder gegen jeden über mehrere Wochen), **Schattenduell** gegen das eigene Heer der Vorwoche (zum Testen allein und gut gegen sich selbst).

## 6. Datenaustausch über einen kleinen Server (entschieden 18.12., E2)

Nikolaus hat sich für einen kleinen Server entschieden (statt Text-Code). Das ist eine **bewusste, eng begrenzte Ausnahme** von „keine externen Anfragen“ und gilt nur für das Turnier:

- **Nur mit Beta-Schalter an.** Ist das Turnier aus, schickt die App weiterhin nichts ins Internet.
- **CSP:** nur `connect-src` bekommt genau eine zusätzliche Adresse (der Turnier-Server). `default-src 'self'` und alles andere bleibt.
- **Was der Server bekommt:** nur das Heerbanner (Version, Kalenderwoche, Duell-Kennung, je Einheit Klasse, Stufe, Sterne, Ultimate, Feld, Start-Mana, Aura, optionaler Kampfname). **Keine** Sätze, Gewichte, Daten einzelner Einheiten, Körperdaten, kein Konto, keine E-Mail.
- **Kein Konto:** Die App erzeugt beim ersten Turnier eine zufällige Spieler-Kennung und einen geheimen Schlüssel (nur lokal in IndexedDB). Ein Duell hat eine zufällige Kennung (z. B. `ROT-WOLF-42`), die man dem Freund einmal schickt oder vorliest.
- **Löschen:** Der Server löscht ein Duell 14 Tage nach Ende der Woche von selbst. Keine Auswertung, keine Logs mit Inhalten.
- **Ablauf:** Herausforderung anlegen → Kennung teilen → Freund tritt bei → am Sonntag lädt jeder sein Heerbanner hoch → sobald beide da sind, holen beide Handys beide Banner ab und rechnen den Kampf lokal (reine Funktion mit Seed, wie in Abschnitt 4). Der Server rechnet nichts.
- **Schummeln:** Der Server prüft nur Form und Grenzen (z. B. höchstens 3 Sterne, Stufe ≤ Titel 4). Echte Trainingsnachweise gibt es nicht, die Beta bleibt für Freunde.
- **Offline:** Ohne Netz zeigt der Turnier-Bildschirm „wartet auf Verbindung“, Training und Abenteuer laufen normal.
- Speicherung lokal in IndexedDB, neuer kv-Schlüssel `pvp`: Spieler-Kennung, Duelle, eigene und fremde Banner, Ergebnisse, Bilanz. Kommt ins Backup (ohne geheimen Schlüssel).
- Anbieter: Cloudflare Worker mit KV-Speicher (entschieden 18.12., E7).

## 7. Belohnungen (nur Ehre, entschieden 22.12., E4)

- Sieg: **Turnierbanner** der Woche in der Schatzkammer, Bilanz (Siege / Niederlagen / Serie) im Turnier-Bildschirm.
- 3 Siege in Folge: kosmetischer Umhang „Turnierritter“ (Set-Optik, keine Werte).
- Beide Spieler: + 1 Kristall, wenn sie die Woche mit mindestens ★★ in allen trainierten Klassen beenden (belohnt Training, nicht Sieg).
- Niederlage: nichts Negatives.

## 8. Technik (passt zur bestehenden App)

| Datei | Inhalt |
|---|---|
| `js/pvp/army.js` | `armyFromState(sim, sessions, plan, opts)` → Heerbanner: Einheiten mit Stufe und Ultimate, dazu die Züge der Woche mit Sternen. Braucht den ganzen Verlauf (Rekorde). Reine Funktion. |
| `js/pvp/battle.js` | `battle(a, b, seed)` → `{ winner, draw, hp, rest, pct, log }`, `unseen(log, seen)` für die Wiedergabe. Reine Funktion, nutzt `rng` aus `engine.js`. |
| `js/pvp/code.js` | `encode(army)` / `decode(text)` / `checkBanner(obj)` mit Version und Grenzen-Prüfung (gleich wie auf dem Server). |
| `js/pvp/net.js` | einzige Stelle mit `fetch` zum Turnier-Server: Duell anlegen, beitreten, Banner hochladen, abholen. |
| `server/` | Code des Turnier-Servers (E7) mit eigenen Tests, Anleitung zum Einrichten. |
| `js/ui/turnier.js` | Bildschirm „Turnierplatz – PvP“ im Tab Abenteuer: Herausforderung, Sterne, Aufstellung, Code, Wiedergabe, Bilanz. |
| `tests/pvp.test.js` | `node --test`: gleiche Codes → gleiches Ergebnis, Code hin und zurück, Sterne-Grenzen, kein Bonus über 100 % Plan. |

- Version 2.3.0-beta über `node tools/sw-files.mjs`. Neue Dateien in die Dateiliste des Service Workers.
- Keine neue Bibliothek in der App.

## 9. Projektplan (eine Phase pro Session, nach dem Lernen)

| Phase | Inhalt | Ergebnis / Abnahme |
|---|---|---|
| **B0** Entscheidungen ✅ 22.12. | alle Fragen entschieden (E1, E2, E4, E6, E7, E8; E3 und E5 entfallen) | erledigt |
| **B1** Logik + Tests ✅ 22.12. | `army.js`, `battle.js`, `code.js`, `tests/pvp.test.js` | Tests grün; gleiche Banner geben auf zwei Läufen dasselbe Ergebnis |
| **B1b** Server | `server/` als Cloudflare Worker, Nikolaus legt das Konto an, Claude schreibt Code und Anleitung | Duell anlegen, beitreten, Banner tauschen klappt; Löschen nach 14 Tagen getestet |
| **B2** Balancing-Simulator | `entwuerfe/pvp-simulator.html` (iPhone-tauglich wie der Spielzahlen-Simulator): zwei Heere einstellen, 1000 Kämpfe, Siegquoten | ein Heer ★★ ohne Titel schlägt ein erschöpftes Heer mit Titel 3 in mindestens 70 % der Kämpfe; keine Klasse in mehr als 60 % der Siege ausschlaggebend |
| **B3** Mockups | HTML-Seite fürs iPhone: Turnier-Übersicht, Aufstellung, Code teilen/einfügen, Kampf, Ergebnis | Nutzer klickt sie auf dem iPhone durch und gibt sie frei |
| **B4** Bau | Turnier-Bildschirm, Beta-Schalter, kv `pvp`, Backup, Pixel-Art fürs Brett (verkleinerte Titel-Figuren + Treffer-Effekte) | Version 2.3.0-beta auf GitHub Pages |
| **B5** Beta-Test | 2 Wochen gegen einen Freund (oder Schattenduell), Rückmeldungen hier eintragen | Liste der Änderungen für Version 2.3.1 |

Später (nicht Teil der Beta): Liga mit mehreren Freunden, Schattenduell, saisonale Turnier-Sets.

## 10. Offene Entscheidungen (Empfehlung zuerst)

- ✅ **E1 Fairness (entschieden 18.12., Nikolaus per Auswahl):** Titel geben Fähigkeiten und + 10 % je Stufe, die Wochen-Sterne den Großteil der Werte (Abschnitt 3.2 und 3.3). Ausrüstung und Klassenlevel zählen im Turnier nicht.
- ✅ **E2 Austausch (entschieden 18.12., Nikolaus per Auswahl):** kleiner Server, eng begrenzt (Abschnitt 6).
- ✅ **E7 Anbieter (entschieden 18.12., Nikolaus per Auswahl):** Cloudflare Worker mit KV-Speicher, kostenloser Tarif. Löschen nach 14 Tagen über das Ablaufdatum der KV-Einträge. Nikolaus legt das Konto an, Code und Anleitung in `server/`.
- ~~E3 Aufstellung~~ entfällt (18.12.): Der Kampf läuft über die ganze Woche, die Aufstellung legt man einmal fest und kann sie vor dem nächsten Zug ändern.
- ✅ **E4 Belohnung (entschieden 22.12., Nikolaus per Auswahl):** nur Ehre: Turnierbanner in der Schatzkammer, Bilanz, nach 3 Siegen in Folge ein Umhang ohne Werte (Abschnitt 7).
- ~~E5 Frist~~ entfällt (18.12.): Züge werden nach jeder Einheit hochgeladen, es gibt keine Abgabe am Sonntag.
- ✅ **E8 Abenteuer-Kampf (entschieden 22.12., Nikolaus per Auswahl):** bleibt wie gebaut. Die Auto-Battler-Ansicht gilt nur für den Turnierplatz.
- ✅ **E6 Name (entschieden 22.12., Nikolaus):** „Turnierplatz – PvP“. Die Wochen-Challenge darin heißt weiter Wochen-Turnier.

## 11. Festlegungen beim Bau von B1 (22.12.)

Beim Bauen festgelegt, wo der Plan offen war oder sich widersprach. Alle Zahlen stehen als Konstanten oben in `js/pvp/army.js` und `js/pvp/battle.js` und werden in B2 feinjustiert.

**Wert eines Zugs**
- Übungs-XP allein wären unfair: Wer 6 Tage plant, hätte doppelt so viele Züge wie jemand mit 3 Tagen. Deshalb ist eine voll geschaffte Woche **immer 500 Punkte** wert (vor Qualität, Titel, Sternen), verteilt auf die geplanten Einheiten. Innerhalb der Einheit zählt der Anteil nach XP-Art (Skill 15, Grundübung 11, Isolation 7) mal harte Sätze. Die Qualität (Ziel verfehlt × 0,5 … Rekord × 1,5, RIR sauber × 1,1) bleibt wie im Abenteuer. Der Stufenbonus der Leitern fällt weg (steckt schon im Titel).
- Mehr Sätze oder mehr Einheiten als geplant geben nichts. Geplant heißt: die untere Satzzahl des Plans.
- Wochenplan = gemachte Einheiten + die nächsten der Rotation. Vorgezogene Einheiten schaden also nicht.
- Eine Übung gehört ganz zur Klasse ihres Hauptmuskels. Für die Sterne zählen Hilfsmuskeln halb (wie beim Wochenvolumen).

**Sterne**
- Unter 50 % gibt es keinen Stern (× 0,6). War eine Gruppe diese Woche gar nicht geplant, höchstens ★.
- **Nachschlag:** Steigt ein Stern, wirken die früheren Züge der Woche nachträglich mit dem neuen Wert. So ist es egal, ob Brust an einem Tag oder an drei Tagen dran war.

**Kampf**
- 1200 Lebenspunkte je Heer. Fällt ein Heer auf 0, läuft der Kampf bis Sonntag weiter.
- Übriger Schild zählt am Ende zu den Lebenspunkten, sonst wäre ein Beintag am Wochenende umsonst. Heilung über das Maximum wird zur Hälfte Schild.
- Gleichstand: mehr ausgeteilter Schaden gewinnt, sonst unentschieden. Kloster-Pause: unentschieden.
- Klassen ohne offenes Tor kämpft die Bauernmiliz (einfacher Schlag). So zählt auch dann jede Übung.
- Lauf: Spezialattacke der bereitgelegten, sonst der stärksten Einheit ab Stufe 2. Ohne eine solche Einheit ein kleiner Schlachtruf. Ab Stufe 3 × 1,25, höchste Stufe × 1,5. Die Schutz-Spezialattacken wirken im Turnier als Schild plus etwas Schaden, Rang des Talents zählt nicht.
- Höchste Stufe: Assassine + 10 % Krit-Chance, alle anderen Klassen + 15 % Wirkung.
- Ein fünfter Titel je Klasse zählt von selbst, sobald er in `CLASSES` steht.
- Aufstellung: Plätze 0–5, vorne zuerst, je Spalte 2 Figuren (wie `formation()` der Kampfbühne aus PR 9). Der Held steht zwischen den beiden vorderen und gibt seiner Klasse dort + 15 %.

**Datenaustausch**
- Das Banner enthält je Zug nur Wochentag, Klasse, Wert, Rekord ja/nein und die Katalog-Kennung der Übung. Keine Uhrzeit, keine Sätze, keine Gewichte. Eigene Übungen gehen ohne Kennung raus, weil ihr Name freier Text ist.
- An einem Tag, an dem beide trainiert haben, entscheidet der Seed, wer zuerst dran ist.
- Der Zufall hängt an der Kennung jedes Zugs: Kommen Züge später dazu, ändert sich kein alter Krit. Seite 0 ist immer, wer das Duell angelegt hat.

**Für B2 zu prüfen** (Probelauf 22.12., je 3000 Kämpfe mit erfundenen Wochen)
- Die Abnahme aus Abschnitt 9 klappt: volle Woche ohne Titel gegen halbe Woche mit Titel 3 → 98 % Siege, gegen vier von fünf Einheiten mit Titel 3 → 75 %.
- Trainieren aber beide gleich gut, gewinnt das Heer mit 3 Titelstufen mehr praktisch immer (Folge von + 10 % je Stufe, E1). Soll das knapper werden, `TIER_BONUS` senken.
- ★★★ ist mit vielen Übungen leichter (ein übertroffenes Ziel genügt): Ganzkörper 3 Tage gewinnt gegen Push/Pull/Beine 5 Tage nur etwa 28 %, bei nur 7 Prozentpunkten Unterschied im Lebensbalken.
- Ein Lauf bringt mit Titel 3 viel (86 % gegen ein gleiches Heer ohne Lauf). Wer keinen Lauf plant, ist im Nachteil.
