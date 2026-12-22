# Konsistenz-Prüfung der Ritterreise-Planung

Stand 04.12.2026, 04:40. Prüfung aus der Session „Konsistenz“. Nur diese Datei ist neu, sonst wurde nichts geändert und nichts committet.

## Geprüfter Stand

| Datei | SHA-1 (Anfang) | geändert |
|---|---|---|
| `PROJEKTPLAN.md` | `8d1da19` | 04.12. 00:23 |
| `ABLAUF.md` | `4bf586e` | 04.12. 00:02 |
| `entwuerfe/mockups-training.md` (mit Teil „Spiel“) | `86b29e8` | 04.12. 00:35 |
| `entwuerfe/pixel-staende.md` (mit „Ausrüstung als Ebenen“) | `a6df944`, Nachprüfung `703fffa` | 04.12. 00:33 / 04:37 |
| `entwuerfe/spielzahlen.md` | `6e3a630` | 04.12. 00:08 |
| `entwuerfe/spielzahlen-simulator.html` (Startwerte, Split-Zuordnung) | `5c8f9a2` | 04.12. 00:06 |
| `entwuerfe/technik-links.md` (nur: kommt jede Übung im Katalog vor?) | `8aee28a`, Nachprüfung `27c9a13` (zweite Runde) | 04.12. 00:26 / 04:37 |
| `entwuerfe/auswertung-vorlage.md` (nicht im Auftrag, erst während der Prüfung entstanden; nur auf Widersprüche überflogen) | `9f29ec1` | 04.12. 00:38 |

Zeilenangaben beziehen sich auf diese Stände. „Z.“ = Zeile. Durch die eingearbeiteten Redaktionssachen haben sich die Zeilen in `PROJEKTPLAN.md` und `ABLAUF.md` danach verschoben.

Pixel-Stände und Technik-Links wurden um 04:37 nur daraufhin nachgeprüft, ob P1, P2, W2 und K1–K3 noch stimmen. Das ist der Fall, die Zeilen in K1–K3 folgen dem neuen Stand.

**Zweiter Durchgang (04.12., 17:45):**
- Geprüft sind nun auch:
  - `entwuerfe/datenmodell-training.md` (`5d9fb68`, 04:35)
  - `entwuerfe/auswertung-vorlage.md` (`6882fdd`, 04:35)
  - `entwuerfe/spielzahlen.md` (`ead84a6`, 07:38, mit den Entscheidungen vom 04.12. und dem Bogenschützen)
  - `entwuerfe/pixel-staende.md` (`7c58e08`, 07:42, mit Monster-Auswahl)
- Die neuen Funde stehen in Abschnitt 10 (N1–N10).
- 16 der 17 Redaktionssachen sind in `PROJEKTPLAN.md` und `ABLAUF.md` eingearbeitet (✅). Offen ist nur K1: Dafür müssen neue Links gesucht werden, das macht die Technik-Links-Session.
- Z1, Z3 und Z5 hat der Nutzer am 04.12. im Spielzahlen-Entwurf entschieden, Z2 zum Teil.
- In allen Planungsdateien steht statt des Vornamens jetzt „der Nutzer“ (öffentliches Repo).

## Ergebnis

- **17 Redaktionssachen** aus dem ersten Durchgang, davon 16 erledigt (✅), offen K1. Dazu **7 neue Redaktionssachen** (Abschnitt 10).
- **31 echte Entscheidungen** aus dem ersten Durchgang, davon 3 inzwischen entschieden (Z1, Z3, Z5), bleiben 28. Dazu **3 neue Entscheidungen** (N1, N5, N10). Jede steht mit 2–4 Optionen da, die Empfehlung zuerst. So lässt sie sich direkt zum Anklicken vorlegen (AskUserQuestion).
- Spalte **Wann**: *vor Phase 2* = betrifft Training, Einrichtung oder Auswertung · *vor Phase 3* = betrifft nur das Spiel.
- Einige Entscheidungen stehen schon als Frage in einem Entwurf. Das ist dabei vermerkt, damit niemand sie doppelt stellt.

### Übersicht

| # | Bereich | Thema | Art | Wann |
|---|---|---|---|---|
| T1 | Trainingsplan | Rotation oder feste Wochentage | Entscheidung | vor Phase 2 |
| T2 | Trainingsplan | Veralteter ⚠️-Hinweis 4 + 2 in Abschnitt 4 | Redaktion ✅ | – |
| T3 | Trainingsplan | „Trainingstage“ meint Krafttage | Redaktion ✅ | – |
| T4 | Trainingsplan | Split-Vorlagen außer A–D fehlen | Entscheidung | vor Phase 2 |
| T5 | Trainingsplan | 7 Ast-Leitern haben keinen Platz im Plan | Entscheidung | vor Phase 2 |
| T6 | Trainingsplan | „1–2 Übungen je Gruppe“ gegen Vorauswahl, Beine nur 1 Termin | Entscheidung | vor Phase 2 |
| T7 | Trainingsplan | Leiter „Liegestütz“ doppelt mit Ast-Leitern | Entscheidung | vor Phase 2 |
| T8 | Trainingsplan | Ergänzte Leiterstufen nicht eingereiht | Entscheidung | vor Phase 2 |
| T9 | Trainingsplan | Wand-Handstand 45 s oder 60 s | Entscheidung | vor Phase 2 |
| T10 | Trainingsplan | Level-up-Regel für neue dynamische Leitern | Entscheidung | vor Phase 2 |
| T11 | Trainingsplan | „Monatlicher Maximaltest“ nirgends definiert | Entscheidung | vor Phase 3 |
| T12 | Trainingsplan | Muscle-up-Voraussetzung „8 Dips“ uneinheitlich | Redaktion ✅ | – |
| T13 | Trainingsplan | Phasentabelle: „Deload“, neue Funktionen fehlen | Redaktion ✅ | – |
| S1 | Skilltree | Sonderklassen Human Flag und Back Lever passen nicht zu den Ästen | Entscheidung | vor Phase 3 |
| S2 | Skilltree | Querverbindung Human Flag ist keine | Redaktion ✅ | – |
| S3 | Skilltree | Wurzeln: wie und wann gemessen | Entscheidung | vor Phase 3 |
| S4 | Skilltree | Gym-Rekorde in Abschnitt 3 veraltet | Redaktion ✅ | – |
| S5 | Skilltree | Skillpunkte: „pro Klassenlevel“ heißt Level − 1 | Redaktion ✅ | – |
| S6 | Skilltree | Klassen-XP schon vor dem Knappen? | Entscheidung | vor Phase 3 |
| S7 | Skilltree | Abwehr und Konter, obwohl Monster nur bei Ausfall angreifen | Entscheidung | vor Phase 3 |
| S8 | Skilltree | Charaktername bei Gleichstand | Entscheidung | vor Phase 3 |
| S9 | Skilltree | Assassinen-Ritual ändert das Tempo | Entscheidung | vor Phase 3 |
| S10 | Skilltree | Spezialattacken-Texte in ABLAUF veraltet | Redaktion ✅ | – |
| Z1 | Spielzahlen | Level-Kurve und Stände-Tempo | ~~Entscheidung~~ entschieden 04.12.: Kurve bleibt | vor Phase 3 |
| Z2 | Spielzahlen | XP-Boni: Grenze, Wachfeuer worauf (Ausgleich + 20 % entschieden) | Entscheidung | vor Phase 3 |
| Z3 | Spielzahlen | Klassen-Balance Mönch und Paladin | ~~Entscheidung~~ entschieden 04.12.: Bogenschütze, Paladin so lassen | vor Phase 3 |
| Z4 | Spielzahlen | Joker: Monat oder 4 Wochen, ansparbar? | Entscheidung | vor Phase 3 |
| Z5 | Spielzahlen | Silbertruhe „ohne Schaden“ | ~~Entscheidung~~ entschieden 04.12.: Silber 25 % | vor Phase 3 |
| W1 | Spielwelt | Neue Regionen nur halb eingetragen | Redaktion ✅ | – |
| W2 | Spielwelt | Prolog-Truhe und Mistgabel | Entscheidung | vor Phase 3 |
| W3 | Spielwelt | Set-Teile vor dem Waffenträger | Entscheidung | vor Phase 3 |
| W4 | Spielwelt | Nachholen, wenn der nächste Tag auch Trainingstag ist | Entscheidung | vor Phase 3 |
| W5 | Spielwelt | Ist ein Lauf eine Kampfrunde? | Entscheidung | vor Phase 3 |
| A1 | Auswertung | Was zeigt die App bei „Spiel aus“? Pause-Modus in welcher Phase? | Entscheidung | vor Phase 2 |
| A2 | Auswertung | Gleiche Rekord-Definition für Statistik und Spiel? | Entscheidung ✅ | vor Phase 2 |
| D1 | Design | Tab-Leiste steht nicht im Plan | Redaktion ✅ | – |
| D2 | Design | Reihenfolge der Einrichtung | Entscheidung | vor Phase 2 |
| D3 | Design | „Gym einrichten“: was und wann | Entscheidung | vor Phase 2 |
| D4 | Design | Gym-Geräteliste deckt den Katalog nicht | Redaktion ✅ | – |
| P1 | Pixel-Art | Stände führen „zum Ritter“, Prolog „zum Prinzen“ | Entscheidung | vor Phase 3 |
| P2 | Pixel-Art | „Kleidung = Ausrüstung“ fehlt im Plan | Redaktion ✅ | – |
| P3 | Pixel-Art | Pixel-Aufwand ohne Stand-Teile und neue Regionen | Redaktion ✅ | – |
| K1 | Technik | Technik-Links hinken den Leitern vom 04.12. hinterher | Redaktion | – |
| K2 | Technik | 4 Übungen mit Link stehen nur im Code, nicht im Katalog | Entscheidung | vor Phase 2 |
| K3 | Technik | ⓘ ohne geprüften Link | Entscheidung | vor Phase 2 |
| U1 | Übergreifend | Abschnitt 13 veraltet | Redaktion ✅ | – |
| U2 | Übergreifend | ABLAUF.md: veraltete Zeichen und Begriffe | Redaktion ✅ | – |
| U3 | Übergreifend | Abschnitt 4: Wochenziel „4 Einheiten“ veraltet | Redaktion ✅ | – |

---

## 1. Trainingsplan

### T1 · Rotation oder feste Wochentage — Entscheidung (vor Phase 2) · ✔ entschieden 10.12.: Rotation, Wochentage nur fürs Spiel
- **Fundstellen:** PROJEKTPLAN §4 Z.173 („Rotation statt fester Wochentage … A → B → C → D. Wochenziel: 4 Einheiten“) · §4 Z.198 (Wochentage festlegen, 03.12. spät) · §9.5 Z.631–633 · ABLAUF Z.42 · Mockup Bildschirm 1 (Wochenleiste Mo–So).
- **Widerspruch:** Z.173 schließt feste Tage aus, Z.198 legt sie fest. Unklar ist, was „Heute“ zeigt, wenn ein Training ausfällt. Z.173 nennt außerdem noch A–D und das Wochenziel 4. Das ist auf jeden Fall veraltet (Standard 5 + 1).
- **Optionen:**
  1. **Rotation für die Reihenfolge, Wochentage nur fürs Spiel (Empfohlen).** „Heute“ zeigt immer die nächste offene Einheit. Fällt Montag aus, kommt Push am Dienstag. *Grund:* Keine Einheit und keine Muskelgruppe geht verloren. Das passt zu „Nachholen erlaubt“ (E11).
  2. **Feste Zuordnung Wochentag → Einheit.** Dienstag ist immer Pull. *Grund:* gut planbar. Eine ausgefallene Einheit fällt aber für diese Woche weg.
