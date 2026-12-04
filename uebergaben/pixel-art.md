# Übergabe: Arbeitsbereich Pixel-Art

Stand 04.12.2026. Details und alle Entscheidungen stehen in `entwuerfe/pixel-staende.md`, hier steht nur das Nötigste.

## 1. Stand

- **Stände fertig und gewählt:** Bauer → Freibauer → Knappe → Waffenträger, jeweils Variante A. Die Kleidung ist Ausrüstung: Jede Figur besteht aus einer Grundfigur und Teilen je Platz (Kopf, Oberkörper, Hose, Schuhe, Waffe, Nebenhand, Amulett), alle in derselben Haltung und frei kombinierbar.
- **Monster fertig und gewählt:** Wolf, Ork und Troll mit je einer normalen und einer Elite-Variante, dazu der Rote Drache als Endboss (48 × 40).
- **Items als Entwurf:** Tränke, Joker-Amulett, Glücksbringer, Tasche, Gold, 7 Materialien, 2 Handelswaren und 4 Truhen. Icons 16 × 16, Truhen 24 × 24.
- **Zurückgestellt:** erste Klassen-Entwürfe (Paladin, Assassine, Magier, Mönch). Sie stammen aus der Zeit vor dem Bogenschützen, beim Mönch sind die Arme noch nackt, obwohl er jetzt nur noch Rumpf ist.
- **Zeichen-Code:** liegt außerhalb des Repos im Notizordner `C:\Users\Claude\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_4de6fe53-644e-46c1-a724-65a6365f10ce\pixel-art\`.
  - `teile.js`: Grundfigur, Teile und Ebenen-Zeichner für jede Größe. Neue Figuren und Ausrüstung kommen hier hinein.
  - `monster.js`: Monster und Item-Icons.
  - `build2.js`: baut das Übersichtsblatt. Die Prüfbilder entstehen mit `png2.js` und `png3.js` (`node png3.js out.png monster`).
- **`project/*.dc.html` liegen nicht im Repo.** Die Originale (Ritter, Ork, Bauer) gibt es nur im Mockup-Artifact. Ihr Zeichen-Code ist unverändert in `figuren.js` bzw. `monster.js` übernommen: Rechtecke füllen, Kontur automatisch, ein SVG-Pfad pro Farbe.

## 2. Links

- Übersichtsblatt (privat): https://claude.ai/artifact/Nm8rcBhKQdpkLZoNP8EuZd. Es zeigt die Stände, die Ankleidepuppe, den Teile-Katalog, die Monster und die Items.
- Mockup (privat): https://claude.ai/artifact/HAkfJt9xehyXhCPHAqQZDx

## 3. Offene Entscheidungen

Zum Anklicken mit AskUserQuestion, die Empfehlung steht jeweils zuerst.

**Runde 1**
1. **Item-Icons:** so abnehmen · je Icon eine zweite Variante · nur die Truhen in 2 Varianten
2. **Seltenheitsfarben:** Grau, Pergament, Grün, Violett, Gold (Blau bleibt Aktionsfarbe der App) · klassisch Grau, Weiß, Blau, Violett, Orange · nur Rahmenstärke statt Farbe
3. **Regionen der Monster:** Annahme übernehmen (Wolf Dorf, Ork Wald, Troll Gebirge) · Ork ins Dorf, Wolf in den Wald · erst mit der Spielwelt festlegen
4. **Monster der Sümpfe:** Moorschleim normal, Sumpfhexe Elite · Echsenkrieger normal, Sumpftroll Elite · im Bereich Spielwelt entscheiden

**Runde 2**
5. **Grundfigur:** so lassen (nackter Oberkörper, Bruche, barfuß, nur bei leeren Plätzen sichtbar) · mit Leinen-Unterhemd · Plätze nie leer, immer Bauernkleidung
6. **Herkunft der Stand-Teile:** beides (Grundteil beim Aufstieg, bessere Stufen aus Truhen und vom Schmied) · nur feste Belohnung beim Aufstieg · nur Truhen und Händler
7. **Verbesserungsstufen je Teil:** gleiche Form, besseres Material und ein kleines Detail · nur Farbwechsel · jede Stufe neu zeichnen
8. **Zeichen-Code:** nach `entwuerfe/pixel-art/` ins Repo kopieren (der Notizordner kann verloren gehen, der Code enthält keine persönlichen Daten) · erst in Phase 3 nach `js/` übernehmen · im Notizordner lassen

**Runde 3**, sobald der Skilltree steht
9. **Klassen-Figuren** (6 Klassen: Ritter, Paladin, Assassine, Magier, Mönch, Bogenschütze): als Titel-Set 1 auf der Grundfigur, also aus Teilen wie die Stände · feste Figur je Klasse wie im ersten Entwurf · zuerst nur der Bogenschütze

## 4. Nächste Schritte

1. Runde 1 und 2 abfragen und die Antworten in `entwuerfe/pixel-staende.md` eintragen.
2. Den Zeichen-Code sichern, so wie in Entscheidung 8 gewählt.
3. Die Seltenheitsrahmen und die Verbesserungsstufen an einem Beispielteil zeigen, z. B. am Schwert.
4. Die Monster der Sümpfe zeichnen, danach die der Regionen Wüste, Eislande und Unterwelt, je 2 Varianten.
5. Sobald der Skilltree steht: Runde 3 abfragen und die Klassen-Sets für alle 6 Klassen zeichnen, je 2 Varianten. Dazu den Ritter in Teile zerlegen und den Mönch ohne nackte Arme umbauen.
6. Später die Titel 2–4 und die Sonderklassen-Sets (≈ 190 Teile, Abschnitt 9.7).

Jedes Ergebnis kommt auf das Übersichtsblatt (gleicher Link), `PROJEKTPLAN.md` bleibt unverändert, committet wird nichts.

## 5. Startauftrag für die neue Session

> Arbeite den Bereich Pixel-Art der Ritterreise weiter aus und antworte auf Deutsch. Lies zuerst `uebergaben/pixel-art.md` und danach nur die Abschnitte von `entwuerfe/pixel-staende.md`, die du für den jeweiligen Schritt brauchst. Der Zeichen-Code liegt im Notizordner `pixel-art/` (`teile.js`, `monster.js`, `build2.js`). Neue Figuren zeichnest du im selben Stil, prüfst sie mit einem PNG-Render und veröffentlichst sie auf dem Übersichtsblatt unter demselben Link. Leg dem Nutzer zuerst die offenen Entscheidungen der Runden 1 und 2 zum Anklicken vor, arbeite dann die nächsten Schritte der Reihe nach ab und ändere weder `PROJEKTPLAN.md` noch committe etwas.
