# Pixel-Art: Stände-Figuren (Entwurf)

Stand 04.12.2026, Bereich Pixel-Art. Varianten gewählt (siehe „Entschieden“).

**Übersichtsblatt** (privates Claude-Artifact): https://claude.ai/artifact/Nm8rcBhKQdpkLZoNP8EuZd
Bauer → Freibauer → Knappe → Waffenträger in einer Reihe, dahinter der Ritter als Beispiel einer Klasse, dazu Ankleidepuppe, Teile-Katalog, Monster und Items, Größe umschaltbar (32 / 64 / 96 / 128 px). Variante B ist nicht mehr auf dem Blatt (siehe Tabelle unten).

## Regeln

- 32 × 40 Pixel, dunkle Kontur `#15181C`, nur ganzzahlig skaliert.
- Stil und Code wie `project/Knight.dc.html`, `Ork.dc.html`, `Farmer.dc.html`: Rechtecke füllen, Kontur automatisch, ein SVG-Pfad pro Farbe.
- Dieselbe Person vom Bauern bis zum Waffenträger und weiter zur Klasse (Prolog „vom Bauern zum König“): Gesicht und Hautfarben vom Bauern übernommen, Blick nach rechts, Waffe rechts, Schild links.
- Aufstieg sichtbar über Kopf (frei → Kapuze/Haube → Helm mit Gesicht → geschlossener Helm), Kleidung (Fetzen → Tunika → Gambeson → Kette → Platte) und Waffe (ohne → Mistgabel nach dem Prolog → Holz → Kurzschwert → Schwert/Speer → Ritterschwert).
- Rot und Gold tauchen ab dem Knappen auf. Sie sind die Farben der Ritterreise, nicht der Ritter-Klasse: Die Stände sind für alle Klassen neutral (P1, 10.12.).

## Varianten

| Stand | Variante A | Variante B |
|---|---|---|
| Freibauer (Level 2) | Grüne Gugel (Kapuze mit gezacktem Schulterkragen), Tunika, Gürteltasche, Stiefel, Eichenknüppel | Strohhut, Leinenhemd mit Lederweste, Wadenwickel, Kampfstab mit Eisenkappen |
| Knappe (4 Bauern-Talente) | Gesteppter Gambeson mit rotem Stehkragen, rote Beinlinge, Faustschild (Buckler), Kurzschwert | Lederhaube, roter Wappenrock mit Goldkante über dem Gambeson, Schwert in der Scheide, Lanze mit rot-goldenem Wimpel des Ritters |
| Waffenträger (Level 10 + Endboss) | Eisenhut mit breiter Krempe, Kettenhaube und Kettenhemd, roter Waffenrock mit Goldsaum, Holzschild mit rotem Feld, Schwert | Nasalhelm, Kettenhaube, Kettenhemd mit genieteter Lederbrigantine, Speer, roter Mandelschild mit Goldstreifen |

## Entschieden (der Nutzer, 04.12.)

- **Freibauer, Knappe und Waffenträger: jeweils Variante A.**
- **Gesicht:** darf sichtbar bleiben, ein Helm darf es aber auch verdecken.
- **Kleidung = Ausrüstung:** Die Kleidung der Stände ist selbst Ausrüstung, die man bekommt und verbessern kann. Gefundene Ausrüstung ersetzt sie Platz für Platz (8 Plätze, PROJEKTPLAN 9.7).

## Entschieden (der Nutzer, 10.12.)

- **Seltenheitsfarben:** Grau (abgenutzt), Pergament (gewöhnlich), Grün (selten), Violett (episch), Gold (legendär). Blau bleibt die Aktionsfarbe der App.
- **Verbesserungsstufen je Teil:** gleiche Form, besseres Material und ein kleines Detail je Stufe, nicht jede Stufe neu zeichnen.
- **Grundfigur:** bleibt so (nackter Oberkörper, Bruche, barfuß), sichtbar nur bei leeren Plätzen.
- **Item-Icons:** so abgenommen, wie sie auf dem Übersichtsblatt stehen (Tränke, Amulett, Glücksbringer, Tasche, Gold, Materialien, Handelswaren, Truhen).
- **Regionen der Monster:** Wolf Dorf, Ork Wald, Troll Gebirge (Annahme bestätigt).
- **Herkunft der Stand-Teile (W3):** feste Belohnung beim Stand-Aufstieg und bei der Titel-Zeremonie; Truhen bis zum Waffenträger nur allgemeine Items; bessere Stufen beim Schmied.
- **Monster der Sümpfe:** Moorschleim (normal) und Sumpfhexe (Elite).
- **Zeichen-Code:** wird aus dem Notizordner nach `entwuerfe/pixel-art/` ins Repo kopiert (erledigt 10.12., Ordner liegt im Repo).

