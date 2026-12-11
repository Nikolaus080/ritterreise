# Mockups: Trainings-Bildschirme

Stand 04.12.2026. Entwurf aus der Session „Mockups Training“. Noch nicht in `PROJEKTPLAN.md` übernommen.

**Link (privates Claude-Artifact):** https://claude.ai/artifact/JdxAixmE1HbiMPaxYs7TWg

Gleicher Stil wie das erste Mockup (https://claude.ai/artifact/HAkfJt9xehyXhCPHAqQZDx): Design „Pergament“, Inter, iPhone-Rahmen 390 × 844, gleiche Karten, Knöpfe, Stepper und Tab-Leiste. Das erste Mockup ist unverändert.

## Bildschirme

| # | Bildschirm | Was er zeigt |
|---|---|---|
| 1 | Ersteinrichtung: Dein Plan | Krafttage (2–6), Läufe pro Woche, Zeit pro Einheit, Split mit Vorschlag nach Tagen, Wochenleiste Mo–So (Push, Pull, Beine, Push, Pull, Lauf, Pause). Längerer Bildschirm, scrollt. |
| 2 | Übungen wählen | Ort (Zuhause, Park, Gym), Muskelgruppen als Reiter mit Anzahl, Katalog mit Häkchen, Vorschläge vorausgewählt, höchstens 2 je Gruppe, Termin 1/2 je Übung |
| 3 | Gym einrichten | Geräte abhaken, Gewichtsschritte (2,5 / 2 / 5 kg), Hinweis auf Übungen, die ein fehlendes Gerät brauchen. Scrollt. |
| 4a | Aufwärmen: Checkliste | 3 Punkte für den Push-Tag, kein Timer, Vorschau der automatischen Aufwärmsätze, „Überspringen“ |
| 4b | Aufwärmsatz | In der Einheit vor dem Skill: eine Stufe leichter, „zählt nicht“, Erledigt/Überspringen. Darunter das Gym-Beispiel 50 % × 8 und 75 % × 3. |
| 5 | Erholung prüfen | Bottom Sheet über „Heute“: 2 Übungen schlechter, „Diese Woche leichter“ (RIR 3–4, keine Level-ups, Sätze wie geplant), „Normal weitertrainieren“, Link zum Pause-Modus |
| 6 | ⓘ und Notiz | Sheet aus dem ⓘ einer Übung: Link „Bewegung ansehen“ (öffnet YouTube bzw. Safari), freies Notizfeld. Die Notiz steht danach einzeilig unter dem Übungsnamen. |
| 7a | Lauf eintragen | Geplanter Lauf: Locker oder Intervalle, Anzahl, Strecke je Intervall, Ø Zeit, Aufwärm-Häkchen, Strecke, Zeit, Pace automatisch |
| 7b | Zusätzlicher Lauf | Markiert als „freiwillig“, locker vorgewählt, Hinweis wenn morgen Beintag ist |
| 8a | Tab „Mehr“ | Plan anpassen, Übungen je Ort, Orte und Ausrüstung, Aufwärmen an/aus, Pause-Modus, Spiel an/aus, Backup |
| 8b | Plan anpassen | Alle Plan-Einstellungen plus Schwerpunkt, Hauptskills, Orte und eine Vorschau der harten Sätze pro Woche mit Warnung. Scrollt. |

## Annahmen (offen im Plan, hier sinnvoll gesetzt)

1. **Reihenfolge der Einrichtung:** erst Plan (Schritt 3), dann Übungen (Schritt 4). `ABLAUF.md` nennt es umgekehrt. Grund: Die Übungsauswahl zeigt schon, an welchem Termin eine Übung dran ist („Termin 1 · Push am Montag“). Dafür muss der Split feststehen. Schritte: 1 Spiel, 2 Orte, 3 Plan, 4 Übungen, 5 Prolog.
2. **Krafttage und Läufe getrennt:** „Krafttage pro Woche“ (2–6) und „Läufe pro Woche“ als eigener Stepper. Der Standard ist 5 + 1.
3. **Standard-Dauer 60 Min.** (Abschnitt 1 nennt 45–60).
4. **Wochentage:** Die Wochenleiste zeigt den Vorschlag aus dem Split. Antippen tauscht Tage. Sie steht in der Einrichtung und in „Plan anpassen“.
5. **Splits:** Alle 5 werden angezeigt, die zur Tageszahl passenden oben. Keiner ist gesperrt.
6. **Übungsauswahl bei 2 gewählten:** Eine dritte lässt sich erst wählen, wenn eine abgewählt ist. Kein automatischer Tausch.
7. **Gym einrichten** zeigt Geräte und Gewichtsschritte. Die Lieblingsübung je Platz wählt man danach im normalen Bildschirm „Übungen wählen“ mit Ort Gym. Fehlt ein Gerät, wählt die App die nächste Alternative vor (Beispiel: kein Dip-Gürtel → Latzug eng statt Klimmzug mit Gürtel).
8. **Gerätliste im Gym:** 16 Punkte aus Abschnitt 3, Kabelrudern und Latzug getrennt.
9. **Aufwärmen:** Die Checkliste hat unter jedem Punkt eine kurze Zeile („auf der Stelle, Arme kreisen“). Das ist eine Beschreibung, kein Technik-Merksatz.
10. **Aufwärmsatz:** Nichts eintragen, nur „Erledigt“ oder „Überspringen“.
11. **Leistungsabfall:** Der Hinweis erscheint auf „Heute“ als Sheet, höchstens einmal pro Woche. „Diese Woche leichter“ gilt bis Sonntag.
12. **Notiz gilt je Übung** für alle Stufen. Der ⓘ-Link gilt je Stufe.
13. **Lauf:** Die Art „Intervalle“ ist vorgewählt, wenn sie laut Wechsel dran ist („letzte Woche: locker“). Pace rechnet die App. Bei Intervallen wird zusätzlich die Ø Zeit je Intervall erfasst.
14. **Zusätzlicher Lauf** ist ein eigener Eintrag mit dem Etikett „freiwillig“. Ist morgen ein Beintag, kommt ein weicher Hinweis, aber keine Sperre.
15. **Tab „Mehr“:** Aufwärmen lässt sich ganz abschalten.
16. **Volumen-Vorschau in „Plan anpassen“:** Balken je Muskelgruppe mit Zielband 10–20. Zu wenig wird rot und mit Text markiert.
17. **Schwerpunkt** heißt in der Bedienung „Muskeln / Ausgeglichen / Skills“ (statt „Hypertrophie“).

## Offene Fragen an den Nutzer

Alle sieben entschieden am 10.12. (Trainingsplan D1–D7), jeweils wie empfohlen: 1 erst Plan, dann Übungen · 2 nur abhaken · 3 bis Sonntag · 4 Ø Zeit je Intervall · 5 Knopf auf „Heute“ · 6 alle Äste der Skillbäume · 7 automatisch beim ersten Gym-Besuch und über „Mehr“. Eingetragen in `PROJEKTPLAN.md` Abschnitt 3, 4, 6, 8.

1. Reihenfolge der Einrichtung: erst Plan, dann Übungen (wie im Mockup), oder wie in `ABLAUF.md`?
2. Soll man Aufwärmsätze nur abhaken, oder auch Wiederholungen eintragen?
3. „Diese Woche leichter“: bis Sonntag oder für die nächsten 7 Tage?
4. Erfassung beim Intervall-Lauf: reicht die Ø Zeit je Intervall, oder jede Runde einzeln?
5. Wo trägt man einen zusätzlichen Lauf ein: Knopf auf „Heute“, im Tab „Fortschritt“ oder beides?
6. Hauptskills in „Plan anpassen“: alle Äste der Skillbäume zur Auswahl, oder nur die vier Hauptskills plus wenige weitere?
7. Soll „Gym einrichten“ auch beim ersten Gym-Besuch automatisch kommen (wie im Plan), oder nur über „Mehr → Orte und Ausrüstung“?

## Spiel

Ergänzt am 04.12.2026 im selben Artifact (Reihen „Spiel“ und „Spiel aus“). Grundlage: `PROJEKTPLAN.md` Abschnitt 9 und `ABLAUF.md`. Figuren vom Pixel-Übersichtsblatt (https://claude.ai/artifact/Nm8rcBhKQdpkLZoNP8EuZd), jeweils Variante A. Den Talentbaum gibt es schon als Probe Version 6 (https://claude.ai/artifact/Dkg9zWwToGXsnMTV4RCDoP), er ist hier nicht neu gezeichnet.

| # | Bildschirm | Was er zeigt |
|---|---|---|
| S1 | Stand-Aufstieg: Knappe | Zeremonie Freibauer → Knappe mit beiden Figuren, die 4 Bauern-Talente, „Neu ab jetzt“: Klassentore sichtbar, Gambeson, Faustschild, Kurzschwert |
| S2 | Wegkreuzung | Die 5 Klassentore mit Wurzel-Skill, Fortschritt bis zum Tor und wartenden Skillpunkten. Ausdrücklich keine Wahl. Scrollt. |
| S3 | Klassenprüfung: Siegel bricht | Magier, Ast HSPU: Leiter bei Stufe 5 von 9 (56 %), Siegel 2 bricht, Talent 2 „Meteor“ frei, neuer Titel „Zauberer“ mit erstem Set-Teil |
| S4 | Ritual halten | Halte-Zauber des Magiers im Halte-Timer (Planche): 20 Runen, jede Sekunde eine, Fortschritt „1 / 3 Sätze“ für +10 % Magier-XP |
| S5 | Einheit beendet mit XP | Grund-XP und Spielerlevel, je Übung Qualitätsstufe gegen das Tagesziel (Rekord, übertroffen, erreicht, verfehlt), XP und Verteilung auf die Klassen, Klassen-XP-Balken mit Klassenlevel-Aufstieg, Boni mit Grenze. Scrollt. |
| S6a | Spiel aus: Einheit beendet | Dieselbe Zusammenfassung ohne XP: Qualität je Übung, Level-up-Vorschlag zum Bestätigen, Wochen-Serie |
| S6b | Spiel aus: Fortschritt | Netzdiagramm nach Muskelgruppen, Wochen-Serie, „Ziele auf den Leitern“ statt Siegel und Tore |

### Annahmen

1. **„Klassenwahl“ gibt es nicht mehr.** Abschnitt 9.3 sagt: ab Knappe laufen alle sechs Klassen gleichzeitig (seit 04.12. mit dem Bogenschützen), keine Wahl. Die Wegkreuzung ist deshalb eine Übersicht der sechs Klassentore und sagt ausdrücklich „Du musst nicht wählen“.
2. **Reihenfolge:** Nach dem Stand-Aufstieg zum Knappen führt der Knopf direkt zur Wegkreuzung, weil dann die Tore sichtbar werden.
3. **Klassenprüfung = Siegel:** Gezeigt ist der Fall, dass ein Level-up einer Leiter („Prüfung beim Waffenmeister“) die 50-%-Schwelle überschreitet. Dadurch bricht Siegel 2, Talent 2 (Spezialattacke) wird frei, und weil es der weiteste Ast ist, kommt Titel 2.
4. **Darstellung der Siegel:** gebrochen = goldener Haken, gerade brechend = rotes Wachssiegel mit Riss, verschlossen = Schloss. In der App soll das Brechen animiert sein.
5. **Charakter für die Beispiele:** Knappe mit dem Namen „Zauberer“, deshalb ist das Ritual der Halte-Zauber des Magiers.
6. **XP-Rechnung im Beispiel:** Grundwert × Qualitätsfaktor × (1 + RIR-Bonus + Level-up-Bonus), danach aufgeteilt nach XP-Profil (z. B. HSPU 70 % Magier, 30 % Bogenschütze, seit 04.12.). Wachfeuer und Ritual kommen erst auf die Klassen-XP. Die Zahlen sind Beispiele, keine Festlegung.
7. **Grundwerte im Beispiel:** HSPU Stufe 5: 40, Planche: 35, Dips: 30, Liegestütz: 25, Isolation: 20.
8. **Fleiß (+5 %) und Wachfeuer (+15 %)** zählen beide auf die Grund-XP: 50 + 10.
9. **Spiel aus:** Rituale, Runen, Siegel, Tore, Titel und XP fallen weg. Der Halte-Timer läuft dann ohne Runen (wie im ersten Mockup). Statt Siegeln zeigt der Tab „Fortschritt“ den Stand auf den Leitern und die Wurzel-Ziele als normale Ziele.
10. **Netzdiagramm bei Spiel aus** zeigt harte Sätze der letzten 4 Wochen je Muskelgruppe (Arme und Rumpf getrennt, seit 04.12. Arme = Bogenschütze; ob sechs Achsen, ist offen), keine Klassennamen.
11. **Qualitätsstufen sind bei Spiel aus weiter sichtbar,** nur ohne Faktor. So bleibt das Tagesziel als Rückmeldung erhalten.

### Offene Fragen

1. Soll die Wegkreuzung ein eigener Bildschirm beim Knappen-Aufstieg sein, oder reicht die Ansicht der Tore im Talentbaum?
2. Werden XP-Boni (RIR, Level-up) addiert oder multipliziert? Im Mockup addiert.
3. Zählen Wachfeuer-Boni auch auf die Grund-XP oder nur auf die Klassen-XP?
4. Soll der Ritual-Fortschritt („1 / 3“) während des Trainings sichtbar sein, oder erst am Ende der Einheit? Abschnitt 9 sagt: das Training bleibt ruhig.
5. Siegel und neuer Titel gleichzeitig: ein gemeinsamer Bildschirm (wie im Mockup) oder zwei Zeremonien hintereinander?
6. Spiel aus: Soll die Qualitätsstufe je Übung bleiben, oder wirkt das zu sehr nach Bewertung?
7. Stand-Aufstieg zum Waffenträger (Level 10 + Endboss) und Freibauer: gleiches Muster wie beim Knappen?

## Push zuhause (Durchlauf einer ganzen Einheit)

Ergänzt am 06.12.2026. Eigenes Design-Canvas mit 10 klickbaren Handy-Bildschirmen (390 × 844), verbunden über Weiter-Knöpfe.

**Link (privates Claude-Artifact):** https://claude.ai/artifact/AAdt7PSNTsiRt1ABXBrUbr · Durchlauf abspielen: https://claude.ai/artifact/AAdt7PSNTsiRt1ABXBrUbr#play-Main

**Quelle:** `entwuerfe/mockups-quelle/push.cjs` (wird von `gen.cjs` aufgerufen) → `push-zuhause/project/`. `canvas.json` dort legt der Generator nur an, wenn es fehlt.

| # | Bildschirm | Was er zeigt |
|---|---|---|
| 1 | Heute: Push | Montag, Termin 1 von 2, Ort Zuhause, 45 Min., 6 Übungen mit Plätzen (Skill, A1/A2, B1/B2) |
| 2a | Aufwärmen | Checkliste Push (3 Punkte), Vorschau der Aufwärmsätze vor HSPU und Ring-Dips |
| 2b | Aufwärmsatz | Pike-Liegestütz × 3 (eine Stufe leichter), zählt nicht |
| 3a | HSPU | Wiederholungs-Satz: vorbefüllt 5, Tagesziel 6, RIR-Knöpfe (Skill mind. 2). Stepper und RIR sind klickbar. |
| 3b | Planche | Halte-Timer läuft: 3-2-1, dann hoch bis Ziel 22 s bzw. 30 s, „Stopp“ trägt die Zeit ein |
| 4a | Supersatz A | Ring-Dips Satz 1, letztes Mal 10 · 9 · 8 → Tagesziel 9, Partner A2 Seitheben |
| 5 | Pausen-Timer | 1:30 läuft rückwärts, ± 15 s, „Gleich dran: Seitheben“ |
| 6 | ⓘ und Notiz | Seitheben: Link „Bewegung ansehen“, Notiz zur Tüte |
| 4b | Supersatz B | Trizepsdrücken (eigene Übung), letzter Satz, Seitstütz erledigt |
| 7 | Einheit beendet (Spiel an) | Level-up-Vorschlag HSPU → Stufe 3, „Steigerung bereit“ Trizeps → Tempo statt Gewicht, Grund-XP, Qualität je Übung, Klassen-XP mit Klassenlevel-Aufstieg Magier. Scrollt. |

### Antworten des Nutzers (06.12.)
- Brust zuhause: Liegestütz mit Defizit und Ring-Dips, **je Push-Tag eine** (Montag Ring-Dips, Donnerstag Defizit-Liegestütz).
- Ring-Dips: Stufe 3 (volle Ring-Dips).
- Trizeps: **eigene Übung** „Trizepsdrücken im Sitzen“, je Hand eine Wasserflasche (11 kg) über dem Kopf.
- Seitheben: **einarmig**, 2 × 4 kg zusammen in einer Tüte (8 kg). Defizit-Liegestütz ohne Rucksack.
- Skills: HSPU Stufe 2 (Pike-Liegestütz, Füße erhöht), Planche Stufe 1 (Planche Lean).
- Dauer: 45 Min.

### Annahmen
1. **Supersatz B = Trizeps + Seitstütz** (Plan nennt „Trizeps + Rumpf“ als Paar). Seitstütz mit 2 × 30–45 s.
2. **Beide Skills bei 45 Min.**, weil nur bei 30 Min. ein Skill wegfällt.
3. **Seitheben einarmig 8 kg** verstößt nicht gegen „eine Hand: Hanteln, auch mehrere in einer Tüte“. Die Regel „genau eine Flasche“ gilt weiter.
4. **Trizeps mit 2 × 11 kg:** Für eine Hand gibt es nichts Schwereres als eine Flasche, deshalb kommt nach dem oberen Ende die Tempo-Variante (3 s absenken, Start wieder bei 8 Wdh.).
5. **Tagesziele** nach Abschnitt 12: schwächster Satz + 1 (Halten + 10 % des oberen Endes). Vorbefüllt ist der Wert desselben Satzes vom letzten Mal.
6. **Planche Lean, 3 Sätze** = 60 s ÷ letzter Schnitt 20 s.
7. **XP im Beispiel:** Grundwert × Qualität, Level-up +20 %. Grundwerte HSPU Stufe 2: 30, Planche Stufe 1: 25, Ring-Dips: 30, Isolation und Seitstütz: 20. Spielerlevel 4, Klassen auf Klassenlevel 2. Keine Wachfeuer- oder Ritual-Boni. Beispielzahlen, keine Festlegung.
8. **Kein Ritual im Training:** Bei HSPU Stufe 2 ist noch kein Titel und damit kein Ritual aktiv.

### Test
Alle Bildschirme in einer statischen Vorschau bei 390 × 844 geprüft (kein Überlauf, der Abschluss-Bildschirm ist 1620 hoch und scrollt). Laufende Timer und Klicks im Canvas selbst sind nicht getestet, weil der Browser-Bereich ohne Anmeldung keinen Zugriff aufs Artifact hat.

### Fürs iPhone: eigenständige HTML-Datei (06.12.)
Das Design-Canvas öffnet sich in der Claude-App auf dem iPhone des Nutzers nicht („This browser isn't supported“). Deshalb gibt es den Durchlauf zusätzlich als eine einzige HTML-Datei ohne Canvas-Laufzeit: `entwuerfe/push-zuhause.html`.

**Link (privates Claude-Artifact, normales HTML):** https://claude.ai/artifact/UbYbGJGF4ZwM2YgSKPH7tF

- Gleiche 10 Bildschirme und Inhalte, Wechsel über `#Name` (Zurück im Browser geht auch). Systemschrift, keine externen Dateien, Vanilla-JS ohne Module.
- **Halte-Timer (Planche):** Start → 3-2-1 mit Ton → zählt hoch, Ton bei 22 s und 30 s, Stopp trägt die Zeit ein, „Nochmal“ startet neu.
- **Pausen-Timer:** startet beim Öffnen, Anhalten/Weiter, Neu starten, ± 15 s, Ton 10 s vor Ende und am Ende. Bildschirm bleibt an, wo iOS es erlaubt (Wake Lock).
- Quelle: `mockups-quelle/push-html.cjs` baut die Datei aus den Canvas-Bildschirmen (läuft mit `node gen.cjs`).
- Test: bei 390 × 844 einmal komplett durchgeklickt (Stepper, RIR, Halte-Timer, Pausen-Timer, Bestätigen), keine Konsolenfehler, kein seitliches Scrollen. Auf einem echten iPhone nicht getestet.

## Kampf, Truhe öffnen, Feldkarte (10.12.)

Eigenständige HTML-Datei fürs iPhone (kein Canvas): `entwuerfe/spiel-kampf-truhe-karte.html`, Quelle `mockups-quelle/kampf-html.cjs` (`node kampf-html.cjs`).
**Link (privates Claude-Artifact):** https://claude.ai/artifact/Pq4h5fM7JNQkMkD5qYZR1w

| # | Bildschirm | Was er zeigt |
|---|---|---|
| S7 | Kampf (`#kampf`) | Nach „Einheit beenden“ (Push zuhause): Grauwolf oben rechts, Knappe „Zauberer“ unten links, je mit Lebenspunkte-Balken. Jede Übung ist eine Runde (Klasse, Fähigkeit, Schaden, Heilung), der Pfeil des Bogenschützen schießt zuerst. Danach eine geladene Spezialattacke (Meteor), dann Sieg mit XP-Balken. „Überspringen, nur Ergebnis“ springt direkt zum Sieg. |
| S8 | Truhe öffnen (`#truhe`) | Holztruhe antippen: wackelt, springt auf, Item steigt im Lichtstrahl hoch (Glücksbringer, gewöhnlich). Darunter Gold, Wolfsfell, Heiltrank. „Anlegen“ oder „In den Rucksack“. |
| S9 | Feldkarte (`#karte`) | Region Dorf mit 4 Gebieten von links nach rechts, besuchte Felder gold, Standort „Du“, drei wählbare Felder blau (Elite-Route, Lagerfeuer, Monster). Antippen zeigt, was dort wartet, dann „Hierhin reisen“. Lebenspunkte und Wachfeuer oben. Die Karte wischt seitlich. |

### Annahmen
1. **Beispiel-Charakter** wie in S3: Knappe „Zauberer“, Spielerlevel 6, 160 Lebenspunkte (100 + 10 × 6). HSPU auf Stufe 5, deshalb ist Meteor frei und geladen.
2. **Schaden = Übungs-XP**, bei Verwundbarkeit × 1,5. Zahlen sind Beispiele: Wolf 260 LP, nach der letzten Einheit noch 190, nach 5 Runden noch 26, Meteor 80.
3. **Runden laufen per Tipp,** damit der Kampf nach dem Training kurz bleibt. „Überspringen“ zeigt nur das Ergebnis.
4. **Bogenschütze (seit 04.12.):** Die Arm-Übung (Trizeps) löst den Pfeil aus und steht deshalb als erste Runde („schießt zuerst“).
5. **Truheninhalt:** bis Waffenträger nur allgemeine Items (9.7), deshalb ein Glücksbringer. Sein Bonus (+ 5 %) und die Farbe für „gewöhnlich“ (grün) sind Platzhalter, offen in den Pixel-Art-Fragen 2 und 6.
6. **Pixel-Bilder** von Wolf, Truhe und Glücksbringer sind einfache Platzhalter. Die Entwürfe aus dem Pixel-Art-Bereich liegen außerhalb des Repos und werden später eingesetzt. Die Figur ist der Knappe aus `figs/3.svg`.
7. **Feldkarte:** Gebietsnamen (Dorfrand, Felder, Mühlbach, Burghof) und der Endboss des Dorfs sind erfunden, der Plan nennt sie noch nicht. Felder ohne Kampf (Lagerfeuer) werden sofort besucht, danach wird gleich weiter gewählt (9.6).

### Test
Bei 390 × 844 in Chromium komplett durchgeklickt (5 Runden, Meteor, Truhe öffnen, Feld wählen): keine Konsolenfehler, kein seitliches Scrollen außer in der Karte, alles passt ohne Scrollen auf den Bildschirm. Auf einem echten iPhone nicht getestet.

### Spiel-Fragen 8–14 (Stand 10.12.)
- **8 entschieden (10.12.): Wegkreuzung als eigener Bildschirm** beim Knappen-Aufstieg, später auch im Talentbaum abrufbar.
- **11 entschieden (10.12.): Ritual-Fortschritt als kleines Abzeichen im Training** (z. B. „1 / 3“), Belohnung erst auf dem Abschlussbildschirm.
- **12 entschieden (10.12.): Siegel und neuer Titel auf einem gemeinsamen Bildschirm** (wie S3).
- **13 entschieden (10.12.): Bei Spiel aus bleibt die Qualitätsstufe je Übung** als Rückmeldung zum Tagesziel, ohne XP-Faktor (wie S6a).
- **14 entschieden (10.12.): Aufstieg zum Freibauer und Waffenträger nach demselben Muster wie beim Knappen** (Zeremonie mit beiden Figuren und neuer Kleidung).
- 9 und 10 (XP-Boni addieren, Wachfeuer worauf) werden im Bereich Konsistenz als Z2 entschieden und hier danach übernommen.

### Nachzuziehen (aus Konsistenz, 10.12.)
- **N1 Tab-Leiste:** Heute · Leitern · Fortschritt · Abenteuer · Mehr, „Abenteuer“ nur bei Spiel an. Die alten Canvas-Bildschirme zeigen noch die alte Leiste. Kampf, Truhe und Feldkarte haben keine Tab-Leiste, weil sie als Vollbild-Ablauf nach der Einheit kommen. Die Karte gehört später in den Tab „Abenteuer“.
- **A1 Spiel aus:** Netzdiagramm nach Muskelgruppen (4 Wochen), **keine Wochen-Serie**. S6a und S6b zeigen noch eine Wochen-Serie und müssen angepasst werden.
