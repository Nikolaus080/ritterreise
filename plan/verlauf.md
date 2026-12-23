# Projektplan: Stand und Verlauf der Entscheidungen

Teil von [`PROJEKTPLAN.md`](../PROJEKTPLAN.md). Dort steht, welcher Abschnitt in welcher Datei liegt. Pfade wie `entwuerfe/…` gelten ab dem Hauptordner.

## 13. Stand der Planung (Übergabe für neue Sessions)

Stand 04.12.2026. Wer hier weitermacht, liest zuerst diesen Abschnitt.

**Stand 23.12.2026: Version 2.5.1 (Ausrüstung bleibt, wie sie gefunden wurde)**
- Fehler in 2.5.0: Das Klassenset in Truhen richtet sich nach dem Charakternamen. Weil der Spielstand immer neu berechnet wird, konnten schon gefundene Teile mit dem neuen Skilltree das Set wechseln, selten auch Platz oder Seltenheit. Talente, Level und Titel waren nicht betroffen.
- Jetzt zählt der Stand zum Zeitpunkt der Truhe (`setClassOf` in `js/game/engine.js`). Truhen von vor der Umstellung behalten die Regel von 2.2. Dadurch ändern auch spätere Level-ups keine alten Teile mehr, das war schon in 2.2 möglich.
- **Merken:** Wer Beute-, Kampf- oder Titelregeln ändert, muss prüfen, dass alte Spielstände gleich bleiben.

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
