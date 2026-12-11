# Spielzahlen – Vorschlag mit Simulator

Entwurf vom 04.12.2026 für Abschnitt 9 (Phase 3). Noch nicht in `PROJEKTPLAN.md` übernommen.

- **Simulator (privates Claude-Artifact):** https://claude.ai/artifact/UEHnzc1NTr9skqGXJ8NqEi
- Lokale Kopie: `entwuerfe/spielzahlen-simulator.html` (öffnet offline im Browser, eine Datei, Schriften eingebettet)
- **Gerechnet mit:** `PROJEKTPLAN.md`, Stand 04.12.2026 00:05 (SHA-1 `bde6629…`, Abschnitt 9 „neu gefasst am 03.12. spät“), dazu `ABLAUF.md` E1–E18 und den Entscheidungen vom 04.12. (Abschnitt 2). Die Session „offene Planungspunkte“ ändert Abschnitt 9 noch. Ändern sich dort Regeln (nicht nur Texte), stimmen die Ergebnisse unten nicht mehr.

## 1. Was der Simulator macht

- Er spielt 60 Wochen Woche für Woche durch, mit Erwartungswerten statt Zufall. So sind die drei Spieler direkt vergleichbar. Truhen und Gold sind deshalb Mittelwerte.
- **Eingabe je Spieler:** Krafteinheiten pro Woche (2–6, daraus der Split aus Abschnitt 4), Läufe, verpasste Trainings pro Woche, Qualität der Sätze (schwach / mittel / stark), Rituale gehalten ja/nein, Pause-Modus ja/nein und ein Raster mit 60 Wochen zum Antippen der Ausfallwochen.
- **Ausgabe:** Spielerlevel, Stand und Woche jedes Aufstiegs, Klassenlevel, Siegel und Titel je Klasse, Charaktername, Leiter-Prüfungen mit Woche, Endbosse, Talentpunkte (davon setzbar), Gold, Truhen nach Art, Niederlagen, Wachfeuer-Brüche und die **Pausen-Strafe**.
- **Pausen-Strafe** = XP-Verlust über die fehlenden Trainings hinaus. Der Simulator rechnet jeden Spieler einmal mit und einmal ohne Ausfallwochen. Wer 10 % weniger trainiert und 10 % weniger XP hat, hat 0 % Strafe.
- **Regler** für alle offenen Zahlen. Rote Werte weichen vom Vorschlag ab. Der Knopf „Kurve 250 + 35“ zeigt zum Vergleich den abgelehnten ersten Vorschlag. Die Einstellungen bleiben im Browser gespeichert.

## 2. Entschieden vom Nutzer (04.12., per Auswahl)