## Ausrüstung als Ebenen (gebaut 04.12.)

Bauer und die drei Stände (Variante A) sind in Teile je Platz zerlegt. Das Übersichtsblatt zeigt die Stände mit Startausrüstung, eine Ankleidepuppe (je Platz ein Teil wählen) und den Teile-Katalog mit jedem Teil einzeln.

- **Grundfigur:** Kopf und Gesicht des Bauern, nackter Oberkörper, Leinen-Bruche, barfuß.
- **Gleiche Haltung für alle Teile:** Die rechte Hand greift bei x 22–24, y 20–22 (Waffenschaft x 23–24), die linke Hand hängt bei x 7–9, y 22–24. Deshalb passt jedes Teil zu jedem anderen, z. B. Bauer mit Eisenhut.
- **Zeichenreihenfolge** (hinten nach vorn): Umhang, Waffe, Körper, Hose, Schuhe, Oberkörper, Kopf, Nebenhand, Amulett. Die Waffe liegt hinter der Hand, der Schild vor dem Körper.
- Ein Teil darf Pixel freiräumen (z. B. der Eisenhut die Haare neben der Helmkuppel).
- Handschuhe gehören zum Oberkörper (Gambeson, Kettenhemd).
- Einzelansicht für Inventar und Truhen: das Teil allein, ohne Haut des Trägers, auf den belegten Bereich zugeschnitten.

| Stand | Kopf | Oberkörper | Hose | Schuhe | Waffe | Nebenhand |
|---|---|---|---|---|---|---|
| Bauer | – | Stofffetzen | Lederhose | Einfache Schuhe | – (Mistgabel vom Dorfältesten am Ende des Prologs, W2 10.12.) | – |
| Freibauer | Gugel (mit Schulterkragen) | Tunika | Wollhose | Stiefel | Eichenknüppel | – |
| Knappe | – | Gambeson (mit Handschuhen) | Rote Beinlinge | Reitstiefel | Kurzschwert | Faustschild |
| Waffenträger | Eisenhut mit Kettenhaube | Kettenhemd mit Waffenrock | Lederhose mit Kniekacheln | Schaftstiefel | Schwert | Holzschild |

Für den Umhang gibt es noch kein Teil, er kommt mit den Titel-Sets. Für das Amulett gibt es den Glücksbringer (siehe Items). Der Ritter ist noch eine feste Figur und wird mit den Klassen-Sets zerlegt.

Für Phase 3: Der Zeichen-Code steht in `teile.js` (Notizordner, siehe unten). Jede Rasterzelle hält direkt die Farbe, deshalb gibt es weiterhin genau einen SVG-Pfad pro Farbe, auch über mehrere Teile hinweg.

## Monster (Entwurf 04.12., Auswahl getroffen)

**Entschieden (der Nutzer per Auswahl, 04.12.):**
- **Wolf:** Grauwolf als normaler Gegner, Schattenwolf auf der Elite-Route.
- **Ork:** Ork-Krieger als normaler Gegner, Ork-Hauptmann auf der Elite-Route.
- **Troll:** Steintroll als normaler Gegner, Kristalltroll auf der Elite-Route.
- **Drache:** Roter Drache als Endboss der Drachenburg. Der Schwarze Drache ist verworfen.

Gezeichnet sind die Gegner, die `PROJEKTPLAN.md` Abschnitt 9 und `ABLAUF.md` schon nennen, je 2 Varianten. Sie stehen im Übersichtsblatt unter „Monster“.

| Monster | Quelle im Plan | Region (Annahme) | Variante A | Variante B |
|---|---|---|---|---|
| Wolf | Handelsware „Wolfsfell“ | Dorf | Grauwolf: knurrt, offenes Maul | Schattenwolf: gleiche Form, dunkel, Stachelmähne, rote Augen |
| Ork | Ork-Hauptmann im Mockup, Handelsware „Orkzahn“ | Wald | Ork-Hauptmann (vorhanden, Vorbild): Streitaxt, Irokese, Schulterplatten | Ork-Krieger: Hörnerhelm, Hackbeil, Rundschild, Fellschurz |
| Troll | „Steintroll: kritischer Schaden durch Bein-Übungen“ | Gebirge | Steintroll: grau, Moos auf den Schultern, Holzkeule | Kristalltroll: braun, Eiskristalle auf dem Rücken, Fäuste am Boden |
| Drache | „Endboss der Region (z. B. der Drache)“ | Drachenburg, Endboss | Roter Drache: Flügel offen, Maul offen | Schwarzer Drache: Flügel angelegt, Goldbauch, rote Augen |