- *Zweiter Durchgang:* Das Datenmodell geht von Option 1 aus (`datenmodell-training.md` Annahme A9, Abschnitt 2.3).

### T2 · Veralteter ⚠️-Hinweis in Abschnitt 4 — Redaktion ✅
- **Fundstellen:** §4 Z.218 („weicht von Abschnitt 1 ab (4 Kraft + 2 Läufe)“) gegen §1 Z.12 (schon 5 + 1, geändert 03.12. abends).
- **Was tun:** Den ersten Satz streichen. Stehen bleibt: „Phase 1 ist mit A–D gebaut, Push/Pull/Beine/Push/Pull kommt mit dem Plan-Anpassen dazu.“
- *Zum Laufen allgemein:* §1, §4 „Laufen“, ABLAUF Z.54, Mockups und Simulator sagen alle „1 geplanter Lauf“. Z.218 ist die einzige Stelle mit 2 Läufen.

### T3 · „Trainingstage pro Woche“ meint Krafttage — Redaktion ✅
- **Fundstellen:** §4 Z.197 („Trainingstage pro Woche (2–6)“) · Z.205 (Spalte „Tage“: „5 Kraft + 1 Lauf“) · Z.210 („6 Push/Pull/Beine × 2“) · Mockup Annahme 2 (Krafttage und Läufe getrennt) · Simulator („Krafteinheiten pro Woche“).
- **Widerspruch:** Wörtlich wäre 5 + 1 = 6 Trainingstage, Z.210 schlägt bei 6 aber PPL × 2 vor. Gemeint sind überall Krafttage.
- **Was tun:** In §4 Z.197 und Z.210 sowie ABLAUF Z.30 „Krafttage pro Woche (2–6)“ schreiben und „Läufe pro Woche“ als eigenen Wert nennen, wie im Mockup.

### T4 · Split-Vorlagen außer A–D fehlen — Entscheidung (vor Phase 2) · ✔ entschieden 10.12.: Option 1, Entwurf in `entwuerfe/split-vorlagen.md`, PPL vom Nutzer geprüft und übernommen
- **Fundstellen:** §3 Z.88 („Split-Vorlagen mit festen Plätzen je Muskelgruppe und Supersatz-Paaren (Abschnitt 4)“) · §3 Z.138 und Z.141–169 (Gym-Plätze nur für A–D) · §4 Z.201–215 (für PPL nur Beispiele) · Mockup Bildschirm 2 („Termin 1 · Push am Montag“).
- **Lücke:** Ausgearbeitet ist nur Ober-/Unterkörper A–D. Für den Standard PPL/PP + Lauf, für Ganzkörper, Skill-Tag und PPL × 2 fehlen die Plätze, die Supersatz-Paare und die Gym-Zuordnung. Die Einrichtung (Übungen nach Terminen verteilen) braucht sie aber.
- **Optionen:**
  1. **Eine Session entwirft alle 5 Vorlagen nach den Regeln aus §4, der Nutzer prüft nur PPL (Empfohlen).** *Grund:* Die Regeln stehen schon (Supersatz-Partner, Skills je Tag, 10–20 Sätze). Es fehlt nur die Ausarbeitung.
  2. **Jetzt nur PPL und A–D, die übrigen Splits später.** *Grund:* weniger Arbeit, der Nutzer trainiert PPL. Die anderen Splits sind in der Einrichtung dann gesperrt.
  3. **Keine festen Vorlagen, die App baut die Einheiten aus den Regeln.** *Grund:* flexibel. Dafür schwerer zu testen und weniger vorhersehbar.

### T5 · 7 Ast-Leitern haben keinen Platz im Plan — Entscheidung (vor Phase 2) · ✔ entschieden 10.12.: Option 1, alle Äste wählbar, höchstens 2 Skills pro Tag
- **Fundstellen:** §1 Z.11 (4 Hauptskills) · §3 Z.90 („Welche Skills trainiert werden, legen die Hauptskills … fest“) · §4 Z.214 (Skills je Tag) · §9.4 Z.549 · Mockup-Frage 6.
- **Lücke:** Im Training stehen HSPU, Planche, Muscle-up, L-Sit, Pistol/Nordic, Kompression, Dragon Flag und Hollow Hold. Dips, Pseudo-Planche, Pistol und Nordic sind normale Übungen. **Front Lever, Einarmiger Klimmzug, Einarmiger Liegestütz, Handstand frei, Human Flag, Back Lever und Shrimp Squat** haben weder einen Tag noch einen Platz. Ihre Äste können so nie wachsen.
- **Optionen:**
  1. **Hauptskills aus allen 16 Ästen wählbar, höchstens 2 Skills pro Tag (Empfohlen).** Ein gewählter Ast ersetzt einen Skill desselben Tag-Typs: Pull = Front Lever, Einarm-Klimmzug, Back Lever, Human Flag · Push = Handstand frei, Einarm-Liegestütz · Beine = Shrimp Squat. *Grund:* Alle Äste sind erreichbar, und die Einheiten werden nicht länger.
  2. **Nur die 4 Hauptskills plus die Leitern im Plan.** Weitere Äste kommen erst dazu, wenn ein Hauptskill gemeistert ist. *Grund:* Fokus. Mehrere Äste bleiben dafür lange zu.
  3. **Zusätzlicher Wahl-Skill (ca. 5 Min.) am Ende jeder Einheit.** *Grund:* mehr Äste gleichzeitig. Die Einheiten werden aber länger, und der Skill ist nicht mehr frisch.

### T6 · „1–2 Übungen je Gruppe“ gegen Vorauswahl, Beine nur 1 Termin — Entscheidung (vor Phase 2) · ✔ entschieden 10.12.: Pistol ist Skill (zählt zusätzlich als Quadrizeps), bei 1 Termin wochenweise abwechseln (PROJEKTPLAN §12)
- **Fundstellen:** §3 Z.89 (1–2 Übungen je Gruppe bzw. Untergruppe und Ort, „Termin 1 → Übung 1, Termin 2 → Übung 2“) · §3 Z.127 (zuhause Quadrizeps fett: Pistol-Leiter, Bulgarischer Split Squat, Sissy Squat = 3) · §3 Z.132 (Rumpf zuhause: 5 fett) · Mockup Bildschirm 2 und Annahme 6 (höchstens 2, die dritte gesperrt) · §4 Z.205 (PPL: Beine nur 1 × Kraft).
- **Widerspruch:** Die Vorauswahl hat mehr als 2 Übungen und wäre im Mockup gar nicht wählbar. Beim Standard-Split hat Beine nur einen Krafttermin, die Termin-Regel greift dort nicht.
- **Optionen:**
  1. **Skill-Leitern zählen nicht zur Grenze (Empfohlen).** Die Grenze 1–2 gilt für Hypertrophie-Übungen je Untergruppe. Bei nur einem Termin laufen beide gewählten Übungen an diesem Tag. *Grund:* Die Vorauswahl bleibt gültig, und das Beinvolumen reicht.
  2. **Grenze streng 2 je Gruppe, Vorauswahl kürzen.** *Grund:* einfach. Pistol-, L-Sit- oder Dragon-Flag-Leiter fallen dann aus der Vorauswahl.
  3. **Bei einem Termin nur Übung 1, Übung 2 wechselt wöchentlich.** *Grund:* kürzerer Beintag, aber weniger Beinvolumen.
- *Zweiter Durchgang:* Das Datenmodell nimmt Option 3 an (Annahme A6: wochenweise abwechselnd). Außerdem teilt es den Rumpf in „vorn“ und „seitlich“ (A1), damit die Vorauswahl unter die Grenze passt, und zählt Pistol als Skill-Platz (A2). Das kommt Option 1 nahe. Nach der Entscheidung das Datenmodell angleichen.

### T7 · Leiter „Liegestütz“ doppelt mit Ast-Leitern — Entscheidung (vor Phase 2) · ✔ entschieden 10.12.: Option 1, Leiter gestrichen
- **Fundstellen:** §5 Z.328–331 (Liegestütz: Defizit + Rucksack → Archer → Pseudo-Planche) · Z.341–347 (eigene Pseudo-Planche-Leiter, 04.12.) · Z.363 (Einarmiger Liegestütz beginnt mit Archer) · Technik-Links Z.71 und Z.114–120.
- **Widerspruch:** Archer und Pseudo-Planche stehen in je zwei Leitern. Unklar ist, wohin A1 nach Stufe 3 weitergeht und ob eine Stufe für beide Leitern zählt.
- **Optionen:**
  1. **Leiter „Liegestütz“ streichen (Empfohlen).** A1 bleibt Defizit + Rucksack ohne Leiter (erst Tempo, dann „oberes Ende erreicht“, §12 Z.801). Archer und Pseudo-Planche gibt es nur in den Ast-Leitern. *Grund:* keine doppelten Stufen, die Siegel sind eindeutig.
  2. **Leiter bleibt als Zubringer mit gemeinsamem Fortschritt:** Stufe 2 = Einarm-Stufe 1, Stufe 3 = Pseudo-Planche-Leiter. *Grund:* Fortschritt zählt für beide Leitern. Das ist schwer zu erklären und zu bauen.
  3. **Leiter bleibt, Stufen werden getrennt gezählt.** *Grund:* am einfachsten zu bauen. Dieselbe Übung hat dann zwei Stände.
- *Zweiter Durchgang:* Das Datenmodell sieht dasselbe Risiko (Abschnitt 1, Risiken) und schlägt vor, die alte Einzelübung `pseudo-planche` zu verstecken und `ladder:pseudoplanche` anzubieten. Die Vorauswahl dort nutzt aber noch `ladder:liegestuetz` (Abschnitt 1.3). Das passt zu Option 2 oder 3, nicht zu 1.