| # | Frage | Entscheidung |
|---|---|---|
| 1 | Level-Kurve | **Plan unverändert: 50 + 25 × (n − 1).** Freibauer kommt nach dem ersten Training, Knappe in Woche 2. Die Ziele aus dem Auftrag (1–2 bzw. 4–8 Wochen) gelten damit nicht mehr. Abgelehnt: 250 + 35 × (n − 1). |
| 3 | Silbertruhe | **Feste Chance von 25 %** statt „Monster ohne Schaden besiegt“ (ändert die Tabelle in 9.7). Schatzfelder geben weiter Silber. |
| 4 | Mönch mit zwei Muskelgruppen | **Arme und Rumpf werden getrennt.** Der Mönch bleibt Rumpf mit seinen 4 Ästen (L-Sit → V-Sit, Dragon Flag, Human Flag, Back Lever). Arme bekommen eine **neue sechste Klasse: Bogenschütze**. Der Mönch-Faktor entfällt. |
| 5 | Paladin beim 4-Tage-Split | **So lassen.** Der Split bestimmt, welche Klasse vorn liegt. Ausgleich bleibt + 20 %. |
| 6 | Pause-Modus | **Die App bietet ihn nach 3 Tagen ohne Training von selbst an**, mit Bestätigung. |
| 7 | Preise der Schatzkammer | **300 / 1 000 / 3 000 Gold** (klein / mittel / groß). |
| 10 | Talentpunkte stauen sich | **Gewollt.** Punkte warten auf Siegel. |
| B1 | Rolle des Bogenschützen | **Erstschlag:** schießt zu Beginn jedes Kampfs, bevor die erste Runde läuft, und macht Fernschaden. |
| B2 | Äste des Bogenschützen | **Drei neue Leitern:** Trizeps-Extension an der Stange → Tiger-Bend-Liegestütz; Ring-Curl → einarmiger Curl an der Stange; Hängen → einarmig hängen. Zuhause und im Park machbar. |
| B3 | Titel | **Bogenschütze → Scharfschütze → Meisterschütze → Falkenauge** |
| B4 | Ritual | **„Spannung“:** letzter Arm-Satz der Einheit bis RIR 0–1 (passt zur Isolations-Regel in Abschnitt 4). Gehalten = + 10 % Klassen-XP wie bei den anderen Ritualen. |
| B5 | Spezialattacken (10.12.) | **Eine je Ast:** Trizeps → **Durchschlagspfeil** (ignoriert Rüstung) · Bizeps → **Doppelpfeil** (trifft zweimal) · Griff → **Bannpfeil** (das Monster setzt eine Runde aus). Abgelehnt: alle verstärken den Erstschlag; Element-Pfeile (zu nah am Magier). |
| B6 | Stufen der drei Leitern (10.12.) | **Je 5 Stufen** wie die anderen kurzen Äste. Zielzeiten und Bereiche legt die Bau-Session fest. In Kauf genommen: Der Trizeps-Ast ist beim Normalen nach etwa einem Jahr gemeistert. |
| B7 | Wurzel-Skill fürs Klassentor (10.12.) | **10 saubere Ring-Curls.** Wie Wurzeln allgemein gemessen werden, klärt `uebergaben/skilltree-klassen.md` S3. |
| B8 | Item-Set (10.12.) | **4 Titel-Sets wie bei den anderen Klassen** (24 Titel-Sets + 5 Sonderklassen-Sets ≈ 232 Teile, mit F3). |
| F1 | König (10.12.) | **Alle sechs Klassen mit Titel 4.** Abgelehnt: fünf von sechs reichen. |
| F2 | Netzdiagramm (10.12.) | **Sechs Achsen**, eine je Klasse, Arme und Rumpf getrennt. |
| F3 | Sonderklasse mit Bogenschütze (10.12.) | **Archer-Klimmzug als Brücke Assassine + Bogenschütze.** Damit 5 Sonderklassen-Sets. Die übrigen Paare klärt `uebergaben/skilltree-klassen.md` S1. Abgelehnt: noch keine Sonderklasse. |
| K1 | Kartenlänge (10.12.) | **Karten 20 % kürzer** (Kampffaktor 0,8), weil Läufe keine Kampfrunden mehr sind. Abgelehnt: Karten länger lassen. |
| K2 | Monsterstärke im Kampfmodell S7 (10.12.) | **Angriff 20 im Dorf, + 6 je Region, Endboss × 2, Ruhetag × 50 %. Deckung = halber Angriff, Heilung 15 % je Training.** Abgelehnt: Skilltree-Startwerte (Monster immer 20, ab Woche 12 harmlos); stärkere Monster mit fester Deckung 10 (Endboss besiegt auch Fleißige). |

Frage 2 (Knappe als Ersatz für die „Klassenwahl“) hat sich mit Entscheidung 1 erledigt. Die Fragen 8 und 9 sind Aufgaben für später, keine Entscheidungen (Abschnitt 7).

## 3. Formeln

**Spielerlevel**
- Grund-XP je Training = `grundXP × (1 + min(Grenze, Wachfeuer + Fleiß))`
- Level n → n + 1 braucht `lvA + lvB × (n − 1)` XP.

**Klassen-XP je Übung**
- `Grundwert(Art) × (1 + Stufenbonus × (Leiterstufe − 1)) × Qualität × (1 + min(Grenze, Wachfeuer + Ritual + Ausgleich))`
- Stufenbonus nur bei Skills mit Leiter.
- Qualität = `0,5 × verfehlt + 1,0 × erreicht + 1,2 × übertroffen + 1,5 × Rekord`, mal `1 + 0,1 × Anteil Ziel-RIR` (Abschnitt 9.2). Ergibt: schwach 0,90 · mittel 1,06 · stark 1,19.
- Die XP verteilen sich nach dem XP-Profil der Übung auf die sechs Klassen. Der Trizeps-Anteil (Dips, HSPU) und der Bizeps-Anteil (Klimmzüge) gehen jetzt an den Bogenschützen, der Rumpf-Anteil (Planche) an den Mönch. Ein Lauf gibt `xpLauf × Qualität` an den Paladin.
- Leiter-Level-up: + 50 % auf die Übung.
- Klassenlevel n → n + 1 braucht `klA + klB × (n − 1)` XP. Talentpunkte = Klassenlevel − 1.