**Annahmen:**
- Die Regionen sind zugeordnet, weil der Plan nur die Namen nennt. Für die Sümpfe nennt er noch kein Monster.
- Monster sind 32 × 40 Pixel groß wie die Figuren, der Drache als Endboss 48 × 40.
- Monster schauen nach links, weil sie im Kampf oben rechts stehen und die Figur unten links.
- Der „Waffenmeister“ (Prüfung beim Level-up) ist kein Monster und deshalb nicht gezeichnet.

## Items (Entwurf 04.12.)

Allgemeine Items bis Waffenträger (PROJEKTPLAN 9.7: „Bauernkleidung, Amulette, Tränke“), dazu Truhen, Gold, Materialien und Handelswaren. Icons sind 16 × 16 Pixel, Truhen 24 × 24, alle mit derselben automatischen Kontur. Die Bauernkleidung sind die Stand-Teile oben, sie stehen im Teile-Katalog.

| Gruppe | Items |
|---|---|
| Tränke und Joker | Heiltrank (rot), XP-Trank (gold mit Funke), Trank des Vergessens (violett, schmale Flasche), Joker-Amulett (Goldmedaillon mit Flamme) |
| Taschen und Amulette | Tasche (mehr Rucksackplätze), Glücksbringer (Holzanhänger mit Jade, tragbar am Platz Amulett, auch an der Ankleidepuppe) |
| Gold | Münzstapel |
| Materialien | Eisenerz (Push), Leder und Seil (Pull), Holz und Stein (Beine), Kristall (Rumpf, Halten), Kräuter (Laufen) |
| Handelswaren | Wolfsfell, Orkzahn |
| Truhen | Holz (Eisenbeschlag), Silber (Silberbeschlag), Gold (rot mit Gold), Legendär (dunkel mit Gold und Kristallen) |

**Annahmen:**
- Icons 16 × 16, Truhen 24 × 24. In der App zweifach (32 bzw. 48 px), beim Öffnen der Truhe größer.
- Das Joker-Amulett hat eine Flamme, weil es das Wachfeuer schützt.
- Der Glücksbringer ist ein allgemeines, tragbares Amulett. Sein Bonus ist noch offen.
- Rahmenfarben für die Seltenheit (abgenutzt bis legendär) sind noch nicht festgelegt.

## Sümpfe, Seltenheit und Stufen (Entwurf 10.12.)

- **Moorschleim** (normal): A Moorschleim (grüne Kuppel, offenes Maul, verschluckter Knochen) · B Irrlichtschleim (dunkler, Schilf und Seerosenblatt, Irrlicht im Bauch). **Gewählt 10.12.: B Irrlichtschleim.**
- **Sumpfhexe** (Elite): A Sumpfhexe (grüner Kapuzenumhang, Hakennase, Stab mit Irrlicht-Laterne) · B Moorhexe (violetter Umhang, rote Augen, Stab mit Tierschädel und Geweih). **Gewählt 10.12.: B Moorhexe.**
- **Seltenheitsrahmen:** farbiger Rahmen mit heller Fläche um das Icon, Farben siehe oben. Code in `pixel-art/seltenheit.js`.
- **Verbesserungsstufen am Schwert:** Eisenschwert (Lederheft) → Stahlschwert (Messing-Parierstange, Blutrinne) → Runenschwert (Runen, Gold-Parierstange, Edelstein im Knauf).
- Technik: `pixel-art/package.json` setzt CommonJS, weil das Repo ES-Module nutzt. In `alsSvg` (teile.js) überschrieb eine Schleifenvariable den Vergrößerungsfaktor, das ist behoben.

## Technik-Skizzen (Entwurf 10.12., K3)

