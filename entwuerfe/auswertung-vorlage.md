# Entscheidungsvorlage: Auswertung & Statistik

Stand 04.12.2026. Entwurf aus der Session „Auswertung“. **Nichts davon ist entschieden.** Noch nicht in `PROJEKTPLAN.md` übernommen.

**Skizzen (privates Claude-Artifact):** https://claude.ai/artifact/KyJ8bEzHVgR8xSyYbHU8db (Quelldatei `entwuerfe/auswertung-skizzen.html`)

Grundlage: `PROJEKTPLAN.md` Abschnitt 4–6 (Training, Progression), 8 (Statistik), 11 (Wissenschaft), 12 (gespeicherte Satzdaten), 13 (Stand) sowie `entwuerfe/mockups-training.md`. Alle Links wurden am 04.12. geöffnet und geprüft (Titel und Aussage stimmen).

**Was die App schon speichert (Abschnitt 12):** je Satz Wdh. bzw. Sekunden, kg, RIR, Zeitpunkt (`at`). Je Eintrag Übung, Leiter und Stufe, Bereich (`area`: push, pull, beine, rumpf) und Muskeln (`muscles`, fein: brust, ruecken, schultern, hintere-schulter, bizeps, trizeps, quadrizeps, hamstrings, gesaess, waden, adduktoren, rumpf, hueftbeuger). Ort und Datum kommen über die Einheit. Für die Auswertung fehlt nur das **Lauf-Log**, alles andere lässt sich aus diesen Daten rückwirkend berechnen.

---

## Schnellübersicht: Empfehlungen

Zum Antworten reicht z. B. „1 B, 2 B, 3 A, 4 B, 5 B, 6 B“ oder „wie empfohlen, außer …“.

| # | Thema | Empfehlung in einem Satz |
|---|---|---|
| 1 | Wochenvolumen | Hauptmuskel 1 Satz, Hilfsmuskeln ½ Satz. Hart = RIR ≤ 3. Zielband 10–20 je Muskel, Woche Mo–So. |
| 2 | Rekorde | Wdh. bei gleichem Gewicht/Stufe, Haltezeit je Stufe, höchstes Gewicht, neue Leiterstufe. Geschätztes 1RM nur für Übungen mit Zusatzgewicht, nur als Verlauf. |
| 3 | Diagramme | Drei Ansichten: Volumen-Balken, Verlauf je Übung mit Stufenwechseln, Lauf-Verlauf. Kein Dashboard. |
| 4 | Lauf-Log | Art, Dauer, Strecke, Pace automatisch. Bei Intervallen Anzahl, Strecke und Ø Zeit. Dazu Anstrengung 0–10 und „Sprechen möglich?“. |
| 5 | Leistungsabfall | „Schlechter“ heißt: bei gleichem Gewicht, gleicher Stufe und gleichem Ort mindestens 10 % (mind. 2 Wdh. bzw. 3 s) unter dem Schnitt der letzten 2 Einheiten oder gleiche Leistung mit RIR 2 niedriger. Hinweis ab 2 Übungen pro Woche. |
| 6 | Motivation | Rekorde, Level-ups und Monatsrückblick ruhig zeigen. Keine Serien, kein Rot, kein „verpasst“, keine Vergleiche. |

---

## 1. Wochenvolumen je Muskelgruppe

**Ausgangslage im Plan:** „Die App zählt harte Sätze (RIR ≤ 3) pro Muskelgruppe und Woche. Zielbereich 10–20“ (Abschnitt 4). Offen ist, wie Sätze für Hilfsmuskeln zählen, ob Skill- und Halte-Sätze mitzählen und wie die Anzeige aussieht.

