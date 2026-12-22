# Ritterreise – Start hier

Calisthenics- und Hypertrophie-App fürs iPhone (PWA) mit optionalem Ritter-Spiel.
Stand: 10.12.2026. Phase 1 (Version 1.2) ist als Zwischenstand gebaut. Seit dem 03.12. läuft die Planung, und gebaut wird erst, wenn die Planung steht.

## So arbeitest du in diesem Projekt

1. Claude-Code-Projekt mit diesem Ordner verbinden: `Desktop\Ritterreise`.
2. Pro Arbeitsbereich eine eigene Session starten und den **Startauftrag** aus der passenden Datei in `uebergaben/` einfügen.
3. Entscheidungen kommen immer zum Anklicken, die Empfehlung steht zuerst (Regel in `CLAUDE.md`).
4. Am Ende einer Session: Ergebnis in `PROJEKTPLAN.md` bzw. `entwuerfe/` eintragen, committen und pushen.
5. Wichtig: Erst lernen, dann an der App arbeiten.

## Wo was liegt

| Datei / Ordner | Inhalt |
|---|---|
| `CLAUDE.md` | Regeln für Claude (wird automatisch geladen) |
| `PROJEKTPLAN.md` | der gesamte Plan, **Abschnitt 13 = aktueller Stand** |
| `ABLAUF.md` | Spielregeln: Karte, Kampf, Pause-Modus, Skillbäume, Rituale, Item-Sets |
| `uebergaben/` | eine Übergabe je Arbeitsbereich: Stand, offene Entscheidungen, Startauftrag. `uebergaben/README.md` = Übersicht |
| `entwuerfe/` | Ausarbeitungen (Spielzahlen, Datenmodell, Konsistenz-Prüfung, Technik-Links, Auswertung, Mockup-Notizen, Pixel-Art) |
| `entwuerfe/mockups-quelle/` | Quellcode der Mockups (`gen.cjs`, `spiel.cjs`, `project/*.dc.html`) |
| `entwuerfe/push-zuhause.html` | Durchlauf einer Push-Einheit zuhause, läuft auch auf dem iPhone |
| `index.html`, `js/`, `styles.css`, `sw.js`, `tests/`, `tools/` | die App selbst, Befehle in `README.md` und `PROJEKTPLAN.md` Abschnitt 12 |

## Arbeitsbereiche und Reihenfolge

| # | Bereich | Stand | Übergabe |
|---|---|---|---|
| 1 | Trainingsplan | fertig, D1–D10 entschieden (10.12.) | `uebergaben/trainingsplan.md` |
| 2 | Datenmodell Training | Entwurf fertig, 6 Fragen | `uebergaben/datenmodell.md` |
| 3 | Auswertung & Statistik | Vorlage fertig, 6 Fragen | `uebergaben/auswertung.md` |
| 4 | Konsistenz (Widersprüche) | 31 Entscheidungen + Redaktion | `uebergaben/konsistenz.md` |
| 5 | Technik-Links (ⓘ) | 186 von 189 Einträgen fertig | `uebergaben/technik-links.md` |
| 6 | Skilltree & Klassen | weitgehend fertig, 10 Fragen | `uebergaben/skilltree-klassen.md` |
| 7 | Spielzahlen | Simulator V3, 5 Themen | `uebergaben/spielzahlen.md` |
| 8 | Mockups / Design | Training fertig, Spiel teilweise | `uebergaben/mockups.md` |
| 9 | Pixel-Art | Stände + Monster fertig, 9 Fragen | `uebergaben/pixel-art.md` |
| 10 | Beta: Turnierplatz – PvP | B1 (Logik + Tests) gebaut 22.12., als Nächstes B1b (Server) oder B2 (Balancing) | `entwuerfe/pvp-turnier.md` |
| – | Bau (Phase 1 fertigstellen, dann 2 und 3) | wartet auf 1–4 | `PROJEKTPLAN.md` Abschnitt 10 |

Die Reihenfolge folgt `uebergaben/README.md`. **Weitergebaut wird erst, wenn 1–4 geklärt sind.**

## Online (private Claude-Artifacts, nur für dich sichtbar)

- Mockup Hauptbildschirme: https://claude.ai/artifact/HAkfJt9xehyXhCPHAqQZDx (Design-Canvas, öffnet nicht auf dem iPhone)
- Mockups Training & Spiel: https://claude.ai/artifact/JdxAixmE1HbiMPaxYs7TWg (Design-Canvas)
- Push zuhause, iPhone-tauglich: https://claude.ai/artifact/UbYbGJGF4ZwM2YgSKPH7tF
- Talentbaum-Probe V8: https://claude.ai/artifact/Dkg9zWwToGXsnMTV4RCDoP
- Skilltree als Baum (Vorlage der App): https://claude.ai/artifact/HsMgtKERJrC3JS3h9az6gV
- Runenmeister und Siegelring (Entwurf): https://claude.ai/artifact/XUjuJc8qzMEpbQr591JH36
- Talentbaum voll geskillt: https://claude.ai/artifact/TGmRrCD4fXKLA2XYB2opnw
- Spielzahlen-Simulator V3: https://claude.ai/artifact/UEHnzc1NTr9skqGXJ8NqEi
- Pixel-Übersicht: https://claude.ai/artifact/Nm8rcBhKQdpkLZoNP8EuZd
- Auswertungs-Skizzen: https://claude.ai/artifact/KyJ8bEzHVgR8xSyYbHU8db

Für das iPhone neue Mockups immer als normale HTML-Seite bauen, nicht als Design-Canvas.

## Speicherung

- **Lokal:** dieser Ordner, ein Git-Repo, Branch `main`.
- **GitHub:** privates Repo `Nikolaus080/ritterreise`. Nach jeder Session committen und pushen.
- Commits nur mit der noreply-Adresse aus `.git/config`. Keine persönlichen Daten ins Repo, falls es später für GitHub Pages öffentlich wird.