**Prüfungen (Leiter-Level-ups)**
- Stufe k → k + 1 nach `pruefStart × pruefWachstum^(k − Startstufe)` Einheiten, in denen die Leiter trainiert wurde. Das Tempo hängt von der Qualität ab: schwach × 0,8, mittel × 1,0, stark × 1,2.
- Siegel bricht bei Leiterstufe ≥ `aufrunden(p × Stufenzahl)` für p = 25 / 50 / 75 / 100 % (Abschnitt 9.4). Titel = Zahl der Siegel im weitesten Ast.

**Karte, Kampf, Beute**
- Kämpfe ab Freibauer. Kampf = `Einheiten pro Kampf × Kampffaktor` Krafteinheiten (Läufe zählen seit 10.12. nicht mehr), Karte = Kämpfe × Einheiten (Tabelle 9.5: Dorf 20, Wald 20, Gebirge 21, Sümpfe 24, Drachenburg 22,5 Einheiten; mit Kampffaktor 0,8 also 16 / 16 / 16,8 / 19,2 / 18 Krafteinheiten).
- Je Monster: `truheJeMonster` Truhen. Davon sind Elite-Anteil Goldtruhen, vom Rest `silberChance` Silber- und die übrigen Holztruhen.
- Endboss: 1 legendäre Truhe plus `schatzJeKarte` Silbertruhen (Schatzfelder).
- Gold = Truhengold + Handelswaren je Monster, mal `1 + Regionszuschlag × Regionsnummer`.
- **Lebenspunkte und Monsterschaden (Kampfmodell S7, gerechnet 10.12.):** Das Monster greift jeden Tag an, Tag für Tag gerechnet.
  - Angriff = `monsterStart + monsterRegion × Regionsnummer`, beim Endboss (letzte 15 % der Karte) × `bossFaktor`, an geplanten Ruhetagen × 50 %.
  - Schaden = Angriff − Rüstung − (nach einem Training) Deckung, nie unter 0. Rüstung = `2 + Paladin-Klassenlevel / 3`. Deckung = `deckung + deckungAnteil × Angriff`.
  - Ein Training (Einheit oder Lauf) heilt `heilung` % und gibt Deckung für den Angriff desselben Abends. Ein verpasster Trainingstag: voller Angriff ohne Deckung.
  - Lebenspunkte = `(100 + 10 × Spielerlevel) × (1 + 2 % × Paladin-Klassenlevel)`. Bei 0: Niederlage wie bisher (Kartenanfang, XP im aktuellen Level weg).
  - Pause-Modus: keine Angriffe.

**Wachfeuer**
- Eine Woche zählt ab `aufrunden(2/3 × geplant)` Trainings. + 5 % je Woche in Folge, höchstens + 25 %. 1 Joker je Kalendermonat (seit 10.12.). Bruch: auf null (Plan) oder wahlweise halbieren.

## 4. Startwerte und Begründung