### T8 · Ergänzte Leiterstufen nicht eingereiht — Entscheidung (vor Phase 2) · ✔ entschieden 10.12.: Option 1, eingereiht wie Technik-Links
- **Fundstellen:** §5 Z.370 (Ergänzungen: Muscle-up „mit Schwung“, Pistol „Ferse erhöht“ und „negativ“, Dragon Flag „hängendes Knie-/Beinheben“ und „ein Bein“, Planche „ein Bein“ und „voll“) · nummerierte Listen Z.290–326 unverändert · §12 Z.785–787 (Zielzeiten nur für die alten Stufen) · Spielzahlen Annahme 2 Z.108 (Muscle-up 7, Pistol 7) · Technik-Links Z.55–56, 67–69, 95–98, 109–110.
- **Lücke:** Die Stufenzahl bestimmt die Siegel bei 25/50/75/100 %. Position und Zielzeiten der neuen Stufen fehlen.
- **Optionen:**
  1. **Reihenfolge wie in Technik-Links und Spielzahlen (Empfohlen):**
     - Muscle-up: 1–4 wie bisher, 5 mit Band, 6 mit Schwung, 7 strikt.
     - Pistol: Box, Gegengewicht, Festhalten, Ferse erhöht, negativ, frei, Rucksack.
     - Dragon Flag: Hollow, Beinheben liegend, hängendes Knie-/Beinheben (eine Stufe), Tuck negativ, ein Bein, negativ, voll.
     - Planche: Lean, Frog, Tuck, Adv. Tuck, ein Bein, Straddle, voll.
     - Neue Zielzeiten nach dem Muster aus §5 Z.360: Planche ein Bein 10 s, voll 5 s, Straddle bleibt 10 s.

     *Grund:* Zwei Entwürfe sind sich schon einig, nur eintragen.
  2. **Ergänzungen streichen, die Leitern bleiben wie nummeriert.** *Grund:* einfacher. Die Sprünge werden groß und die Siegel grob.
  3. **Der Nutzer legt die Reihenfolge selbst fest.** *Grund:* volle Kontrolle, kostet Zeit.

### T9 · Wand-Handstand 45 s oder 60 s — Entscheidung (vor Phase 2) · ✔ entschieden 10.12.: 60 s überall
- **Fundstellen:** §12 Z.784 (HSPU Stufe 4 „Wand-Handstand halten“ 45 s) gegen §3 Z.96 (Magier-Wurzel Wand-Handstand 60 s) und §5 Z.360/366 (Wand-Handstand 60 s, 04.12.).
- **Widerspruch:** Dieselbe Übung hat zwei Zielzeiten. Nebenbei: Die Magier-Wurzel ist zugleich Stufe 1 von „Handstand frei“. Ist das Tor offen, ist diese Stufe also schon geschafft.
- **Optionen:**
  1. **60 s überall (Empfohlen).** *Grund:* neuere Festlegung (04.12.), eine Übung mit einem Ziel.
  2. **45 s in der HSPU-Leiter, 60 s als Wurzel und in „Handstand frei“.** *Grund:* Die HSPU-Stufe ist eine Kraftvorstufe. Dafür hat die Übung zwei Ziele.

### T10 · Level-up-Regel für neue dynamische Leitern — Entscheidung (vor Phase 2) · ✔ entschieden 10.12.: Regel nach Platz
- **Fundstellen:** §6 Z.384–388 (nur HSPU und Muscle-up gelten als „Skill dynamisch“, 3 × 5) · §12 Z.799–800 (Skills RIR ≥ 2) · §5 Z.361 (Bereiche: Einarm-Liegestütz 3–8, Einarm-Klimmzug 3–6, Shrimp 5–10, Wall Walks 3–5) · §5 Z.349 · §4 Z.182 (Pause Skill 150 s).
- **Lücke:** Für die neuen Leitern fehlt die Zuordnung. Unklar ist RIR ≥ 2 oder ≥ 1, „3 × 5“ oder „oberes Bereichsende“ und welche Pause gilt.
- **Optionen:**
  1. **Regel nach Platz (Empfohlen).** Am Skill-Platz am Tagesanfang gelten Skill-Regeln (RIR ≥ 2, Level-up bei 3 Sätzen am oberen Ende, 150 s Pause), am Hypertrophie-Platz die normalen Regeln. *Grund:* eine einfache Regel, passt zu §4.
  2. **Alle Ast-Leitern nach Skill-Regeln (RIR ≥ 2, 3 × 5).** *Grund:* vorsichtig bei schweren Bewegungen. „3 × 5“ passt aber nicht zu Bereichen wie 3–6 oder 6–12.
  3. **Wörtlich wie Plan: nur HSPU und Muscle-up als Skill.** *Grund:* keine Änderung. Dann wird auch der einarmige Klimmzug bis RIR 1 trainiert.
- *Zweiter Durchgang:* Das Datenmodell führt Dragon Flag als Übungs-Leiter (Annahme A2), §4 Z.214 als Skill am Pull-Tag. Option 1 löst das über den Platz.

### T11 · „Monatlicher Maximaltest“ nirgends definiert — Entscheidung (vor Phase 3) · ✔ entschieden 10.12.: kein eigener Test
- **Fundstellen:** §9.5 Z.641 · §9.6 Z.646 · ABLAUF Z.65 und Z.183 · Spielzahlen Annahme 11 Z.117 (Endboss nach Kartenfortschritt, kein Kalendertag). In §4–§6 und §12 kommt kein Maximaltest vor.
- **Lücke:** Was wird getestet, wann und wie? Ändert der Test Stufen? Dazu gibt es zwei Zeitgeber: Kalender (monatlich) oder Karte geschafft.
- **Optionen:**
  1. **Kein eigener Test (Empfohlen).** Der Endboss kommt, wenn die Karte geschafft ist. Der Bosskampf ist eine normale Einheit, Rekorde zählen besonders. „Monatlicher Maximaltest“ in Plan und ABLAUF ersetzen. *Grund:* keine zusätzliche Ermüdung, passt zum Simulator.
  2. **Echter Maximaltest alle 4 Wochen** (je Hauptskill und Grundübung ein Testsatz wie beim Einstufungstest), der Endboss wartet darauf. *Grund:* misst den Fortschritt. Er kostet aber Erholung, und Kalender und Karte laufen auseinander.
  3. **Maximaltest nur für die Statistik, Endboss unabhängig davon.** *Grund:* trennt Training und Spiel. Dafür ein Termin mehr.

### T12 · Muscle-up-Voraussetzung „8 Dips“ uneinheitlich — Redaktion ✅
- **Fundstellen:** §3 Z.95 („braucht zusätzlich 8 Dips“) · §9.4 Z.535 („8 Dips (Ritter)“) gegen §3 Z.100 („8 Ring-Dips (Ritter, Dips ab Stufe 3)“) und §13 Z.875 (04.12.: „Dips ab Stufe 3 ‚Ring-Dips‘“).
- **Was tun:** Überall „8 Ring-Dips (Dips-Leiter Stufe 3)“ schreiben. Die neueste Fassung ist §3 Z.100 bzw. §13.

### T13 · Phasentabelle veraltet — Redaktion ✅
- **Fundstellen:** §10 Z.756 (Phase 2: „Deload-Logik“) gegen §6 Z.406 (kein geplanter Deload, 03.12. abends) · ABLAUF Z.200 („Deload“).
- **Was tun:**
  - „Deload-Logik“ durch „Erholungs-Hinweis mit ‚diese Woche leichter‘“ ersetzen.
  - Phase 2 um die neuen Trainingsfunktionen ergänzen: Übungskatalog mit Auswahl bei der Einrichtung, eigene Übungen, Wochentage festlegen, Push/Pull/Beine-Split (§3, §4, ABLAUF 1.3–1.4).
  - Wohin der Pause-Modus gehört, klärt A1.

---

## 2. Skilltree & Klassen

> **Entschieden am 10.12.** (Thread Skilltree & Klassen, Details in `PROJEKTPLAN.md` §13): S1 Option 1 · S3 Option 1 · S6 Option 1 · S7 neues Modell (täglicher Angriff, Rüstung blockt fest, Training gibt Deckung) · S8 Option 1 · S9 Option 1 · N5 Option 1.

### S1 · Sonderklassen Human Flag und Back Lever passen nicht zu den Ästen — Entscheidung (vor Phase 3)
- **Fundstellen:** §9.4 Z.585–592 · ABLAUF Z.94–99 · §3 Z.97 (Human Flag und Back Lever sind Mönch-Äste) · §3 Z.100 (Human Flag braucht Seitstütz, also Rumpf = Mönch).
- **Widerspruch:** Ein Brückenskill soll zwei Muskelgruppen verbinden.
  - Passt: Muscle-up (Assassinen-Ast plus Dips vom Ritter) und Planche (Magier-Ast plus Pseudo-Planche vom Ritter).
  - Human Flag ist ein Mönch-Ast, die Sonderklasse heißt aber Assassine + Magier, ganz ohne Mönch.
  - Back Lever ist ein Mönch-Ast, die Sonderklasse ist Ritter + Mönch, aber ohne Ritter-Voraussetzung.
  - Bei beiden ist offen, was „beide Skills in derselben Woche“ für die Kombi-Attacke heißt.
- **Optionen:**
  1. **Klassenpaare an die Äste anpassen (Empfohlen):** Human Flag = Mönch + Magier (Rumpf + Schultern), Back Lever = Mönch + Assassine (Rumpf + Rücken). Die Namen können bleiben. „Beide Skills“ heißt dann: der Brückenskill und ein Ast der zweiten Klasse. *Grund:* Jede Sonderklasse enthält die Klasse ihres Asts.
  2. **Querverbindungen ergänzen, damit die alten Paare stimmen:** Human Flag braucht zusätzlich einen Assassinen- und einen Magier-Wert, Back Lever einen Ritter-Wert. *Grund:* Namen und Paare bleiben. Dafür kommen neue Voraussetzungen ohne klaren Trainingsgrund.
  3. **Nur Muscle-up und Planche als Sonderklassen.** *Grund:* nur echte Brücken, 2 Sets weniger Pixel-Art. Dafür gibt es weniger Ziele.

### S2 · Querverbindung „Human Flag braucht Seitstütz 60 s“ ist keine — Redaktion ✅
- **Fundstellen:** §3 Z.100 und §9.4 Z.535 gegen §5 Z.367 (Seitstütz 60 s ist schon Stufe 1 der Human-Flag-Leiter, Seitstütz gehört zum Mönch).
- **Was tun:** In §3 Z.100 und §9.4 Z.535 streichen. Laut §9.4 zeigt der Baum Querverbindungen „als Linie zwischen den Klassen“, und hier liegt beides in derselben Klasse. Technik-Links Z.27 entsprechend kürzen.

### S3 · Wurzeln: wie und wann gemessen — Entscheidung (vor Phase 3)
- **Fundstellen:** §3 Z.94–98 · §9.4 Z.523 („Wer sie schon in der Einstufung schafft …“) · Katalog §3 Z.107–108 (normale Liegestütz gibt es nicht) · Paladin „tiefe Kniebeuge, Sprunggelenk beweglich“ ohne Messwert · Spielzahlen Annahme 8 · Mockup Spiel S2 („Fortschritt bis zum Tor“).
- **Lücke:** Es fehlt eine Übung, die „30 saubere Liegestütz“ erfasst. Das Paladin-Kriterium ist nicht messbar. Offen ist auch, wo der Fortschritt zum Tor herkommt.
- **Optionen:**
  1. **Eigener kurzer „Tor-Test“ je Klasse, ab Knappe, jederzeit wiederholbar (Empfohlen).** Er läuft wie der Einstufungstest. Paladin messbar machen, Vorschlag: tiefe Hocke 60 s und Knie-zur-Wand-Test ≥ 10 cm je Seite. *Grund:* messbar, ohne die Einheiten zu ändern.
  2. **Wurzel ist erreicht, sobald die erste Stufe eines Asts geschafft ist.** *Grund:* keine Tests nötig. Liegestütz- und Kniebeugen-Wurzel fallen damit weg.
  3. **Aus vorhandenen Übungen ablesen** (10 Klimmzüge in einem Satz, Hollow 30 s aus Einheit D, Wand-Handstand aus der HSPU-Leiter), nur Ritter und Paladin mit eigenem Test. *Grund:* wenig Zusatzaufwand, dafür gemischte Regeln.