- Für Leiterstufen ohne geprüften Link zeigt das ⓘ eine Pixel-Skizze: Grundfigur in Seitenansicht, Start und Ende mit Pfeil, 40 × 36 Pixel. Code in `pixel-art/skizzen.js`, Prüfbild `skizzen.png`.
- Gezeichnet: L-Sit höhere Beine, Pseudo-Planche 4 (Griffe) und 5 (Rucksack, angenommen ebenfalls auf Griffen), Nordic Curl 5 (Arme über dem Kopf), Einarmiger Liegestütz 5 (Füße zusammen), Shrimp Squat 4 (Rucksack). Seitheben am Seilzug zuhause entfällt (Übung gestrichen, D8 10.12.). Damit sind alle 6 nötigen Skizzen gezeichnet.
- Nachtrag 10.12. abends: Der Nutzer nutzt die Bilder von calisthenics.com vorrangig. Sicher gebraucht wird nur die Skizze L-Sit 4 (höhere Beine, nach Kommentar überarbeitet). Pseudo-Planche 4 ist dort abgebildet, ihre Skizze ist gestrichen. Für Pseudo-Planche 5, Nordic 5, Einarmiger Liegestütz 5 und Shrimp Squat 4 zeigt calisthenics.com nur die Grundübung. Entschieden vom Nutzer: Dafür reicht calisthenics.com, keine Skizzen. **Einzige Technik-Skizze: L-Sit 4.** Die Gelenk-Figur `skFigur` bleibt in `skizzen.js` für spätere Fälle.

## Klassen-Sets (Probe 10.12.)

- **Entschieden:** Klassen tragen ihr Titel-Set als Teile auf der Grundfigur (8 Plätze), wie die Stände. Zuerst nur der Bogenschütze als Probe.
- **Bogenschütze, Titel-Set 1**, Code in `pixel-art/klassen.js`, Prüfbild `klassen.png`:
  - A Waldläufer: grüne Kapuze, Lederwams mit Köchergurt, grüne Beinlinge, weiche Lederstiefel, Eibenlangbogen, Pfeil in der Nebenhand, Federanhänger, Waldmantel mit Köcher.
  - B Federhut: Federhut, gesteppter Schützenrock, Lederhose, Stulpenstiefel, Reiterbogen mit Goldenden, Armschiene, Pfeilspitzen-Anhänger, kurzer Schultermantel mit Köcher.
  - **Gewählt 10.12.: A Waldläufer** als schlichter Stil für Titel-Set 1 aller Klassen. Danach die anderen fünf Klassen im gewählten Stil, den Ritter in Teile zerlegen, den Mönch ohne nackte Arme.

## Fertigstellung (selbstständig, 11.12.)

Auf Wunsch des Nutzers ohne Rückfragen gezeichnet; die letzte Auswahl folgt gesammelt.
- **Titel-Set 1 für alle 6 Klassen** (`klassen.js`): Ritter (Beckenhaube, Brustplatte über Kette, Langschwert, Dreieckschild), Paladin (Kettenhaube mit Stirnreif, weißer Wappenrock mit Sonne, Beinschienen, Streitkolben, Turmschild), Assassine/Schattenläufer (Kapuze mit Gesichtstuch, zwei Dolche), Magier (Spitzhut, Robe, Kristallstab, Zauberbuch), Mönch (Stirnband, Safrankutte mit bedeckten Armen, Faustwickel, Gebetskette), Bogenschütze A.
- **Titel 2–4** (`titel.js`): abgeleitet nach der Stufen-Regel: gleiche Form, edlere Farben, Titel 2 Silbersaum, Titel 3 Goldsaum und Wappen, Titel 4 Krone und roter Edelstein. 18 Sets, 144 Teile.
- **5 Sonderklassen-Sets** (`titel.js`): Teile beider Klassen mit eigenen Farben (Klingentänzer, Runenritter, Schattenmagier, Templer, Waldläufer als Arbeitsname).
- **Monster** (`monster.js`): Wüste Riesenskorpion/Mumienwächter, Eislande Frostgeist/Yeti, Unterwelt Skelettkrieger/Dämon. **Endbosse**: Elite der Region mit Krone und eigener Farbe (Wolfskönig, Orkhäuptling, Bergkönig, Moorkönigin, Pharao, Frostriese, Dämonenfürst).
- **Items**: Handelswaren Moorglibber, Skorpionstachel, Eiskristall, Knochenstaub; 9 Symbole der Feldkarte (Monster, Elite, Schatz, Dorf, Magierhütte, Burg, Lagerfeuer, Ereignis, Endboss).
- Prüfbilder: `klassen.png`, `titel.png`, `monster.png`, `items.png`.

## Idee für Spielzahlen und Abschnitt 9 (nicht Pixel-Art, zur Weitergabe an die Planung)