**Was die Studien sagen**
- Mehr Sätze pro Woche bringen mehr Muskelwachstum, der Zusatznutzen wird aber kleiner. Für das Wachstum zeigte sich **keine klare Obergrenze** im untersuchten Bereich ([Pelland 2025, Sports Med](https://pubmed.ncbi.nlm.nih.gov/41343037/)).
- Pelland hat drei Zählweisen für indirekte Sätze verglichen: 0 (nur direkt), **0,5 („fraktional“)** und 1 (voll). Die fraktionale Zählung erklärte die Ergebnisse am besten ([Pelland 2025](https://pubmed.ncbi.nlm.nih.gov/41343037/)).
- 10 und mehr Sätze pro Woche und Muskel brachten tendenziell mehr als unter 5 ([Schoenfeld 2017](https://pubmed.ncbi.nlm.nih.gov/27433992/)). Bei Trainierten waren 12–20 Sätze ein guter Standard, mehr als 20 brachte nur beim Trizeps zusätzlich etwas ([Baz-Valle 2022](https://pubmed.ncbi.nlm.nih.gov/35291645/)).
- Das Wachstum nimmt zu, je näher die Sätze am Versagen enden ([Robinson 2024](https://pubmed.ncbi.nlm.nih.gov/38970765/)). Eine feste Grenze „hart ab RIR X“ liefert keine Studie. RIR ≤ 3 ist eine **Praxisregel**.
- Isometrisches Training kann Muskeln wachsen lassen ([Oranchuk 2019](https://pubmed.ncbi.nlm.nih.gov/30580468/)). Für kurze Skill-Halte-Sätze wie Planche oder L-Sit gibt es dazu aber kaum Daten.

### 1a. Wie zählen Hilfsmuskeln?

Beispiel: 3 Sätze Dips (`brust`, `trizeps`).

| Option | Brust | Trizeps | Vorteile | Nachteile |
|---|---|---|---|---|
| **A** Nur Hauptmuskel | 3 | 0 | Sehr einfach. | Arme sehen viel zu wenig trainiert aus. Die App würde mehr Curls und Trizeps-Übungen vorschlagen als nötig. |
| **B** Hauptmuskel 1, Hilfsmuskeln ½ | 3 | 1,5 | Passt am besten zu den Daten ([Pelland 2025](https://pubmed.ncbi.nlm.nih.gov/41343037/)). Bildet Calisthenics gut ab, wo fast jede Übung mehrere Muskeln trifft. | Halbe Sätze in der Anzeige. Die App muss den Hauptmuskel kennen. |
| **C** Alle Muskeln voll | 3 | 3 | Einfach. | Überschätzt das Volumen kleiner Muskeln deutlich. In der Studie schlechter als B. |

**Empfehlung: B.** In `js/plan.js` steht der Hauptmuskel schon an erster Stelle von `muscles` (z. B. Dips `['brust', 'trizeps']`). Beim Bauen sollte er trotzdem ausdrücklich markiert werden (z. B. `primary`), damit eigene Übungen ihn auch haben. Halbe Sätze werden auf ganze Zahlen gerundet angezeigt, gerechnet wird genau.

### 1b. Welche Sätze zählen?

| Option | Regel | Vorteile | Nachteile |
|---|---|---|---|
| **A** Alle Arbeitssätze mit RIR ≤ 3 | auch Skill- und Halte-Sätze | Einfach. Passt zum Plan („Wochenvolumen bleibt gleich“ beim Tauschen). | Kurze Halte-Sätze (z. B. 3 × 10 s Tuck Planche) zählen so viel wie ein Satz Dips. Die Datenlage dafür ist dünn. |
| **B** Wie A, aber Halte-Sätze nur ½ | dynamische Skills (HSPU, Muscle-up) voll | Vorsichtiger bei unklarer Datenlage. | Zusätzliche Regel, die man erklären muss. Ohne Studienbeleg für genau ½. |
| **C** Skills getrennt | Skills zählen nicht ins Zielband, eigene Zeile „Skill-Sätze“ | Saubere Trennung. | Brust und Schultern wirken an Push-Tagen zu niedrig, weil HSPU und Planche viel Arbeit leisten. |

Immer gilt (Plan Abschnitt 8 und 12): Aufwärmsätze und Testsätze des Einstufungstests zählen nicht. Läufe zählen nicht als harte Sätze.

**Empfehlung: A**, mit Prüfung nach 4 Wochen echten Trainings. Wenn Schultern oder Rumpf dann auffällig hoch liegen, auf B wechseln.

### 1c. Zielband und Anzeige

| Option | Anzeige | Vorteile | Nachteile |
|---|---|---|---|
| **A** Band 10–20 je feinem Muskel (wie Plan) | 6 Gruppen als Balken. Arme, Beine und Schultern aufklappbar (Bizeps/Trizeps, Quadrizeps/Beinbizeps/Gesäß/Waden, seitlich/hinten). | Passt zu Plan, Mockup 8b und den Studien. | Bei „Arme“ ist die Gruppe allein nicht aussagekräftig, man muss aufklappen. |
| **B** Band 12–20 | wie A | Näher an [Baz-Valle 2022](https://pubmed.ncbi.nlm.nih.gov/35291645/). | Strenger, mehr Wochen „unter Ziel“. Der Unterschied zu 10 ist nicht sicher belegt. |
| **C** Kein Band, nur Zahl und Verlauf | Zahlen je Muskel | Kein Druck. | Man sieht nicht, ob der Plan passt. Das Band ist gerade der Nutzen. |

**Empfehlung: A.** Dazu:
- **Woche Mo–So**, passend zu „diese Woche leichter gilt bis Sonntag“ (Mockup-Annahme 11). In der laufenden Woche zeigt ein heller Balkenteil, was laut Plan noch kommt.
- **Unter 10:** neutraler Text „unter dem Zielband“, kein Rot. **Über 20:** keine Warnung, weil kein Nachteil belegt ist; nur die Markierung „über dem Band“.
- Die Rumpf-Gruppe zeigt Hüftbeuger und Adduktoren nur aufgeklappt.

---

## 2. Rekorde

**Ausgangslage im Plan:** „persönliche Rekorde“ (Abschnitt 8). Im Spiel zählen Gym-Rekorde für Siegel (Abschnitt 9.4). Das ist eine Spielregel und bleibt davon getrennt.

**Was die Studien sagen**
- Geschätztes 1RM (Formel aus Gewicht und Wdh.) ist bis etwa **10 Wdh.** brauchbar, darüber wird es ungenau ([Reynolds 2006](https://pubmed.ncbi.nlm.nih.gov/16937972/), [Mayhew 2008](https://pubmed.ncbi.nlm.nih.gov/18714230/)).
- Sätze enden nicht am Versagen. Man kann RIR zu den Wdh. addieren ([Zourdos 2016](https://pubmed.ncbi.nlm.nih.gov/26049792/)). RIR-Schätzungen liegen im Schnitt etwa 1 Wdh. daneben (man unterschätzt, was noch geht), mit großer Streuung ([Halperin 2022](https://pubmed.ncbi.nlm.nih.gov/34542869/)).
- Wiederholungen oder Gewicht zu steigern wirkt etwa gleich ([Plotkin 2022](https://pubmed.ncbi.nlm.nih.gov/36199287/)). Ein Wdh.-Rekord ist also genauso viel wert wie ein Gewichts-Rekord.
- Bei Körpergewichts-Übungen fehlt für ein 1RM das Körpergewicht. Das speichert die App nicht und soll es aus Datenschutzgründen auch nicht brauchen.

**Mögliche Rekord-Arten**

| Art | Beispiel | gilt für |
|---|---|---|
| Wiederholungen | „Klimmzug: 9 Wdh. mit +4 kg“ (meiste Wdh. bei diesem Gewicht und dieser Stufe) | alle dynamischen Übungen |
| Gewicht | „Bulgarischer Split Squat: erstmals 13 kg“ (mit mind. unterem Bereichsende) | Übungen mit kg |
| Haltezeit | „Tuck Planche: 14 s“ (längster sauberer Satz je Stufe) | Halte-Übungen |
| Leiterstufe | „Neue Stufe: Wand-HSPU negativ“ | Leitern |
| Geschätztes 1RM | „Latzug: ≈ 62 kg“ (Epley mit Wdh. + RIR) | nur Übungen mit kg, v. a. Gym |

| Option | Inhalt | Vorteile | Nachteile |
|---|---|---|---|
| **A** Nur direkte Rekorde | Wdh., Gewicht, Haltezeit, Stufe | Ohne Formel, sofort verständlich. Passt zur doppelten Progression. | Im Gym lässt sich „8 × 40 kg“ nicht mit „6 × 45 kg“ vergleichen. |
| **B** A + geschätztes 1RM | 1RM nur bei Übungen mit kg und Sätzen mit Wdh. + RIR ≤ 10; nur als Verlaufslinie, nicht als Rekord-Meldung | Vergleichbar über Gewichtswechsel hinweg. Ehrlich gekennzeichnet als „geschätzt“. | Eine Formel mehr. Bei Rucksack-Übungen zuhause mit kleinen Lasten wenig aussagekräftig. |
| **C** Eine „Leistungszahl“ für alles | 1RM auch für Körpergewicht (braucht Körpergewicht) | Eine Zahl je Übung. | Braucht Körpergewicht, ungenau über 10 Wdh., bei Leitern sinnlos (neue Stufe = andere Übung). |

**Empfehlung: B.** Dazu:
- Rekorde **je Übung, über alle Orte**, der Ort steht als Etikett dabei („Park“).
- Rekord-Meldungen erscheinen ruhig im Bildschirm „Einheit beendet“ und gesammelt in „Fortschritt“.
- Testsätze des Einstufungstests sind **Startwerte**, keine Rekord-Meldung.
- Gleichstand ist kein Rekord. Ein Rekord braucht die gleiche oder eine schwerere Bedingung (gleiches Gewicht oder mehr, gleiche Stufe oder höher, gleiches Tempo).

---

## 3. Diagramme

**Ausgangslage im Plan:** „Diagramme pro Übung“ (Abschnitt 8). CSP `default-src 'self'` heißt: keine Diagramm-Bibliothek vom CDN. Entweder eigenes SVG oder eine Bibliothek als Datei im Repo.

**Was hilft:** Für die meisten Zwecke reichen Balken-, Linien- und Streudiagramme. Balken sind am leichtesten zu verstehen, Linien zeigen Verläufe über Zeit ([Nielsen Norman Group: Choosing Chart Types](https://www.nngroup.com/articles/choosing-chart-types/)). Für die Leistung pro Einheit gilt: Ein Unterschied von 1 Wdh. liegt im Bereich der RIR-Ungenauigkeit ([Halperin 2022](https://pubmed.ncbi.nlm.nih.gov/34542869/)). Ein Diagramm sollte daher den Trend über Wochen zeigen, nicht jede kleine Schwankung betonen.

| Option | Inhalt | Vorteile | Nachteile |
|---|---|---|---|
| **A** Drei Ansichten | ① Wochenvolumen als Balken mit Zielband. ② Verlauf je Übung: Linie aus dem besten Satz je Einheit (Wdh., Sekunden oder geschätztes 1RM). Stufenwechsel als senkrechte Marke, danach neues Teilstück. ③ Lauf-Verlauf (Pace bzw. Ø Intervallzeit). | Jede Ansicht beantwortet genau eine Frage: Passt mein Plan? Werde ich besser? Werde ich fitter? Auf dem Handy gut lesbar. | Wer gern stöbert, findet wenig. |
| **B** Dashboard | A plus Tonnage, Kalender-Heatmap, RIR-Verlauf, Netzdiagramm, Trainingszeit | Viel zu sehen. | Tonnage (kg × Wdh.) ist bei Calisthenics irreführend, weil das Körpergewicht fehlt. Kalender-Heatmaps zeigen Lücken und wirken wie Serien (Thema 6). Viel Bau- und Testaufwand. |
| **C** Keine Diagramme | Zahlen, Tabellen, kleine Mini-Linien (Sparklines) neben jeder Übung | Am wenigsten Aufwand. | Trends über Monate und Stufenwechsel sind schwer zu erkennen. |

**Empfehlung: A.** Dazu, damit es auf dem iPhone funktioniert:
- Ein Diagramm pro Karte, volle Breite, ca. 180 px hoch. Zeitraum umschaltbar: **12 Wochen** (Standard) / 6 Monate / alles.
- Direkt beschriften statt Legende. Antippen eines Punkts zeigt Datum, Sätze und Ort.
- Bei Leitern: jede Stufe ein eigenes Teilstück. Ein Level-up ist dann sichtbar ein Sprung nach oben auf eine neue Stufe, kein „Einbruch“ der Wdh.
- Zuhause und Park in einer Linie, unterschiedliche Punktform. Gym bekommt eigene Übungen und damit eigene Linien.
- Eigenes SVG, keine Bibliothek (kleiner, offline, passt zur CSP).
- Das Netzdiagramm der fünf Klassen gehört zum Spiel (Abschnitt 9) und steht nicht in der Statistik.

---

## 4. Lauf-Log

**Ausgangslage:** 1 geplanter Lauf pro Woche, abwechselnd locker (30–45 Min., Sprechen möglich) und Intervalle (z. B. 6–8 × 400 m, 90 s Pause). Weitere Läufe sind freiwillig (Abschnitt 4). Plan Abschnitt 8: Strecke, Zeit, Art, Pace. Mockup 7a/7b zeigt schon Art, Anzahl, Strecke je Intervall, Ø Zeit und Aufwärm-Häkchen. Offene Mockup-Frage 4: Ø Zeit oder jede Runde einzeln?

**Was die Studien sagen**
- Die Anstrengung einer ganzen Einheit lässt sich mit einer einzigen Zahl von 0–10 erfassen, kurz nach dem Training („Session-RPE“). Das funktioniert auch bei Intervallen ([Foster 2001](https://pubmed.ncbi.nlm.nih.gov/11708692/)).
- Der Sprechtest ist ein gültiges, einfaches Maß für die Intensität. Kann man bequem sprechen, liegt man meist unter der Schwelle, also im lockeren Bereich. Für Intervalle taugt er nicht ([Reed & Pipe 2014](https://pubmed.ncbi.nlm.nih.gov/25010379/)).

| Option | Felder | Vorteile | Nachteile |
|---|---|---|---|
| **A** Minimal (wie Plan) | Art, Strecke, Zeit → Pace | 3 Eingaben. | Bei Intervallen sagt die Gesamtpace wenig (Pausen zählen mit). Ob „locker“ wirklich locker war, weiß man später nicht. |
| **B** Minimal + Intervall-Details + Anstrengung | A, bei Intervallen zusätzlich Anzahl, Strecke je Intervall, Ø Zeit je Intervall. Bei allen Läufen Anstrengung 0–10 (optional). Bei locker: Häkchen „Sprechen war möglich“. | Locker-Läufe werden vergleichbar: gleiche Anstrengung, schnellere Pace = fitter. Intervalle: Ø Zeit je 400 m als klare Kurve. Kaum Mehraufwand. | Zwei Felder mehr. |
| **C** Ausführlich | B + jede Runde einzeln, Puls, Untergrund, Wetter | Sehr genau. | Viel Tippen nach dem Lauf. Puls nur mit Uhr, deren Daten die App nicht lesen darf (keine Schnittstellen). |

**Empfehlung: B.** Dazu:
- **Kein GPS.** Die App misst nicht selbst, man trägt die Werte der Uhr oder einer Lauf-App ab. Das hält die App einfach und datensparsam.
- Pace rechnet die App (min/km). Bei Intervallen zusätzlich Ø Zeit je Intervall.
- **Auswertung:** Diagramm „Locker“: Pace der Läufe mit „Sprechen möglich“. Diagramm „Intervalle“: Ø Zeit je Intervall, getrennt nach Intervall-Strecke. Darunter eine Liste aller Läufe mit Etikett „geplant“ oder „freiwillig“.
- Monats-Kilometer neutral als Zahl, **ohne Kilometerziel**. Lauf-Kilometer bewegen auch im Spiel nichts (Abschnitt 13).
- Antwort auf Mockup-Frage 4 nach dieser Empfehlung: Ø Zeit reicht.

---

## 5. Erkennung von Leistungsabfall

**Ausgangslage im Plan (Abschnitt 6):** „Werden innerhalb einer Woche ≥ 2 Übungen schlechter, zeigt die App einmalig den Hinweis ‚Erholung prüfen: Schlaf, Essen, Stress‘ mit der Option ‚diese Woche leichter‘ (RIR 3–4, keine Level-ups, Sätze normal).“ Offen ist, was „schlechter“ genau heißt.

**Was die Studien sagen**
- Ein Leistungsabfall ist das Hauptzeichen von Überlastung. Kurzfristige Einbrüche sind aber normal und gehören zum Training („funktionelles Overreaching“). Kein einzelner Marker ist sicher ([Meeusen 2013, ECSS/ACSM-Konsens](https://pubmed.ncbi.nlm.nih.gov/23247672/)).
- Selbstauskünfte zu Befinden und Stress zeigen Belastung **empfindlicher und verlässlicher** an als objektive Messwerte ([Saw 2016](https://pubmed.ncbi.nlm.nih.gov/26423706/)).
- RIR-Schätzungen streuen um etwa 1 Wdh. ([Halperin 2022](https://pubmed.ncbi.nlm.nih.gov/34542869/)). **Ein Abfall um 1 Wdh. ist daher meist Rauschen.**
- Deloads beruhen vor allem auf Expertenmeinung ([Bell 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10511399/)). In der einzigen kontrollierten Studie wuchsen die Muskeln mit und ohne Deload gleich ([Coleman 2024](https://pubmed.ncbi.nlm.nih.gov/38274324/)). Ein seltener Hinweis passt also besser als ein häufiger.
- **Für die genauen Schwellen (10 %, 2 Einheiten, 2 Übungen) gibt es keine Studie.** Sie sind Praxisregeln, die nach einigen Wochen geprüft werden sollten.

| Option | Was heißt „schlechter“? | Vorteile | Nachteile |
|---|---|---|---|
| **A** Plan wörtlich | Gleiche Übung, gleiches Gewicht, gleiche Stufe: weniger Gesamt-Wdh. (bzw. Sekunden) als letztes Mal | Sehr einfach. | Schon 1 Wdh. weniger zählt, das ist oft nur Schwankung. Häufige Fehlalarme. Gefühlt Druck. |
| **B** Robust | Gleiche Übung, gleiches Gewicht, gleiche Stufe, gleiches Tempo, **gleicher Ort**: Summe der Wdh. bzw. Sekunden **mind. 10 % und mind. 2 Wdh. (bzw. 3 s) unter dem Schnitt der letzten 2 Einheiten**, oder gleiche Leistung mit **RIR um 2 oder mehr niedriger**. Hinweis, wenn das in einer Woche (Mo–So) bei **≥ 2 verschiedenen Übungen** passiert. | Filtert die normale Schwankung heraus. Erfasst auch „gleich viel geschafft, aber viel schwerer“. Bleibt selten. | Etwas mehr Rechnung. Reagiert erst ab der 3. Einheit einer Übung. |
| **C** B + tägliche Befindens-Abfrage | Vor jeder Einheit 3 Fragen (Schlaf, Muskelkater, Stimmung, je 1–5) | Nach [Saw 2016](https://pubmed.ncbi.nlm.nih.gov/26423706/) das empfindlichste Signal. | Jedes Mal zusätzliche Eingaben. Widerspricht „schnell eintragen“. Fühlt sich nach Kontrolle an. |

**Ausgenommen bei B (zählt nie als schlechter):** Einheiten direkt nach Level-up, neuem Gewicht oder neuer Tempo-Variante; Testsätze; die erste Einheit nach dem Pause-Modus; Einheiten in einer Woche „diese Woche leichter“ (RIR 3–4 ist dann gewollt).

**Empfehlung: B.** Die Selbstauskunft aus C steckt schon im Hinweis selbst: „Erholung prüfen: Schlaf, Essen, Stress“. Man entscheidet dort selbst zwischen „diese Woche leichter“ und „normal weitertrainieren“. Der Hinweis nennt die beiden Übungen mit Zahlen („Klimmzug: 22 → 17 Wdh.“), damit man ihn nachprüfen kann. Höchstens einmal pro Woche (Mockup-Annahme 11). Der Downgrade je Übung (Abschnitt 6) bleibt unverändert.

---

## 6. Motivation: was zeigen, was bewusst weglassen

**Ausgangslage:** Abschnitt 11: Kompetenz und Selbstbestimmung stärken die Motivation. Wettbewerb erzeugt Stress. Gebrochene Streaks demotivieren. Ist das Spiel aus, zeigt die App nur Statistik (`ABLAUF.md`). Die Statistik muss also auch allein motivieren, ohne Druck.

**Was die Studien sagen**
- Wer sich kompetent fühlt und aus eigenem Antrieb trainiert, bleibt länger dabei ([Teixeira 2012](https://pubmed.ncbi.nlm.nih.gov/22726453/)).
- **Positive Rückmeldung** stärkt die innere Motivation. Erwartete, an Bedingungen geknüpfte Belohnungen schwächen sie eher ([Deci, Koestner & Ryan 1999](https://pubmed.ncbi.nlm.nih.gov/10589297/)).
- Selbstbeobachtung ist die wirksamste einzelne Technik, um mehr Bewegung zu erreichen. Besonders wirksam ist sie zusammen mit Zielen und Rückmeldung ([Michie 2009](https://pubmed.ncbi.nlm.nih.gov/19916637/)).
- Spielelemente steigern die Aktivität etwas, langfristig ist der Effekt klein ([Mazeas 2022](https://pubmed.ncbi.nlm.nih.gov/34982715/)).
- Wird in einem Log eine **gebrochene** Serie gezeigt, macht man danach seltener weiter als bei einer intakten. Der Effekt ist stärker, wenn man sich selbst die Schuld gibt, und schwächer, wenn man die Serie „reparieren“ kann ([Silverman & Barasch 2023, J Consumer Research](https://www.colorado.edu/business/faculty-research/2023/04/19/or-track-how-broken-streaks-affect-consumer-decisions)).

| Option | Inhalt | Vorteile | Nachteile |
|---|---|---|---|
| **A** Nur Fakten | Zahlen und Diagramme, keine Hervorhebung | Null Druck. | Fortschritt fällt kaum auf. Wenig Kompetenz-Erleben. |
| **B** Ruhige Kompetenz-Rückmeldung | Rekorde und Level-ups nach der Einheit. **Monatsrückblick:** „Seit Oktober: Klimmzug +3 Wdh., Planche Stufe 2 → 3, 4 Läufe“. Volumen „im Band“ als grünes Häkchen, darunter neutral. Gesamtzahl Einheiten nur als Zahl. | Zeigt Können statt Pflicht. Passt zu den Studien. Wenig Aufwand. | Man muss selbst hinschauen, es gibt keinen „Haken“, der zurückholt. |
| **C** B + Abzeichen | Abzeichen für 50/100 Einheiten, 10 Rekorde usw. | Mehr Belohnungsgefühl. | Doppelt sich mit dem Spiel (Titel, Siegel, Items). Erwartete Belohnungen können innere Motivation schwächen. |

**Bewusst weglassen (bei allen Optionen):**
- Serien und Tageszähler („7 Tage in Folge“), Kalender mit Lücken
- „verpasst“-Zähler und Prozent-Erfüllung des Plans
- Rot für zu wenig Volumen, Ausrufezeichen, Mahn-Benachrichtigungen
- Vergleiche mit anderen, Ranglisten
- Tonnage, Kalorien, Körpergewicht
- Wochen im Pause-Modus werden in Diagrammen grau hinterlegt, nicht als Lücke gezeigt.

**Empfehlung: B.**

**⚠️ Hinweis für die Spiel-Session (nicht hier zu entscheiden):** Das Spiel hat mit dem **Wachfeuer** einen Wochen-Streak, der beim Abbruch auf null fällt, mit 1 Joker pro Monat (Abschnitt 9, `ABLAUF.md` E5). Nach Silverman & Barasch 2023 schadet ein gebrochener Streak der Motivation. Die Möglichkeit, ihn zu reparieren (Joker), schwächt den Schaden ab. Die Statistik-Seite sollte das Wachfeuer deshalb nicht zeigen. Ob das Spiel bei „auf null“ bleibt, wäre eine eigene Frage für Abschnitt 9.

---

## Nebenbefunde zu Abschnitt 11 (Vorschläge, nicht geändert)

1. In Abschnitt 11 führt der Link „Robinson 2024“ (`pubmed 38393985`) zu **Refalo et al. 2024, J Sports Sci** („Similar muscle hypertrophy … to momentary muscular failure or with repetitions-in-reserve“). Die Robinson-Meta-Regression ist [pubmed 38970765](https://pubmed.ncbi.nlm.nih.gov/38970765/). Vorschlag: beide Links mit richtigem Namen eintragen.
2. Der Preprint „Pelland et al.“ ist inzwischen erschienen: [Pelland 2025, Sports Med 56:481–505](https://pubmed.ncbi.nlm.nih.gov/41343037/). Vorschlag: Link ersetzen.

## Entscheidung zum Anklicken

Vorbereitet für zwei Auswahl-Runden mit je 4 Fragen. Die Empfehlung steht jeweils zuerst.

**Runde 1**

| Frage | Optionen (Empfehlung zuerst) |
|---|---|
| Wie zählen Sätze für Hilfsmuskeln? | Hauptmuskel 1, Hilfsmuskeln ½ (Empfohlen) · Nur Hauptmuskel · Alle Muskeln voll |
| Welche Sätze zählen als harte Sätze? | Alle Arbeitssätze mit RIR ≤ 3 inkl. Skills (Empfohlen) · Halte-Sätze nur ½ · Skills getrennt |
| Welches Zielband für das Wochenvolumen? | 10–20 je Muskel, Woche Mo–So (Empfohlen) · 12–20 · Kein Band, nur Zahlen |
| Welche Rekorde? | Direkte Rekorde + 1RM-Linie nur bei kg-Übungen (Empfohlen) · Nur direkte Rekorde · Eine Leistungszahl für alles |

**Runde 2**

| Frage | Optionen (Empfehlung zuerst) |
|---|---|
| Welche Diagramme? | Drei Ansichten: Volumen, Übungsverlauf, Lauf (Empfohlen) · Dashboard mit mehr Diagrammen · Nur Zahlen und Mini-Linien |
| Was erfasst das Lauf-Log? | Art, Dauer, Strecke, Intervall-Ø, Anstrengung, Sprechtest (Empfohlen) · Nur Art, Strecke, Zeit · Ausführlich mit jeder Runde und Puls |
| Wann gilt eine Übung als „schlechter“? | ≥ 10 % und ≥ 2 Wdh. unter Schnitt der letzten 2 Einheiten oder RIR 2 tiefer (Empfohlen) · Weniger als letztes Mal · Robust + tägliche Befindens-Abfrage |
| Was zeigt die Statistik zur Motivation? | Rekorde, Level-ups, Monatsrückblick, keine Serien (Empfohlen) · Nur Fakten · Zusätzlich Abzeichen |

Danach offen für die Spiel-Session: ob das Wachfeuer bei einem Abbruch auf null fallen soll (Thema 6).

## Skizzen

Privates Claude-Artifact mit Handy-Skizzen der empfohlenen Ansichten: https://claude.ai/artifact/KyJ8bEzHVgR8xSyYbHU8db

| Skizze | Thema |
|---|---|
| Wochenvolumen mit Zielband (Fortschritt → Woche) | 1 |
| Verlauf je Übung mit Stufenwechsel und Rekorden (Dips-Leiter) | 2, 3 |
| Einheit beendet mit Rekord-Meldung | 2, 6 |
| Lauf: Locker-Pace, Intervalle, alle Läufe | 4 |
| Hinweis „Erholung prüfen“ mit den auslösenden Zahlen | 5 |
| Monatsrückblick | 6 |

Alle Zahlen in den Skizzen sind Beispielwerte.

## Quellen (alle am 04.12.2026 geöffnet)

| Quelle | Thema |
|---|---|
| [Pelland 2025, Sports Med](https://pubmed.ncbi.nlm.nih.gov/41343037/) | Volumen, fraktionale Zählung |
| [Schoenfeld 2017, J Sports Sci](https://pubmed.ncbi.nlm.nih.gov/27433992/) | Volumen-Dosis-Wirkung |
| [Baz-Valle 2022, J Hum Kinet](https://pubmed.ncbi.nlm.nih.gov/35291645/) | 12–20 Sätze |
| [Robinson 2024, Sports Med](https://pubmed.ncbi.nlm.nih.gov/38970765/) | Nähe zum Versagen |
| [Oranchuk 2019, Scand J Med Sci Sports](https://pubmed.ncbi.nlm.nih.gov/30580468/) | Isometrie |
| [Reynolds 2006, JSCR](https://pubmed.ncbi.nlm.nih.gov/16937972/) | 1RM-Schätzung ≤ 10 Wdh. |
| [Mayhew 2008, JSCR](https://pubmed.ncbi.nlm.nih.gov/18714230/) | 1RM-Formeln genauer unter 10 Wdh. |
| [Zourdos 2016, JSCR](https://pubmed.ncbi.nlm.nih.gov/26049792/) | RIR-Skala |
| [Halperin 2022, Sports Med](https://pubmed.ncbi.nlm.nih.gov/34542869/) | Genauigkeit von RIR |
| [Plotkin 2022, PeerJ](https://pubmed.ncbi.nlm.nih.gov/36199287/) | Wdh.- vs. Gewichtssteigerung |
| [Nielsen Norman Group 2022](https://www.nngroup.com/articles/choosing-chart-types/) | Diagrammtypen |
| [Foster 2001, JSCR](https://pubmed.ncbi.nlm.nih.gov/11708692/) | Session-RPE |
| [Reed & Pipe 2014, Curr Opin Cardiol](https://pubmed.ncbi.nlm.nih.gov/25010379/) | Sprechtest |
| [Meeusen 2013, MSSE](https://pubmed.ncbi.nlm.nih.gov/23247672/) | Übertraining, Leistungsabfall |
| [Saw 2016, BJSM](https://pubmed.ncbi.nlm.nih.gov/26423706/) | Selbstauskunft vs. Messwerte |
| [Bell 2023, Sports Med Open](https://pmc.ncbi.nlm.nih.gov/articles/PMC10511399/) | Deload-Konsens |
| [Coleman 2024, PeerJ](https://pubmed.ncbi.nlm.nih.gov/38274324/) | Deload-Studie |
| [Teixeira 2012, IJBNPA](https://pubmed.ncbi.nlm.nih.gov/22726453/) | Selbstbestimmung und Sport |
| [Deci, Koestner & Ryan 1999, Psychol Bull](https://pubmed.ncbi.nlm.nih.gov/10589297/) | Belohnung vs. Rückmeldung |
| [Michie 2009, Health Psychol](https://pubmed.ncbi.nlm.nih.gov/19916637/) | Selbstbeobachtung |
| [Mazeas 2022, JMIR](https://pubmed.ncbi.nlm.nih.gov/34982715/) | Gamification |
| [Silverman & Barasch 2023, J Consumer Research](https://www.colorado.edu/business/faculty-research/2023/04/19/or-track-how-broken-streaks-affect-consumer-decisions) | Gebrochene Serien |