### S4 · Gym-Rekorde in Abschnitt 3 veraltet — Redaktion ✅
- **Fundstellen:** §3 Z.101 (Mönch „Curls bzw. Kabel-Crunch“, Ritter nur Bankdrücken) gegen §9.4 Z.538–548 (03.12. spät: Kabel-Crunch → Dragon Flag, Dips an der Station → Ritter-Dips, „Curls geben nur Klassen-XP“).
- **Was tun:** §3 Z.101 auf die Tabelle in §9.4 verweisen und die Curls streichen.

### S5 · Skillpunkte: „1 pro Klassenlevel“ heißt Level − 1 — Redaktion ✅
- **Fundstellen:** §9.2 Z.457 und §9.4 Z.552 („1 Skillpunkt pro Klassenlevel“) · ABLAUF E8 gegen Spielzahlen Z.39 („Talentpunkte = Klassenlevel − 1“). Die Rechnung in §9.4 Z.553 (etwa 14 Punkte bei Klassenlevel 15 nach einem Jahr, §9.2 Z.484) geht nur mit „Level − 1“ auf.
- **Was tun:** In §9.4 „1 Skillpunkt je Klassen-Aufstieg (ab Klassenlevel 2)“ schreiben.

### S6 · Klassen-XP schon vor dem Knappen? — Entscheidung (vor Phase 3)
- **Fundstellen:** §9.3 Z.508 („Ab Knappe laufen alle fünf Klassen gleichzeitig“) gegen §9.4 Z.552 (Punkte sammeln sich vor dem Tor), §9.5 Z.612–615 (ab Freibauer löst jede Übung die Fähigkeit ihrer Klasse aus), §9 Z.749 (rückwirkend berechnen), Mockup Spiel S2 („wartende Skillpunkte“), Simulator (Klassen-XP ab Woche 1).
- **Optionen:**
  1. **Klassen-XP ab der ersten Einheit, ab Knappe werden Tore und Bäume sichtbar (Empfohlen).** §9.3 Z.508 dann so umformulieren. *Grund:* Kein Training geht verloren, und der Kampf ab Freibauer hat schon Klassenstärke.
  2. **Klassen-XP erst ab Knappe.** *Grund:* Knappe wird ein echter Neubeginn. Die ersten Wochen zählen dann nicht, und der Kampf vorher hat keine Klassenwerte.

### S7 · Abwehr und Konter, obwohl Monster nur bei Ausfall angreifen — Entscheidung (vor Phase 3)
- **Fundstellen:** §9.4 Z.514–520 (Abwehr, Resistenzen, Ausweichen, Schild) · Z.561 (Angriff = Schaden für ein verpasstes Training) · Z.566–569 (Schwebende Klinge, Umkehrzauber „wirft den nächsten Angriff zurück“, Sturmbanner, Gegenstrom „Konter“, Standhaft, Bollwerk) · §9.5 Z.619 (Lebenspunkte nur aus dem Spielerlevel) · Z.631.
- **Problem:** Abwehr wirkt nur gegen Schaden durch Aussetzen. Umkehrzauber und Gegenstrom würden das Monster gerade dann verletzen, wenn man ein Training verpasst. Das wäre eine Belohnung fürs Aussetzen. Der Paladin („viele Lebenspunkte“) kommt in der Lebenspunkte-Formel nicht vor.
- **Optionen:**
  1. **Abwehr schützt nur, macht nie Gegenschaden (Empfohlen).** Umkehrzauber und Gegenstrom werden zu „der nächste Ausfall-Schaden entfällt“ bzw. „die nächste Runde trifft doppelt“. Das Paladin-Klassenlevel gibt zusätzliche Lebenspunkte (z. B. + 2 % je Level). *Grund:* Aussetzen bleibt immer ein Nachteil.
  2. **Abwehr als Puffer:** Mit Schild oder Ausweichen bleibt ein Ausfall pro Karte ohne Schaden. *Grund:* einfach und gut verständlich. Weniger Unterschied zwischen den Klassen.
  3. **Wie geplant lassen und in Phase 3 testen.** *Grund:* keine Arbeit jetzt. Die Fehlanreize bleiben.

### S8 · Charaktername bei Gleichstand — Entscheidung (vor Phase 3)
- **Fundstellen:** §9.4 Z.582 („am weitesten“, Sonderklasse bei „fast gleich weit“) · §9.8 Z.727 (davon hängt das Ritual ab) · Spielzahlen Annahme 7 Z.113 (meiste Siegel, dann mehr Klassen-XP) · Mockup Spiel Annahme 5.
- **Lücke:** Es gibt keine Regel für Gleichstand, und „fast gleich weit“ ist offen. Der Simulator rechnet anders als der Plan (meiste Siegel statt weitester Ast).
- **Optionen:**
  1. **Weitester Ast in Prozent der Leiter, bei Gleichstand das höhere Klassenlevel (Empfohlen).** „Fast gleich weit“ heißt: gleicher Titel. *Grund:* eindeutig und nah am Plan.
  2. **Name frei wählbar aus allen erreichten Titeln, der weiteste ist vorausgewählt.** *Grund:* Selbstbestimmung stärkt die Motivation (§11). Das Ritual folgt dann der Wahl.
  3. **Meiste Siegel über alle Äste (wie Simulator).** *Grund:* belohnt Breite. Weicht vom Plantext ab.

### S9 · Assassinen-Ritual ändert das Tempo — Entscheidung (vor Phase 3)
- **Fundstellen:** §9.8 Z.733 („Tempo-Metronom (3 s Absenken) bei Rücken-Übungen“) gegen §9 Z.445 und §9.8 Z.740 (das Spiel ändert nie das Training) sowie §6 Z.379 und §12 Z.801–802 (Tempo ist eine Progressionsstufe, Downgrade nur bei „gleichem Tempo“).
- **Widerspruch:** 3 s Absenken senkt die Wiederholungen und vermischt sich mit der Tempo-Stufe der Progression.
- **Optionen:**
  1. **Ritual ohne Tempo-Vorgabe (Empfohlen):** „Lautlose Präzision“ heißt dann, nach jedem Rücken-Satz „volle Bewegung, kein Schwung“ zu bestätigen. *Grund:* ändert nichts am Training, gleich aufgebaut wie beim Ritter.
  2. **Tempo bleibt, die Ritual-Sätze werden als eigene Tempo-Variante gespeichert.** *Grund:* echte Herausforderung. Das Spiel verändert dann aber die Trainingsdaten.
  3. **Metronom nur bei Übungen, die ohnehin in der Tempo-Stufe sind.** *Grund:* kein Konflikt. Das Ritual ist dann selten aktiv.

### S10 · Spezialattacken-Texte in ABLAUF veraltet — Redaktion ✅
- **Fundstellen:** ABLAUF Z.141 („2 Runden ausweichen“), Z.143 („Monster setzt 1 Runde aus“, „Konter“) gegen §9.4 Z.561 und Z.566–568 (neuer: „weicht den nächsten 2 Angriffen aus“, „der nächste Angriff fällt aus“; im Kampf greift das Monster nicht an). Bei „Todesstoß“ fehlt in ABLAUF „nie gegen Endbosse“.
- **Was tun:** ABLAUF-Tabelle an §9.4 angleichen. Hängt inhaltlich von S7 ab, deshalb erst danach.

---

## 3. Spielzahlen

### Z1 · Level-Kurve und Stände-Tempo — Entscheidung (vor Phase 3) · ✔ entschieden 04.12.: Kurve bleibt (`spielzahlen.md` Abschnitt 2)
- **Fundstellen:** §9.2 Z.464–465 („Level 2 nach der ersten Einheit“, Kurve 50 + 25 × (n − 1)) · §9.3 Z.498–499 · §13 Z.866 · ABLAUF Z.75 gegen Pixel-Stände Z.52–54 (der Nutzer, 04.12.: „Die ersten Level sollen etwas länger dauern … Knappe werden, bevor die Skillbäume beginnen“) und Spielzahlen Z.60 und Z.76–80, Frage 1 Z.123.
- **Widerspruch:** Mit der Plan-Kurve ist man am ersten Tag Freibauer und in Woche 2 Knappe. Der Wunsch des Nutzers ist neuer, die Zahlen dazu fehlen noch. Die Zielwerte „Freibauer nach 1–2 Wochen, Knappe nach 4–8 Wochen“ stehen nur im Spielzahlen-Entwurf, nicht im Plan.
- **Optionen:**
  1. **Kurve 250 + 35 × (n − 1) aus dem Spielzahlen-Entwurf (Empfohlen).** Freibauer in Woche 1–2, Knappe in Woche 4–6. Die Tempoangaben in §9.2 neu rechnen. *Grund:* setzt den Wunsch um, die Stände-Regeln bleiben gleich.
  2. **Kurve bleibt, die Stände hängen an Bedingungen:** Freibauer = alle Übungen eingestuft, Knappe = Level 10. *Grund:* Level-Zahlen bleiben. Die Bauern-Talente (Level 2–5) kommen dann trotzdem in den ersten Tagen.
  3. **Kurve bleibt wie im Plan.** *Grund:* schnelle erste Erfolge. Widerspricht dem Wunsch vom 04.12.

### Z2 · XP-Boni: Grenze, Wachfeuer worauf — Entscheidung (vor Phase 3) · ✔ entschieden 22.12.: Option 1, so wie gebaut
- **Fundstellen:** §9.2 Z.485 (Ausgleichsbonus ohne Höhe) · Z.489–490 (Grenze nennt Wachfeuer, Talente, Items) · §9.8 Z.738 (Ritual zählt zur Grenze) · Spielzahlen Annahme 4 (Stand 07:38) · Mockup Spiel Annahmen 6 und 8, Spiel-Frage 2 und 3.
- **Schon entschieden (04.12., `spielzahlen.md` Entscheidung 5):** Ausgleichsbonus + 20 %.
- **Noch offen:** Zählt der Ausgleich zur + 50 %-Grenze? Wirkt das Wachfeuer auf die Grund-XP, die Klassen-XP oder beide? Das Mockup widerspricht sich hier selbst: Annahme 6 sagt nur Klassen-XP, Annahme 8 auch Grund-XP. Außerdem: Werden Boni addiert oder multipliziert?
- **Optionen:**
  1. **Ausgleich zählt zur Grenze. Wachfeuer auf Grund- und Klassen-XP, Ritual nur auf Klassen-XP. Alle Boni werden addiert (Empfohlen).** *Grund:* So rechnet der Simulator, und es ist leicht zu erklären.
  2. **Ausgleich außerhalb der Grenze, Wachfeuer nur auf Grund-XP.** *Grund:* Der Ausgleich wirkt immer voll, das Wachfeuer belohnt Regelmäßigkeit über das Spielerlevel.
  3. **Wie 1, aber Boni werden multipliziert.** *Grund:* Jeder Bonus wirkt sichtbar für sich. Dafür wird es schwerer, die Grenze zu prüfen.