Der Nutzer: Die ersten Level sollen etwas länger dauern. Man soll sich die Ausrüstung erst erarbeiten und Knappe werden müssen, bevor die Skillbäume beginnen. Das betrifft die Level-Kurve in 9.2 und die Stand-Voraussetzungen in 9.3.

**Erledigt (Konsistenz N3, 10.12.):** Die Kurve bleibt so, entschieden in `spielzahlen.md` am 04.12. (Freibauer nach dem ersten Training, Knappe in Woche 2).

## Offene Fragen

1. *(entschieden 10.12., siehe oben)* Grundfigur so lassen (nackter Oberkörper, Leinen-Bruche, barfuß)? Man sieht sie nur, wenn ein Platz leer ist.
2. *(entschieden 10.12., siehe oben)* Gehören die Stand-Teile zu Truhen und Händler (wie alle Items) oder gibt es sie als feste Belohnung beim Aufstieg in den Stand?
3. *(entschieden 10.12., siehe oben)* Verbesserungsstufen je Teil: Vorschlag gleiche Form, besseres Material bzw. andere Farbe und ein kleines Detail je Stufe, damit nicht jede Stufe neu gezeichnet werden muss.
4. *(entschieden 10.12., siehe oben)* Stimmen die angenommenen Regionen der Monster (Wolf Dorf, Ork Wald, Troll Gebirge)?
5. *(entschieden 10.12., siehe oben)* Welche Monster bekommen die Sümpfe?
6. *(entschieden 10.12., siehe oben)* Farben für die Seltenheitsstufen der Items.

## Dateien

- Zeichen-Code aller Figuren, Render-Skripte und Vorschaubilder liegen seit 10.12. im Repo unter `entwuerfe/pixel-art/` (Kopie aus dem Notizordner, geprüft: läuft mit `node build2.js` und `node png3.js out.png monster`; `build2.js` schreibt `uebersicht.html` in denselben Ordner):
  - `teile.js`: Grundfigur, alle Teile, Startausrüstung je Stand, Zeichnen mit Ebenen für beliebige Größen (aktuell).
  - `monster.js`: Monster (je 2 Varianten) und Item-Icons, gleicher Zeichen-Code.
  - `build2.js`: baut das Übersichtsblatt. `png2.js` und `ebenen.png`: Prüfbild der Ebenen. `png3.js`, `monster.png`, `items.png`: Prüfbilder für Monster und Items.
  - `figuren.js`, `png.js`, `build.js`, `varA.png`, `varB.png`: die ersten Entwürfe als feste Figuren, einschließlich der verworfenen Variante B.
- `figuren.js` enthält außerdem erste Klassen-Entwürfe (Paladin, Assassine, Magier, Mönch). Sie sind zurückgestellt, bis der Skilltree feststeht.

## Überarbeitung 11.12. (Wunsch Nikolaus)

- Leinwand der Figuren jetzt 40×48 (Rand für Helmbüsche, große Hüte, Waffen, Flügel). Teile zeichnen bei x −4…35, y −8…39.
- Titel 1: Ritter trägt einen geschlossenen Topfhelm (klar anders als der Paladin). Magier hat einen neuen breitkrempigen Spitzhut.
- Titel 2–4 sind von Hand neu gezeichnet (`titel.js`, `TITEL_BAU`). Jeder Titel hat einen eigenen Kopf, eine eigene Waffe, Nebenhand und Umhang. Titel 4 hebt sich mit Gold, Krone, Flügeln oder Aura ab.
- Die Sonderklassen bearbeitet ein eigener Thread in einer eigenen Datei. Danach werden sie ins Übersichtsblatt eingehängt.
- Monster Wüste, Eisland, Unterwelt (normal und Elite) abgenommen 11.12. Roter Drache bleibt. Wolfskönig wird Cerberus; Pharao, Frostriese und Dämonenfürst werden in einem eigenen Thread neu gezeichnet (endbosse.js).

## Neue dritte Titel 22.12. (neuer Skilltree mit 5 Titeln)

- Sechs Sets, je Klasse eine Datei `titel3_*.js` im Aufbau von `TITEL_BAU`, optional mit eigenem `amulett` und Aufsätzen je Platz (`zusatz`).
- Ordensmarschall: Silber und Weiß vom Ordensritter, Blau als Übergang zum Hochpaladin; Helm mit blauem Kamm, Lanze mit Ordenswimpel, Mandelschild, blauer Mantel.
- Bei Figuren erkennt `tools/make-rigs.mjs` die Körperteile am Platz, `gelenk()`-Marken brauchen nur Monster.
