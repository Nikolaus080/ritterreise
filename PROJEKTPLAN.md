# Ritterreise – Projektplan

Calisthenics- und Hypertrophie-App für das iPhone mit optionalem Ritter-Spiel.
Gemeinsam abgestimmt am 03.12.2026. Änderungen hier eintragen, bevor gebaut wird.

---

## 1. Ziel und Rahmen

- **Ziel:** Hypertrophie und funktionaler, ausgeglichener Körper, dazu Skills lernen.
- **Hauptskills:** Handstand-Liegestütz (HSPU), Muscle-up, Planche, L-Sit → V-Sit.
- **Umfang:** 5 Krafteinheiten pro Woche (Push, Pull, Beine, Push, Pull), je 45–60 Min., dazu 1 Lauf (geändert 03.12. abends, vorher 4 + 2). Einstellbar, siehe Abschnitt 4.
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

**Übungskatalog je Ort und Muskelgruppe** (entschieden 03.12. abends)
- Für jeden Ort (Zuhause, Park, Gym) gibt es einen Katalog, sortiert nach **6 Muskelgruppen: Brust, Rücken, Arme, Schultern, Beine, Rumpf.** Laufen zählt extra (Ausdauer).
- Bei der Einrichtung (erster Start bzw. erster Besuch eines Orts) wählt man je Muskelgruppe die Übungen, die man nutzt. Die Vorschläge aus den Tabellen hier und in Abschnitt 4 sind vorausgewählt. Daraus baut die App den Plan.
- Park und Zuhause: klassische Calisthenics-Übungen. Gym: Geräte-Übungen. Die Skill-Leitern bleiben an allen Orten die Grundlage.
- Intern zählt die App das Wochenvolumen feiner (z. B. Bizeps/Trizeps, Quadrizeps/Beinbizeps/Gesäß/Waden, seitliche/hintere Schulter).
- Gym-Übungen haben statt Leiterstufen andere Hürden: **persönliche Rekorde**, berechnet aus dem Einstiegsgewicht.
- **Aufbau:** Split-Vorlagen mit festen Plätzen je Muskelgruppe und Supersatz-Paaren (Abschnitt 4). Die gewählten Übungen füllen die Plätze. Skills stehen am Anfang des Tages, an dem ihre Muskelgruppe dran ist.
- **Anzahl:** je Muskelgruppe (bzw. Untergruppe) und Ort **1–2 Übungen**. Bei 2 Übungen und 2 Terminen pro Woche: Termin 1 → Übung 1, Termin 2 → Übung 2. So läuft jede Übung 1 × pro Woche und bleibt steigerbar ([Kassiano 2022](https://pubmed.ncbi.nlm.nih.gov/35438660/)).
- **Skillbäume je Klasse** (entschieden 03.12. abends; Orientierung: [gymnasetips.com/calisthenics-skills](https://www.gymnasetips.com/calisthenics-skills/)). Jede Klasse hat eine **Wurzel** (Voraussetzung) und danach **Äste**. Jeder Ast ist eine Leiter (Abschnitt 5), die Leiterstufen sind die Talent-Caps. Ist die Wurzel geschafft, sind **alle Äste offen und frei wählbar**. Welche Skills trainiert werden, legen die Hauptskills in den Einstellungen fest.

| Klasse (Muskelgruppe) | Wurzel | Äste |
|---|---|---|
| Ritter (Brust) | 30 saubere Liegestütz | Einarmiger Liegestütz · Dips · Pseudo-Planche-Liegestütz |
| Assassine (Rücken) | 10 strikte Klimmzüge | Muscle-up (braucht zusätzlich 8 Ring-Dips, Dips-Leiter Stufe 3) · Front Lever · Einarmiger Klimmzug |
| Magier (Schultern) | Wand-Handstand 60 s | Handstand frei · HSPU · Planche (braucht Pseudo-Planche-Liegestütz) |
| Mönch (Arme + Rumpf) | Hollow Hold 30 s | L-Sit → V-Sit · Dragon Flag · Human Flag · Back Lever |
| Paladin (Beine) | tiefe Kniebeuge, Sprunggelenk beweglich | Pistol · Nordic Curl · Shrimp Squat |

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
- Zuhause: seitlich **Seitheben Hantel/Flasche** · hinten **Face Pull am Seilzug**, Reverse Fly Kurzhanteln vorgebeugt
- Park: seitlich **Y-Heben an den Ringen** · hinten **Face Pull an den Ringen**, T-Heben an den Ringen
- Gym: seitlich **Seitheben einarmig am Kabel**, Kurzhantel-Seitheben, Seitheben-Maschine · hinten **Face Pull am Kabel**, Reverse-Fly-Maschine · Drücken Kurzhantel-Schulterdrücken

*Arme*
- Zuhause: Bizeps **Curls am Seilzug, liegend**, Ring-Curls, Hammer-Curls Flasche · Trizeps **Trizeps über Kopf am Seilzug**, Ring-Trizeps-Extension, Diamant-Liegestütz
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

- **Rotation statt fester Wochentage:** Die App zeigt immer die nächste Einheit (A → B → C → D). Wochenziel: die geplanten Trainings (Standard 5 Kraft + 1 Lauf). (Wie Rotation und die festgelegten Wochentage weiter unten zusammenspielen, ist offen: `entwuerfe/konsistenz.md` T1.)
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
- **Volumen (Zählweise entschieden 10.12., Details `entwuerfe/auswertung-vorlage.md` Abschnitt 1):** Die App zählt harte Sätze (RIR ≤ 3) pro Muskelgruppe und Woche (Mo–So). Zielbereich 10–20 je feinem Muskel.
  - Der Hauptmuskel (`primary`) zählt 1 Satz, jeder Hilfsmuskel ½ Satz (fraktionale Zählung, Pelland 2025). Gerechnet wird genau, angezeigt gerundet.
  - Es zählen alle Arbeitssätze mit RIR ≤ 3, auch Skill- und Halte-Sätze. Aufwärm- und Testsätze sowie Läufe zählen nicht. Nach 4 Wochen echten Trainings prüfen: Liegen Schultern oder Rumpf auffällig hoch, zählen Halte-Sätze künftig nur ½.
  - Anzeige: 6 Gruppen als Balken mit Zielband, Arme, Beine und Schultern aufklappbar; die Rumpf-Gruppe zeigt Hüftbeuger und Adduktoren nur aufgeklappt. In der laufenden Woche zeigt ein heller Balkenteil, was laut Plan noch kommt. Unter 10: neutraler Text „unter dem Zielband“, kein Rot. Über 20: nur die Markierung „über dem Band“, keine Warnung.
- **Übung tauschen (alle Orte):**
  - Jeder Übungsplatz (z. B. „A1 Drücken“) hat je Ort eine Liste gleichwertiger Übungen für dieselben Muskeln.
  - In jeder Einheit: „Übung tauschen“ → Alternative wählen, „nur heute“ oder „ab jetzt an diesem Ort“.
  - Der Fortschritt wird je Übung gespeichert. Wer zurückwechselt, macht beim alten Stand weiter. Eine neue Übung startet mit dem Einstufungstest. Der Test setzt nur die Stufe dieser Übung; Level, Stand, Klassenlevel, Titel, gebrochene Siegel und Items im Spiel bleiben unverändert.
  - Skill-Leitern werden nicht getauscht, nur ihre Ortsvariante. Das Wochenvolumen pro Muskelgruppe bleibt gleich.
- **Plan individualisieren (beim ersten Start der App einstellen, später im Tab „Mehr“ änderbar; Wunsch 03.12. abends):**
  - Einstellbar: Krafttage pro Woche (2–6), Läufe pro Woche (eigener Wert), Split, Zeit pro Einheit (30 / 45 / 60 / 75 Min.), Schwerpunkt (Hypertrophie, Skills oder ausgeglichen), Hauptskills, Läufe pro Woche, Orte.
  - **Wochentage** (03.12. spät, für das Spiel): Man legt fest, an welchen Wochentagen trainiert wird. Die App schlägt sie aus dem Split vor (Standard: Mo–Sa, So Pause). Daran misst das Spiel verpasste Trainings; Nachholen am nächsten Tag zählt nicht als verpasst (Abschnitt 9.5).
  - Splits (entschieden 03.12. abends):

| Split | Krafttage | Wochenablauf |
|---|---|---|
| Ganzkörper | 2–3 | jede Einheit alle Muskelgruppen |
| Ober-/Unterkörper | 4 | Einheiten A–D |
| **Push/Pull/Beine/Push/Pull + Lauf** (Standard für den Nutzer) | 5 Kraft + 1 Lauf | Push, Pull, Beine, Push, Pull, Laufen, Pause |
| Ober-/Unterkörper + Skill-Tag | 5 | A–D plus kurzer Skill-Tag |
| Push/Pull/Beine | 3 oder 6 | bei 3 Tagen jeder Muskel nur 1 × pro Woche → Hinweis |

  - Kein Bro-Split (ein Tag pro Muskelgruppe).
  - **Vorschlag nach Krafttagen:** Man wählt die Krafttage, die App wählt den Split vor (2–3 Ganzkörper, 4 Ober-/Unterkörper, 5 Push/Pull/Beine/Push/Pull + Lauf, 6 Push/Pull/Beine × 2). Änderbar.
  - Grundlage: jeder Muskel ≥ 2 × pro Woche ist etwas besser als 1 × ([Schoenfeld 2016](https://pubmed.ncbi.nlm.nih.gov/27102172/)).
  - **Laufen zählt als Beintag für Spiel und Häufigkeit,** nicht für das Volumen: Ein Lauf gibt Paladin-XP (Beine) und Mana für eine Spezialattacke (Abschnitt 9) und erfüllt „Beine 2 × pro Woche“. Im Wochenvolumen steht er getrennt und zählt nicht als harte Sätze. Grund: Laufen lässt die Beine bei Trainierten kaum wachsen ([Konopka & Harber 2014](https://pubmed.ncbi.nlm.nih.gov/24508740/)) und stört das Beinwachstum etwas ([Wilson 2012](https://pubmed.ncbi.nlm.nih.gov/22002517/)).
  - **Supersätze im Push/Pull/Beine-Split:** Partner ohne gemeinsame Hauptmuskeln, z. B. Brust + Seitheben, Trizeps + Rumpf, Rücken + Rumpf, Bizeps + hintere Schulter, Quadrizeps + Waden, Beinbizeps + Adduktoren.
  - **Skills je Tag (Push/Pull/Beine):** Push HSPU + Planche, Pull Muscle-up + L-Sit, Beine Pistol bzw. Nordic + Kompression/V-Sit. Dragon Flag und Hollow Hold an einem Pull-Tag.
  - Die App baut die Einheiten aus den Plätzen der Split-Vorlage und den gewählten Übungen. Ziel: 10–20 harte Sätze pro Muskelgruppe und Woche. Reicht die Zeit nicht, zeigt die App einen Hinweis.
  - Weniger Zeit → zuerst weniger Isolationsübungen. **Bei 30 Min. nur 1 Skill pro Einheit** (ca. 8 Min.), die Skills wechseln sich ab.
  - Ein Planwechsel ändert keine Stufen, Gewichte oder Spielstände.
  - Phase 1 ist mit A–D gebaut, Push/Pull/Beine/Push/Pull kommt mit dem Plan-Anpassen dazu.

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

### Laufen (entschieden 03.12. abends)
- **1 geplanter Lauf pro Woche, abwechselnd:**
  - Woche 1: locker (30–45 Min., Sprechen möglich)
  - Woche 2: Intervalle (z. B. 6–8 × 400 m auf der Laufbahn, 90 s Pause)
- **Weitere Läufe optional eintragbar** (zusätzliches Training). Sie zählen für Ausdauer, Spiel und Lauf-Log, sind aber nie Pflicht.
- Laufen zählt als Beintag für Spiel und Häufigkeit, nicht als harte Sätze (siehe Plan individualisieren).
- Nicht am Tag direkt vor einem Beintag. Im Standard-Split liegt der Lauf vor dem Ruhetag.
- Weniger Laufen stört den Muskelaufbau weniger ([Wilson 2012](https://pubmed.ncbi.nlm.nih.gov/22002517/)).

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
- **Human Flag:** Seitstütz 60 s → senkrechtes Halten an der Stange → gehockte Flagge → ein Bein → Straddle → voll
- **Back Lever:** Skin the Cat → German Hang → Tuck → Advanced Tuck → ein Bein → Straddle → voll
- **Shrimp Squat:** unterstützt → auf erhöhtem Knie → voll → mit Rucksack
- Ergänzungen bestehender Leitern: Muscle-up mit Stufe „mit Schwung“ vor „strikt“; Pistol mit „Ferse erhöht“ und „negativ“; Dragon Flag mit „hängendes Knie-/Beinheben“ und „ein Bein“; Planche mit „ein Bein“ und „voll“.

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
  6. Einstufungstests, Downgrades und Übungswechsel senken nie Level, Stand, Klassenlevel oder Titel im Spiel. Gebrochene Siegel bleiben offen.
- **Kein geplanter Deload** (entschieden 03.12. abends). Werden innerhalb einer Woche ≥ 2 Übungen schlechter, zeigt die App einmalig den Hinweis „Erholung prüfen: Schlaf, Essen, Stress“ mit der Option **„diese Woche leichter“** (RIR 3–4, keine Level-ups, Sätze normal). Sonst greift nur der Downgrade je Übung. Für Krankheit, Verletzung oder Urlaub gibt es den Pause-Modus (`ABLAUF.md`).
  - **„Schlechter“ heißt (entschieden 10.12.):** gleiche Übung, gleiches Gewicht, gleiche Stufe, gleiches Tempo und gleicher Ort, und die Summe der Wdh. bzw. Sekunden liegt mindestens 10 % **und** mindestens 2 Wdh. (bzw. 3 s) unter dem Schnitt der letzten 2 Einheiten, oder gleiche Leistung mit RIR um 2 oder mehr niedriger. Der Hinweis kommt, wenn das in einer Woche (Mo–So) bei ≥ 2 verschiedenen Übungen passiert.
  - Zählt nie als schlechter: Einheiten direkt nach Level-up, neuem Gewicht oder neuer Tempo-Variante, Testsätze, die erste Einheit nach dem Pause-Modus, Einheiten in einer Woche „diese Woche leichter“.
  - Der Hinweis nennt die beiden Übungen mit Zahlen (z. B. „Klimmzug: 22 → 17 Wdh.“), erscheint höchstens einmal pro Woche und bietet „diese Woche leichter“ oder „normal weitertrainieren“. Keine tägliche Befindens-Abfrage. Die Schwellen sind Praxisregeln ohne Studie, nach einigen Wochen prüfen.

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

- **Auswertung (entschieden 10.12., Details und Quellen `entwuerfe/auswertung-vorlage.md`, Handy-Skizzen https://claude.ai/artifact/KyJ8bEzHVgR8xSyYbHU8db):**
  - **Wochenvolumen** pro Muskelgruppe mit Zielband (Zählweise Abschnitt 4).
  - **Rekorde** je Übung über alle Orte, der Ort steht als Etikett dabei: meiste Wdh. bei gleichem Gewicht und gleicher Stufe · höchstes Gewicht (mit mindestens unterem Bereichsende) · längste saubere Haltezeit je Stufe · neue Leiterstufe. Gleichstand ist kein Rekord. Ein Rekord braucht die gleiche oder eine schwerere Bedingung (gleiches oder mehr Gewicht, gleiche oder höhere Stufe, gleiches Tempo). Testsätze des Einstufungstests sind Startwerte, keine Rekorde.
  - **Geschätztes 1RM** nur bei Übungen mit kg (v. a. Gym), aus Sätzen mit Wdh. + RIR ≤ 10 (Epley), nur als Verlaufslinie mit dem Etikett „geschätzt“, keine Rekord-Meldung.
  - Dieselbe Rekord-Definition gilt im Spiel (Abschnitt 9, `entwuerfe/konsistenz.md` A2).
  - **Drei Diagramm-Ansichten**, kein Dashboard: ① Wochenvolumen als Balken mit Zielband. ② Verlauf je Übung: Linie aus dem besten Satz je Einheit (Wdh., Sekunden oder geschätztes 1RM); jede Leiterstufe ist ein eigenes Teilstück mit senkrechter Marke beim Stufenwechsel; Zuhause und Park in einer Linie mit unterschiedlicher Punktform, Gym-Übungen mit eigenen Linien. ③ Lauf-Verlauf.
  - Ein Diagramm pro Karte, volle Breite, ca. 180 px hoch. Zeitraum 12 Wochen (Standard) / 6 Monate / alles. Direkt beschriftet statt Legende, Antippen eines Punkts zeigt Datum, Sätze und Ort. Eigenes SVG, keine Bibliothek. Keine Tonnage, keine Kalender-Heatmap. Das Netzdiagramm der Klassen gehört zum Spiel, nicht in die Statistik.
- **Lauf-Log (entschieden 10.12.):** Art (locker/Intervall), Dauer, Strecke; die Pace (min/km) rechnet die App. Bei Intervallen zusätzlich Anzahl, Strecke je Intervall und Ø Zeit je Intervall. Bei allen Läufen Anstrengung 0–10 (optional), bei locker das Häkchen „Sprechen war möglich“. Kein GPS: Die Werte kommen von der Uhr oder einer Lauf-App.
  - Auswertung: Diagramm „Locker“ (Pace der Läufe mit „Sprechen möglich“), Diagramm „Intervalle“ (Ø Zeit je Intervall, getrennt nach Intervall-Strecke), darunter alle Läufe mit Etikett „geplant“ oder „freiwillig“. Monats-Kilometer als neutrale Zahl, ohne Kilometerziel.
- **Motivation (entschieden 10.12.):** ruhige Kompetenz-Rückmeldung. Rekorde und Level-ups erscheinen ruhig in „Einheit beendet“ und gesammelt in „Fortschritt“. Monatsrückblick, z. B. „Seit Oktober: Klimmzug +3 Wdh., Planche Stufe 2 → 3, 4 Läufe“. Volumen im Band als grünes Häkchen, darunter neutral. Gesamtzahl der Einheiten nur als Zahl. Keine Abzeichen.
  - Bewusst weggelassen: Serien und Tageszähler, Kalender mit Lücken, „verpasst“-Zähler und Prozent-Erfüllung des Plans, Rot, Ausrufezeichen, Mahn-Benachrichtigungen, Vergleiche und Ranglisten, Tonnage, Kalorien, Körpergewicht. Wochen im Pause-Modus sind in Diagrammen grau hinterlegt, nicht als Lücke gezeigt. Das Wachfeuer erscheint nicht in der Statistik.
- **Aufwärmen (optional, entschieden 03.12. abends):** kurze **Checkliste zum Abhaken** (ca. 3 Min., kein Timer), danach **Aufwärmsätze**.
  - Checkliste je Tag-Typ, 3 Punkte:

| Tag | 1 | 2 | 3 |
|---|---|---|---|
| Push (bzw. Oberkörper A) | 1 Min. locker bewegen | Handgelenke im Vierfüßlerstand vor/zurück | Scapula-Liegestütz 10 × |
| Pull (bzw. Oberkörper C) | 1 Min. locker bewegen | Schulterkreisen, passiv hängen 20 s | Scapula-Klimmzug 8 × |
| Beine (bzw. B, D) | 1 Min. locker bewegen | Hüftkreisen, Knie zur Wand (Sprunggelenk) | tiefe Hocke 30 s |
| Ganzkörper | 1 Min. locker bewegen | Handgelenke + Hüfte | Scapula-Liegestütz 10 × |
| Lauf | 5 Min. locker einlaufen | – | vor Intervallen 3 Steigerungsläufe |

  - **Aufwärmsätze** plant die App vor dem ersten Skill und der ersten schweren Grundübung ein: Calisthenics 1 Satz eine Stufe leichter (bzw. halbe Wdh.), Gym 50 % × 8 und 75 % × 3 des Arbeitsgewichts. Sie zählen nicht für Volumen, Steigerung oder XP und lassen sich überspringen.
  - Bewegung statt langes Dehnen: Aufwärmen verbessert die Leistung meist ([Fradkin 2010](https://pubmed.ncbi.nlm.nih.gov/19996770/)), statisches Dehnen unter 60 s pro Muskel schadet kaum ([Behm 2016](https://pubmed.ncbi.nlm.nih.gov/26642915/)).
- **Technik-Hinweise (entschieden 03.12. abends):** ein kleines ⓘ pro Übung. Es öffnet einen **geprüften Link zu einem kurzen Video oder Bild, das die Bewegung einmal zeigt**, und zwar **je Leiterstufe** bzw. je Gym-Übung. Der Link öffnet sich in Safari bzw. der YouTube-App, nichts wird eingebettet (Datenschutz, CSP `default-src 'self'`). Keine Merksätze. Dazu ein **freies Notizfeld je Übung** (z. B. „Griff 2 cm breiter“), gespeichert nur auf dem iPhone. Jeder Link wird beim Bauen geprüft (erreichbar, zeigt genau diese Stufe).

## 9. Spiel „Ritterreise“ (optional, in den Einstellungen abschaltbar)

Neu gefasst am 03.12. spät: Entscheidungen aus `ABLAUF.md` (E1–E8, Karte, alle Klassen gleichzeitig) und das Konzept des Bereichs Skilltree & Klassen. Alle Zahlen sind Richtwerte, feinjustiert wird in Phase 3. Klickbare Probe: [Talentbaum-Probe](https://claude.ai/artifact/Dkg9zWwToGXsnMTV4RCDoP) (privat, Version 6 vom 04.12.: Äste als Leitern, Siegel je Ast, Entwurf aller Talente).

Das Training bleibt ruhig: nach einem Satz höchstens ein kleines „+XP“. Das Spiel liegt im eigenen Tab **Abenteuer**. Ist das Spiel aus, zeigt die App nur nüchterne Statistik: Netzdiagramm und Wochen-Streak.

**Grundregel:** Das Spiel belohnt nur. Es verändert nie die Trainingsvorgaben (Sätze, Stufen, Gewichte bleiben wie in Abschnitt 4–6).

**Prolog: vom Bauern zum Prinzen**
- Man beginnt als **Bauer**: einfache Schuhe, Lederhose, ein Stofffetzen als Oberteil, keine Waffe.
- Der Einstufungstest (Abschnitt 6) ist die erste Geschichte: „Der Dorfälteste prüft den Neuen.“ Jede getestete Übung ist eine kleine Prüfung.
- Sind alle Übungen einmal getestet, gibt es die erste Truhe mit garantierter **Mistgabel**.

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
| Arme + Rumpf | Mönch |
| Beine | Paladin |

- Übungen für mehrere Muskelgruppen verteilen ihre XP nach einem **XP-Profil**. Beispiele: Dips 70 % Ritter, 30 % Mönch (Trizeps) · Klimmzüge 80 % Assassine, 20 % Mönch (Bizeps) · HSPU-Leiter 70 % Magier, 30 % Mönch · Planche-Leiter 70 % Magier, 30 % Mönch (Rumpf). Die Profile für alle Übungen kommen in Phase 3 neben die Muskelgruppen-Zuordnung in `js/plan.js`.
- **Lauf:** gibt Grund-XP, **Paladin-XP** (Beine, nach Dauer und Intensität) und **Mana**: eine Ladung für eine Spezialattacke deiner Wahl. Zusätzliche Läufe zählen auch (Abschnitt 4).
- Von Klassenlevel n nach n + 1 braucht man **100 + 50 × (n − 1)** Klassen-XP. Bei etwa 120 Klassen-XP pro Klasse und Woche: Klassenlevel 5 nach etwa 6 Wochen, 10 nach etwa 5 Monaten, 15 nach etwa einem Jahr.
- **Ausgeglichenheit:** Die schwächste Klasse bekommt Bonus-XP.
- Der Charakterbogen zeigt die fünf Klassenlevel als Netzdiagramm. Sie ersetzen die früheren Werte (Stärke, Kletterkraft, Standfestigkeit, Balance, Ausdauer).

**XP-Boni**
- Wachfeuer: + 5 % pro Woche in Folge, höchstens + 25 % (siehe 9.8).
- Alle dauerhaften XP-Boni zusammen (Wachfeuer, Talente, Items) **höchstens + 50 %**, damit niemand zu schnell levelt. Ein XP-Trank gilt einmalig zusätzlich.
- „Diese Woche leichter“ (Abschnitt 6) zählt als normales Training.

### 9.3 Stände

| Stand | Voraussetzung |
|---|---|
| 1 Bauer | Start |
| 2 Freibauer | Level 2. Das erste Monster erscheint. |
| 3 Knappe | alle 4 Bauern-Talente gesetzt (frühestens Level 5). Die Klassentore werden sichtbar. |
| 4 Waffenträger | Level 10 + erster Endboss besiegt |

- **Bauern-Talente** (der gemeinsame Stamm im Skilltree): Spielerlevel 2–5 geben je 1 Punkt dafür. Jedes gesetzte Talent zeigt das nächste.
  - Fleiß: + 5 % Spieler-XP
  - Zähigkeit: + 10 % Lebenspunkte
  - Feldscher: Training heilt 10 % mehr
  - Glückspilz: Truhen öfter selten
- Danach gibt das Spielerlevel keine Punkte mehr, nur noch Lebenspunkte.
- Ab Knappe laufen **alle fünf Klassen gleichzeitig**. Es gibt keine Klassenwahl, keinen Klassenwechsel, keine Gilde und keine Zweitklasse.

### 9.4 Klassen und Skillbäume

**Rollen im Kampf**

| Klasse | Muskelgruppe | Rolle | Fähigkeit bei jeder Übung |
|---|---|---|---|
| Ritter | Brust | Allrounder | Schlag: Schaden, etwas Abwehr, Resistenzen |
| Paladin | Beine | Tank | Schild: viele Lebenspunkte, fängt Schaden ab |
| Assassine | Rücken | Kritischer Schaden | Klinge: Chance auf kritischen Treffer, Ausweichen |
| Mönch | Arme + Rumpf | Heiler | Faust: etwas Schaden, heilt Lebenspunkte |
| Magier | Schultern | Elementarschaden | Zauber: Feuer, Eis, Blitz, nutzt Verwundbarkeiten |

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
- Welche Äste wachsen, entscheidet das Training. Die Hauptskills in den Einstellungen legen fest, welche Leitern trainiert werden.

**Skillpunkte und Umskillen**
- **1 Skillpunkt je Klassen-Aufstieg (ab Klassenlevel 2, also Klassenlevel − 1 Punkte), nur für diese Klasse.** Punkte sammeln sich auch schon vor dem Klassentor und warten dort.
- Bei etwa 14 Punkten pro Klasse im ersten Jahr und 30 Talent-Rängen pro Klasse (Mönch 40) muss man wählen, wo man stark sein will.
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

**Titel**
- Jede Klasse hat 4 Titel. Es zählt der Ast der Klasse, in dem man am weitesten ist: ab 25 % der Leiter Titel 1, ab 50 % Titel 2, ab 75 % Titel 3, gemeistert Titel 4. Im Gym zählen die persönlichen Rekorde. Titel gibt es erst, wenn das Klassentor offen ist (so in der Probe umgesetzt).

| Klasse | Titel 1 → 4 |
|---|---|
| Ritter | Ritter → Edelritter → Bannerherr → **Prinz** |
| Assassine | Schattenläufer → Assassine → Meister der Klinge → **Schattenfürst** |
| Magier | Magier → Zauberer → Erzmagier → **Hüter des Turms** |
| Mönch | Mönch → Kampfmönch → Meister des Gleichgewichts → **Erleuchteter** |
| Paladin | Paladin → Ordensritter → Hochpaladin → **Großmeister des Ordens** |

- **Charaktername** = der Titel der Klasse, in der man am weitesten ist (z. B. „Edelritter“). Ist eine passende Sonderklasse freigeschaltet und die zweite Klasse fast gleich weit, trägt man deren Namen.
- Jeder neue Titel ist eine kleine Zeremonie mit dem ersten Teil seines Item-Sets.

**Sonderklassen** – nur dort, wo ein Skill wirklich zwei Muskelgruppen verbindet. Freigeschaltet durch Meistern des Brückenskills, mit eigener Kombi-Attacke und eigenem Set. Die Kombi-Attacke braucht beide Skills in derselben Woche.

| Brückenskill | Klassen | Sonderklasse | Kombi-Attacke (Idee) |
|---|---|---|---|
| Muscle-up | Assassine + Ritter | Klingentänzer | Doppelschlag |
| Back Lever | Ritter + Mönch | Templer | Schlag, der heilt |
| Planche | Magier + Ritter | Runenritter | Waffe mit Element |
| Human Flag | Assassine + Magier | Schattenmagier | kritischer Elementartreffer |

**Geheimer Weg: König**
- Sichtbar, sobald alle fünf Klassen Titel 1 haben.
- Endziel **König**: alle fünf Klassen mit Titel 4. Nur mit dem ausgeglichensten Training erreichbar.

**Persönliche Rekordziele im Gym – abhängig vom Startniveau**
- Die App berechnet die Ziele aus dem Einstiegsgewicht bzw. der letzten Leistung, nicht aus festen Zahlen.
- Grundidee: Jedes Ziel soll für alle etwa gleich lange dauern (Richtwert 6–10 Wochen regelmäßiges Training). Einsteiger machen schnell große Sprünge, Trainierte nur noch kleine.

| Erfahrung | Abstand zum nächsten Ziel |
|---|---|
| Einsteiger | etwa + 60–100 % Leistung |
| Fortgeschritten | etwa + 25–40 % |
| Erfahren | + 2–3 Wdh. oder nächste Gewichtsstufe (etwa + 10–15 %) |

- Nach jedem erreichten Ziel berechnet die App das nächste aus dem dann aktuellen Stand neu.

### 9.5 Kampf

- **Ab Freibauer (Level 2)** wartet auf der Karte ein Monster. Gekämpft wird rundenbasiert im Pokémon-Stil.
- **Ablauf nach „Einheit beenden“:**
  1. Kampfbildschirm: oben rechts das Monster mit Lebenspunkte-Balken, unten links deine Figur mit ihrem Balken.
  2. Jede abgeschlossene Übung ist eine Runde und löst die Fähigkeit ihrer Klasse aus (9.4). Schaden ≈ Übungs-XP × Boni.
  3. Danach eine geladene Spezialattacke einsetzen.
  4. Die XP-Balken für Spielerlevel und Klassen füllen sich.
  5. Ist das Monster besiegt: Truhe (9.7) und ein Feld weiter auf der Karte.
- **Du:** Lebenspunkte **100 + 10 × Spielerlevel**. Deine Stärke je Klasse wächst mit ihrem Klassenlevel. Jedes Training (Einheit oder Lauf) heilt 30 %.
- **Monster:** Lebenspunkte und Kampfkraft. Jedes Monster ist gegen einen Trainingsbereich verwundbar (Schaden × 1,5), z. B. „Steintroll: kritischer Schaden durch Bein-Übungen“. So lenkt das Spiel auf schwache Bereiche.
- **Kampflänge:** Spätere Regionen haben weniger, aber längere Kämpfe. Die Lebenspunkte der Monster werden so eingestellt, dass eine Karte etwa 4 Wochen dauert. Bessere Ausrüstung und Talente machen Kämpfe kürzer.

| Region | Kämpfe | Einheiten pro Kampf |
|---|---|---|
| Dorf | ~10 | 2 |
| Wald | ~8 | 2–3 |
| Gebirge | ~7 | 3 |
| Sümpfe | ~6 | 4 |
| Drachenburg | ~5 | 4–5 |
| Wüste | Zahlen in Phase 3 | |
| Eislande | Zahlen in Phase 3 | |
| Unterwelt | Zahlen in Phase 3 | |
| Endlos-Modus | zufällig gemischte, stärkere Karten | |

- **Das Monster greift nur an, wenn ein geplantes Training ausfällt.**
  - Die Trainingstage wählt man bei der Einrichtung (Abschnitt 4). Geplante Ruhetage sind sicher.
  - Ein ausgefallenes Training zählt nicht als verpasst, wenn man es am nächsten Tag nachholt.
  - Normales Monster: etwa **17 % deiner Lebenspunkte pro verpasstem Training**. Eine Woche ohne Training (6 verpasste Trainings) heißt besiegt.
  - **Endboss:** dreifacher Schaden (etwa 50 %). Nach 2–3 verpassten Trainings ist man besiegt.
- **Niederlage (0 Lebenspunkte):** zurück an den **Anfang der Karte**, der Fortschritt im aktuellen Spielerlevel fällt auf den Levelanfang zurück. Klassen-XP, Level, Skillpunkte, Items und Gold bleiben.
- **Pause-Modus „Im Kloster gesund pflegen“:** für krank, verletzt, Urlaub und Prüfungszeiten. Unbegrenzt, mit Bestätigung. Monster greifen nicht an, das Wachfeuer pausiert und fällt nicht auf null. Nach mehr als 7 Tagen schlägt die App einen sanften Wiedereinstieg vor.

**Bosse und Prüfungen**
- Ein Level-up einer Übung = „Prüfung beim Waffenmeister“.
- Der monatliche Maximaltest = Endboss der Region (z. B. der Drache).

### 9.6 Welt und Karte

- Regionen: Dorf → Wald → Gebirge → Sümpfe → Drachenburg → Wüste → Eislande → Unterwelt → Endlos-Modus. **Jede Region ist eine Feldkarte** mit 3–4 Gebieten von links nach rechts und dem Endboss am Ende (Vorbild: verzweigte Feldkarte, eigener Stil).
- Etwa 4 Wochen pro Karte bei regelmäßigem Training. Der Endboss fällt mit dem monatlichen Maximaltest zusammen.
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

### 9.7 Truhen, Ausrüstung, Händler

**Truhen** – nur für besiegte Monster und auf Schatzfeldern. Nach einer Einheit gibt es Materialien, aber keine Truhe. So bleibt die Truhe etwas Besonderes.

| Truhe | Wann |
|---|---|
| Holz | normales Monster |
| Silber | Monster ohne Schaden besiegt, Schatzfeld |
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
| Bauer | – | Stofffetzen | Lederhose | Einfache Schuhe | – (Mistgabel aus der ersten Truhe, siehe Prolog) | – |
| Freibauer | Gugel | Tunika | Wollhose | Stiefel | Eichenknüppel | – |
| Knappe | – | Gambeson (mit Handschuhen) | Rote Beinlinge | Reitstiefel | Kurzschwert | Faustschild |
| Waffenträger | Eisenhut mit Kettenhaube | Kettenhemd mit Waffenrock | Lederhose mit Kniekacheln | Schaftstiefel | Schwert | Holzschild |

  - Ob man die Stand-Teile fest beim Aufstieg oder über Truhen und Händler bekommt, ist offen (`entwuerfe/konsistenz.md` W3).
- **Item-Sets je Titel:** Jeder Titel und jede Sonderklasse hat ein komplettes Set für alle 8 Plätze. Es fallen vor allem Teile aus dem Set des aktuellen Charakternamens, daneben Teile früherer Titel. Set-Teile geben Boni für ihre Klasse, ein komplettes Set gibt einen Set-Bonus.
  - Aufwand Pixel-Art: 20 Titel-Sets + 4 Sonderklassen-Sets × 8 Teile ≈ 190 Teile. Dazu kommen die Stand-Teile (4 Stände, je 4–6 Teile) mit ihren Verbesserungsstufen sowie Monster, Felder und Endboss für 8 Regionen (Abschnitt 9.6). Die Gesamtzahl hängt noch an der Zahl der Sonderklassen (`entwuerfe/konsistenz.md` S1).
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
- Streak-Bonus: + 5 % XP pro Woche in Folge, höchstens + 25 %. Bricht die Serie, fällt der Bonus auf null.
- 1 Joker pro Monat, weitere über Joker-Amulette. Der Pause-Modus hält das Wachfeuer an.

**Schatzkammer:** Echte, selbst festgelegte Belohnungen, die mit Gold freigeschaltet werden.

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
| Magier | „Halte-Zauber“: Im Halte-Timer (Handstand, Planche) leuchtet jede Sekunde eine Rune auf, bei der Zielzeit ist der Zauber gewirkt. Bei HSPU und Schulterdrücken gibt jede saubere Wiederholung eine Rune. Keine zusätzliche Eingabe. (entschieden 03.12. spät, ersetzt die Zauberspruch-Intervalle beim Lauf) |

- **Belohnung** (entschieden 03.12. spät): Ein gehaltenes Ritual gibt **+ 10 % Klassen-XP** für die Klasse des Rituals. Das zählt zur + 50 %-Grenze. Gehalten heißt: Ritter alle Sätze als sauber markiert · Assassine alle Rücken-Sätze im Tempo · Mönch die geführte Atmung in den Pausen genutzt · Magier alle Halte- bzw. Skill-Sätze mit vollen Runen · Paladin das Gelübde der Woche erfüllt (der Bonus gilt dann rückwirkend für die Paladin-XP dieser Woche).

**Wichtig:** Klassen, Talente, Spezialattacken und Rituale ändern nie Sätze, Stufen oder Gewichte. Alle Siegel sind Ziele, die im normalen Plan ohnehin vorkommen.

**Passt alles zusammen?**
- Ein Wert für alles: Leistung gegen das eigene Tagesziel ergibt Übungs-XP, Klassen-XP und Schaden. Wer gut trainiert, kommt weiter, egal auf welchem Niveau.
- Wer nach Plan trainiert, nimmt keinen Schaden. Druck entsteht nur durch echtes Aussetzen. Krankheit, Verletzung und Klausuren deckt der Pause-Modus, damit niemand krank trainiert, um seinen Spielstand zu retten.
- Mehr als eine Einheit und ein Lauf pro Tag zählen nicht.

**Grafik:** eigener Pixel-Stil als SVG (32 × 40 Pixel pro Figur, Kleidung als Ebenen), keine fremden Grafiken.

**Für Phase 1 schon wichtig:** Jeder Satz wird mit Übung, Muskelgruppe, Wdh./Sekunden, kg, RIR und Datum gespeichert. Daraus kann Phase 3 XP, Klassenlevel und Materialien rückwirkend berechnen, sodass kein Training verloren geht.

## 10. Phasen und Abnahme

| Phase | Inhalt | Abnahme |
|---|---|---|
| **1 – Grundversion** (vor dem 14.12.) | Rotation A–D, Ortswahl Zuhause/Park/Gym mit Ersatzübungen, Gym einrichten, Übung tauschen, Sätze eintragen mit Vorbefüllung, Pausen- und Halte-Timer, Leitern, Level-up/Downgrade, Einstufungstest, Gewichtsinventar, Export/Import, installierbar und offline | Eine Woche echtes Training zuhause und im Park. Daten überleben einen Neustart. Export und Import funktionieren. Offline funktioniert. |
| **2 – Auswertung** | Diagramme, Rekorde, Wochenvolumen, Lauf-Log, Aufwärmen, Technik-Hinweise, Erholungs-Hinweis mit „diese Woche leichter“ (kein Deload), Plan individualisieren (Krafttage, Läufe, Split, Zeit, Wochentage), Übungskatalog mit Auswahl bei der Einrichtung, eigene Übungen, Push/Pull/Beine-Split | Eine Woche Test, danach Feedback |
| **3 – Ritterreise** | Prolog als Bauer, Spieler- und Klassenlevel, Stände, Skillbäume mit Siegeln und Spezialattacken, Kampfbildschirm, Feldkarte, Truhen, Ausrüstung mit Sets, Händler/Tausch/Schmied, Materialien, Wachfeuer, Pause-Modus, Schatzkammer, Schalter Spiel an/aus | Eine Woche Test, danach Feedback |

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
| Deload | Expertenkonsens, kaum harte Daten. Einzige kontrollierte Studie: Muskelwachstum mit und ohne Deload gleich, Beinkraft mit Deload etwas geringer | [Bell 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10511399/), [Coleman 2024](https://pubmed.ncbi.nlm.nih.gov/38274324/) |
| Indirekte Sätze | Hilfsmuskeln mit ½ Satz zu zählen erklärt die Daten am besten; 12–20 Sätze guter Standard bei Trainierten | [Pelland 2025](https://pubmed.ncbi.nlm.nih.gov/41343037/), [Baz-Valle 2022](https://pubmed.ncbi.nlm.nih.gov/35291645/) |
| Geschätztes 1RM | Formeln bis etwa 10 Wdh. brauchbar; RIR lässt sich zu den Wdh. addieren; RIR-Schätzungen liegen etwa 1 Wdh. daneben | [Reynolds 2006](https://pubmed.ncbi.nlm.nih.gov/16937972/), [Mayhew 2008](https://pubmed.ncbi.nlm.nih.gov/18714230/), [Zourdos 2016](https://pubmed.ncbi.nlm.nih.gov/26049792/), [Halperin 2022](https://pubmed.ncbi.nlm.nih.gov/34542869/) |
| Leistungsabfall | Kurzfristige Einbrüche sind normal, kein einzelner Marker ist sicher; Selbstauskünfte zeigen Belastung am empfindlichsten | [Meeusen 2013](https://pubmed.ncbi.nlm.nih.gov/23247672/), [Saw 2016](https://pubmed.ncbi.nlm.nih.gov/26423706/) |
| Rückmeldung | Positive Rückmeldung stärkt die innere Motivation, erwartete Belohnungen schwächen sie eher; Selbstbeobachtung wirkt am stärksten | [Deci, Koestner & Ryan 1999](https://pubmed.ncbi.nlm.nih.gov/10589297/), [Michie 2009](https://pubmed.ncbi.nlm.nih.gov/19916637/), [Silverman & Barasch 2023](https://www.colorado.edu/business/faculty-research/2023/04/19/or-track-how-broken-streaks-affect-consumer-decisions) |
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
- Neu für Phase 2 (Auswertung, 10.12.): Jede Übung markiert ihren Hauptmuskel ausdrücklich (`primary`, auch bei eigenen Übungen). Die übrigen Einträge in `muscles` zählen als Hilfsmuskeln (½ Satz, Abschnitt 4).
- Neu für Phase 2: Lauf-Eintrag mit Art (`type`: locker, intervall), Dauer (s), Strecke (m), optional Anstrengung (`effort`, 0–10), bei locker „Sprechen möglich“ (`talk`, ja/nein), bei Intervallen Anzahl (`intervals`), Strecke je Intervall (`intervalDist`, m) und Ø Zeit je Intervall (`intervalAvg`, s), dazu geplant oder freiwillig (`planned`). Die Pace wird berechnet, nicht gespeichert.

**Design (umgesetzt 03.12., Version 1.1)**
- Farben wie in Abschnitt 1. Schriften als Latin-Ausschnitt der offiziellen Google-Fonts-Dateien in `fonts/` (Inter 400–700 variabel, Cinzel 700), Lizenzen `fonts/OFL-*.txt`.
- Einheit: immer eine Übung aufgeklappt (Satz-Editor mit Stepper, Gewichts- und RIR-Knöpfen), die anderen eingeklappt. Nach einem Satz springt die App zum Supersatz-Partner bzw. zur nächsten offenen Übung.
- Icon: Topfhelm mit roter Feder auf Pergament.
- Tab-Leiste in Phase 1 (`index.html`): Heute · Leitern · Einstellungen. Plan und Mockups nennen außerdem „Mehr“ (§4), „Abenteuer“ (§9) und „Fortschritt“ (Mockups). Welche Tabs es am Ende gibt, ist offen (`entwuerfe/konsistenz.md` N1).

**Technik**
- Speicher: IndexedDB, Speicher „kv“ (Einstellungen, Stufen, Übungszustand, Einstufung, Meta, laufende Einheit) und „sessions“ (abgeschlossene Einheiten). Die laufende Einheit wird nach jeder Eingabe gespeichert.
- Offline: Service Worker mit fester Dateiliste (`sw.js`). Bei jeder Änderung `VERSION` in `sw.js` und `js/version.js` erhöhen (Test prüft beides).
- Lokal testen: `npm test`, Server `node tools/serve.mjs` → http://localhost:8799/. Icons neu erzeugen: `node tools/make-icons.mjs`. Offline-Start prüfen: `node tools/offline-check.mjs` (headless Edge, da der eingebaute Browser von Claude keine Service Worker zulässt). Port 8765 ist von AnkiConnect belegt.

## 13. Stand der Planung (Übergabe für neue Sessions)

Stand 04.12.2026. Wer hier weitermacht, liest zuerst diesen Abschnitt.

**Was es gibt**
- **App, Phase 1:** Version 1.1 gebaut (Design Pergament, Einstufung beim ersten Mal, vollständige Satzdaten). Version 1.2 als Zwischenstand committet: Gym als dritter Ort, „Gym einrichten“, „Übung tauschen“ (Abschnitt 3 und 4).
- **Entwürfe in `entwuerfe/`** (noch nicht in diesen Plan übernommen, außer wo vermerkt):
  - `mockups-training.md`: Mockups für Einrichtung, Übungswahl, Gym einrichten, Aufwärmen, Erholung prüfen, ⓘ/Notiz, Lauf, Tab „Mehr“, Plan anpassen und Spiel-Bildschirme. Artifact: https://claude.ai/artifact/JdxAixmE1HbiMPaxYs7TWg
  - `spielzahlen.md` und `spielzahlen-simulator.html`: Vorschlag für die Spielzahlen mit Simulator. Artifact: https://claude.ai/artifact/UEHnzc1NTr9skqGXJ8NqEi
  - `pixel-staende.md`: Stände-Figuren (Variante A gewählt), Ausrüstung als Ebenen, Monster und Items. Artifact: https://claude.ai/artifact/Nm8rcBhKQdpkLZoNP8EuZd
  - `technik-links.md`: Links für das ⓘ je Leiterstufe und Übung.
  - `auswertung-vorlage.md` und `auswertung-skizzen.html`: Entscheidungsvorlage für Phase 2 (Volumen, Rekorde, Diagramme, Lauf-Log, Leistungsabfall, Motivation). Am 10.12. entschieden und in Abschnitt 4, 6, 8, 11 und 12 übernommen.
  - `datenmodell-training.md`: Datenmodell für das Training.
  - `konsistenz.md`: Prüfung aller Quellen auf Widersprüche, mit den offenen Entscheidungen (je 2–4 Optionen, Empfehlung zuerst).
- **Mockup** (privates Claude-Artifact): https://claude.ai/artifact/HAkfJt9xehyXhCPHAqQZDx
  - Bildschirme: Heute, Satz eintragen, Halte-Timer, Einheit beendet (Level-up/Downgrade), Übung tauschen, Abenteuer, Charakterbogen, Inventar, drei Farbvarianten.
  - Pixel-Figuren Ritter, Ork-Hauptmann und Bauer (32 × 40 Pixel). Der Zeichen-Code in `project/Knight.dc.html`, `Ork.dc.html` und `Farmer.dc.html` lässt sich für Phase 3 übernehmen: Rechtecke füllen, Kontur automatisch, ein SVG-Pfad pro Farbe.

**Entschieden am 03.12.**
- Design Pergament (Abschnitt 1).
- Einstufungstest beim ersten Mal jeder Übung. Er senkt nie den Spielstand (Abschnitt 6).
- Gym mit Einrichtung und Übungsauswahl, „Übung tauschen“ an allen Orten (Abschnitt 3 und 4).
- Plan individualisieren: beim ersten Start einstellen (Tage, Dauer, Split), später im Tab „Mehr“ (Abschnitt 4, geändert 03.12. abends).

**Arbeitsbereich Trainingsplan (Session „Trainingsplan“, 03.12. abends)**
- Übungskatalog je Ort und Muskelgruppe, 6 Gruppen (Brust, Rücken, Arme, Schultern, Beine, Rumpf), Auswahl bei der Einrichtung (Abschnitt 3).
- Gym-Hürden: persönliche Rekorde, berechnet aus dem eigenen Einstiegsgewicht, statt Leiterstufe.
- Gesamtablauf der App mit neuen Spielideen: `ABLAUF.md`. Dort entschieden und seit 03.12. spät in Abschnitt 9 übernommen (Bereich Skilltree & Klassen, siehe unten): Klassen je Muskelgruppe (Brust Ritter, Rücken Assassine, Schultern Magier, Arme + Rumpf Mönch, Beine Paladin), Kampf ab Level 2 mit Lebenspunkten, Monster-Schaden nur bei verpasster geplanter Einheit, Streak-Bonus als Wochen-Streak, der beim Abbruch auf null fällt. Außerdem: **alle Klassen gleichzeitig** über Skillpunkte, kein Klassenwechsel; Talent-Caps durch Calisthenics-Skills der Klasse (leicht → schwer) bzw. Gym-Rekorde; Feldkarte je Region (ca. 4 Wochen, Endboss = Maximaltest, Felder Monster, Elite, Schatz, Dorf, Magierhütte, Burg, Lagerfeuer, Ereignis); Tod = zurück an den Kartenanfang, XP-Fortschritt im Level weg; Pause-Modus für krank, verletzt, Urlaub; XP = Grund-XP pro Einheit + Qualitäts-XP pro Übung an die Klasse ihrer Muskelgruppe; jede Klasse hat ein eigenes Klassenlevel, 1 Skillpunkt pro Klassenlevel.
- Punkt 1 Übungsauswahl ✅: Split-Vorlagen mit Plätzen, 1–2 Übungen je Muskelgruppe und Ort (je Termin eine), Katalog-Entwurf in Abschnitt 3 (der Nutzer sieht ihn noch durch).
- Punkt 2 Plan individualisieren ✅: 5 Splits, Vorschlag nach Tagen, Standard Push/Pull/Beine/Push/Pull + Lauf, Laufen zählt als Beintag (Spiel, Häufigkeit), kein Bro-Split, bei 30 Min. Skills abwechselnd (Abschnitt 4).
- Punkt 3 Aufwärmen ✅: Checkliste mit 3 Punkten je Tag-Typ plus automatische Aufwärmsätze (Abschnitt 8).
- Punkt 4 Deload ✅: kein geplanter Deload, nur Warnhinweis mit Option „diese Woche leichter“ (Abschnitt 6). Die Talente, die Deload-Wochen belohnten, sind mit der Neufassung von Abschnitt 9 entfallen (03.12. spät).
- Punkt 5 Lauf ✅: 1 geplanter Lauf pro Woche, abwechselnd locker und Intervalle, weitere optional (Abschnitt 1 und 4).
- Punkt 6 Technik-Hinweise ✅: Link je Leiterstufe zu Video oder Bild, kein Einbetten, freies Notizfeld je Übung (Abschnitt 8).
- **Arbeitsbereich Trainingsplan damit fertig** (03.12. abends). Offen: nichts mehr. Katalog am 04.12. übernommen, eigene Übungen erlaubt (Abschnitt 3). Zielzeiten und Bereiche der neuen Leitern am 04.12. festgelegt (Abschnitt 5). Abschnitt 9 ist an `ABLAUF.md` angepasst (03.12. spät).
- Skillbäume ✅: Wurzel + Äste je Klasse, alle Äste frei wählbar, Planche beim Magier, neue Leitern in Abschnitt 5 (Abschnitt 3). Abschnitt 9 ist daran angepasst (03.12. spät). Entschieden dazu (Details `ABLAUF.md` 4.2–4.4): Titel je Klasse nach Zwischenstufe (25/50/75/100 % des weitesten Asts); Charaktername = Titel der weitesten Klasse; Sonderklassen nur über echte Brückenskills (Muscle-up Klingentänzer, Back Lever Templer, Planche Runenritter, Human Flag Schattenmagier); Spezialattacke je Ast, aufgeladen durch Training; komplettes 8-teiliges Item-Set je Titel, Drops vor allem aus dem aktiven Set.
**Arbeitsbereich Skilltree & Klassen (Session „Talentbäume“, 03.12. spät)**
- **Abschnitt 9 neu gefasst** (der Nutzer: „Ja, eintragen“). Kern: drei Schlüssel. Spielerlevel aus Grund-XP (wie oft) → Lebenspunkte, Stände, Bauern-Talente. Klassenlevel aus Übungs-XP der Muskelgruppe (was und wie gut) → Skillpunkte nur für diese Klasse. Gemeisterter Skill (Leiterstufe bzw. Gym-Rekord) → bricht ein Siegel im Ast.
- Skillbaum je Klasse: Klassentor = Wurzel-Skill, jeder Ast = eine Leiter mit 4 Talenten hinter Siegeln bei 25 / 50 / 75 / 100 %, Talent 2 = Spezialattacke. Bauern-Talente (Fleiß, Zähigkeit, Feldscher, Glückspilz) als gemeinsamer Stamm, Klassentore ab Knappe sichtbar.
- Zahlen (Richtwerte): 50 Grund-XP pro Training, Level-Kurve 50 + 25 × (n − 1), Klassenkurve 100 + 50 × (n − 1), Lebenspunkte 100 + 10 × Level, 17 % Schaden pro verpasstem Training, Endboss × 3, Training heilt 30 %, Kampflänge von 2 Einheiten (Dorf) bis 4–5 (Drachenburg).
- Entschieden zu Widersprüchen im Plan: Lauf gibt Paladin-XP und Mana für eine Spezialattacke · Wachfeuer zählt ab zwei Dritteln der geplanten Trainings (4 von 6) · verpasst = geplanter Trainingstag ohne Training, Nachholen am nächsten Tag erlaubt · Truhen nur für Monster und Schatzfelder, nach jeder Einheit Materialien · alle dauerhaften XP-Boni höchstens + 50 % · bei einer Niederlage gehen nur die Spieler-XP im Level verloren, Klassen-XP bleiben.
- Entfallen: eine aktive Klasse, Klassenwahl, Gilde, Zweitklasse und Doppeltitel, Werte (ersetzt durch Klassenlevel), Stand-Voraussetzungen über Ausgeglichenheit, Truhe nach jeder Einheit, Deload-Talente, Magier-Laufziele, „Hüter des Gleichgewichts“. König = alle fünf Klassen mit Titel 4.
- Danach entschieden (der Nutzer per Auswahl, 03.12. spät): **Rituale** bleiben, aber nur das Ritual der Klasse des Charakternamens ist aktiv; gehalten gibt es + 10 % Klassen-XP; der Magier bekommt den „Halte-Zauber“ · **Gym-Rekorde** zählen für den Ast mit ähnlicher Bewegung (Tabelle in 9.4) · **Lauf-Kilometer** bewegen die Figur nicht · **nach der Drachenburg** kommen neue Regionen (9.6).
- Talentbaum-Probe (privates Claude-Artifact): https://claude.ai/artifact/Dkg9zWwToGXsnMTV4RCDoP. Version 6 (04.12., Leitern aus Abschnitt 5 vom 04.12.): Bauern-Talente, Klassentore mit Wurzel, 16 Äste als Leitern mit je 4 Siegeln, Querverbindungen, Gym-Rekorde, Titel, Charaktername, Sonderklassen, Ritual. Enthält einen **Entwurf aller 64 Talente** (je Ast Rollenbonus, Spezialattacke, Verstärkung, Meistertalent). Simuliert wird die Standardwoche Push, Pull, Beine, Push, Pull, Lauf.

**Arbeitsbereich Auswertung (10.12.) ✅ erledigt**
- Alle 6 Fragen wie empfohlen entschieden (der Nutzer per Auswahl): Volumen Hauptmuskel 1 / Hilfsmuskeln ½, RIR ≤ 3 inkl. Skills, Band 10–20, Woche Mo–So (Abschnitt 4) · Rekorde direkt + 1RM-Linie nur bei kg-Übungen, gleiche Definition im Spiel (Abschnitt 8) · drei Diagramm-Ansichten (Abschnitt 8) · Lauf-Log mit Intervall-Ø und Anstrengung (Abschnitt 8 und 12) · „schlechter“ robust (Abschnitt 6) · Motivation ruhig, keine Serien, kein Rot, keine Abzeichen (Abschnitt 8).
- Die Handy-Skizzen bleiben unverändert: https://claude.ai/artifact/KyJ8bEzHVgR8xSyYbHU8db
- Für die Spiel-Session vorgemerkt: Soll das Wachfeuer bei einem Abbruch auf null fallen? Gebrochene Streaks senken die Motivation (Silverman & Barasch 2023).

**Offen**
- Zahlen feinjustieren: XP-Grundwerte, Kurven, Monster-Lebenspunkte, Rekordabstände im Gym (Phase 3).
- Talent-Entwurf in der Probe testen (der Nutzer), danach die Talente in Abschnitt 9 übernehmen.
- ✅ 04.12.: Kurze Leitern verlängert (Abschnitt 5): Dips 6 Stufen, eigene Pseudo-Planche-Leiter mit 6 Stufen, Nordic Curl 5 Stufen. Damit hat jede Ast-Leiter mindestens 5 Stufen. Die Talentbaum-Probe ist angeglichen (Version 6; Querverbindungen: Muscle-up braucht Dips ab Stufe 3 „Ring-Dips“, Planche braucht Pseudo-Planche ab Stufe 2).
- Neue Regionen nach der Drachenburg: Monster und Pixel-Art (Abschnitt 9.6). Anzahl entschieden 04.12.: 3 weitere (Wüste, Eislande, Unterwelt), danach Endlos-Modus mit zufällig gemischten, stärkeren Karten.
- Mockups für: Kampfbildschirm, Truhe öffnen, Feldkarte, Händler. (Tab „Mehr“, Plan anpassen und Gym einrichten: `entwuerfe/mockups-training.md`. Talentbaum: Talentbaum-Probe.)
- Pixel-Art für die Titel-Sets (≈ 190 Teile, Abschnitt 9.7), Monster für Sümpfe und die neuen Regionen. (Freibauer, Knappe und Waffenträger sind gewählt und gezeichnet, ebenso erste Monster und Items: `entwuerfe/pixel-staende.md`.)
- Offene Entscheidungen aus der Konsistenz-Prüfung: `entwuerfe/konsistenz.md`.

**Nächste Schritte**
1. Phase 1 eine Woche zuhause und im Park testen, Rückmeldungen hier eintragen.
2. Danach Phase 2 in einer neuen Session.