### Z3 · Klassen-Balance Mönch und Paladin — Entscheidung (vor Phase 3, steht schon als Spielzahlen-Frage 4 und 5) · ✔ entschieden 04.12.: Bogenschütze, Paladin so lassen (`spielzahlen.md` Abschnitt 2)
- **Fundstellen:** §9.2 Z.472–483 · Spielzahlen Annahme 4, Fragen 4 und 5 (Z.126–127), Ergebnis Z.90 (Mönch und Paladin deutlich vorn).
- **Lücke:** Der Mönch sammelt zwei Muskelgruppen, der Paladin bekommt zwei Beintage plus Lauf. Der Plan sieht keinen Ausgleich außer dem Bonus für die schwächste Klasse vor.
- **Optionen:**
  1. **Mönch-Faktor 70 %, Lauf gibt 15 statt 25 Paladin-XP (Empfohlen).** *Grund:* E9 bleibt (Lauf = Paladin-XP), beide Ausreißer werden kleiner. Im Simulator nachrechnen.
  2. **Arme und Rumpf als getrennte Klassen (6. Klasse).** *Grund:* sauber. Das ist aber ein großer Umbau (Skillbäume, Titel, Sets, Pixel-Art).
  3. **Keine Faktoren, nur ein höherer Ausgleichsbonus (+ 40 %).** *Grund:* eine Stellschraube. Laut Simulator reicht das beim 4-Tage-Split nicht.

### Z4 · Joker: Monat oder 4 Wochen, ansparbar? — Entscheidung (vor Phase 3) · ✔ entschieden 10.12.: 1 je Kalendermonat, Amulette ansparbar
- **Fundstellen:** §9.8 Z.720 („1 Joker pro Monat“) · ABLAUF Z.63 gegen Spielzahlen Annahme 12 Z.118 („1 je 4 Wochen, nicht ansparbar“).
- **Optionen:**
  1. **1 Joker je Kalendermonat, nicht ansparbar. Joker-Amulette lassen sich aufheben (Empfohlen).** *Grund:* leicht zu erklären, Amulette bleiben wertvoll.
  2. **1 Joker je 4 Wochen (wie Simulator).** *Grund:* gleichmäßig. Passt nicht zum Wort „Monat“.
  3. **Monatlich, bis zu 3 ansparbar.** *Grund:* großzügig bei Urlauben. Dafür gibt es ja schon den Pause-Modus.

### Z5 · Silbertruhe „ohne Schaden“ — Entscheidung (vor Phase 3, steht schon als Spielzahlen-Frage 3) · ✔ entschieden 04.12.: Silber 25 % (`spielzahlen.md` Abschnitt 2)
- **Fundstellen:** §9.7 Z.670 · Spielzahlen Z.47, Frage 3 Z.125, Ergebnis Z.97 (der Fleißige bekommt nie Holz).
- **Lücke:** Wer nie aussetzt, bekommt nur Silber. „Ohne Schaden“ ist zudem nicht definiert, weil das Monster im Kampf selbst nicht angreift.
- **Optionen:**
  1. **Silber, wenn der Kampf mit einem Rekord oder einer Spezialattacke endet (Empfohlen).** *Grund:* Silber bleibt besonders und belohnt Leistung statt nur Anwesenheit.
  2. **Silber mit fester Chance (z. B. 25 %).** *Grund:* einfach. Reiner Zufall.
  3. **Wie im Plan („ohne Schaden“ = kein Ausfall während des Kampfs).** *Grund:* belohnt Regelmäßigkeit. Holz verschwindet bei Fleißigen.

### Hinweise zu den Spielzahlen (nicht gezählt)
- Der Simulator rechnet mit PROJEKTPLAN `bde6629…` (00:05). Seitdem kamen die Leitern vom 04.12. (Dips 6, Pseudo-Planche 6, Nordic 5 Stufen) und die neuen Regionen dazu. Die gewählten Hauptäste im Simulator betrifft das nicht. Nach T8 und Z1–Z5 sollte er neu laufen.
- Die Beispielzahlen im Mockup „Spiel“ (Annahme 7: HSPU 40, Planche 35 …) passen nicht zu den Spielzahlen (Skill 15, Grundübung 11, Isolation 7). Das Mockup nennt sie selbst nur Beispiele. Nach Z2 angleichen.
- Gym-Rekordziele (6–10 Wochen je Ziel, §9.4 Z.600) führen in etwa 6–10 Monaten zu Siegel 4. Leitern brauchen laut Simulator deutlich länger. Ein Gym-Ast wird also viel schneller gemeistert, das betrifft Titel 4 und den König. Für die Feinjustierung in Phase 3 (Spielzahlen-Frage 9).

---

## 4. Spielwelt

### W1 · Neue Regionen nur halb eingetragen — Redaktion ✅
- **Fundstellen:** §9.6 Z.649 (erst „z. B. Wüste, Eislande, Unterwelt“, dann „Entschieden 04.12.: 3 weitere …“ – doppelt; dazu „die Kronen dauern etwa ein Jahr“, der Begriff „Kronen“ kommt sonst nirgends vor) · §9.5 Z.623–629 (Kampflänge nur für 5 Regionen) · §9.6 Z.645 (Regionsliste ohne die neuen) · ABLAUF Z.164 und Z.182.
- **Was tun:** In §9.6 einen Satz mit der Entscheidung vom 04.12. stehen lassen. Die Regionsliste Z.645 und ABLAUF Z.164 um „→ Wüste → Eislande → Unterwelt → Endlos-Modus“ ergänzen. In der Tabelle §9.5 drei Zeilen „Zahlen in Phase 3“ anlegen. „Kronen“ durch „Titel 4“ ersetzen. Falls etwas anderes gemeint war, beim Nutzer nachfragen.

### W2 · Prolog-Truhe und Mistgabel — Entscheidung (vor Phase 3) · ✔ entschieden 10.12.: Option 2, Geschenk des Dorfältesten
- **Fundstellen:** §9 Z.448–450 (Bauer „keine Waffe“, nach allen Einstufungen „die erste Truhe mit garantierter Mistgabel“) gegen §9.7 Z.665 und ABLAUF E12 Z.221 (Truhen **nur** für Monster und Schatzfelder) · Pixel-Stände Z.43 und Z.13 (Bauer hat die Mistgabel als Startausrüstung).
- **Widerspruch und Lücke:** Die Prolog-Truhe wäre eine dritte Truhen-Quelle. „Alle Übungen getestet“ ist bei drei Orten unklar: Wer nie ins Gym geht, beendet den Prolog nie. Die Pixel-Art gibt die Mistgabel schon zum Start.
- **Optionen:**
  1. **Prolog-Truhe als einzige feste Ausnahme in §9.7 eintragen, „alle Übungen“ = alle Übungen der ersten Planwoche am gewählten Ort (Empfohlen).** Die Pixel-Startausrüstung des Bauern verliert dann die Mistgabel. *Grund:* Der Story-Moment bleibt, der Prolog endet sicher.
  2. **Keine Truhe: Der Dorfälteste schenkt die Mistgabel nach der Prüfung.** *Grund:* Die Truhen-Regel bleibt ohne Ausnahme.
  3. **Mistgabel ab Start (wie Pixel-Teileliste), der Prolog endet ohne Gegenstand.** *Grund:* am einfachsten. Der erste Belohnungsmoment fehlt.

### W3 · Set-Teile vor dem Waffenträger — Entscheidung (vor Phase 3) · ✔ entschieden 10.12.: feste Belohnung beim Aufstieg (Option 1)
- **Fundstellen:** §9.4 Z.572 (Titel gibt es ab offenem Klassentor, also ab Knappe) · Z.583 (Titel-Zeremonie „mit dem ersten Teil seines Item-Sets“) gegen §9.7 Z.680 („Bis einschließlich Waffenträger nur allgemeine Items“) · Spielzahlen Z.88 und Z.91 (erster Titel in Woche 3–8, Waffenträger in Woche 10–18) · Mockup Spiel S3 (Knappe bekommt das Set-Teil „Zauberer“) · Mockup Spiel S1 und Pixel-Stände Z.28, Z.41–46 (Stand-Kleidung beim Aufstieg) · Pixel-Frage 2.
- **Widerspruch:** Der erste Titel kommt fast immer vor dem Waffenträger und bringt ein Set-Teil mit.
- **Optionen:**
  1. **„Nur allgemeine Items“ gilt für Truhen. Titel-Zeremonie und Stand-Aufstieg geben ihre Teile als feste Belohnung (Empfohlen).** *Grund:* passt zu beiden Mockups und zur Pixel-Art und beantwortet Pixel-Frage 2 gleich mit.
  2. **Titel erst ab Waffenträger.** *Grund:* Die Regel bleibt ohne Ausnahme. Titel verzögern sich um Wochen, obwohl das Siegel schon gebrochen ist.
  3. **Regel streichen: Set-Teile kommen ab dem ersten Titel auch aus Truhen.** *Grund:* einfach. Die Bauernzeit ist dann schneller vorbei.

### W4 · Nachholen, wenn der nächste Tag auch Trainingstag ist — Entscheidung (vor Phase 3) · ✔ entschieden 10.12.: Rückstand zählen
- **Fundstellen:** §4 Z.198 und §9.5 Z.633 (Nachholen am nächsten Tag zählt nicht als verpasst) gegen §9.2 Z.463 und §9.8 Z.745 (höchstens eine Einheit und ein Lauf pro Tag) · Standard Mo–Sa mit Sonntag Pause.
- **Lücke:** Bei Mo–Sa ist der nächste Tag fast immer selbst ein Trainingstag. Wer dort nachholt, verpasst nach Plan das Training dieses Tags.
- **Optionen:**
  1. **Rückstand zählen (Empfohlen).** Ein Training gilt als verpasst, wenn am Ende des Folgetags weniger Trainings gemacht sind als bis dahin geplant. Die Rotation verschiebt sich, der Ruhetag kann Nachholtag sein. *Grund:* hält E11 ein und funktioniert auch bei 6 Tagen. Passt zu T1 Option 1.
  2. **Zwei Trainings an einem Tag erlauben, wenn eines nachgeholt wird.** *Grund:* einfach. Doppeleinheiten schaden der Erholung.
  3. **Nachholen nur an Ruhetagen.** *Grund:* streng und einfach. Bei Mo–Sa geht es fast nie.