| Zahl | Wert | Plan 03.12. | Begründung |
|---|---|---|---|
| Grund-XP pro Training | **50** | 50 | Plan |
| Level-Kurve | **50 + 25 × (n − 1)** | gleich | entschieden 04.12. |
| Skill / Grundübung / Isolation | **15 / 11 / 7 XP** | offen | Skills sind schwerer und frisch trainiert, Isolation am leichtesten. Ergibt bei 5 + 1 etwa 125 Klassen-XP pro Klasse und Woche, nah an den 120 aus 9.2. |
| Lauf | **25 XP** an den Paladin | offen | etwa zwei Grundübungen |
| Zuschlag je Leiterstufe (Skills) | **+ 5 %** | „schwerere Stufe → mehr XP“ | spürbar, aber Einsteiger und Fortgeschrittene bleiben nah beieinander. Der Plan misst gegen das eigene Tagesziel. |
| Bonus schwächste Klasse | **+ 20 %** | Höhe offen | zieht die schwächste Klasse sichtbar nach, ohne das Training zu verbiegen |
| Klassenkurve | **100 + 50 × (n − 1)** | gleich | Der Fleißige hat nach 52 Wochen Klassenlevel 12–16, also etwa 14 Punkte pro Klasse wie in 9.4. |
| Prüfungsabstand | **6 Einheiten** bis zur ersten Stufe, jede weitere **× 1,4** | offen | ANNAHME über den Trainingsfortschritt, keine Spielregel. Push-Skills kommen 2 × pro Woche dran, also nach etwa 3 Wochen die erste Prüfung. Danach wird jede Stufe länger. Der Fleißige meistert in einem Jahr 1–2 Leitern, der Normale keine. |
| Endboss | wenn die Karte durch ist (etwa alle 4–5 Wochen) | kein Maximaltest (T11, 10.12.) | passt zu „etwa 4 Wochen pro Karte“. Drachenburg-Boss: Fleißig Woche 19, Normal Woche 26 (Plan: etwa 5 Monate) |
| Kampffaktor (Kartenlänge) | **× 0,8** | 1 | entschieden 10.12.: Läufe sind keine Kampfrunden mehr (W5). Ohne Kürzung käme der Drachenburg-Boss beim Normalen erst in Woche 34, mit rund 30 % weniger Gold und Truhen. |
| Kampf (S7) | **Angriff 20 im Dorf, + 6 je Region, Endboss × 2 · Deckung = halber Angriff · Heilung 15 %** (entschieden 10.12., K2) | Skilltree-Startwerte: Angriff 20 fest, Deckung 10, Heilung 10 % | Mit den Skilltree-Startwerten wird der Kampf ab etwa Woche 12 harmlos (ohne Training erst nach 3+ Wochen besiegt). Mit fester Deckung 10 und stärkeren Monstern besiegt der Endboss auch Spieler, die voll trainieren. Der Vorschlag trifft alle drei S7-Ziele, siehe Abschnitt 5. |
| Truhen je Monster | **1** | 1 | Plan 9.7 |
| Elite-Anteil | **15 %** | offen | etwa 1–2 Elite-Felder pro Karte |
| Silber-Chance | **25 %** | „ohne Schaden“ | entschieden 04.12. |
| Schatzfelder | **2 je Karte** | offen | eine Belohnung ohne Kampf in der Mitte und vor dem Boss |
| Gold Holz / Silber / Gold / Legendär | **10 / 25 / 60 / 150** | offen | jede Stufe etwa × 2,5 |
| Handelswaren je Monster | **5 Gold** | offen | kleines Grundeinkommen auch bei Holztruhen |
| Regionszuschlag | **+ 25 %** je Region | offen | spätere Kämpfe dauern länger, die Beute wächst mit |
| Schatzkammer klein / mittel / groß | **300 / 1 000 / 3 000 Gold** | offen | entschieden 04.12. Beim Normalen etwa alle 2 Wochen / alle 7 Wochen / alle 5 Monate. |

## 5. Ergebnis mit diesen Werten

Neu gerechnet am 10.12. mit: Bogenschützen-Leitern je 5 Stufen, 1 Joker je Kalendermonat, Läufe keine Kampfrunden, Kampffaktor 0,8. Lebenspunkte und Monsterschaden nach dem Kampfmodell S7 nach K2.

