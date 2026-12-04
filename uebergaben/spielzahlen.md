# Übergabe: Spielzahlen-Simulator (Stand 04.12.2026)

## 1. Stand
- Der Simulator rechnet 60 Wochen für drei Beispiel-Spieler (fleißig, normal, mit Pausen) durch. Er hat Regler für alle offenen Spielzahlen.
- Der Nutzer hat am 04.12. per Auswahl entschieden:
  - Level-Kurve wie im Plan
  - Silbertruhe mit fester Chance von 25 %
  - Arme und Rumpf getrennt, Paladin bleibt
  - Pause-Modus wird nach 3 Tagen ohne Training angeboten
  - Schatzkammer 300 / 1 000 / 3 000 Gold
  - Talentpunkte dürfen sich stauen
- Neue sechste Klasse **Bogenschütze** (Arme): Rolle Erstschlag, 3 Äste (Trizeps, Bizeps, Griff), Titel bis Falkenauge, Ritual „Spannung“.
- Alles im Detail, mit Formeln, Startwerten, Annahmen und Ergebnissen: **`entwuerfe/spielzahlen.md`** (Abschnitte 2–7).
- `PROJEKTPLAN.md` ist noch nicht angepasst. Nichts ist committet.

## 2. Links
- Simulator, Version 3 (privates Artifact): https://claude.ai/artifact/UEHnzc1NTr9skqGXJ8NqEi
- Quelle: `entwuerfe/spielzahlen-simulator.html`
  - Eine Datei: Rechenkern im ersten `<script>`, Oberfläche im zweiten, die Schriften als base64 im `<style>`. Die langen base64-Zeilen nicht anfassen.
  - Startwerte stehen in `VORSCHLAG`, die Beispiel-Spieler in `BEISPIELE`, Klassen, Leitern und Titel in `KLASSEN`, `LEITERN` und `TITEL`.
- **Neu veröffentlichen:**
  1. Artifact-Tool `action: "read"` mit der URL.
  2. Datei mit Edit ändern.
  3. Artifact-Tool `publish` mit `file_path` = die HTML-Datei und `url` = die URL oben. So bleibt der Link gleich.
  - Wird der Speicheraufbau geändert, den Schlüssel `rr-spielzahlen-v2` im Code hochzählen, sonst laden alte Browserdaten.

## 3. Offene Entscheidungen (zum Anklicken, Empfehlung zuerst)
1. **Spezialattacken des Bogenschützen** (eine je Ast)
   - (Empfohlen) Trizeps → Durchschlagspfeil (ignoriert Rüstung) · Bizeps → Doppelpfeil (trifft zweimal) · Griff → Bannpfeil (das Monster setzt eine Runde aus)
   - Alle drei Pfeile verstärken den Erstschlag (mehr Schaden zu Kampfbeginn)
   - Element-Pfeile (Feuer, Eis, Gift) gegen Verwundbarkeiten. Das liegt nah am Magier.
2. **Stufen der drei Leitern** (Abschnitt 5)
   - (Empfohlen) Je 5 Stufen, wie bei den anderen kurzen Ästen. Die Bau-Session legt Zielzeiten und Bereiche fest.
   - Je 6–7 Stufen, damit die Siegel nicht so schnell kommen (der Simulator zeigt: mit 5 Stufen ist der Ast nach einem Jahr gemeistert)
   - Griff als Halteleiter mit Zielzeiten, Trizeps und Bizeps als Wiederholungsleitern
3. **Wurzel-Skill fürs Klassentor**
   - (Empfohlen) 10 saubere Ring-Curls
   - 30 s Hängen an der Stange
   - kein Tor, alle Äste sind ab Knappe offen
4. **Item-Set und Pixel-Art**
   - (Empfohlen) 4 Titel-Sets wie bei den anderen Klassen (≈ 224 Teile gesamt)
   - 1 Set für alle Titel, nur die Farbe wechselt (weniger Pixel-Art)
5. **Folgen der sechsten Klasse**
   - König: (Empfohlen) alle sechs Klassen mit Titel 4 · fünf von sechs reichen
   - Netzdiagramm: (Empfohlen) sechs Achsen · Arme und Rumpf in einer Achse
   - Sonderklasse mit Bogenschütze: (Empfohlen) keine, bis ein echter Brückenskill feststeht · Archer-Klimmzug als Brücke Assassine + Bogenschütze

## 4. Nächste Schritte
1. Die offenen Entscheidungen aus Abschnitt 3 mit AskUserQuestion vorlegen (bis zu 4 Fragen pro Runde).
2. Die Antworten in `entwuerfe/spielzahlen.md` eintragen. Falls nötig, im Simulator `LEITERN` (Stufen) anpassen und neu veröffentlichen.
3. Mit Freigabe des Nutzers alles in `PROJEKTPLAN.md` übernehmen: 9.2, 9.3, 9.4, 9.5, 9.7, 9.8, Abschnitt 5 (neue Leitern), Abschnitt 13. Die Liste steht in `entwuerfe/spielzahlen.md` Abschnitt 7.
4. Später: das Prüfungstempo mit echten Daten aus der Phase-1-Testwoche nachjustieren. Die Gym-Rekordziele im Simulator ergänzen.

## 5. Startauftrag für die neue Session
> Lies `uebergaben/spielzahlen.md` und danach `entwuerfe/spielzahlen.md`. Leg mir die offenen Entscheidungen aus Abschnitt 3 der Übergabe mit AskUserQuestion vor, die Empfehlung zuerst. Trag meine Antworten in `entwuerfe/spielzahlen.md` ein und passe den Simulator an, wo es nötig ist (gleiche Artifact-URL). Ändere `PROJEKTPLAN.md` erst, wenn ich die Übernahme freigebe. Committe nichts ohne meine Zustimmung.