### W5 · Ist ein Lauf eine Kampfrunde? — Entscheidung (vor Phase 3) · ✔ entschieden 10.12.: nein, nur Heilung, Mana, XP
- **Fundstellen:** §9.5 Z.613–619 (nach „Einheit beenden“ ist jede Übung eine Runde, „jedes Training heilt“) · Tabelle Z.623–629 („Einheiten pro Kampf“) · §9.4 Z.559 (Lauf lädt Mana) gegen Spielzahlen Annahme 10 Z.116 („Ein Lauf zählt auch als Kampfrunde“).
- **Optionen:**
  1. **Lauf ist keine Kampfrunde: Er heilt 30 % und gibt Mana und XP. Die Kampflänge zählt nur Krafteinheiten (Empfohlen).** *Grund:* Der Lauf hat schon eigene Belohnungen, und die Tabelle bleibt eindeutig. Den Simulator anpassen.
  2. **Lauf ist eine Runde mit der Paladin-Fähigkeit (wie Simulator).** *Grund:* Jedes Training bringt sichtbar voran. Der Paladin wird noch stärker (siehe Z3).

---

## 5. Auswertung

### A1 · Was zeigt die App bei „Spiel aus“? Pause-Modus in welcher Phase? — Entscheidung (vor Phase 2) · ✔ entschieden 10.12.: Option 1
- **Fundstellen:**
  - PROJEKTPLAN: §9 Z.443 (Spiel aus: „Netzdiagramm und Wochen-Streak“) · §9.2 Z.486 (Netzdiagramm = fünf Klassenlevel) · §10 Z.756–757 (Wachfeuer und Pause-Modus erst in Phase 3) · §6 Z.406 (Pause-Modus als Trainingsfunktion).
  - ABLAUF Z.20.
  - Mockup Spiel S6a/S6b und Annahme 10 (Netzdiagramm nach Muskelgruppen, „Wochen-Serie“) · Mockup Bildschirme 5 und 8a (Pause-Modus im Tab „Mehr“, Phase 2).
  - Auswertung-Vorlage Z.130 (Netzdiagramm nur im Spiel) sowie Z.198–199 und Z.207 (keine Serien, Wachfeuer-Hinweis an die Spiel-Session).
- **Widerspruch:** Plan, Mockup und Auswertung-Vorlage sagen drei Verschiedenes. Ein Netzdiagramm aus Klassenleveln setzt das Spiel voraus. Der Pause-Modus wird schon in Phase 2 gebraucht, steht aber in Phase 3.
- **Optionen:**
  1. **Spiel aus: Netzdiagramm aus harten Sätzen je Muskelgruppe (4 Wochen, wie Mockup), keine Serie, dafür Monatsrückblick (Auswertung-Vorlage 6 B). Pause-Modus kommt in Phase 2 (Erinnerungen ruhen, sanfter Wiedereinstieg), die Spielwirkung in Phase 3 (Empfohlen).** *Grund:* Gebrochene Serien demotivieren (§11), und die Pause wird beim Training gebraucht.
  2. **Wie Mockup: Netzdiagramm nach Muskelgruppen plus Wochen-Serie.** *Grund:* Die Serie motiviert manche. Das widerspricht der Auswertung-Vorlage.
  3. **Wie Plan wörtlich: Klassenlevel-Netz und Wochen-Streak auch bei Spiel aus.** *Grund:* keine Änderung. Klassen tauchen dann auch ohne Spiel auf.
- *Die Frage, ob das Wachfeuer selbst eine Serie bleiben soll, stellt die Auswertung-Vorlage Z.207 an die Spiel-Session. Sie ist hier nicht mitgezählt.*

### A2 · Gleiche Rekord-Definition für Statistik und Spiel? — Entscheidung (vor Phase 2) · ✅ entschieden 10.12.: Option 1, eine Definition für beide (PROJEKTPLAN §8)
- **Fundstellen:** §8 Z.422 („persönliche Rekorde“) · §9.2 Z.470 (Rekord × 1,5) · §9.7 Z.700 und Z.708 (Rekorde geben seltene Materialien, Schaden × 2) · Auswertung-Vorlage Abschnitt 2 (Z.78–110, Frage 2).
- **Lücke:** Der Plan definiert „Rekord“ nirgends. Die Auswertung-Vorlage schlägt eine Definition für die Statistik vor (Wdh. bei gleichem Gewicht bzw. gleicher Stufe, Haltezeit je Stufe, höchstes Gewicht, neue Stufe; 1RM nur als Verlauf). Offen bleibt, ob das Spiel sie übernimmt. Die Wahl zwischen A, B und C stellt schon die Auswertung-Vorlage.
- **Optionen:**
  1. **Eine Definition für beide: Jede Rekordmeldung der Statistik ist auch der Spiel-Rekord (Empfohlen).** *Grund:* einfach, man sieht dasselbe an beiden Stellen.
  2. **Fürs Spiel nur Gewichts- und Stufenrekorde.** *Grund:* seltener, also wertvoller. Dafür zwei Begriffe für „Rekord“.

---

## 6. Design

### D1 · Tab-Leiste steht nicht im Plan — Redaktion ✅
- **Fundstellen:** §12 Z.820 („Tab Leitern“) · §4 Z.196 („Tab Mehr“) · §9 Z.443 („Tab Abenteuer“) · Mockup-Frage 5 und Spiel S6b („Tab Fortschritt“) · Mockups Z.7 („gleiche … Tab-Leiste“).
- **Was tun:** Die Tab-Leiste aus den Mockups (erstes Mockup und „Mockups Training“) als Liste in §12 „Design“ eintragen. Prüfen, ob „Leitern“ und „Fortschritt“ derselbe Tab sind. Falls die Mockups sich unterscheiden, wird es eine Entscheidung.

### D2 · Reihenfolge der Einrichtung — Entscheidung (vor Phase 2, steht schon als Mockup-Frage 1)
- **Fundstellen:** ABLAUF Z.21–35 (erst Übungen, dann Plan) gegen Mockup Annahme 1 Z.27.
- **Optionen:**
  1. **Erst Plan, dann Übungen (wie Mockup) (Empfohlen).** *Grund:* Die Übungsauswahl kann dann schon „Termin 1 · Push am Montag“ zeigen.
  2. **Erst Übungen, dann Plan (wie ABLAUF).** *Grund:* Man sieht zuerst, was man an jedem Ort machen kann. Die Zuordnung zu Terminen kommt dann erst später.

### D3 · „Gym einrichten“: was und wann — Entscheidung (vor Phase 2, steht schon als Mockup-Frage 7)
- **Fundstellen:** §3 Z.138 (beim ersten Gym-Besuch Geräte abhaken **und** die Lieblingsübung je Platz wählen) · ABLAUF Z.24 gegen Mockup Annahme 7 Z.33 (Übungen erst im normalen „Übungen wählen“).
- **Optionen:**
  1. **Geräte im „Gym einrichten“, Übungen im normalen „Übungen wählen“. Beides startet beim ersten Gym-Besuch automatisch hintereinander (Empfohlen).** *Grund:* derselbe Bildschirm für alle Orte, und man vergisst nichts.
  2. **Wie Plan: alles in einem Gym-Bildschirm.** *Grund:* ein Schritt weniger. Dafür ein Sonder-Bildschirm nur fürs Gym.
  3. **Nur über „Mehr → Orte und Ausrüstung“.** *Grund:* kein Pflichtschritt. Beim ersten Besuch fehlen dann die Geräte.

### D4 · Gym-Geräteliste deckt den Katalog nicht — Redaktion ✅
- **Fundstellen:** §3 Z.137 (Langhantel, Kurzhanteln, Kabel, 6 Maschinen, Klimmzug- und Dip-Station, Bänke, Dip-Gürtel) gegen Katalog §3 Z.109–134 und Gym-Tabelle Z.141–169. Dort kommen zusätzlich vor: Hackenschmidt, Hip-Thrust-, Adduktoren-, Seitheben-, Reverse-Fly-, Bizeps-, Trizeps-, Dip- und Waden-Maschine, Butterfly, Rudermaschine, SZ-Stange. Mockup Annahme 8 Z.34 nennt 16 Punkte.
- **Was tun:** Die Geräteliste in §3 aus dem Katalog ableiten. Jede Gym-Übung braucht ein abhakbares Gerät, sonst kann „Hinweis auf Übungen, die ein fehlendes Gerät brauchen“ (Mockup 3) nicht funktionieren.

### Hinweis zum Design (nicht gezählt)
Die übrigen Mockup-Annahmen (Standard-Dauer 60 Min., Wochenleiste, alle Splits sichtbar, Aufwärmsatz nur abhaken, „leichter“ bis Sonntag, Notiz je Übung, Lauf-Felder, Volumen-Vorschau, „Muskeln / Ausgeglichen / Skills“) widersprechen dem Plan nicht, sie füllen Lücken. Sie gehören mit der Freigabe der Mockups in den Plan.

---

## 7. Pixel-Art

### P1 · Stände führen „zum Ritter“, Prolog „zum Prinzen“ — Entscheidung (vor Phase 3) · ✔ entschieden 10.12.: neutral, Prolog „vom Bauern zum König“
- **Fundstellen:** Pixel-Stände Z.6 („Bauer → … → Waffenträger → Ritter“), Z.14 („Rot und Gold … führen zum Ritter hin“) · §9 Z.447 („Prolog: vom Bauern zum Prinzen“) gegen §9.3 Z.508 (alle fünf Klassen gleichzeitig, keine Wahl) und §9.4 Z.582 (Charaktername = weiteste Klasse, z. B. „Schattenläufer“).
- **Widerspruch:** Die Stände-Reihe und die Prolog-Überschrift erzählen einen Ritter-Weg. Laut Plan kann der Charakter aber jede Klasse anführen.
- **Optionen:**
  1. **Stände bleiben neutral, Rot und Gold sind die Farben der Ritterreise, nicht der Ritter-Klasse. Der Ritter auf dem Blatt ist nur ein Beispiel. Prolog-Titel „vom Bauern zum König“ (Empfohlen).** *Grund:* Alle Klassen sind gleichwertig, und der König ist das echte Endziel (§9.4 Z.596).
  2. **Der Ritter bleibt die Haupterzählung (Name „Ritterreise“), die anderen Klassen sind Nebenwege.** *Grund:* klare Geschichte. Widerspricht „alle Klassen gleichzeitig“.
  3. **Ab Knappe eine eigene Akzentfarbe je weitester Klasse.** *Grund:* zeigt die Klasse an der Figur. Dafür mehr Pixel-Art.

### P2 · „Kleidung = Ausrüstung“ fehlt im Plan — Redaktion ✅
- **Fundstellen:** Pixel-Stände Z.28 und Z.30–48 (der Nutzer, 04.12.: die Stand-Kleidung ist Ausrüstung und wird Platz für Platz ersetzt, Teileliste je Stand) gegen §9.3 und §9.7 Z.677–681 (dort nicht erwähnt).
- **Was tun:** In §9.7 unter „Ausrüstung und Inventar“ eintragen: Startausrüstung je Stand mit der Teileliste aus Pixel-Stände Z.41–46. Wie man die Teile bekommt, entscheidet W3 (Pixel-Frage 2).

