# Projektplan: Turnierplatz – PvP (Beta)

Teil von [`PROJEKTPLAN.md`](../PROJEKTPLAN.md). Dort steht, welcher Abschnitt in welcher Datei liegt. Pfade wie `entwuerfe/…` gelten ab dem Hauptordner.

## 14. Beta-Erweiterung: Turnierplatz – PvP (Wochen-Turnier als Auto-Battler, Entwurf 18.12., Name 22.12.)

Alles entschieden (22.12.). Phase B1 gebaut (22.12.): Kampf-Logik in `js/pvp/` mit `tests/pvp.test.js`, noch ohne Bildschirm und Server. Ausarbeitung, Festlegungen und Projektplan B0–B5: `entwuerfe/pvp-turnier.md`.

- Zwei Spieler fordern sich für eine Woche (Mo–So) heraus. Der Kampf läuft die ganze Woche: jede abgeschlossene Übung ist ein Zug ihrer Klasse (wie gegen die Monster), beim Öffnen spielen sich die noch nicht gesehenen Züge langsam ab, oben je Heer ein Lebensbalken. Ansicht wie ein Seitenansicht-Auto-Battler, Mockup: https://claude.ai/artifact/41KGKCKBB1jM8TuE2G2LYv (18.12.).
- **Heer:** eine Einheit je Klasse mit offenem Klassentor, dazu ein Held aus einer freigeschalteten Sonderklasse. **Stufe der Einheit = Titel der Klasse** (z. B. Ritter → Edelritter → Bannerherr → Prinz); ab Stufe 2 hat sie die Spezialattacke ihres Asts als Ultimate.
- **Wochenform = Sterne** je Einheit aus den harten Sätzen ihrer Muskelgruppe gegen den **eigenen** Plan (50 % / 100 % / 100 % + Rekord). Entschieden 18.12. (E1): Titel geben Fähigkeiten, die Sterne den Großteil der Werte; Ausrüstung und Klassenlevel zählen nicht. Mehr als 100 % bringt nichts (kein Anreiz zum Übertraining). Läufe geben Start-Mana.
- **Kleiner Turnier-Server** (entschieden 18.12., E2): bewusste Ausnahme von „keine externen Anfragen“, nur bei eingeschaltetem Beta-Schalter. Er speichert nur die Heerbanner (Einheiten, Stufen, Sterne, Aufstellung) ohne Trainingsdaten und ohne Konto, löscht sie nach 14 Tagen und rechnet nichts. Der Kampf läuft auf beiden Handys als reine Funktion mit gleichem Seed. CSP: nur `connect-src` bekommt die eine Server-Adresse. Anbieter: Cloudflare Worker mit KV-Speicher (entschieden 18.12., E7).
- Grundregel aus Abschnitt 9 gilt: Das Turnier belohnt nur (Banner, Bilanz, Kosmetik) und ändert nie das Training. Beta-Schalter in den Einstellungen, Standard aus.
