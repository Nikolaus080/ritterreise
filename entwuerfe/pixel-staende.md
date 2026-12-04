# Pixel-Art: Stände-Figuren (Entwurf)

Stand 04.12.2026, Bereich Pixel-Art. Varianten gewählt (siehe „Entschieden“).

**Übersichtsblatt** (privates Claude-Artifact): https://claude.ai/artifact/Nm8rcBhKQdpkLZoNP8EuZd
Bauer → Freibauer → Knappe → Waffenträger → Ritter in einer Reihe, dazu Ankleidepuppe, Teile-Katalog, Monster und Items, Größe umschaltbar (32 / 64 / 96 / 128 px). Variante B ist nicht mehr auf dem Blatt (siehe Tabelle unten).

## Regeln

- 32 × 40 Pixel, dunkle Kontur `#15181C`, nur ganzzahlig skaliert.
- Stil und Code wie `project/Knight.dc.html`, `Ork.dc.html`, `Farmer.dc.html`: Rechtecke füllen, Kontur automatisch, ein SVG-Pfad pro Farbe.
- Dieselbe Person vom Bauern bis zum Ritter: Gesicht und Hautfarben vom Bauern übernommen, Blick nach rechts, Waffe rechts, Schild links.
- Aufstieg sichtbar über Kopf (frei → Kapuze/Haube → Helm mit Gesicht → geschlossener Helm), Kleidung (Fetzen → Tunika → Gambeson → Kette → Platte) und Waffe (Mistgabel → Holz → Kurzschwert → Schwert/Speer → Ritterschwert).
- Rot und Gold tauchen ab dem Knappen auf und führen zum Ritter hin.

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
| Bauer | – | Stofffetzen | Lederhose | Einfache Schuhe | Mistgabel | – |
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

## Idee für Spielzahlen und Abschnitt 9 (nicht Pixel-Art, zur Weitergabe an die Planung)

Der Nutzer: Die ersten Level sollen etwas länger dauern. Man soll sich die Ausrüstung erst erarbeiten und Knappe werden müssen, bevor die Skillbäume beginnen. Das betrifft die Level-Kurve in 9.2 und die Stand-Voraussetzungen in 9.3.

## Offene Fragen

1. Grundfigur so lassen (nackter Oberkörper, Leinen-Bruche, barfuß)? Man sieht sie nur, wenn ein Platz leer ist.
2. Gehören die Stand-Teile zu Truhen und Händler (wie alle Items) oder gibt es sie als feste Belohnung beim Aufstieg in den Stand?
3. Verbesserungsstufen je Teil: Vorschlag gleiche Form, besseres Material bzw. andere Farbe und ein kleines Detail je Stufe, damit nicht jede Stufe neu gezeichnet werden muss.
4. Stimmen die angenommenen Regionen der Monster (Wolf Dorf, Ork Wald, Troll Gebirge)?
5. Welche Monster bekommen die Sümpfe?
6. Farben für die Seltenheitsstufen der Items.

## Dateien

- Zeichen-Code aller Figuren, Render-Skripte und Vorschaubilder liegen außerhalb des Repos im gemeinsamen Notizordner der Planungs-Sessions, Unterordner `pixel-art/`:
  - `teile.js`: Grundfigur, alle Teile, Startausrüstung je Stand, Zeichnen mit Ebenen für beliebige Größen (aktuell).
  - `monster.js`: Monster (je 2 Varianten) und Item-Icons, gleicher Zeichen-Code.
  - `build2.js`: baut das Übersichtsblatt. `png2.js` und `ebenen.png`: Prüfbild der Ebenen. `png3.js`, `monster.png`, `items.png`: Prüfbilder für Monster und Items.
  - `figuren.js`, `png.js`, `build.js`, `varA.png`, `varB.png`: die ersten Entwürfe als feste Figuren, einschließlich der verworfenen Variante B.
- `figuren.js` enthält außerdem erste Klassen-Entwürfe (Paladin, Assassine, Magier, Mönch). Sie sind zurückgestellt, bis der Skilltree feststeht.