### P3 · Pixel-Aufwand ohne Stand-Teile und neue Regionen — Redaktion ✅
- **Fundstellen:** §9.7 Z.682 („≈ 190 Teile“) · §13 Z.878 · ABLAUF Z.159 gegen Pixel-Stände Z.41–48 und Frage 3 (Stand-Teile mit Verbesserungsstufen) sowie §9.6 Z.649 (neue Regionen brauchen eigene Monster, Felder und Endbosse).
- **Was tun:** Die Aufwandszeile ergänzen: 192 Set-Teile, dazu 4 Stände mit 5–6 Teilen und deren Verbesserungsstufen, dazu Monster, Felder und Endboss für 8 Regionen. Eine Zahl erst nach S1 (Anzahl der Sonderklassen) eintragen.

---

## 8. Technik

### K1 · Technik-Links hinken den Leitern vom 04.12. hinterher — Redaktion
- **Fundstellen** (Technik-Links, zweite Runde, Stand 04:37):
  - Dips: Z.125–134 (3 Stufen, alte Nummern) gegen §5 Z.333–339 (6 Stufen). Es fehlen „Ring-Dips negativ“, „RTO“ und „Bulgarische Ring-Dips“, die Nummern 2/3 heißen jetzt 3/4.
  - Pseudo-Planche-Liegestütz: Z.30 und Z.74 („siehe Leiter Liegestütz“) gegen §5 Z.341–347 (eigene Leiter, 6 Stufen). Es fehlen alle Stufen außer „Pseudo-Planche-Liegestütz“.
  - Nordic Curl: Z.136–143 gegen §5 Z.357. Stufe 5 „Arme über dem Kopf“ fehlt.
  - Querverbindungen Z.30 an T12/S2 anpassen.
- **Was tun:** Die Technik-Links-Session ergänzt diese Stufen. Sonst kommt jede Übung des Katalogs §3 in den Technik-Links vor, ⚠️-Fälle eingeschlossen. Hängt teilweise von T7 ab (Leiter „Liegestütz“).

### K2 · 4 Übungen mit Link stehen nur im Code, nicht im Katalog — Entscheidung (vor Phase 2)
- **Teil entschieden 10.12. (Trainingsplan D8):** Seitheben am Seilzug zuhause wird gestrichen. Offen bleibt hier nur, ob die anderen drei in den Katalog kommen.
- **Fundstellen:** Technik-Links Z.251 („Rudern einarmig am Seilzug“, jetzt 🔸 mit Link), Z.265 („Seitheben am Seilzug“, ⚠️), Z.283 („Curl mit Hantel oder Flasche“), Z.304 („Ausfallschritte ohne Hantel“). Sie stehen in `js/plan.js` Z.226, 229, 231, 232 (Phase-1-Alternativen), aber nicht im Katalog §3 Z.106–134. Technik-Links Z.378 sagt dazu: Seitheben mit der Deckenrolle geht vermutlich nicht.
- **Optionen:**
  1. **Curl mit Hantel/Flasche, Ausfallschritte und Rudern am Seilzug als Alternativen in den Katalog, Seitheben am Seilzug streichen (Empfohlen).** *Grund:* Für drei gibt es passende Links. Seitheben passt nicht zur Deckenrolle.
  2. **Alle vier in den Katalog aufnehmen.** *Grund:* Nichts geht verloren. Zwei Übungen bleiben fraglich.
  3. **Alle vier aus dem Code streichen.** *Grund:* Der Katalog ist die einzige Quelle. Gute Alternativen gehen verloren.

### K3 · ⓘ ohne geprüften Link — Entscheidung (vor Phase 2) · ✔ entschieden 10.12.: Option 3, eigene Skizze im Pixel-Stil
- **Fundstellen:** §8 Z.437 (Link „je Leiterstufe bzw. je Gym-Übung“) gegen Technik-Links Z.372–376: Noch 5 Stufen ohne Link (L-Sit mit höheren Beinen Z.83, Einarm-Liegestütz 4/5 Z.152–153, Shrimp Squat mit Rucksack Z.216, Seitheben am Seilzug Z.265). Dazu kommen die noch fehlenden Stufen aus K1.
- **Lücke:** Der Plan sagt nicht, was das ⓘ zeigt, wenn es keinen passenden Link gibt.
- **Optionen:**
  1. **Link der nächstliegenden Stufe mit dem Hinweis „zeigt Stufe X“, sonst nur das Notizfeld (Empfohlen).** *Grund:* Fast immer gibt es eine Hilfe, und sie ist ehrlich gekennzeichnet.
  2. **Ohne passenden Link nur das Notizfeld.** *Grund:* streng nach Plan. Einige schwere Stufen bleiben ohne Hilfe.
  3. **Eigene Skizze im Pixel-Stil für fehlende Stufen.** *Grund:* passt genau, aber viel Arbeit.

---

## 9. Übergreifend

### U1 · Abschnitt 13 veraltet — Redaktion ✅
- **Fundstellen:** §13 Z.837 („Stand 03.12.2026“, enthält aber Einträge vom 04.12.) · Z.840 („Version 1.1 gebaut … nachbeauftragt“ gegen Git-Commit `224bf4d` „Version 1.2 (Zwischenstand): Gym …, Übung tauschen“) · Z.877 (Mockups für „Mehr“ und „Gym einrichten“ offen, sind im Mockup „Training“ erledigt; Talentbaum gibt es als Probe) · Z.878 (Pixel-Figuren für Freibauer, Knappe und Waffenträger offen, entschieden und gebaut am 04.12.) · „Was es gibt“ ohne die neuen Entwürfe.
- **Was tun:**
  - Datum anpassen und den Stand „Version 1.2 (Zwischenstand)“ eintragen.
  - Die Offen-Liste kürzen.
  - Unter „Was es gibt“ die Entwürfe mit Link eintragen: Mockups Training, Spielzahlen-Simulator, Pixel-Übersicht, Technik-Links, Auswertung-Vorlage, diese Datei.

### U2 · ABLAUF.md: veraltete Zeichen und Begriffe — Redaktion ✅
- **Fundstellen:**
  - Z.3–4: Stand 03.12., ✱ heißt „noch nicht im Plan“. Laut Z.229 ist alles übernommen.
  - Z.25 und Z.29: ✱ bei Übungswahl und Plan.
  - Z.113: „Klassenwege … müssen angepasst werden“ ist erledigt.
  - Z.124: „je Klasse 3 Äste“, der Mönch hat 4.
  - Z.127: „persönliche Klassenprüfungen“ gibt es im Plan nicht mehr (§9.4 „Persönliche Rekordziele im Gym“). Auch das Mockup „Spiel“ S3 nutzt „Klassenprüfung“ für das Brechen eines Siegels.
  - Z.128 ⚠️ und Z.130 „ersetzt … ‚Jeder harte Satz macht Schaden‘“ sind erledigt.
  - Z.159 ⚠️ siehe P3.
  - Z.160: Materialien ohne Seil und Stein (§9.7 Z.694–696).
  - Z.199: „V 1.1“.
  - Z.216–218: Die Tabelle E1–E18 ist durch eine Leerzeile in zwei Teile zerrissen, E9–E18 haben keinen Tabellenkopf.
- **Was tun:** Die Zeichen ✱ und ⚠️ bei übernommenen Punkten entfernen und die genannten Stellen an PROJEKTPLAN angleichen. Begriff vereinheitlichen: „Siegel“ statt „Klassenprüfung“, „Prüfung beim Waffenmeister“ bleibt für das Level-up einer Übung.

### U3 · Abschnitt 4: Rotationszeile und Wochenziel — Redaktion ✅
- **Fundstellen:** §4 Z.173 („Wochenziel: 4 Einheiten“) gegen §1 Z.12 und §9.8 Z.718 (Standard 5 + 1, Wochenziel aus dem Plan).
- **Was tun:** „Wochenziel: 4 Einheiten“ durch „Wochenziel: die geplanten Trainings (Standard 5 Kraft + 1 Lauf)“ ersetzen. Ob die Rotation bleibt, entscheidet T1. Diese Zahl ist davon unabhängig.

---

## 10. Zweiter Durchgang (04.12., 17:45): neue Funde

Geprüft: `datenmodell-training.md` (`5d9fb68`), `auswertung-vorlage.md` (`6882fdd`), `spielzahlen.md` (`ead84a6`), `pixel-staende.md` (`7c58e08`).

| # | Bereich | Thema | Art | Wann |
|---|---|---|---|---|
| N1 | Design | Welche Tabs hat die App am Ende? | Entscheidung | vor Phase 2 |
| N2 | Spielzahlen | Entscheidungen vom 04.12. (Bogenschütze u. a.) fehlen im Plan | Redaktion | – |
| N3 | Pixel-Art | Wunsch „erste Level länger“ ist überholt | Redaktion | – |
| N4 | Spielwelt | Monster-Auswahl fehlt im Plan | Redaktion | – |
| N5 | Skilltree | Bogenschützen-Ritual „bis RIR 0–1“ | Entscheidung | vor Phase 3 |
| N6 | Übergreifend | Entwürfe rechnen noch mit fünf Klassen | Redaktion | – |
| N7 | Auswertung | Datenmodell und Auswertung definieren „schlechter“ verschieden | Redaktion ✅ | – |
| N8 | Technik | Tagesziel wird nicht gespeichert, Qualitäts-XP nicht rückwirkend berechenbar | Redaktion | – |
| N9 | Trainingsplan | Zwei Quellen in Abschnitt 11 falsch bzw. veraltet | Redaktion | – |
| N10 | Spielwelt | Geplanter Lauf: fester Tag oder Wochenaufgabe? | Entscheidung | vor Phase 2 |

### N1 · Welche Tabs hat die App am Ende? — Entscheidung (vor Phase 2) · ✔ entschieden 10.12.: Option 2, fünf Tabs mit eigenem Tab Leitern
- **Fundstellen:** `index.html` Z.30–43 (Phase 1: Heute · Leitern · Einstellungen) · PROJEKTPLAN §4 („Tab Mehr“), §9 („Tab Abenteuer“), §12 (Ist-Stand, seit D1 eingetragen) · Mockups Frage 5 und Spiel S6b („Tab Fortschritt“) · Auswertung-Vorlage (Skizzen „Fortschritt → Woche“).
- **Widerspruch:** Gebaut sind „Leitern“ und „Einstellungen“, Plan und Mockups sprechen von „Fortschritt“ und „Mehr“.
- **Optionen:**
  1. **Heute · Fortschritt · Abenteuer · Mehr (Empfohlen).** „Fortschritt“ vereint Leitern und Statistik, „Mehr“ ersetzt „Einstellungen“. „Abenteuer“ erscheint nur, wenn das Spiel an ist. *Grund:* passt zu Plan, Mockups und Auswertung, nur 3–4 Tabs.
  2. **Heute · Leitern · Fortschritt · Abenteuer · Mehr.** *Grund:* Leitern bleiben mit einem Tipp erreichbar. Mit 5 Tabs wird die Leiste voll.
  3. **Wie Phase 1, plus Abenteuer.** *Grund:* kein Umbau. Statistik und Einstellungen passen dann schlecht zu den Mockups.