| | Fleißig | Normal | Mit Pausen |
|---|---|---|---|
| Training pro Woche | 5 Kraft + 1 Lauf | 4 Kraft + 1 Lauf | 4 Kraft + 1 Lauf |
| Verpasst pro Woche · Qualität · Rituale | 0 · stark · ja | 0,5 · mittel · ja | 1 · mittel · nein |
| Ausfallwochen (Pause-Modus an) | keine | 27–28 | 10–12, 22, 36–37, 52–54 |
| Freibauer / Knappe / Waffenträger | Wo 1 / 2 / 5 | Wo 1 / 2 / 6 | Wo 1 / 2 / 7 |
| Spielerlevel Wo 12 / 26 / 52 / 60 | 18 / 27 / 39 / 42 | 15 / 23 / 33 / 36 | 12 / 20 / 29 / 31 |
| Klassenlevel nach 52 Wo (Ritter, Assassine, Magier, Mönch, Paladin, Bogenschütze) | 12, 14, 14, 16, 16, 12 | 8, 10, 8, 11, 15, 7 | 7, 9, 7, 9, 13, 6 |
| Erster Titel | Wo 3 | Wo 7 | Wo 8 |
| Bogenschütze nach 60 Wo | L13, Falkenauge (4 Siegel) | L9, Falkenauge | L8, Meisterschütze |
| Charaktername nach 60 Wo | Erleuchteter | Erleuchteter | Meister des Gleichgewichts |
| Leiter-Prüfungen | 30 | 24 | 18 |
| Endbosse (Drachenburg in Woche) | 16 (19) | 11 (26) | 8 (34) |
| Talentpunkte (davon im Hauptast setzbar) | 84 (58) | 59 (43) | 50 (36) |
| Gold gesamt / pro Woche | 14 700 / 244 | 7 900 / 132 | 5 000 / 84 |
| Truhen Holz / Silber / Gold / Legendär | 50 / 49 / 12 / 16 | 36 / 34 / 8 / 11 | 29 / 26 / 7 / 8 |
| Pausen-Strafe mit Pause-Modus | – | 0,0 % | 0,2 % |
| Pausen-Strafe ohne Pause-Modus | – | 3,3 % (1 Niederlage, Joker fängt den Wachfeuer-Bruch ab) | 6,6 % (3 Niederlagen, 4 × Wachfeuer aus) |
| Niederlagen mit Pause-Modus · tiefster Stand Lebenspunkte | 0 · 74 % | 0 · 63 % | 0 · 61 % |

**Kampf (S7) beim normalen Spieler (4 Kraft + 1 Lauf), entschieden K2:**

| Woche, Region | Volle Woche (ab 50 %) | 1 Training verpasst | Ganz ohne Training besiegt nach | Endboss ohne Training |
|---|---|---|---|---|
| 2, Dorf | + 42 % | + 21 % | 12 Tagen | 6 Tagen |
| 12, Gebirge | + 46 % | + 26 % | 13 Tagen | 6 Tagen |
| 30, nach der Drachenburg | + 42 % | + 21 % | 12 Tagen | 6 Tagen |

Mit 2 Krafttagen + 1 Lauf ist die volle Woche + 7 bis + 19 %, ein verpasstes Training kostet 1–15 %. Die Ziele aus S7 (volle Woche ohne Verlust, ohne Training nach etwa 1,5 Wochen besiegt, Endboss doppelt so schnell) sind damit erfüllt.

**Pausen:** Mit Pause-Modus kostet eine Pause nur die ausgefallenen Trainings, sonst nichts. Ohne Pause-Modus kostet ein Ausfallblock von 1–3 Wochen eine Niederlage (nach etwa 12 Tagen), also den Fortschritt im aktuellen Level. Dazu erlischt ab der zweiten Woche das Wachfeuer. Beim Spieler mit Pausen sind das 6,6 % (mit dem alten 17 %-Modell 12 %). Genau diesen Fall soll das automatische Angebot nach 3 Tagen (Entscheidung 6) abfangen.

**Bogenschütze:** Er bekommt etwa so viel XP wie der Ritter. Seine Trizeps-Leiter ist mit 5 Stufen kurz und wird an jedem Push-Tag trainiert, deshalb kommen seine Siegel schnell (Fleißig und Normal nach 60 Wochen gemeistert). Sobald die Leiter feststeht, lohnt ein zweiter Blick.

## 6. Annahmen (nicht im Plan geregelt)

