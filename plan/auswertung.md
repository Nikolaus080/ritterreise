# Projektplan: Statistik, Extras, Studien

Teil von [`PROJEKTPLAN.md`](../PROJEKTPLAN.md). Dort steht, welcher Abschnitt in welcher Datei liegt. Pfade wie `entwuerfe/…` gelten ab dem Hauptordner.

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