### N2 · Entscheidungen vom 04.12. aus dem Spielzahlen-Entwurf fehlen im Plan — Redaktion · ✅ erledigt 10.12.
- **Fundstellen:** `spielzahlen.md` Z.17–33 (Kurve bleibt 50 + 25 × (n − 1); Silbertruhe 25 % Chance; Arme und Rumpf getrennt, neue sechste Klasse **Bogenschütze** mit Rolle Erstschlag, drei Leitern, Titeln Bogenschütze → Scharfschütze → Meisterschütze → Falkenauge und Ritual „Spannung“; Paladin so lassen, Ausgleich + 20 %; Pause-Modus wird nach 3 Tagen ohne Training angeboten; Schatzkammer 300 / 1 000 / 3 000 Gold; Talentpunkte dürfen sich stauen) · Z.135 (Liste, wo das im Plan hingehört).
- **Widerspruch im Plan:** §3 Skillbaum-Tabelle, §9.2 (Mönch = Arme + Rumpf, XP-Profile mit Trizeps und Bizeps beim Mönch), §9.4 (fünf Klassen, Rollen, Titel, König „alle fünf“), §9.7 (Silber „ohne Schaden“), §9.8 (Rituale, Schatzkammer), ABLAUF E2 und 4.2.
- *Erledigt 10.12.:* in §3, §9.2–9.8 und ABLAUF 4.1/4.2/E2 übernommen. Bogenschützen-Details sind als offen markiert (Verweis `spielzahlen.md` Abschnitt 7), das Ritual mit Verweis auf N5.
- **Was tun:** In die genannten Abschnitte übernehmen. Die Bogenschützen-Details, die `spielzahlen.md` Z.128–130 noch als offen nennt, nicht erfinden: Spezialattacken, Stufen der drei Leitern, Wurzel, König mit sechs Klassen, Netzdiagramm mit sechs Achsen, Sonderklassen. Stattdessen als offen markieren. Danach erledigen sich Z1, Z3 und Z5 auch im Plan.

### N3 · Wunsch „erste Level länger“ ist überholt — Redaktion · ✅ erledigt 10.12.
- **Fundstellen:** `pixel-staende.md` Z.94–96 (Wunsch, die ersten Level länger zu machen) gegen `spielzahlen.md` Z.21 (Entscheidung vom 04.12.: Kurve bleibt, Freibauer nach dem ersten Training, Knappe in Woche 2).
- **Was tun:** Den Absatz im Pixel-Entwurf als „erledigt: Kurve bleibt (Spielzahlen 04.12.)“ markieren.

### N4 · Monster-Auswahl fehlt im Plan — Redaktion · ✅ erledigt 10.12.
- **Fundstellen:** `pixel-staende.md` Z.52–73 (entschieden 04.12.: Grauwolf normal und Schattenwolf auf der Elite-Route, Ork-Krieger normal und Ork-Hauptmann Elite, Steintroll normal und Kristalltroll Elite, Roter Drache als Endboss der Drachenburg, Schwarzer Drache verworfen) gegen PROJEKTPLAN §9.5/§9.6 (keine Monsterliste).
- **Was tun:** In §9.6 eine kurze Monster-Tabelle aufnehmen. Die Region je Monster (Wolf Dorf, Ork Wald, Troll Gebirge) ist im Pixel-Entwurf nur angenommen, dort Frage 4. Monster für Sümpfe und die neuen Regionen fehlen noch, dort Frage 5. Beides als offen kennzeichnen.

### N5 · Bogenschützen-Ritual „letzter Arm-Satz bis RIR 0–1“ — Entscheidung (vor Phase 3)
- **Fundstellen:** `spielzahlen.md` Z.31 (Ritual „Spannung“) gegen PROJEKTPLAN §9 („Das Spiel belohnt nur. Es verändert nie die Trainingsvorgaben“), §9.8 („Rituale ändern nie Sätze, Stufen oder Gewichte“), §6 Steigerung („alle Sätze … mit RIR ≥ 1 → Steigerung bereit“) und §4 (nur bei **Isolationsübungen** darf der letzte Satz RIR 0–1 sein). Zu den Arm-Übungen im Katalog gehören aber auch Chin-up eng, Diamant-Liegestütz und Bank-Dips.
- **Problem:** Das Ritual drängt zu RIR 0. Bei Grundübungen widerspricht das §4. Und ein Satz mit RIR 0 verhindert bei jeder Übung „Steigerung bereit“.
- **Optionen:**
  1. **Ritual nur bei Arm-Isolationsübungen. Ein Ritual-Satz mit RIR 0 zählt für „Steigerung bereit“ wie RIR 1 (Empfohlen).** *Grund:* bleibt im Rahmen von §4 und bremst die Progression nicht.
  2. **Ritual ohne RIR-Vorgabe:** „Spannung“ heißt, den letzten Arm-Satz mit 3 s Halten in der Endposition zu beenden. *Grund:* kein Konflikt mit RIR. Das ändert aber die Ausführung (wie S9).
  3. **So lassen.** *Grund:* einfache Regel. Der Konflikt mit §4 und §6 bleibt.

### N6 · Entwürfe rechnen noch mit fünf Klassen — Redaktion · ✅ erledigt 10.12.
- **Fundstellen:**
  - `datenmodell-training.md` Abschnitt 1.1 („arme“ → `moench`) und Abschnitt 8 („Arme + Rumpf → Mönch“).
  - `mockups-training.md` Spiel-Annahme 6 (HSPU 70 % Magier, 30 % Mönch) und Annahme 10 (Netzdiagramm „Arme und Rumpf zusammen wie beim Mönch“), Bildschirm S5 (Verteilung auf fünf Klassen).
  - Gegen `spielzahlen.md` Entscheidung 4 (04.12.: Arme = Bogenschütze).
- *Erledigt 10.12.:* Texte in Datenmodell und Mockup-Notizen umgestellt. Der gezeichnete Bildschirm S5 zeigt noch fünf Klassen und wird beim nächsten Zeichnen angepasst.
- **Was tun:** Die Entwürfe beim nächsten Bearbeiten auf sechs Klassen umstellen: „arme“ → `bogenschuetze`, Trizeps- und Bizeps-Anteile an den Bogenschützen. Das Netzdiagramm hängt an der offenen Frage „sechs Achsen?“ (`spielzahlen.md` Z.130).

### N7 · Datenmodell und Auswertung definieren „schlechter“ verschieden — Redaktion · ✅ erledigt 10.12. (A16 an PROJEKTPLAN §6 angeglichen)
- **Fundstellen:** `datenmodell-training.md` Annahme A16 (≥ 1 Wdh. bzw. 10 % weniger) gegen `auswertung-vorlage.md` Abschnitt 5, Empfehlung B (mind. 10 % **und** mind. 2 Wdh. unter dem Schnitt der letzten 2 Einheiten oder RIR 2 tiefer, mit Ausnahmen).
- **Was tun:** Die Frage stellt schon die Auswertung-Vorlage (Runde 2). Danach A16 an die Antwort angleichen. Nicht doppelt fragen.

### N8 · Tagesziel wird nicht gespeichert — Redaktion · ✅ erledigt 10.12.
- **Fundstellen:** `datenmodell-training.md` Abschnitt 8 (`entry.goal` „neu ab jetzt speichern“, bisher nur in `active`) gegen PROJEKTPLAN §9 „Für Phase 1 schon wichtig“ (XP, Klassenlevel und Materialien sollen rückwirkend berechenbar sein) und §12 „Gespeicherte Daten je Satz“. Die Qualitäts-XP (§9.2) messen gegen das Tagesziel, das in den gespeicherten Einheiten fehlt.
- **Was tun:** In §9 „Für Phase 1 schon wichtig“ und §12 ergänzen: Das Tagesziel je Eintrag wird mitgespeichert. Für ältere Einheiten berechnet Phase 3 es aus dem vorherigen Eintrag nach der Regel in §12, so gut es geht. Die Umsetzung gehört in die nächste Bau-Session.

### N9 · Zwei Quellen in Abschnitt 11 falsch bzw. veraltet — Redaktion · ✅ erledigt 10.12.
- **Fundstellen:** `auswertung-vorlage.md` „Nebenbefunde zu Abschnitt 11“ gegen PROJEKTPLAN §11 („Nähe zum Versagen“, „Volumen“).
  - Der Link „Robinson 2024“ (`pubmed 38393985`) führt zu Refalo et al. 2024. Robinson ist `pubmed 38970765`.
  - Der Preprint „Pelland et al.“ ist erschienen (Pelland 2025, Sports Med, `pubmed 41343037`).
- **Was tun:** Beide Links in §11 korrigieren. Geprüft hat sie die Auswertungs-Session am 04.12.

### N10 · Geplanter Lauf: fester Tag oder Wochenaufgabe? — Entscheidung (vor Phase 2) · ✔ entschieden 10.12.: Wochenaufgabe bis Sonntag
- **Fundstellen:** `datenmodell-training.md` Abschnitt 2.3 und Annahme A13 (der Lauf ist eine Wochenaufgabe und verfällt am Sonntag) gegen PROJEKTPLAN §4 „Wochentage“ und §9.5 sowie ABLAUF E11 (verpasst = geplanter Wochentag ohne Training, Nachholen am nächsten Tag). Die Wochenleiste im Mockup zeigt den Lauf am Samstag.
- **Optionen:**
  1. **Wochenaufgabe: Der Lauf darf an jedem Tag der Woche stattfinden und gilt erst am Sonntagabend als verpasst (Empfohlen).** *Grund:* Laufen hängt am Wetter. Ein ausgelassener Lauf blockiert so keine Krafteinheit, und das Datenmodell ist schon darauf gebaut.
  2. **Fester Tag wie die Krafteinheiten, Nachholen am nächsten Tag.** *Grund:* Eine Regel für alles. Das ist bei Wetter und Beintag-Abstand unpraktisch.

---

## Für die umsetzende Session

1. Erledigt (✅): T2, T3, T12, T13, S2, S4, S5, S10, W1, D1, D4, P2, P3, U1, U2, U3. Offen: K1 (Technik-Links-Session). Neu: N2, N3, N4, N6, N7, N8, N9 (N7 erst nach der Auswertungs-Entscheidung).
2. Die Entscheidungen „vor Phase 2“ zuerst vorlegen (T1, T4–T10, A1, A2, D2, D3, K2, K3, N1, N10). Die übrigen (T11, S-Punkte, Z2, Z4, W-Punkte, P1, N5) vor Phase 3.
3. Bei D2 und D3 steht die Frage schon im Mockup-Entwurf, bei A2 die Grundfrage in der Auswertung-Vorlage. Nicht doppelt stellen. Z1, Z3 und Z5 sind entschieden.