1. Gerechnet wird mit Erwartungswerten: Verpasste Trainings und Qualität sind Mittelwerte pro Woche, kein Zufall.
2. **Ein Hauptast je Klasse:** Ritter Einarmiger Liegestütz (5 Stufen), Assassine Muscle-up (7, mit „mit Schwung“), Magier HSPU (9), Mönch L-Sit → V-Sit (5), Paladin Pistol (7, mit „Ferse erhöht“ und „negativ“), Bogenschütze Trizeps-Extension → Tiger Bend (ANNAHME: 5 Stufen, im Push-Tag als Isolation). „Setzbar“ zählt nur die Ränge dieses Asts (3 / 6 / 9 / 10 je Siegel). Weitere Äste würden mehr Punkte setzbar machen.
3. Übungen und XP-Profile je Tag nach Abschnitt 4 und 9.2, vereinfacht auf 7–8 Übungen je Einheit (2 Skills, 2–3 Grundübungen, 2–3 Isolation). Bei 4 Tagen gilt A–D, bei 2–3 Tagen Ganzkörper.
4. Alle Boni zählen zur + 50 %-Grenze, auch der Bonus für die schwächste Klasse. Wachfeuer wirkt auf Spieler- und Klassen-XP. Items geben keine XP-Boni.
5. Fleiß ist das erste Bauern-Talent (ab Level 2 + 5 % Spieler-XP).
6. Das Ritual gehört zur Klasse mit den meisten Siegeln (bei Gleichstand die mit mehr Klassen-XP). Es gilt ab dem ersten Titel.
7. Das Klassentor gilt mit Knappe als offen; die Wurzel ist schon in der Einstufung geschafft.
8. Startstufe aller Leitern nach der Einstufung: 1 (Bauer = Einsteiger). Per Regler auf 2–3 stellbar.
9. ~~Ein Lauf zählt auch als Kampfrunde.~~ Entschieden 10.12. (W5, `PROJEKTPLAN.md` 9.5): Ein Lauf ist keine Kampfrunde. Er heilt 30 % und gibt Mana und XP, die Kampflänge zählt nur Krafteinheiten.
10. Der Endboss kommt, wenn die Kämpfe der Karte geschafft sind, nicht an einem festen Kalendertag. Bestätigt 10.12. (T11): kein Maximaltest.
11. Entschieden 10.12. (Z4): 1 Joker je Kalendermonat, nicht ansparbar. Joker-Amulette (Items) lassen sich aufheben, sind im Simulator aber nicht abgebildet.
12. Die geplanten Tage sind gleichmäßig über die Woche verteilt. Verpasste Trainings sind ein Erwartungswert: An jedem Trainingstag gilt der Anteil „gemacht“ = Trainings / Plan. Konter, Talente und Items sind noch nicht eingerechnet.
13. „Pause-Modus aus“ im Simulator steht für: Das Angebot nach 3 Tagen wurde abgelehnt.

## 7. Noch offen

**Zu entscheiden:** Alle Bogenschützen-Fragen sind am 10.12. entschieden (B5–B8, F1–F3, K1 in Abschnitt 2). Nichts mehr offen. 9.5 in `PROJEKTPLAN.md` ist am 10.12. nach K2 neu gefasst.

**Aufgaben für später**
- Prüfungsabstände echt messen: Das Tempo der Leiter-Prüfungen ist geschätzt. Nach der Testwoche von Phase 1 lässt es sich aus echten Daten bestimmen, dann den Regler „Einheiten bis zur 1. Prüfung“ anpassen.
- Gym-Rekordziele (6–10 Wochen je Ziel) sind noch nicht im Simulator. Sie bräuchten ein eigenes Modell für Gewichtssteigerung.
- Übernahme in `PROJEKTPLAN.md`: 9.2 (XP-Grundwerte, sechste Klasse), 9.3 (Freibauer/Knappe bleiben, Ziele angepasst), 9.4 (Bogenschütze mit Rolle, Ästen, Titeln; Ritual in 9.8), 9.5 (Pause-Modus nach 3 Tagen anbieten; Kartenlänge × 0,8 seit 10.12.: Einheiten pro Kampf Dorf 1,6 · Wald 2 · Gebirge 2,4 · Sümpfe 3,2 · Drachenburg 3,6), 9.7 (Silber 25 %, Goldwerte), 9.8 (Schatzkammer-Preise). Seit 10.12. zusätzlich: 9.4 Spezialattacken, Leitern je 5 Stufen, Wurzel 10 Ring-Curls, König mit allen sechs Klassen, Netzdiagramm mit sechs Achsen, Sonderklasse Archer-Klimmzug; 9.7 Bogenschützen-Sets; Abschnitt 5 die drei neuen Leitern.
