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
  - Trainings- und Körperdaten bleiben ausschließlich auf dem iPhone. Kein Server, kein Upload, keine Analyse-Tools. Einzige Ausnahme (18.12.): der Turnier-Server der Beta, nur bei eingeschaltetem Turnier und nur mit dem Heerbanner ohne Trainingsdaten (Abschnitt 14).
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

## 4. Trainingsaufbau

- **Rotation statt fester Wochentage:** Die App zeigt immer die nächste Einheit (A → B → C → D). Wochenziel: die geplanten Trainings (Standard 5 Kraft + 1 Lauf). **Entschieden 10.12. (`entwuerfe/konsistenz.md` T1, Datenmodell A9):** „Heute“ zeigt immer die nächste Einheit der Rotation, nicht die Einheit des Wochentags. Fällt Montag aus, kommt Push am Dienstag. Die festgelegten Wochentage dienen nur dem Spiel (verpasst, Rückstand nach W4 in 9.5) und Hinweisen wie „morgen Beintag“. Die Einheiten A–D sind der Split Ober-/Unterkörper; Standard ist Push/Pull/Beine/Push/Pull + Lauf.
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
  - **Reihenfolge der Einrichtung** (entschieden 10.12., D1): 1 Spiel an/aus, 2 Orte, 3 Plan, 4 Übungen, 5 Prolog. Erst der Plan, damit die Übungswahl den Split kennt und zeigt, an welchem Termin eine Übung dran ist.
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
| Gym Ober-/Unterkörper klassisch (Profil, Wunsch 10.12.) | 4 (3 möglich) | Oberkörper, Unterkörper, Pause, Oberkörper, Unterkörper; nur Gym, ohne Skills, Cardio- und Rumpf-Block. Entwurf `entwuerfe/split-vorlagen.md` Abschnitt 5 |

  - Kein Bro-Split (ein Tag pro Muskelgruppe).
  - **Vorschlag nach Krafttagen:** Man wählt die Krafttage, die App wählt den Split vor (2–3 Ganzkörper, 4 Ober-/Unterkörper, 5 Push/Pull/Beine/Push/Pull + Lauf, 6 Push/Pull/Beine × 2). Änderbar.
  - Grundlage: jeder Muskel ≥ 2 × pro Woche ist etwas besser als 1 × ([Schoenfeld 2016](https://pubmed.ncbi.nlm.nih.gov/27102172/)).
  - **Laufen zählt als Beintag für Spiel und Häufigkeit,** nicht für das Volumen: Ein Lauf gibt Paladin-XP (Beine) und Mana für eine Spezialattacke (Abschnitt 9) und erfüllt „Beine 2 × pro Woche“. Im Wochenvolumen steht er getrennt und zählt nicht als harte Sätze. Grund: Laufen lässt die Beine bei Trainierten kaum wachsen ([Konopka & Harber 2014](https://pubmed.ncbi.nlm.nih.gov/24508740/)) und stört das Beinwachstum etwas ([Wilson 2012](https://pubmed.ncbi.nlm.nih.gov/22002517/)).
  - **Supersätze im Push/Pull/Beine-Split:** Partner ohne gemeinsame Hauptmuskeln, z. B. Brust + Seitheben, Trizeps + Rumpf, Rücken + Rumpf, Bizeps + hintere Schulter, Quadrizeps + Waden, Beinbizeps + Adduktoren.
  - **Skills je Tag (Push/Pull/Beine):** Push HSPU + Planche, Pull Muscle-up + L-Sit, Beine Pistol bzw. Nordic + Kompression/V-Sit. Dragon Flag und Hollow Hold an einem Pull-Tag.
  - **Hauptskills aus allen Ästen wählbar** (entschieden 10.12., `entwuerfe/konsistenz.md` T5): Die vier Hauptskills sind die Vorauswahl. In den Einstellungen lässt sich jeder Ast der Skillbäume (Abschnitt 3) als Hauptskill wählen. **Höchstens 2 Skills pro Tag**, ein gewählter Ast ersetzt einen Skill desselben Tag-Typs: Pull = Front Lever, Einarmiger Klimmzug, Back Lever, Human Flag · Push = Handstand frei, Einarmiger Liegestütz · Beine = Shrimp Squat. Dips und Pseudo-Planche laufen weiter als normale Übungen. Die Einheiten werden dadurch nicht länger. Wo die drei Bogenschützen-Leitern (Arme) laufen, klärt der Bereich Spielzahlen.
  - Die App baut die Einheiten aus den Plätzen der Split-Vorlage und den gewählten Übungen. Ziel: 10–20 harte Sätze pro Muskelgruppe und Woche. Reicht die Zeit nicht, zeigt die App einen Hinweis.
  - Weniger Zeit → zuerst weniger Isolationsübungen. **Bei 30 Min. nur 1 Skill pro Einheit** (ca. 8 Min.), die Skills wechseln sich ab.
  - Ein Planwechsel ändert keine Stufen, Gewichte oder Spielstände.
  - Phase 1 ist mit A–D gebaut, Push/Pull/Beine/Push/Pull kommt mit dem Plan-Anpassen dazu.
  - **Split-Vorlagen** (entschieden 10.12., `entwuerfe/konsistenz.md` T4): Alle übrigen Vorlagen (PPL + Lauf, Ganzkörper, Ober-/Unterkörper + Skill-Tag, PPL × 2 und PPL 3 Tage) sind nach diesen Regeln entworfen in `entwuerfe/split-vorlagen.md`. Die Standard-Vorlage PPL hat der Nutzer am 10.12. geprüft und übernommen (Abschnitt 1 dort gilt): **keine Bein-Übungen an Push- und Pull-Tagen**, am Beintag wechselt der letzte Platz wöchentlich zwischen Brücke einbeinig und Rumänischem Kreuzheben einbeinig, Waden 3 Sätze. Waden und Beinbizeps liegen damit bewusst unter dem Zielband.

### Einheit A – Oberkörper Push + HSPU

| # | Übung | Sätze × Bereich | Zuhause | Park |
|---|---|---|---|---|
| Skill | HSPU-Leiter | 3–4 × 3–6 | Wand | Stufen ohne Wand (Box, Barren) |
| A1 | Liegestütz mit Defizit + Rucksack | 3 × 6–12 | Griffe | Barren/tiefe Griffe |
| A2 | Rudern an den Ringen, eng | 3 × 8–15 | Ringe | Ringe/tiefe Stange |
| B1 | Dips | 3 × 6–12 | Ringe (Vorstufe: Ring-Stütz) | Barren |
| B2 | Latzug einarmig | 3 × 8–15 | Seilzug | Klimmzug schulterbreit |
| C1 | Trizeps über Kopf | 3 × 8–15 | im Sitzen, Hantel oder Flaschen in einer Tüte | Körpergewichts-Extension an der Stange |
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
| Skill 1 | Muscle-up-Leiter | 3–4 × 3–5 | Stufe 1–2 an den Klimmzuggriffen, Übergang an den tiefen Ringen mit Füßen am Boden (10.12.) | Ringe, wenn der Park welche hat (Geräte-Check), sonst Stange (10.12.) |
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
- **Weitere Läufe optional eintragbar** (zusätzliches Training). Sie zählen für Ausdauer, Spiel und Lauf-Log, sind aber nie Pflicht. Eingetragen über einen Knopf auf „Heute“ (entschieden 10.12., D5), mit Etikett „freiwillig“.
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
| Ast-Leitern am Skill-Platz (entschieden 10.12., T10) | Regel nach Platz: Steht eine Leiter am Skill-Platz am Tagesanfang, gelten Skill-Regeln: RIR ≥ 2, Level-up bei 3 Sätzen am oberen Bereichsende, 150 s Pause. Am Hypertrophie-Platz gelten die normalen Regeln (Dynamisch bzw. Halten). Gilt auch für Dragon Flag. |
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
- **Kein geplanter Deload** (entschieden 03.12. abends). Werden innerhalb einer Woche ≥ 2 Übungen schlechter, zeigt die App einmalig den Hinweis „Erholung prüfen: Schlaf, Essen, Stress“ mit der Option **„diese Woche leichter“** (RIR 3–4, keine Level-ups, Sätze normal), gültig bis Sonntag der laufenden Woche (entschieden 10.12., D3). Sonst greift nur der Downgrade je Übung. Für Krankheit, Verletzung oder Urlaub gibt es den Pause-Modus (`ABLAUF.md`).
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
  - Ein Diagramm pro Karte, volle Breite, ca. 180 px hoch. Zeitraum 12 Wochen (Standard) / 6 Monate / alles. Direkt beschriftet statt Legende, Antippen eines Punkts zeigt Datum, Sätze und Ort. Eigenes SVG, keine Bibliothek. Keine Tonnage, keine Kalender-Heatmap. Das Netzdiagramm der Klassen gehört zum Spiel, nicht in die Statistik. Ausnahme bei „Spiel aus“: Netzdiagramm aus harten Sätzen je Muskelgruppe der letzten 4 Wochen (Konsistenz A1, Abschnitt 9).
- **Lauf-Log (entschieden 10.12.):** Art (locker/Intervall), Dauer, Strecke; die Pace (min/km) rechnet die App. Bei Intervallen zusätzlich Anzahl, Strecke je Intervall und Ø Zeit je Intervall (keine Einzelrunden; bestätigt 10.12., D4). Bei allen Läufen Anstrengung 0–10 (optional), bei locker das Häkchen „Sprechen war möglich“. Kein GPS: Die Werte kommen von der Uhr oder einer Lauf-App.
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

  - **Aufwärmsätze** plant die App vor dem ersten Skill und der ersten schweren Grundübung ein: Calisthenics 1 Satz eine Stufe leichter (bzw. halbe Wdh.), Gym 50 % × 8 und 75 % × 3 des Arbeitsgewichts. Sie zählen nicht für Volumen, Steigerung oder XP und lassen sich überspringen. Sie werden nur abgehakt, ohne Eingabe von Wdh. oder Gewicht (entschieden 10.12., D2).
  - Bewegung statt langes Dehnen: Aufwärmen verbessert die Leistung meist ([Fradkin 2010](https://pubmed.ncbi.nlm.nih.gov/19996770/)), statisches Dehnen unter 60 s pro Muskel schadet kaum ([Behm 2016](https://pubmed.ncbi.nlm.nih.gov/26642915/)).
- **Technik-Hinweise (entschieden 03.12. abends):** ein kleines ⓘ pro Übung. Es öffnet einen **geprüften Link zu einem kurzen Video oder Bild, das die Bewegung einmal zeigt**, und zwar **je Leiterstufe** bzw. je Gym-Übung. Der Link öffnet sich in Safari bzw. der YouTube-App, nichts wird eingebettet (Datenschutz, CSP `default-src 'self'`). Keine Merksätze. Dazu ein **freies Notizfeld je Übung** (z. B. „Griff 2 cm breiter“), gespeichert nur auf dem iPhone. Jeder Link wird beim Bauen geprüft (erreichbar, zeigt genau diese Stufe).
  - **Ohne geprüften Link** (entschieden 10.12., `entwuerfe/konsistenz.md` K3): Das ⓘ zeigt eine **eigene Skizze im Pixel-Stil** der Stufe (Start- und Endposition, lokal als SVG, keine externe Anfrage), dazu das Notizfeld. Die Skizzen zeichnet der Bereich Pixel-Art. Betroffen sind die Stufen ohne Link aus `entwuerfe/technik-links.md`.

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

## 10. Phasen und Abnahme

| Phase | Inhalt | Abnahme |
|---|---|---|
| **1 – Grundversion** (vor dem 14.12.) | Rotation A–D, Ortswahl Zuhause/Park/Gym mit Ersatzübungen, Gym einrichten, Übung tauschen, Sätze eintragen mit Vorbefüllung, Pausen- und Halte-Timer, Leitern, Level-up/Downgrade, Einstufungstest, Gewichtsinventar, Export/Import, installierbar und offline | Eine Woche echtes Training zuhause und im Park. Daten überleben einen Neustart. Export und Import funktionieren. Offline funktioniert. |
| **2 – Auswertung** | Diagramme, Rekorde, Wochenvolumen, Lauf-Log, Aufwärmen, Technik-Hinweise, Erholungs-Hinweis mit „diese Woche leichter“ (kein Deload), Plan individualisieren (Krafttage, Läufe, Split, Zeit, Wochentage), Übungskatalog mit Auswahl bei der Einrichtung, eigene Übungen, Push/Pull/Beine-Split, Pause-Modus als Trainingsfunktion (Erinnerungen ruhen, sanfter Wiedereinstieg; A1 vom 10.12.), Netzdiagramm nach Muskelgruppen und Monatsrückblick | Eine Woche Test, danach Feedback |
| **3 – Ritterreise** | Prolog als Bauer, Spieler- und Klassenlevel, Stände, Skillbäume mit Siegeln und Spezialattacken, Kampfbildschirm, Feldkarte, Truhen, Ausrüstung mit Sets, Händler/Tausch/Schmied, Materialien, Wachfeuer, Spielwirkung des Pause-Modus (Monster, Wachfeuer), Schatzkammer, Schalter Spiel an/aus | Eine Woche Test, danach Feedback |

Gebaut wird nur nach dem Lernen. Für jede Phase gibt es eine eigene Session.

## 11. Wissenschaftliche Grundlage

| Thema | Ergebnis | Quelle |
|---|---|---|
| Volumen | Mehr Sätze → mehr Wachstum, mit abnehmendem Zusatznutzen | [Schoenfeld 2017](https://researchgate.net/profile/Brad-Schoenfeld/publication/305455324_Dose-response_relationship_between_weekly_resistance_training_volume_and_increases_in_muscle_mass_A_systematic_review_and_meta-analysis/links/59dc0269458515e9ab4527d6/Dose-response-relationship-between-weekly-resistance-training-volume-and-increases-in-muscle-mass-A-systematic-review-and-meta-analysis.pdf), [Pelland 2025](https://pubmed.ncbi.nlm.nih.gov/41343037/) |
| Nähe zum Versagen | Hypertrophie profitiert von wenig RIR, echtes Versagen ist nicht nötig | [Robinson 2024](https://pubmed.ncbi.nlm.nih.gov/38970765/), [Refalo 2023](https://pubmed.ncbi.nlm.nih.gov/36334240/) |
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
| HSPU | 4 Wand-Handstand halten | 60 s (wie Magier-Wurzel und Handstand frei Stufe 1, entschieden 10.12., T9) |
| Planche | Lean / Frog Stand / Tuck / Adv. Tuck / ein Bein / Straddle / voll | 30 / 30 / 15 / 12 / 10 / 10 / 5 s |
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
- Neu (N8, umzusetzen in der nächsten Bau-Session): Tagesziel je Eintrag (`entry.goal`), bisher nur in der laufenden Einheit (`active`). Ältere Einheiten: Tagesziel aus dem vorherigen Eintrag nach der Regel oben nachrechnen.

**Design (umgesetzt 03.12., Version 1.1)**
- Farben wie in Abschnitt 1. Schriften als Latin-Ausschnitt der offiziellen Google-Fonts-Dateien in `fonts/` (Inter 400–700 variabel, Cinzel 700), Lizenzen `fonts/OFL-*.txt`.
- Einheit: immer eine Übung aufgeklappt (Satz-Editor mit Stepper, Gewichts- und RIR-Knöpfen), die anderen eingeklappt. Nach einem Satz springt die App zum Supersatz-Partner bzw. zur nächsten offenen Übung.
- Icon: Topfhelm mit roter Feder auf Pergament.
- Tab-Leiste in Phase 1 (`index.html`): Heute · Leitern · Einstellungen. Plan und Mockups nennen außerdem „Mehr“ (§4), „Abenteuer“ (§9) und „Fortschritt“ (Mockups). **Ziel ab Phase 2 (entschieden 10.12., `entwuerfe/konsistenz.md` N1): Heute · Leitern · Fortschritt · Abenteuer · Mehr.** „Leitern“ bleibt eigener Tab, „Fortschritt“ zeigt die Statistik, „Mehr“ ersetzt „Einstellungen“, „Abenteuer“ erscheint nur bei Spiel an (bei Spiel aus also 4 Tabs).

**Datenmodell Training (entschieden 10.12., Details `entwuerfe/datenmodell-training.md`)**
- Grundlage für Phase 2 ist der Entwurf `entwuerfe/datenmodell-training.md`: Leiterstufen mit festen Namen statt Nummern, Nutzerplan im kv-Schlüssel `plan` (gespeichert wird die Wochenleiste Mo–So), Zeiger der Rotation in `meta.cursor`, Läufe als Einheiten mit `kind: "run"` in `sessions`, Migration als eine reine Funktion `migrate()` mit Sicherungskopie `preMigration`, Backup Format 2. Die übrigen Annahmen (Abschnitt 9 des Entwurfs) prüft die Bau-Session.
- **Rotation (A9):** „Heute“ zeigt die nächste Einheit der Rotation, verpasste Tage schieben nichts (Abschnitt 4). Eine andere Einheit kann man vorziehen, der Zeiger springt dann hinter sie.
- **Pistol (A2):** Pistol ist ein Skill auf dem Skill-Platz am Beintag (Level-ups wie ein Skill). Seine Sätze zählen **zusätzlich als Quadrizeps-Sätze** im Wochenvolumen und für die Muskelgruppe Beine (Wunsch des Nutzers 10.12.). Die Grenze von 2 normalen Quadrizeps-Übungen bleibt daneben bestehen. Nordic Curl und Dragon Flag bleiben Übungs-Leitern.
- **2 Übungen, aber nur 1 Termin pro Woche (A6, `entwuerfe/konsistenz.md` T6):** wochenweise abwechseln. Woche 1 Übung 1, Woche 2 Übung 2 (Formel `pickIndex` im Entwurf 1.4). Beim Standard-Split betrifft das vor allem die Beine.
- **Geplanter Lauf (A13, `entwuerfe/konsistenz.md` N10):** Wochenaufgabe, nicht Teil der Rotation. „Heute“ zeigt den Lauf ab seinem Wochentag, bis er in dieser Kalenderwoche (Mo–So) erledigt ist. Erst am Sonntagabend gilt er als verpasst, ohne Folgen fürs Training. Ein ausgelassener Lauf blockiert keine Krafteinheit.
- **Nach dem Update (A19):** Beim ersten Start nach der Umstellung zeigt die App einmal die Einrichtung, vorbelegt mit dem Standard. Der Nutzer bestätigt oder ändert. Stufen, Gewichte, Verlauf und Spielstand bleiben.
- **Leichte Woche: Tagesziel (A18):** letztes Mal − 2 Wdh. bzw. − 20 % Haltezeit, nie unter dem unteren Bereichsende. Gewicht und Satzzahl bleiben, der RIR-Knopf ist auf 3 vorbelegt. Leichte Einträge tragen `light: true`, lösen keine Level-ups, Steigerungen oder Downgrades aus und zählen nicht als Leistungsabfall (Entwurf 6.3).

**Technik**
- Speicher: IndexedDB, Speicher „kv“ (Einstellungen, Stufen, Übungszustand, Einstufung, Meta, laufende Einheit) und „sessions“ (abgeschlossene Einheiten). Die laufende Einheit wird nach jeder Eingabe gespeichert.
- Offline: Service Worker mit fester Dateiliste (`sw.js`). Bei jeder Änderung `VERSION` in `sw.js` und `js/version.js` erhöhen (Test prüft beides).
- Lokal testen: `npm test`, Server `node tools/serve.mjs` → http://localhost:8799/. Icons neu erzeugen: `node tools/make-icons.mjs`. Offline-Start prüfen: `node tools/offline-check.mjs` (headless Edge, da der eingebaute Browser von Claude keine Service Worker zulässt). Port 8765 ist von AnkiConnect belegt.

## 13. Stand der Planung (Übergabe für neue Sessions)

Stand 04.12.2026. Wer hier weitermacht, liest zuerst diesen Abschnitt.

**Stand 22.12.2026: Version 2.5 (Sammel-Update nach 2.2)**
- Führt Pilates (2.3), Kampf-Animationen (2.4), die sechs neuen Titel-Bilder (2.4.1, vom Nutzer abgenommen) die Turnier-Logik (B1, noch nicht sichtbar), die neue Bedienung und den neuen Skilltree zusammen.
- **Vor jedem Update** `npm test` und `node tools/release-check.mjs <ordner-der-alten-version>` laufen lassen (braucht Playwright). Es spielt nach: alte Version mit Daten (auch bestandene Klassenprüfungen und Talente), halb veröffentlichtes Update, Update mitten in der Einheit, Neustart, offline, Backup, alle Bildschirme samt Prüfungen und Runenmeister in drei iPhone-Größen. Danach auf dem echten iPhone testen, Safari kann das Skript nicht nachstellen.
- Die App sucht jetzt auch nach einer neuen Version, wenn sie wieder in den Vordergrund kommt (höchstens stündlich).

**Stand 22.12.2026: Neuer Skilltree in der App (kommt mit Version 2.5)**
- Freigabe des Nutzers per Auswahl: „Ja, so wie jetzt“. Siegelring: „Nur geliehen“, bis man die Prüfung selbst besteht. Regeln und Herkunft: weiter unten bei „Titel erst mit allen Leitern“, „Bruchstücke, Runenmeister, Siegelring“, „Skilltree als Baumdiagramm“ und „Prüfungen übersichtlicher“.
- Dateien: Regeln in `js/game/skilltree.js` und `js/game/engine.js`, Baum und Prüfungsblätter in `js/ui/skilltree.js`, Werkstatt in `js/ui/runesmith.js`, Tests in `tests/skilltree.test.js`.
- Gespeichert werden nur Entscheidungen im Spielstand (`game`): `sealLog` (abgelegte Prüfungen), `ringLog` (eingesetzte Siegelringe), `merges` (verschmolzene Artefakte), `tree` (Zeitpunkt der Umstellung und die Titel davor).
- **Alte Spielstände:** Vergebene Talentpunkte und erreichte Titel bleiben. Für neue Punkte und Titel gelten die neuen Regeln, schon erreichte Prüfungen stehen auf „bereit“ und werden einzeln abgelegt.
- Eine Übung gilt als geschafft, wenn ihr Ziel in einer normalen Einheit erfüllt ist oder die Leiter schon auf der nächsten Stufe steht.
- Abweichungen vom Entwurf: Bauern-Talente kommen weiter von selbst mit Level 2–5. Bruchstücke fallen auch für schon besiegte Monster seit Beginn des Kampfs.

**Stand 22.12.2026: Bedienung übersichtlicher (kommt mit Version 2.5)**
- Grundsätze für jede Seite: nur zeigen, was gerade nötig ist; der Rest liegt einen Tipp entfernt. Mehrere Aufgaben als Liste. Nach einer Aktion bleibt man an derselben Stelle. Höchstens ein Hauptknopf je Karte, Trefferflächen mindestens 44 px. Das beige Design bleibt.
- Bausteine in `js/ui/dom.js`: `fold` (Zeile zum Aufklappen), `more` (Erklärung oder Zusatz in einer Karte), `keepOpen` (gemerkter Zustand für `<details>`), `sections` (Umschalter). Was offen ist, bleibt bis zum Neustart der App gemerkt.
- Tabs merken sich ihre Scroll-Stelle; Tipp auf den aktiven Tab geht nach oben (`js/app.js`).
- Heute: Einheit, Ort und Start in einer Karte. Einheit: Kopfzeile bleibt oben, Stufe, Satzzahl, Pause und Tausch unter „Übung anpassen“. Fortschritt: Überblick, Muskeln, Übungen, Laufen. Abenteuer: Kampf, Klassen, Beutel, Dorf.
- Fehler behoben: Ein nicht abgehakter Aufwärmsatz hielt die Einheit nach dem letzten Satz bei der fertigen Übung fest (`nextIndex` in `js/session.js`).
- Quellen: Apple Human Interface Guidelines (Buttons, Tab bars), Nielsen Norman Group (Bottom Sheets, Mobile Accordions).

**22.12.2026: Pilates als vierter Ort entschieden** (der Nutzer per Auswahl, 18.–22.12.): Kurzfassung in Abschnitt 3 „Pilates“ und 9.4, Details und Übungstabellen in `entwuerfe/pilates.md`.

**Stand 22.12.2026: Version 2.3 (Pilates gebaut)**
- Katalog: Ort `pilates`, 13 Leitern und 29 Einzelübungen, alle IDs beginnen mit `pilates-`. Band-Übungen sind Einzelübungen mit `load: 'band'`, die Bandstärke 1–4 steht im Feld `kg`.
- Rollen: `opts.pilates` = Vorschlag, `alt.pilates` = Ersatz, wenn ein Gerät fehlt. Vor der Einrichtung gilt nur die Matte als vorhanden, dann fällt nur der Bizeps weg.
- Plätze ohne Rolle (Skill-Tag S, Beine 2, B·1) bekommen über das Feld `pilates` eine Ersatzrolle. Andere Skill-Plätze entfallen beim Pilates.
- „Rückenstrecker“ aus dem Konzept läuft im Katalog als Muskel `ruecken`, „Schulter vorn“ als `schultern`.
- Ablauf (Dauer, Pausen, Bewertung) in `entwuerfe/pilates.md` Abschnitt 4.1, Siegel in Abschnitt 9.4.

**Stand 22.12.2026: Pixel-Art für die sechs neuen dritten Titel (Version 2.4.1)**
- Gezeichnet: Burgherr (Ritter), Ordensmarschall (Paladin), Nachtklinge (Assassine), Runenwirker (Magier), Meister der Faust (Mönch), Fährtenleser (Bogenschütze). Je Klasse eine Datei `entwuerfe/pixel-art/titel3_*.js`, zusammengebaut in `titel3_sets.js`. Vorschau neben den alten Titeln: `node titel3_vorschau.js alle out.png`.
- In `js/art.js` und `js/battle/rigs.js` heißen sie `titel:<klasse>:2b` (zwischen den bisherigen Titeln 2 und 3). Seit dem neuen Skilltree zeigt die App sie als Titel 3. Der Schlüssel `2b` bleibt, `titleFigure` in `js/game/world.js` ordnet die fünf Titel zu. Welches Bild zu welchem der fünf Titel gehört, steht in `ART.titles` (aus `TITEL5` in `titel3_sets.js`).
- **Assassine, Bilder getauscht (Wunsch 22.12.):** Titel 1 Assassine = Kapuze, Titel 2 Schattenläufer = Knochenmaske, Titel 3 Nachtklinge = rote Maske, Titel 4 Meister der Klinge = neues Mondsichel-Set, Titel 5 Schattenfürst unverändert. Namen und Reihenfolge der Titel bleiben.

**Stand 22.12.2026: Version 2.4 (Kampf-Animationen, 9.5)**
- `js/battle/`: `rigs.js` (Figuren und Monster in Körperteile zerlegt, erzeugt), `pose.js` (Teile drehen und zeichnen), `clips.js` (Bewegungen), `scenery.js` (8 Regionen und Arena), `stage.js` (Bühne, Effekte, `formation` für 6 gegen 6), `moves.js` (Züge: 6 Klassen, 19 Spezialattacken, alle Monster), `replay.js` (Verlauf der Engine → Drehbuch), `player.js` (abspielen). In der App: `js/ui/battlefield.js`.
- `node tools/make-rigs.mjs` erzeugt `js/battle/rigs.js` aus `entwuerfe/pixel-art/`. Dort markiert `gelenk('armR')` usw., zu welchem Körperteil die folgenden Pixel gehören. **Neue Figuren oder Monster brauchen diese Marken**, danach `make-art.mjs` und `make-rigs.mjs` laufen lassen; `tests/battle.test.js` prüft, dass jedes Bild ein passendes Rig hat.
- Vorschau: `entwuerfe/kampf-animationen.html`, gebaut mit `node tools/make-fight-preview.mjs`.
- kv `game.animSeenAt` merkt sich, bis wann Angriffe angesehen wurden. Die Engine ist unverändert.
- Für das Turnier: Bühne mit `new Stage(canvas, { scene: 'turnier', width: 340, ratio: 0.52 })`, Plätze aus `formation`, je Zug `attack(stage, a, b, hit)`. Beispiel in `entwuerfe/kampf-animationen.vorlage.html`.

**Stand 11.12.2026: Version 2.2 (Phase 4, Spiel fertig)**
- `js/game/talents.js`: alle 64 Talente aus der Talentbaum-Probe Version 7 mit Wirkung, Klassentore (Tor-Test bestätigt man selbst), Querverbindungen.
- Engine: Talente gelten ab dem Zeitpunkt, an dem man sie setzt (kv `game.talentLog`), Trank des Vergessens (`game.respec`), Spezialattacken mit Ladungen und Mana, bereitlegen über `game.ready`, sonst wählt die App die passendste. Handel als Zeitachse `game.trades` (Händler, Tauschhändler, Schmied ab dem ersten Endboss, Magierhütte ab Knappe, Schatzkammer). 8 Ausrüstungsplätze, Set-Teile ab Waffenträger (Set des Charakternamens), Set-Bonus mit allen 8 Teilen.
- **Abweichungen:** Elite- und Endboss-Monster haben Rüstung (15 % / 25 % weniger Schaden), „ignoriert Rüstung“ umgeht sie. Überschüssiger Schaden geht nur mit Kettenblitz aufs nächste Monster. Unbeugsam heißt jetzt „Endboss-Angriffe 20 % schwächer“ (es gibt keine Gift-/Feuerangriffe). Händler, Schmied und Magierhütte liegen in der Karte „Dorf und Burg“, nicht als eigene Felder. Monster-Lebenspunkte: unitDamage 80 statt 90.
- Rituale und Gym-Rekordziele: eigener Thread, Schnittstellen `js/logic/rituals.js` und `js/logic/gymgoals.js`.

**Stand 11.12.2026: Version 2.1 gebaut (Phase 3, Spiel)**
- `js/game/world.js` (Klassen, Stände, Regionen, Monster, Truhen, alle Spielzahlen in `N`), `js/game/engine.js` (reine Funktion `simulate`: leitet den ganzen Spielstand Tag für Tag aus dem Verlauf ab, nichts wird doppelt gespeichert), `js/ui/adventure.js` (Tab Abenteuer). Gespeichert wird nur kv `game`: `startedAt`, Joker-Antworten, Wegwahl auf der Karte, geöffnete Truhen, getrunkene Tränke.
- Pixel-Art: `node tools/make-art.mjs` erzeugt `js/art.js` und `js/sketches.js` aus `entwuerfe/pixel-art/`.
- Drin: Kampf S7 (Angriff jeden Abend, Deckung durch Training, Rüstung, Niederlage), Wachfeuer mit Joker-Frage am Sonntag, Karte mit Wegwahl, Truhen mit Öffnen-Animation, Ausrüstung, Tränke, Klassen mit Siegeln und Radar, Bogenschützen-Erstschlag, Kampfbericht nach jeder Einheit.
- Noch nicht drin: Talente und Spezialattacken, Rituale, Händler, Schmied, Schatzkammer, Klassen-Sets aus Truhen, Gym-Rekordziele.
- Mit dem kleinen Test-Verlauf ist man ohne Training nach gut einer Woche besiegt (Plan: etwa 1,5 Wochen); ein Joker hält das Wachfeuer, zählt aber nicht als Woche.

**Stand 11.12.2026: Version 2.0 gebaut (Phase 2, Trainingsteil)**
- Neue Dateien: `js/catalog.js` (Katalog mit festen Stufen-IDs), `js/splits.js` (Rollen, Tag-Typen, Split-Vorlagen, Aufwärm-Checklisten), `js/logic/week.js` (Woche, Rotation, Einheit bauen, Zeitbudget), `js/logic/migrate.js` (Schema 1 → 2), `js/logic/runs.js`, `js/logic/stats.js`, `js/logic/recovery.js`, `js/logic/warmup.js`, `js/links.js` (aus `entwuerfe/technik-links.md` mit `node tools/make-links.mjs`), Oberfläche `js/ui/setup.js`, `run.js`, `progress.js`, `info.js`.
- **Abweichung vom Datenmodell-Entwurf:** Die Auswahl je Ort gilt **je Rolle**, nicht je Untergruppe: `plan.selection[ort][rolle] = [Übung 1, Übung 2]`. Grund: In der PPL-Vorlage kommt Brust in zwei Rollen vor (Drücken und Dips). Die zweite Übung wechselt sich nach Termin ab.
- Migrierte Nutzer behalten Split A–D (`ou4`) und machen nach der letzten Einheit weiter, bis sie in „Plan anpassen“ etwas anderes wählen. Vor der Migration wird eine Kopie in kv `preMigration` gelegt (wird mit dem nächsten Backup gelöscht).
- Zeitbudget: Satz 30 s, Supersatz-Partner zählen die halbe Pause + 15 s, 3 Min. Spielraum. Weggelassen wird einzeln von hinten (erst prio 4, dann prio 3 auf Mindestsätze, dann prio 3).
- Neue Version nach Änderungen: `node tools/sw-files.mjs <version>` schreibt Dateiliste und Version in `sw.js`, `js/version.js` und `package.json`.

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

**Arbeitsbereich Skilltree & Klassen (Thread, 10.12.)** – alle 10 Fragen aus `uebergaben/skilltree-klassen.md` entschieden (der Nutzer per Auswahl):
- **S7 Kampfmodell neu** (der Nutzer wollte eine echte Herausforderung, Schild soll blocken): **Das Monster greift jeden Tag an**, an geplanten Ruhetagen mit halber Kraft. **Rüstung blockt einen festen Wert** von jedem Angriff (Schild 20, Angriff 25 → 5 Schaden). **Ein Training legt Deckung** für den nächsten Angriff drauf. Konter (Umkehrzauber, Gegenstrom, Schattenklon) wirken nur, wenn ein Angriff ganz geblockt wird, nie an verpassten Tagen. Paladin: + 2 % Lebenspunkte je Klassenlevel und mehr Rüstung. Startwerte zum Prüfen im Simulator: Dorf-Monster 20 Schaden/Tag, Rüstung 2 + Paladin-Level/3, Deckung 10, Training heilt 10 %. Ziel: volle Woche ohne Verlust, ganz ohne Training besiegt nach etwa 1,5 Wochen, Endboss doppelt so schnell. Ersetzt in 9.5 „Monster greift nur bei Ausfall an“ und die 17 %-Regel; 9.5 ist am 10.12. nach der Simulator-Rechnung neu gefasst (Spielzahlen K2).
- **S1** Sonderklassen enthalten die Klasse ihres Asts: Klingentänzer (Assassine + Ritter, Muscle-up), Runenritter (Magier + Ritter, Planche), Schattenmagier (Mönch + Magier, Human Flag), Templer (Mönch + Assassine, Back Lever), dazu aus den Spielzahlen (F3) Assassine + Bogenschütze mit dem Archer-Klimmzug (Arbeitsname Waldläufer). „Beide Skills“ für die Kombi-Attacke = Brückenskill plus ein Ast der zweiten Klasse.
- **S8** Charaktername = Klasse mit dem weitesten Ast in Prozent seiner Leiter, bei Gleichstand das höhere Klassenlevel. Sonderklassen-Name, wenn der Brückenskill geschafft ist und die zweite Klasse denselben Titel hat; dann wählt man eines der beiden Rituale.
- **S3** Kurzer Tor-Test je Klasse ab Knappe, jederzeit wiederholbar, läuft wie der Einstufungstest. Paladin: tiefe Hocke 60 s und Knie-zur-Wand ≥ 10 cm je Seite. Bogenschütze: 10 saubere Ring-Curls.
- **S6** Klassen-XP ab dem ersten Training, Tore und Bäume ab Knappe sichtbar (9.3 entsprechend lesen).
- **T1** Titel erst bei offenem Klassentor.
- **S9** Assassinen-Ritual ohne Tempo: nach jedem Rücken-Satz „volle Bewegung, kein Schwung“ bestätigen.
- **N5** Bogenschützen-Ritual „Spannung“ nur bei Arm-Isolationsübungen, ein Ritual-Satz mit RIR 0 zählt für „Steigerung bereit“ wie RIR 1.
- **T2** Claude passt den Talent-Entwurf an, der Nutzer testet in der Probe. **T3** Nächste Probe: Kampfbildschirm mit Truhen-Animation.
- Talentbaum-Probe **Version 7** (gleicher Link): sechs Klassen mit Bogenschütze (Äste Tiger Bend, Einarmiger Curl, Einarmig hängen, je 5 Stufen, Spezialattacken Durchschlagspfeil, Doppelpfeil, Bannpfeil), Mönch nur Rumpf, Tor-Tests, Sonderklassen nach S1, Charaktername nach S8, Kampfwerte (Lebenspunkte, Rüstung, Deckung) nach S7. Talente mit „x % weniger Schaden“ sind auf feste Rüstung umgestellt. Die Stufennamen der Bogenschützen-Leitern sind ein Entwurf.
- **Siegel-Ansicht (18.12., der Nutzer):** Ein Siegel zeigt nur die Leiterstufen, die zu ihm gehören (nach dem vorigen Siegel bis zu seiner Zielstufe), nicht die ganze Leiter. In der Probe V7 umgesetzt.
- **Nach dem Skillen (18.12., der Nutzer):** Ist ein Punkt gesetzt (Talent oder Bauern-Talent) oder ein Tor-Test bestanden, schließt sich das Blatt und der ganze Baum wird gezeigt. In der Probe V7 umgesetzt. **Überholt am 22.12.:** Man bleibt in der Klasse, siehe „Prüfungen übersichtlicher“.
- **Übersicht (18.12., der Nutzer):** Erklärtexte im Blatt nur, wenn etwas nicht geht („Ein gesetzter Punkt bleibt“, „Punkte aus dem Spielerlevel“ u. Ä. entfallen), Regeln zugeklappt.
- **Rollenspiel-Namen (18.12., der Nutzer per Auswahl):** Der Tor-Test heißt „Prüfung zum Paladin“ (zum Ritter, Assassinen, Bogenschützen, Magier, Mönch), jedes Siegel ist eine Prüfung beim Lehrmeister der Klasse: Ordensmeister (Paladin), Schattenmeister (Assassine), Meisterjäger (Bogenschütze), Waffenmeister (Ritter), Turmmeister (Magier), Abt (Mönch). Die Übung steht klein darunter. Keine eigenen Ast-Namen, keine Quest-Texte.
- **Prüfungs-Blatt schlank (18.12., der Nutzer):** Die Prüfung zur Klasse zeigt nur Klassenname, Stufe, freie Punkte, die Prüfungsaufgabe und den Knopf. Rolle, Äste, Titel und Ritual stehen eingeklappt unter „ⓘ Klasse im Überblick“.
- **ⓘ an Prüfungen und Stufen (18.12., der Nutzer):** Jede Leiterstufe im Siegel und die Prüfung zur Klasse haben ein ⓘ zum Aufklappen mit den Technik-Punkten und dem Link aus `js/links.js`. Die Probe übernimmt dafür die Stufennamen aus `js/catalog.js`.
- **Set-Vorstellung (18.12., der Nutzer):** Bricht ein Siegel einen neuen Klassentitel, öffnet sich ein Blatt „Neuer Titel · neues Klassenset“ mit der Titel-Figur aus `js/art.js`, den 8 Set-Teilen (z. B. Ordensritter-Helm) und dem Set-Bonus. Hinweis, ab wann Truhen das Set enthalten (ab Waffenträger).
- **Titel nur einzeln (18.12., der Nutzer per Auswahl):** Ein Siegel bricht nicht mehr von selbst. Erreicht die Leiter die Stufe, ist die Prüfung beim Lehrmeister „bereit“ und wird mit einem Tipp abgelegt, eine nach der anderen. Der Titel zählt die abgelegten Prüfungen, steigt also nie um mehrere Stufen auf einmal, und jedes Set wird einzeln vorgestellt. Ändert 9.4 („Titel = Zahl der Siegel im weitesten Ast“ zählt nur abgelegte Prüfungen).
- **Fünf Titel je Klasse (18.12., der Nutzer per Auswahl):** Die bestandene Prüfung zur Klasse gibt sofort Titel 1 (der Klassenname) und stellt dessen Set vor, Siegel I–IV geben Titel 2–5. Neu ist je Klasse der dritte Titel (Entwurf, Namen änderbar):
  - Paladin: Paladin → Ordensritter → **Ordensmarschall** → Hochpaladin → Großmeister des Ordens
  - Assassine: Assassine → Schattenläufer → **Nachtklinge** → Meister der Klinge → Schattenfürst (Assassine und Schattenläufer getauscht)
  - Bogenschütze: Bogenschütze → Scharfschütze → **Fährtenleser** → Meisterschütze → Falkenauge
  - Ritter: Ritter → Edelritter → **Burgherr** → Bannerherr → Prinz
  - Magier: Magier → Zauberer → **Runenwirker** → Erzmagier → Hüter des Turms
  - Mönch: Mönch → Kampfmönch → **Meister der Faust** → Meister des Gleichgewichts → Erleuchteter
  - Folgen: 30 Titel-Sets statt 24 (6 neue Sets Pixel-Art, Bereich Pixel-Art), König = alle sechs Klassen mit Titel 5. In der App ab Version 2.5.
- **Titel erst mit allen Leitern (22.12., Nutzer):** Titel 2–5 gibt es erst, wenn **alle** Leitern der Klasse das passende Siegel haben (vorher: der weiteste Ast). Eine Leiter, die weiter ist, **wartet am nächsten Siegel**, bis die anderen nachgezogen sind. Ein Hinweis nennt dort die Leiter, die als Nächstes dran ist. Titel 5 verlangt alle Leitern zu 100 %. **Siegelring** (seltenes Item, Name vom Nutzer): ersetzt ein fehlendes Siegel, das Siegel ist dann nur geliehen und wird später selbst gebrochen, höchstens eins je Klasse, das Talent bleibt bis dahin zu. Das Klassentor öffnet weiter mit der einen Prüfung zur Klasse (Titel 1). In der App ab Version 2.5.
- **Bruchstücke, Runenmeister, Siegelring (22.12., Nutzer per Auswahl):** Jede Region hat ein eigenes zerbrochenes Artefakt mit 5 Lücken (Namen Entwurf): Dorf Wolfssiegel, Wald Schädelstab des Orkhäuptlings, Gebirge Kristallherz, Sümpfe Moorspiegel, Drachenburg Drachenauge, Wüste Skarabäus, Eislande Frostkrone, Unterwelt Seelenlaterne. Monster lassen die 4 äußeren Teile zufällig fallen, fehlende kommen spätestens vor dem Endboss. **Das letzte Teil ist immer die Belohnung des Endbosses.** Direkt hinter dem Endboss liegt das Feld des **Runenmeisters** (neue Figur in seiner Werkstatt: Esse, Artefakttisch); dort verschmelzen die Fragmente mit Animation zum Siegelring, also höchstens einer je Region. Handelswaren (Wolfsfell …) bleiben Verkaufsware. Spielbarer Entwurf samt Pixel-Art: `entwuerfe/runenmeister.html`, https://claude.ai/artifact/XUjuJc8qzMEpbQr591JH36. In der App ab Version 2.5.
- **Skilltree als Baumdiagramm (22.12., Nutzer, Vorschlag zum Testen):** Stamm (Bauer, Bauern-Talente, Wegkreuzung), sechs Klassen links und rechts; je Klasse die Leitern senkrecht nebeneinander, gleiche Siegel auf einer Höhe mit Titel an der Reihe. **Grunddesign der App bleibt (beiger Hintergrund)**, dunkles Grün war verworfen; Stamm in Waldgrün statt Braun. Knopf „Kompletten Skilltree zeigen“. https://claude.ai/artifact/HsMgtKERJrC3JS3h9az6gV
- **Prüfungen übersichtlicher (22.12., Nutzer, im selben Vorschlag):** Prüfungsblatt zeigt nur die Übungen, die zum Bestehen nötig sind, mit Ziel zum Abhaken (z. B. „3 × 8 je Seite“). Fehlen mehrere Leitern für den nächsten Titel, stehen sie als nummerierte, antippbare Liste. Antippen einer Klasse springt zum eigenen Fortschritt; oben bleibt die Leiste „Als Nächstes“ stehen. Nach Talentpunkt, Prüfung, Siegel oder Siegelring bleibt man in der Klasse an derselben Stelle (22.12., Nutzer; ersetzt „danach ganzer Baum“ vom 18.12.).

**Arbeitsbereich Spielzahlen (Thread, 10.12.)** – alle offenen Fragen aus `uebergaben/spielzahlen.md` entschieden (der Nutzer per Auswahl), Details in `entwuerfe/spielzahlen.md` Abschnitt 2:
- **Bogenschütze:** Spezialattacken Durchschlagspfeil (Trizeps, ignoriert Rüstung), Doppelpfeil (Bizeps, trifft zweimal), Bannpfeil (Griff, Monster setzt eine Runde aus) · drei Leitern je 5 Stufen · Wurzel 10 saubere Ring-Curls · 4 Titel-Sets (≈ 232 Teile mit 5 Sonderklassen-Sets).
- **Sechste Klasse:** König = alle sechs Klassen mit Titel 4 · Netzdiagramm mit sechs Achsen · Sonderklasse Assassine + Bogenschütze über den Archer-Klimmzug.
- **K1** Karten 20 % kürzer, weil Läufe keine Kampfrunden mehr sind (9.5). **K2** Monster + 6 Angriff je Region, Deckung = halber Angriff, Heilung 15 % (9.5 neu gefasst).
- Simulator (gleicher Link, Version 5): 1 Joker je Kalendermonat, Läufe ohne Kampfrunde, Kampfmodell S7 Tag für Tag. Bogenschützen-Details in Abschnitt 5 (Tabelle), 9.4 und 9.7 eingetragen. Noch nicht übernommen: XP-Grundwerte und Gold-Startwerte aus `entwuerfe/spielzahlen.md` Abschnitt 4 (9.2, 9.7, 9.8).

**Arbeitsbereich Auswertung (10.12.) ✅ erledigt**
- Alle 6 Fragen wie empfohlen entschieden (der Nutzer per Auswahl): Volumen Hauptmuskel 1 / Hilfsmuskeln ½, RIR ≤ 3 inkl. Skills, Band 10–20, Woche Mo–So (Abschnitt 4) · Rekorde direkt + 1RM-Linie nur bei kg-Übungen, gleiche Definition im Spiel (Abschnitt 8) · drei Diagramm-Ansichten (Abschnitt 8) · Lauf-Log mit Intervall-Ø und Anstrengung (Abschnitt 8 und 12) · „schlechter“ robust (Abschnitt 6) · Motivation ruhig, keine Serien, kein Rot, keine Abzeichen (Abschnitt 8).
- Die Handy-Skizzen bleiben unverändert: https://claude.ai/artifact/KyJ8bEzHVgR8xSyYbHU8db
- Wachfeuer (10.12. entschieden): Es fällt auf null, wenn weniger als 2/3 der Woche geschafft sind und kein Joker eingesetzt wird (Abschnitt 9.8).

**Arbeitsbereich Datenmodell (10.12.)**
- Alle 6 Fragen entschieden (der Nutzer per Auswahl, alle wie empfohlen), eingetragen in Abschnitt 4 und 12 („Datenmodell Training“): Rotation statt Wochentag · Pistol als Skill am Beintag, zählt zusätzlich als Quadrizeps · 2 Übungen bei 1 Termin wochenweise abwechseln · Lauf als Wochenaufgabe bis Sonntag · nach dem Update einmal die Einrichtung, vorbelegt · leichte Woche: letztes Mal − 2 Wdh. bzw. − 20 %. Damit sind auch `entwuerfe/konsistenz.md` T1, T6 und N10 entschieden.
- **Arbeitsbereich Datenmodell damit fertig.** Offen sind nur noch die Vorbedingungen für den Bau:
  Durchsicht der Annahmen A1–A21 und des Katalogs (Trainingsplan D9/D10), Mockup-Fragen 1 und 7 (D1, D7) und die Links (`entwuerfe/technik-links.md`).

**Detailfragen Trainingsplan D1–D10 (Thread „Trainingsplan“, 10.12.)** – alle wie empfohlen entschieden: D1 Einrichtung erst Plan, dann Übungen (Abschnitt 4, `ABLAUF.md` 1) · D2 Aufwärmsätze nur abhaken (Abschnitt 8) · D3 „diese Woche leichter“ bis Sonntag (Abschnitt 6) · D4 Intervall-Lauf mit Ø Zeit je Intervall (Abschnitt 8) · D5 zusätzlicher Lauf über Knopf auf „Heute“ (Abschnitt 4) · D6 alle Äste als Hauptskills wählbar (wie T5) · D7 „Gym einrichten“ automatisch beim ersten Gym-Besuch und über „Mehr“ (Abschnitt 3) · D8 Seitheben am Seilzug zuhause gestrichen (Abschnitt 3) · D9 Annahmen A1–A19 aus `entwuerfe/datenmodell-training.md` übernommen · D10 Übungskatalog bleibt wie am 04.12., eigene Übungen reichen.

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

## 14. Beta-Erweiterung: Turnierplatz – PvP (Wochen-Turnier als Auto-Battler, Entwurf 18.12., Name 22.12.)

Alles entschieden (22.12.). Phase B1 gebaut (22.12.): Kampf-Logik in `js/pvp/` mit `tests/pvp.test.js`, noch ohne Bildschirm und Server. Ausarbeitung, Festlegungen und Projektplan B0–B5: `entwuerfe/pvp-turnier.md`.

- Zwei Spieler fordern sich für eine Woche (Mo–So) heraus. Der Kampf läuft die ganze Woche: jede abgeschlossene Übung ist ein Zug ihrer Klasse (wie gegen die Monster), beim Öffnen spielen sich die noch nicht gesehenen Züge langsam ab, oben je Heer ein Lebensbalken. Ansicht wie ein Seitenansicht-Auto-Battler, Mockup: https://claude.ai/artifact/41KGKCKBB1jM8TuE2G2LYv (18.12.).
- **Heer:** eine Einheit je Klasse mit offenem Klassentor, dazu ein Held aus einer freigeschalteten Sonderklasse. **Stufe der Einheit = Titel der Klasse** (z. B. Ritter → Edelritter → Bannerherr → Prinz); ab Stufe 2 hat sie die Spezialattacke ihres Asts als Ultimate.
- **Wochenform = Sterne** je Einheit aus den harten Sätzen ihrer Muskelgruppe gegen den **eigenen** Plan (50 % / 100 % / 100 % + Rekord). Entschieden 18.12. (E1): Titel geben Fähigkeiten, die Sterne den Großteil der Werte; Ausrüstung und Klassenlevel zählen nicht. Mehr als 100 % bringt nichts (kein Anreiz zum Übertraining). Läufe geben Start-Mana.
- **Kleiner Turnier-Server** (entschieden 18.12., E2): bewusste Ausnahme von „keine externen Anfragen“, nur bei eingeschaltetem Beta-Schalter. Er speichert nur die Heerbanner (Einheiten, Stufen, Sterne, Aufstellung) ohne Trainingsdaten und ohne Konto, löscht sie nach 14 Tagen und rechnet nichts. Der Kampf läuft auf beiden Handys als reine Funktion mit gleichem Seed. CSP: nur `connect-src` bekommt die eine Server-Adresse. Anbieter: Cloudflare Worker mit KV-Speicher (entschieden 18.12., E7).
- Grundregel aus Abschnitt 9 gilt: Das Turnier belohnt nur (Banner, Bilanz, Kosmetik) und ändert nie das Training. Beta-Schalter in den Einstellungen, Standard aus.
