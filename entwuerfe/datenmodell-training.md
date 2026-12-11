# Datenmodell: neuer Trainingsplan (Entwurf)

Stand 04.12.2026. Entwurf aus der Session „Datenmodell Training“. Nur Planung, noch nicht in `PROJEKTPLAN.md` übernommen. Code und Plan sind unverändert.

Grundlage: `PROJEKTPLAN.md` Abschnitte 2–6, 8, 12, 13 · `entwuerfe/mockups-training.md` · Code auf dem Stand von Commit `224bf4d`. Dieser Stand ist „Version 1.2 (Zwischenstand)“ (`VERSION = '1.2.0'`). Sein Datenformat ist das von Version 1.1, ergänzt um das Gym und `settings.choices`. Wenn hier „Version 1.x“ steht, ist dieses Format gemeint.

Zeichen: **[A1] …** = Annahme, weil der Plan an dieser Stelle offen ist (Übersicht in Abschnitt 9). ⚠️ = Risiko. JSON-Beispiele mit `//` sind kommentiert. Die Kommentare dienen nur der Erklärung und kommen nicht in die Datei.

---

## 0. Überblick

### Schichten

| Schicht | Ort | Inhalt | Im Backup |
|---|---|---|---|
| Katalog (fest) | Code: `js/catalog.js`, `js/splits.js`, `js/warmup.js`, `js/links.js` (neu, ersetzen den Großteil von `js/plan.js`) | Muskelgruppen, Übungen, Leitern mit Stufen-IDs, Split-Vorlagen, Checklisten, ⓘ-Links | nein |
| Nutzerplan | kv `plan` (neu) | Wochenleiste, Dauer, Split, Schwerpunkt, Hauptskills, Läufe, Orte, Übungsauswahl je Ort | ja |
| Eigenes | kv `custom`, kv `notes` (neu) | eigene Übungen, Notizen je Übung | ja |
| Zustand | kv `settings`, `ladders`, `exState`, `placement`, `meta`, `active` (bestehend, erweitert) | Inventar, Stufen, Gewicht/Tempo, Einstufung, Zeiger der Rotation, Hinweise, laufende Einheit | ja |
| Verlauf | Speicher `sessions` (bestehend) | Krafteinheiten **und** Läufe | ja |
| Abgeleitet | nur berechnet, nie gespeichert | Woche, heutige Einheit, Volumen-Vorschau, Leistungsabfall | nein |

### Grundsätze

1. **Bestehende IDs bleiben.** Übungs-IDs (`seitheben`, `ringrudern-eng` …) und Leiter-IDs (`hspu`, `dips` …) werden nicht umbenannt. Dann bleiben `exKey`/`baseKey` im Verlauf gültig. Neue Katalog-Übungen bekommen neue IDs.
2. **Der Generator erzeugt Einheiten in der heutigen Form.** Er baut Plätze, die so aussehen wie die Plätze in `UNITS` heute: `{ id, label, group, kind, ladder | ex, sets, range, hint }`. Dadurch laufen `resolveSlot`, `buildSlotState`, `finishSession` und die Workout-Oberfläche fast unverändert weiter.
3. **Logik als reine Funktionen** in `js/logic/` (Woche, Termin, Zeitbudget, Aufwärmen, Leistungsabfall, Lauf, Migration). Jede bekommt einen `node --test`.
4. **Kein neuer IndexedDB-Speicher.** `DB_VERSION` bleibt 1. Läufe kommen in `sessions`, alles andere in neue kv-Schlüssel. Ein `onupgradeneeded`-Schritt ist dafür nicht nötig.
5. **Datenschutz:** Neue Daten liegen nur in IndexedDB und in der Backup-Datei. Das sind die Wochenleiste, Notizen, eigene Übungen und Läufe. Links werden nur auf Antippen als Navigation geöffnet. Die App lädt nichts nach, keine Vorschaubilder und kein Prefetch. Im Repo stehen nur Katalogdaten, keine Startwerte.

### kv-Schlüssel nachher

`KV_KEYS = ['settings', 'plan', 'custom', 'notes', 'ladders', 'exState', 'placement', 'meta', 'active']`

---

## 1. Übungskatalog je Ort und Muskelgruppe

### 1.1 Gruppen und Untergruppen (Code, `js/catalog.js`)

```jsonc
{
  "GROUPS": {                       // 6 Gruppen aus Abschnitt 3, Reihenfolge = Reiter in „Übungen wählen“
    "brust":     { "name": "Brust",     "klasse": "ritter" },     // klasse = Andockpunkt Spiel
    "ruecken":   { "name": "Rücken",    "klasse": "assassine" },
    "schultern": { "name": "Schultern", "klasse": "magier" },
    "arme":      { "name": "Arme",      "klasse": "bogenschuetze" },
    "beine":     { "name": "Beine",     "klasse": "paladin" },
    "rumpf":     { "name": "Rumpf",     "klasse": "moench" }
  },
  "SUBS": {                         // Untergruppen = Einheit der Auswahl (1–2 je Ort)
    "brust":           { "group": "brust",     "name": "Brust" },
    "ruecken-breite":  { "group": "ruecken",   "name": "Breite (Latissimus)" },
    "ruecken-oben":    { "group": "ruecken",   "name": "Oberer Rücken (Rudern)" },
    "schulter-seite":  { "group": "schultern", "name": "Seitliche Schulter" },
    "schulter-hinten": { "group": "schultern", "name": "Hintere Schulter" },
    "schulter-druck":  { "group": "schultern", "name": "Drücken", "places": ["gym"] },
    "bizeps":          { "group": "arme",      "name": "Bizeps" },
    "trizeps":         { "group": "arme",      "name": "Trizeps" },
    "quadrizeps":      { "group": "beine",     "name": "Quadrizeps" },
    "beinbizeps":      { "group": "beine",     "name": "Beinbizeps" },
    "gesaess":         { "group": "beine",     "name": "Gesäß" },
    "waden":           { "group": "beine",     "name": "Waden" },
    "adduktoren":      { "group": "beine",     "name": "Adduktoren" },
    "rumpf-vorn":      { "group": "rumpf",     "name": "Rumpf vorn" },
    "rumpf-seite":     { "group": "rumpf",     "name": "Rumpf seitlich" }
  }
}
```

- `MUSCLES` (die feinen Muskeln wie `trizeps` oder `hintere-schulter`) bleibt wie bisher. Daraus wird weiter das Wochenvolumen gezählt (Abschnitt 3: „intern feiner“).
- **[A1]** Rumpf wird in „vorn“ und „seitlich“ geteilt. Die Vorauswahl aus dem Katalog hat dort sonst mehr als 2 Übungen (Hollow Hold, Seitstütz und die Leitern).

### 1.2 Katalog-Eintrag

Einzelübung. Das ist das bisherige `EXERCISES`-Objekt plus Gruppe, Orte, Bereich und Vorauswahl:

```jsonc
"seitheben": {
  "name": "Seitheben",
  "sub": "schulter-seite",          // neu; group ergibt sich aus SUBS
  "muscles": ["schultern"],          // wie bisher (Volumen)
  "area": "push",                    // wie bisher (alte Auswertungen, Supersatz-Logik)
  "places": ["home"],                // neu: an welchen Orten angeboten
  "kind": "isolation",               // neu am Eintrag (bisher am Platz)
  "range": [10, 25],                 // neu am Eintrag (bisher am Platz)
  "sets": [3, 3],                    // neu: Standard-Satzzahl, Vorlage kann überschreiben
  "load": "einhand",
  "perSide": false,
  "mode": "reps",
  "needs": [],                       // Gym-Geräte bzw. Ausstattung
  "hint": { "home": "Hantel / Flasche" },   // bisher am Platz
  "pre": ["home"]                    // vorausgewählt an diesen Orten (fett im Plan)
}
```

Leiter. `LADDERS` bekommt Gruppe, Orte, Tagesbezug und **feste Stufen-IDs** (Begründung in Teil 5):

```jsonc
"dips": {
  "name": "Dips",
  "sub": "brust",
  "muscles": ["brust", "trizeps"],
  "area": "push",
  "places": ["home", "park", "gym"],
  "kind": "compound",
  "range": [6, 12], "sets": [3, 3],
  "skill": false,                    // true = Skill-Platz (Hauptskill), false = normale Übung mit Leiter
  "pre": ["home"],
  "stages": [
    { "id": "stuetz",     "name": "Ring-Stütz", "park": "Stütz am Barren", "hold": 30 },
    { "id": "negativ",    "name": "Ring-Dips negativ", "range": [3, 6] },
    { "id": "ring-dips",  "name": "Ring-Dips", "park": "Barren-Dips" },
    { "id": "rucksack",   "name": "Ring-Dips mit Rucksack", "park": "Barren-Dips mit Rucksack", "load": "rucksack" },
    { "id": "rto",        "name": "Ring-Dips RTO" },
    { "id": "bulgarisch", "name": "Bulgarische Ring-Dips" }
  ]
}
```

Skill-Leiter. Sie steht in keiner Untergruppen-Auswahl, sondern kommt über die Hauptskills:

```jsonc
"hspu": { "name": "HSPU", "sub": "schulter-druck", "skill": true, "day": "push",
          "places": ["home", "park", "gym"], "range": [3, 6], "sets": [3, 4], "stages": [ … ] }
```

- **Skill-Leitern** (`skill: true`, auf Skill-Plätzen): HSPU, Planche, Muscle-up, L-Sit, Pistol, Kompression sowie die neuen Ast-Leitern (Front Lever, Handstand frei, Human Flag, Back Lever, einarmiger Liegestütz, einarmiger Klimmzug, Shrimp Squat). `day` sagt, an welchem Tag-Typ sie stehen (Abschnitt 4: Push HSPU + Planche, Pull Muscle-up + L-Sit, Beine Pistol + Kompression).
- **Übungs-Leitern** (`skill: false`, normale Plätze, zählen zur Grenze 1–2): Dips, Liegestütz, Pseudo-Planche, Nordic Curl, Dragon Flag.
- **[A2]** Pistol ist ein Skill. Damit hat Quadrizeps zuhause genau 2 vorausgewählte Übungen (Bulgarischer Split Squat, Sissy Squat) statt 3. Nordic Curl bleibt Beinbizeps-Übung, Dragon Flag Rumpf-vorn-Übung am Pull-Tag (Abschnitt 4: „Dragon Flag und Hollow Hold an einem Pull-Tag“).
- „Kompression / V-Sit-Vorstufen“ ist heute eine Einzelübung (`kompression`). **[A3]** Sie bleibt Einzelübung, darf aber auf einem Skill-Platz stehen (`skill: true` auch an Einzelübungen möglich).

Eigene Übung (kv `custom`, Abschnitt 3 „Eigene Übungen“):

```jsonc
{
  "eigen-k3f9a2": {                  // Präfix „eigen-“ verhindert Kollisionen mit Katalog-IDs
    "name": "Ring-Fly",
    "sub": "brust", "muscles": ["brust"],
    "places": ["home"],
    "kind": "isolation", "mode": "reps", "range": [8, 15], "sets": [3, 3],
    "load": null, "perSide": false,
    "createdAt": "2026-12-10T18:02:00.000Z"
  }
}
```

`muscles` wird aus der Untergruppe vorbelegt (`brust` → `["brust"]`). **[A4]** Eigene Übungen haben keine Gym-Geräte-Prüfung und keine Leiter. Löschen geht nur, wenn sie in keiner Auswahl mehr steht. Der Verlauf bleibt.

### 1.3 Auswahl je Ort (kv `plan.selection`)

```jsonc
"selection": {
  "home": {
    "brust":           ["liegestuetz-defizit", "ladder:dips"],   // Reihenfolge = Übung 1, Übung 2 · Leiter liegestuetz gestrichen (T7, 10.12.), Einzelübung neu, Schlüssel vorläufig
    "ruecken-breite":  ["klimmzug-breit", "latzug-einarmig"],
    "ruecken-oben":    ["ringrudern-eng", "ringrudern-breit"],
    "schulter-seite":  ["seitheben"],
    "schulter-hinten": ["facepull-seilzug"],
    "bizeps":          ["curl-seilzug"],
    "trizeps":         ["trizeps-seilzug"],
    "quadrizeps":      ["bulgarian", "sissy"],
    "beinbizeps":      ["ladder:nordic", "rdl-hand"],
    "gesaess":         ["bruecke"],
    "waden":           ["wadenheben"],
    "adduktoren":      ["copenhagen"],
    "rumpf-vorn":      ["ladder:dragonflag", "hollow"],
    "rumpf-seite":     ["seitstuetz"]
  },
  "park": { … },
  "gym":  { … }                     // erst nach „Gym einrichten“; vorher leer
}
```

- Werte sind die bekannten Options-IDs (`ladder:x` oder Übungs-ID). Damit bleibt `chosenOption`/`resolveSlot` nutzbar.
- Regeln (geprüft in `validateSelection`): höchstens 2 je Untergruppe und Ort. Nur Übungen mit passendem `places`. Im Gym nur Übungen, deren Geräte vorhanden sind. Fehlt ein Gerät, rückt die nächste Alternative nach (Mockup-Annahme 7).
- **[A5]** Eine Untergruppe darf leer sein. Die Volumen-Vorschau zeigt dann eine Warnung. Gesperrt wird nichts.
- Fehlt die Auswahl für einen Ort (z. B. Gym noch nicht eingerichtet), füllt `defaultSelection(place)` sie aus den `pre`-Markierungen.

### 1.4 Wechsel je Termin

Die Plätze der Split-Vorlage nennen eine Untergruppe, nicht eine Übung. Welche der 1–2 Übungen drankommt, ergibt eine Formel:

```
k     = Termin dieses Tag-Typs in der Rotation (1, 2, …)          // Push 1, Push 2
n     = Anzahl Termine dieses Tag-Typs pro Rotation (z. B. 2)
cycle = Zahl der vollständigen Rotationen (meta.cursor.cycle)
pick  = Versatz des Platzes in der Vorlage (0 oder 1, falls eine Untergruppe zweimal am Tag steht)
index = (cycle · n + (k − 1) + pick) mod Länge der Auswahl
```

| Fall | Ergebnis |
|---|---|
| 2 Übungen, Push 2 × pro Rotation | Push 1 → Übung 1, Push 2 → Übung 2, jede Woche gleich (wie im Plan) |
| 2 Übungen, Beine 1 × pro Rotation | Woche für Woche abwechselnd **[A6]** |
| 1 Übung | immer dieselbe |
| Ganzkörper 3 ×, 2 Übungen | 1, 2, 1 · nächste Woche 2, 1, 2 |

- **[A7]** Steht eine Untergruppe zweimal in einer Einheit (z. B. Brust in Ober-/Unterkörper A als A1 und B1) und ist nur 1 Übung gewählt, entfällt der zweite Platz. Der erste bekommt dann + 1 Satz (höchstens 4).
- Steht eine Leiter schon auf einem Skill-Platz derselben Einheit, wird sie auf dem normalen Platz übersprungen.

### 1.5 Übung tauschen

Das bisherige Verhalten bleibt, nur das Ziel ändert sich:

- „Nur heute“: `active.choices[slotId] = optionId` (wie bisher).
- „Ab jetzt an diesem Ort“: ersetzt in `plan.selection[ort][sub]` den Eintrag an genau dem `index`, den der Platz heute hatte. Bisher wurde `settings.choices[ort][slotId]` gesetzt, das entfällt.
- Angeboten werden alle Katalog-Übungen derselben Untergruppe am Ort (statt der festen `SLOT_OPTIONS`-Listen) sowie die eigenen Übungen.

**Begründung.** Untergruppen sind die kleinste Einheit, in der der Plan „1–2 Übungen“ festlegt. Mit der Formel braucht die App keinen gespeicherten Termin-Zähler je Übung. Sie bleibt richtig, wenn der Nutzer den Split wechselt (Abschnitt 4: „Ein Planwechsel ändert keine Stufen, Gewichte oder Spielstände“).

**Betroffene Dateien.** `js/plan.js` → aufteilen in `js/catalog.js` (Gruppen, Übungen, Leitern) und `js/splits.js` · `js/logic/resolve.js` (`slotOptions`, `chosenOption` lesen `plan.selection`, Range/Kind vom Eintrag) · neu `js/logic/selection.js` (`defaultSelection`, `validateSelection`, `pickIndex`) · `js/session.js` (`swapSlot`) · `js/ui/choose.js` (Tausch-Liste) · neu `js/ui/setup.js` (Bildschirm „Übungen wählen“) · `js/ui/settings.js` (Gym einrichten) · Tests `tests/plan.test.js`, `tests/gym.test.js`, neu `tests/selection.test.js`.

**Risiken.**
- ⚠️ `range` und `kind` wandern vom Platz zur Übung. Einige Übungen hatten je Einheit verschiedene Bereiche (Wadenheben B: 3 Sätze, D: 2 Sätze). Lösung: Die Vorlage darf `sets` überschreiben, `range` nur in Ausnahmen.
- ⚠️ Die Katalog-Texte im Plan und `js/plan.js` sind nicht deckungsgleich. Im Plan steht z. B. „Klimmzug mit Gürtel“ im Gym, im Code `klimmzug-schulterbreit` mit Last `rucksack`. Beim Bauen einmal abgleichen, IDs aber nicht umbenennen.
- ⚠️ Pseudo-Planche gibt es zweimal: als Stufe 3 der Leiter `liegestuetz` und als Einzelübung `pseudo-planche`. Dazu kommt die neue eigene Leiter (Abschnitt 5). Vorschlag: Die Einzelübung `pseudo-planche` bleibt für den alten Verlauf bestehen, wird aber nicht mehr angeboten (`hidden: true`). Neu angeboten wird `ladder:pseudoplanche`.

---

## 2. Einstellungen aus der Ersteinrichtung und Wochenaufbau

### 2.1 Nutzerplan (kv `plan`)

```jsonc
{
  "rev": 1,                           // Version des Plan-Objekts (für spätere Änderungen)
  "setupDone": true,                  // false → Einrichtung zeigen
  "split": "ppl5",
  "week": ["push", "pull", "beine", "push", "pull", "lauf", null],   // Mo … So, null = Pause
  "minutes": 60,                      // 30 | 45 | 60 | 75
  "focus": "balanced",                // "muscle" | "balanced" | "skills"
  "skills": ["hspu", "planche", "muscleup", "lsit", "pistol", "kompression"],
  "places": ["home", "park", "gym"],
  "warmup": true,                     // Tab „Mehr“: Aufwärmen an/aus (Mockup-Annahme 15)
  "selection": { … },                 // Teil 1.3
  "updatedAt": "2026-12-05T08:00:00.000Z"
}
```

- **Gespeichert wird die Wochenleiste, nicht die Tageszahl.** Krafttage und Läufe pro Woche ergeben sich aus `week`: Krafttage = Einträge ≠ `lauf`/`null`, Läufe = Einträge `lauf`. Das passt zur Mockup-Wochenleiste Mo–So und dient dem Spiel als „geplante Wochentage“ (Abschnitt 4 und 9.5).
- Stepper „Krafttage“ und „Läufe“ ändern `week` über `suggestWeek(split, days, runs)`. Antippen eines Tags tauscht zwei Tage. Die Regel „Lauf nicht direkt vor einem Beintag“ zeigt nur einen Hinweis.
- `minutes` Standard 60 (Mockup-Annahme 3). `focus` Standard `balanced`.

### 2.2 Split-Vorlagen (Code, `js/splits.js`)

```jsonc
"SPLITS": {
  "gk":   { "name": "Ganzkörper",               "days": [2, 3], "types": ["ganz"] },
  "ou4":  { "name": "Ober-/Unterkörper",        "days": [4],    "types": ["A", "B", "C", "D"] },
  "ppl5": { "name": "Push/Pull/Beine/Push/Pull + Lauf", "days": [5], "types": ["push", "pull", "beine", "push", "pull"], "default": true },
  "ou5":  { "name": "Ober-/Unterkörper + Skill-Tag", "days": [5], "types": ["A", "B", "skill", "C", "D"] },
  "ppl":  { "name": "Push/Pull/Beine",          "days": [3, 6], "types": ["push", "pull", "beine"], "warnAt": 3 }
}
```

Tag-Typen mit Plätzen (Beispiel Push):

```jsonc
"DAY_TYPES": {
  "push": {
    "name": "Push", "warmup": "push",
    "slots": [
      { "key": "S1", "label": "Skill 1", "skillOf": "push", "skillPick": 0, "prio": 1 },
      { "key": "S2", "label": "Skill 2", "skillOf": "push", "skillPick": 1, "prio": 2 },
      { "key": "A1", "label": "A1", "group": "A", "sub": "brust",          "sets": [3, 4], "prio": 1 },
      { "key": "A2", "label": "A2", "group": "A", "sub": "schulter-seite", "sets": [3, 3], "prio": 3 },
      { "key": "B1", "label": "B1", "group": "B", "sub": "trizeps",        "sets": [3, 3], "prio": 3 },
      { "key": "B2", "label": "B2", "group": "B", "sub": "rumpf-seite",    "sets": [2, 3], "prio": 4 }
    ]
  },
  "A": { "name": "Oberkörper Push", "warmup": "push",
         "slots": [ { "key": "skill", "label": "Skill", "skill": "hspu", "prio": 1 },
                    { "key": "A1", "group": "A", "sub": "brust", "pick": 0, "prio": 1 },
                    { "key": "B1", "group": "B", "sub": "brust", "pick": 1, "prio": 2 }, … ] }
}
```

- Supersatz-Paare im Push/Pull/Beine-Split nach Abschnitt 4: Brust + Seitheben, Trizeps + Rumpf, Rücken + Rumpf, Bizeps + hintere Schulter, Quadrizeps + Waden, Beinbizeps + Adduktoren.
- `prio`: 1 = Skill bzw. Hauptübung, 2 = zweiter Skill, 3 = Isolation, 4 = zweite Isolation bzw. Rumpf. Danach kürzt das Zeitbudget (2.4).
- Die alten Einheiten A–D werden zur Vorlage `ou4`. **Die Platz-IDs bleiben `A-A1`, `B-skill` …** Damit bleiben `active` und alte `restBySlot` gültig (Teil 7).
- **[A8]** Die genauen Plätze und Satzzahlen der neuen Tag-Typen (`push`, `pull`, `beine`, `ganz`, `skill`) sind ein Vorschlag. Die Volumen-Vorschau (10–20 harte Sätze) entscheidet beim Bauen.

### 2.3 Wie die App die Woche erzeugt

Rein und abgeleitet, nichts davon wird gespeichert:

```
buildRotation(plan)      → Krafttage in Reihenfolge Mo→So mit Termin-Nummer
buildUnit(dayEntry, place, plan, state) → Einheit mit Plätzen in der Form von UNITS
weeklyVolume(plan, place) → harte Sätze je Gruppe/Untergruppe (Vorschau in „Plan anpassen“)
```

```jsonc
// buildRotation(plan) für ppl5
[
  { "dayId": "push-1",  "type": "push",  "termin": 1, "of": 2, "weekday": 0 },
  { "dayId": "pull-1",  "type": "pull",  "termin": 1, "of": 2, "weekday": 1 },
  { "dayId": "beine-1", "type": "beine", "termin": 1, "of": 1, "weekday": 2 },
  { "dayId": "push-2",  "type": "push",  "termin": 2, "of": 2, "weekday": 3 },
  { "dayId": "pull-2",  "type": "pull",  "termin": 2, "of": 2, "weekday": 4 }
]

// buildUnit(push-2, "home", …) → wie ein Eintrag aus UNITS
{
  "id": "push-2", "type": "push", "title": "Push · Termin 2",
  "slots": [
    { "id": "push-S1", "label": "Skill 1", "kind": "skill", "ladder": "hspu", "sets": [3, 4], "range": [3, 6], "hint": "an der Wand" },
    { "id": "push-A1", "label": "A1", "group": "A", "kind": "compound", "ladder": "dips", "sets": [4, 4], "pickIndex": 1 },
    …
  ],
  "minutes": 57, "dropped": ["push-B2"]   // Zeitbudget (2.4)
}
```

- **Zeiger der Rotation** in `meta.cursor` statt `meta.lastUnit`:

```jsonc
"cursor": { "split": "ppl5", "pos": 3, "cycle": 6, "lastDayId": "beine-1" }
```

  `pos` zeigt auf den nächsten Krafttag in `buildRotation`. Nach einer Einheit gilt `pos + 1`. Beim Überlauf gilt `pos = 0` und `cycle + 1`. Ändert sich der Split oder die Leiste, setzt die App `pos = 0` und lässt `cycle` stehen.
- **[A9]** „Heute“ zeigt wie bisher die **nächste Einheit der Rotation**, nicht den Wochentag. Die Wochentage dienen nur dem Spiel (verpasst/nachgeholt) und Hinweisen wie „morgen Beintag“. Eine andere Einheit kann man vorziehen. Der Zeiger springt dann hinter sie.
- **Läufe sind nicht in der Rotation**, sondern eine Wochenaufgabe (Teil 4). Sonst würde ein ausgelassener Lauf die Krafteinheiten blockieren.

### 2.4 Zeitbudget und Schwerpunkt

```
Minuten(Platz) = Sätze × (Satzdauer + Pause) / 60 + 1 (Umbau)
Satzdauer = 40 s, bei Halteübungen die Zielzeit; Pause aus restFor() (Skill 150, Grund 120, Iso 90, Supersatz 90)
+ 3 Min. Checkliste + 2 Min. Aufwärmsätze, wenn Aufwärmen an ist
```

**[A10]** Kürzen bis die Summe ≤ `plan.minutes`, in dieser Reihenfolge:
1. Plätze mit `prio 4` weg.
2. Bei 30 Minuten nur 1 Skill. Der Skill wechselt mit derselben Formel wie in 1.4 (`skillPick` über `k` und `cycle`).
3. Plätze mit `prio 3` auf die Mindest-Satzzahl.
4. Plätze mit `prio 3` weg.

Was wegfällt, steht in `dropped` und in der Volumen-Vorschau.

**[A11]** Schwerpunkt: `muscle` setzt Skill-Plätze auf die Mindest- und Hypertrophie-Plätze auf die Höchst-Satzzahl. `skills` macht es umgekehrt. `balanced` nimmt die Vorlage. Die Hauptskills wählen, **welche** Skill-Leitern auf die Skill-Plätze kommen: `skills` gefiltert nach `day` des Tag-Typs, Reihenfolge wie in `plan.skills`.

**Begründung.** Mit der gespeicherten Wochenleiste haben Einrichtung, „Plan anpassen“ und Spiel eine gemeinsame Quelle. Eine abgeleitete Woche kann nicht veralten, wenn Auswahl, Dauer oder Split geändert werden.

**Betroffene Dateien.** neu `js/splits.js`, neu `js/logic/week.js` (`suggestWeek`, `buildRotation`, `buildUnit`, `timeBudget`, `weeklyVolume`) · `js/logic/misc.js` (`nextUnit`, `WEEK_GOAL = 4` → `countThisWeek` gegen Krafttage aus `plan.week`) · `js/session.js` (`startSession(dayId, …)` statt `unitById`) · `js/ui/home.js` (nächste Einheit, Wochenziel) · neu `js/ui/setup.js` (Einrichtung, „Plan anpassen“) · `js/ui/settings.js` (Tab „Mehr“) · `js/store.js` · neu `tests/week.test.js`.

**Risiken.**
- ⚠️ Mit dem Zeitbudget kann die Vorschau 10–20 Sätze zeigen, die Einheit aber kürzer sein. `weeklyVolume` muss deshalb dieselbe Funktion `buildUnit` nutzen wie das Training, sonst laufen Vorschau und Training auseinander.
- ⚠️ Die Satzdauer 40 s ist geschätzt. Später kann sie aus `at`-Zeitstempeln der Sätze gemessen werden.
- ⚠️ `slotForLadder` sucht heute den Bereich einer Leiter in `UNITS`. Er muss an den Katalog-Eintrag der Leiter wandern.

---

## 3. Aufwärm-Checkliste und automatische Aufwärmsätze

### 3.1 Checklisten (Code, `js/warmup.js`)

```jsonc
"WARMUP": {
  "push":  [ { "id": "locker", "text": "1 Min. locker bewegen", "sub": "auf der Stelle, Arme kreisen" },
             { "id": "handgelenke", "text": "Handgelenke im Vierfüßlerstand vor/zurück" },
             { "id": "scap-ls", "text": "Scapula-Liegestütz 10 ×" } ],
  "pull":  [ … ], "beine": [ … ], "ganz": [ … ],
  "lauf":  [ { "id": "einlaufen", "text": "5 Min. locker einlaufen" },
             { "id": "steigerung", "text": "3 Steigerungsläufe", "only": "intervals" } ]
}
```

Tag-Typ → Checkliste über `DAY_TYPES[x].warmup` (A, C → push, pull · B, D → beine · skill → ganz).

### 3.2 In der laufenden Einheit (`active`)

```jsonc
"active": {
  …,
  "warmup": { "list": "push", "done": ["locker", "handgelenke"], "skipped": false },
  "slots": [
    { "slotId": "push-S1", …,
      "warmupSets": [
        { "id": "w1", "how": "stage-down", "ladder": "hspu", "stage": "pike-erhoeht", "value": 5, "kg": 0, "state": "open" }
      ],
      "sets": [ … ]                 // Arbeitssätze, unverändert
    },
    { "slotId": "push-A1", …,       // Gym-Beispiel
      "warmupSets": [
        { "id": "w1", "how": "pct", "pct": 50, "value": 8, "kg": 30, "state": "done" },
        { "id": "w2", "how": "pct", "pct": 75, "value": 3, "kg": 45, "state": "skipped" }
      ] }
  ]
}
```

- `state`: `open` | `done` | `skipped`. Eingetragen wird nichts, nur „Erledigt“ oder „Überspringen“ (Mockup-Annahme 10). Das Feld `value` ist ein Vorschlag. Will man später doch eintragen (offene Frage 2 im Mockup), passt es ohne Formatänderung.
- `planWarmupSets(unit, slotStates, loads)` (rein) legt fest, wo Aufwärmsätze hinkommen: vor dem **ersten Skill-Platz** und vor der **ersten Grundübung mit Last oder Leiter**.
  - Calisthenics: 1 Satz eine Stufe leichter mit der halben Tagesziel-Wdh. (aufgerundet). Auf Stufe 1 dieselbe Stufe mit halben Wdh. Bei Halten 50 % der Zielzeit.
  - Gym: 50 % × 8 und 75 % × 3 des Arbeitsgewichts, mit `snapLoad` auf ein verfügbares Gewicht gerundet. Sind beide gleich, entfällt der zweite.
  - Leer, wenn `plan.warmup = false` oder Arbeitsgewicht 0 im Gym.

### 3.3 Gespeichert in der Einheit (`sessions`)

```jsonc
{
  "id": "s-1733400000000", "kind": "strength", …,
  "warmup": { "list": "push", "done": ["locker", "handgelenke"], "skipped": false },
  "entries": [
    { "exKey": "hspu/pike-defizit@home", …, "sets": [ … ], "testSets": [ … ],
      "warmupSets": [ { "how": "stage-down", "stage": "pike-erhoeht", "value": 5, "kg": 0, "state": "done" } ] }
  ]
}
```

**Begründung.** Aufwärmsätze stehen wie Testsätze (`testSets`) in einem **eigenen Feld**. Alles, was `e.sets` liest, ignoriert sie dadurch ohne Zusatzcode: Volumen, Steigerung, Downgrade, Vorbefüllung, später XP. Ein Flag `warmup: true` in `sets` müsste dagegen an jeder dieser Stellen gefiltert werden. Eine Einheit nur mit Aufwärmsätzen erzeugt keinen Eintrag (wie heute ohne Sätze).

**Betroffene Dateien.** neu `js/warmup.js`, neu `js/logic/warmup.js` (`planWarmupSets`) · `js/session.js` (`buildSlotState`, `finishSession`: `warmupSets` und `warmup` übernehmen) · `js/ui/workout.js` (Aufwärmsatz-Zeile mit Erledigt/Überspringen, `nextIndex` überspringt offene Aufwärmsätze nicht) · neu `js/ui/warmup.js` (Checkliste vor der Einheit) · neu `tests/warmup.test.js`.

**Risiken.**
- ⚠️ `isOpen()` in `session.js` muss offene Aufwärmsätze mitzählen, sonst springt die App nach dem Aufwärmsatz falsch. „Überspringen“ zählt dabei als erledigt.
- ⚠️ Bei Übungen mit Einstufungstest gibt es schon einen „leichten Aufwärmsatz“ (Abschnitt 6, Schritt 2). **[A12]** Hat ein Platz einen offenen Test, bekommt er keine automatischen Aufwärmsätze.

---

## 4. Lauf-Einträge

### 4.1 Lauf als Einheit im Speicher `sessions`

Geplanter Lauf mit Intervallen:

```jsonc
{
  "id": "r-1733580000000",
  "kind": "run",                       // neu; fehlt bei alten Einheiten = "strength"
  "planned": true,                     // false = zusätzlicher, „freiwilliger“ Lauf
  "runType": "intervals",              // "easy" | "intervals"
  "location": "park",                  // optional
  "startedAt": "2026-12-07T09:00:00.000Z",
  "endedAt":   "2026-12-07T09:42:00.000Z",
  "distanceM": 6200,                   // Gesamtstrecke in Metern (ganzzahlig)
  "durationSec": 2520,                 // Gesamtzeit
  "intervals": { "count": 6, "distanceM": 400, "avgSec": 95, "restSec": 90, "laps": [] },
  "warmup": { "list": "lauf", "done": ["einlaufen", "steigerung"], "skipped": false },
  "note": "",
  "entries": []                        // leer: alter Code und Validierung bleiben gültig
}
```

Zusätzlicher lockerer Lauf:

```jsonc
{ "id": "r-1733650000000", "kind": "run", "planned": false, "runType": "easy",
  "startedAt": "…", "endedAt": "…", "distanceM": 5000, "durationSec": 1740,
  "intervals": null, "warmup": null, "note": "", "entries": [] }
```

- Pace wird **nicht gespeichert**, sondern berechnet: `durationSec / (distanceM / 1000)`, bei Intervallen zusätzlich `avgSec / (distanceM / 1000)`.
- `laps` bleibt leer. Es hält die offene Mockup-Frage 4 („jede Runde einzeln?“) offen, ohne das Format zu ändern.

### 4.2 Regeln (rein, `js/logic/runs.js`)

- **Wochenaufgabe:** Fällig sind `plan.week.filter(x => x === 'lauf').length` geplante Läufe je **Kalenderwoche** (Mo–So, `weekStart`). „Heute“ zeigt den Lauf ab seinem Wochentag, bis er in dieser Woche erledigt ist. **[A13]** Ein nicht gelaufener Plan-Lauf verfällt am Sonntag ohne Folgen fürs Training. Das Spiel kann ihn als verpasst zählen.
- **Wechsel locker/Intervalle:** `nextRunType(sessions)` ist das Gegenteil des letzten *geplanten* Laufs, beim ersten Mal `easy` (Woche 1 locker). Vorgewählt im Bildschirm 7a, änderbar.
- **Zusätzlicher Lauf:** `planned: false`. Er schaltet nichts weiter, zählt für Lauf-Log, Ausdauer und Spiel. Ist laut `plan.week` morgen ein Beintag, kommt ein weicher Hinweis (Mockup 7b).
- **Beintag für Häufigkeit:** `frequency(group)` zählt Läufe bei `beine` mit, höchstens 1 je Kalendertag. In `weeklyVolume` zählen Läufe **nicht** als harte Sätze, sie stehen getrennt („Ausdauer“).

**Begründung.** Läufe in `sessions` halten Export, Import und „Trainings der Woche“ an einer Stelle. Das Spiel braucht beides gemeinsam (Wachfeuer „4 von 6“, verpasste Tage). `entries: []` hält die bestehende Validierung (`Array.isArray(s.entries)`) und alle Schleifen über `entries` gültig. Ein eigener Speicher `runs` bräuchte `DB_VERSION 2` und ein zweites Backup-Feld ohne Gewinn.

**Betroffene Dateien.** neu `js/logic/runs.js` (`runsDue`, `nextRunType`, `pace`, `frequency`) · `js/logic/misc.js` (`countThisWeek` zählt nur `kind !== 'run'` als Krafteinheit, `validateBackup`) · `js/logic/history.js` (`sortSessions`/`lastEntry` unverändert, da `entries` leer) · `js/store.js` (`addSession` unverändert) · neu `js/ui/run.js` (7a/7b) · `js/ui/home.js` (Lauf-Karte, Knopf „Lauf eintragen“) · `js/ui/summary.js` (Lauf-Zusammenfassung) · neu `tests/runs.test.js`.

**Risiken.**
- ⚠️ Jede Stelle, die heute jede Einheit als Krafteinheit zählt, muss `kind` beachten: `countThisWeek`, Backup-Erinnerung (`sessionCount`), Verlaufsliste. Eine Hilfsfunktion `isStrength(s) = (s.kind ?? 'strength') === 'strength'` überall nutzen.
- ⚠️ Strecke und Zeit eines Laufs sind Körper- bzw. Bewegungsdaten. Sie bleiben wie alles andere nur lokal und im eigenen Backup.

---

## 5. Notizfeld je Übung und ⓘ-Link je Leiterstufe

### 5.1 Feste Stufen-IDs

Leiterstufen bekommen eine **feste ID** (Teil 1.2). Der Schlüssel einer Stufe ist `leiter/stufe`, z. B. `dips/ring-dips`.

| Bisher (1.x) | Neu |
|---|---|
| `S.ladders = { "dips": 2 }` | `S.ladders = { "dips": "ring-dips" }` |
| `exKey = "dips.2@home"`, `baseKey = "dips.2"` | `exKey = "dips/ring-dips@home"`, `baseKey = "dips/ring-dips"` |
| Eintrag `level: 2` | Eintrag `level: 3, stage: "ring-dips"` (`level` nur noch zur Anzeige) |

**Begründung.** Abschnitt 5 fügt Stufen mitten in bestehende Leitern ein: Dips negativ vor Ring-Dips, Pistol „Ferse erhöht“ und „negativ“, Dragon Flag „hängendes Beinheben“ und „ein Bein“. Mit Nummern müsste jede Einfügung Stufen, `exState`, `placement`, Vorschläge und den ganzen Verlauf umrechnen. Mit IDs passiert das **einmal** (Teil 7), danach nie wieder. Auch die Links brauchen einen festen Schlüssel je Stufe.

### 5.2 Links (Code, `js/links.js`)

Übernommen aus `entwuerfe/technik-links.md`:

```jsonc
"LINKS": {
  "hspu/pike":        { "url": "https://www.youtube.com/watch?v=lIZ_C4VJnmc&t=36s", "src": "YouTube", "checked": "2026-12-04" },
  "hspu/pike-erhoeht":{ "url": "https://www.youtube.com/watch?v=5IcgscNCId8", "src": "YouTube", "checked": "2026-12-04" },
  "seitheben-kh":     { "url": "https://www.strengthlog.com/…", "src": "StrengthLog", "checked": "2026-12-04" },
  "dips/rto":         null              // ⚠️ nichts gefunden → kein ⓘ-Link, nur Notiz
}
```

- Schlüssel: `leiter/stufe` für Leiterstufen, Übungs-ID für Einzelübungen. **Ortsvarianten** einer Stufe (z. B. „Barren-Dips“ im Park) dürfen einen eigenen Schlüssel `dips/ring-dips@park` haben. Er wird zuerst gesucht, sonst gilt der Schlüssel ohne Ort.
- Darstellung: `<a href="…" target="_blank" rel="noopener noreferrer">Bewegung ansehen</a>`. Die CSP `default-src 'self'` bleibt. Navigation fällt nicht unter `default-src`, die App selbst lädt nichts. Kein `<link rel="prefetch">`, keine Vorschaubilder, kein `fetch` zur Prüfung.
- `checked` ist das Prüfdatum (Empfehlung aus `technik-links.md`). Ein Test prüft nur das Format (https, bekannter Schlüssel), nicht die Erreichbarkeit, weil Tests nichts aus dem Netz laden.

### 5.3 Notizen (kv `notes`)

```jsonc
{
  "ladder:dips":   { "text": "Ringe auf Hüfthöhe", "at": "2026-12-06T17:40:00.000Z" },
  "seitheben":     { "text": "Flasche statt Hantel, langsamer runter", "at": "…" },
  "eigen-k3f9a2":  { "text": "…", "at": "…" }
}
```

- Schlüssel = Options-ID (`ladder:x` bzw. Übungs-ID). Die Notiz gilt **je Übung für alle Stufen und Orte** (Mockup-Annahme 12). **[A14]** Ortsunabhängig, weil der Plan „je Übung“ sagt.
- Höchstens 500 Zeichen. Leerer Text löscht den Eintrag. Angezeigt wird sie einzeilig unter dem Übungsnamen.
- **[A15]** Notizen werden *nicht* in die Einheit kopiert. Wer später „Notiz von damals“ sehen will, bräuchte ein Feld `note` im Eintrag. Für Phase 2 nicht nötig.

**Betroffene Dateien.** `js/catalog.js` (Stufen-IDs) · neu `js/links.js` · `js/logic/resolve.js` (`ladderLevel` → `ladderStage`, `exKey`/`baseKey` mit Stufen-ID, `linkFor`) · `js/session.js` (`setLadderLevel` → `setLadderStage`, `finishTest`, `pendingFrom`) · `js/logic/progression.js` (Level-up/Down über Index der Stufe) · `js/ui/ladders.js`, `js/ui/workout.js`, `js/ui/summary.js` · neu `js/ui/info.js` (Sheet ⓘ + Notiz) · `js/store.js` (`notes`) · `js/logic/misc.js` (Validierung) · Tests `tests/progression.test.js`, `tests/placement.test.js`, neu `tests/links.test.js`.

**Risiken.**
- ⚠️ Der Umbau von Stufennummer auf Stufen-ID berührt viele Stellen: `S.ladders`, `exKey`, `pending.toLevel`, `levelLog`, `placement.level`. Er gehört in **eine** Bau-Session zusammen mit der Migration und braucht Tests mit einem 1.x-Backup als Vorlage. Darin stehen nur ausgedachte Werte, keine echten.
- ⚠️ Eine Stufen-ID darf nach der Einführung nie mehr umbenannt werden. Ein Test prüft eindeutige IDs je Leiter.
- ⚠️ Links können verschwinden. Ein toter Link schadet dem Datenschutz nicht, ist aber ärgerlich. Das Prüfdatum zeigt, wann nachgesehen werden sollte.

---

## 6. Leistungsabfall-Hinweis und „diese Woche leichter“

### 6.1 Erkennung (rein, `js/logic/recovery.js`)

```
worseEntries(sessions, now) → Liste der Übungen (exKey), die in dieser Kalenderwoche schlechter waren
showRecovery = worseEntries.length >= 2 && meta.recovery?.week !== isoWeek(now) && !meta.pause
```

**[A16]** „Schlechter“ heißt (entschieden 10.12., PROJEKTPLAN §6): gleiche Übung (`exKey`), gleiches Gewicht, gleiche Stufe, gleiches Tempo und gleicher Ort, und die Summe der Wdh. bzw. Sekunden liegt mindestens 10 % **und** mindestens 2 Wdh. (bzw. 3 s) unter dem Schnitt der letzten 2 Einheiten, oder gleiche Leistung mit RIR um 2 oder mehr niedriger. Nicht mitgezählt werden Test-, Aufwärm- und leichte Einheiten, die erste Einheit nach dem Pause-Modus sowie Einträge direkt nach einem Stufen-, Gewichts- oder Tempowechsel.

### 6.2 Gespeicherter Zustand (kv `meta.recovery`)

```jsonc
"recovery": {
  "week": "2026-W50",               // in dieser Woche schon gezeigt → nicht noch einmal
  "shownAt": "2026-12-09T07:30:00.000Z",
  "exKeys": ["dips/ring-dips@home", "klimmzug-breit@home"],
  "choice": "lighter",              // "lighter" | "normal" | null (Sheet weggewischt)
  "lighterUntil": "2026-12-13T23:59:59.999"   // Sonntag dieser Woche, lokale Zeit
}
```

- **[A17]** „Diese Woche leichter“ gilt bis Sonntag (Mockup-Annahme 11, offene Frage 3; entschieden 10.12., D3). Das Format trägt auch „7 Tage“: Dann wäre `lighterUntil` = `shownAt` + 7 Tage.
- „Normal weitertrainieren“ speichert nur `choice: "normal"`.

### 6.3 Wirkung

| Stelle | Feld | Wirkung |
|---|---|---|
| Start einer Einheit | `active.light = now < meta.recovery.lighterUntil` | Banner „Leichte Woche“ |
| Tagesziel | `dayTarget({ …, light })` | **[A18]** letztes Mal − 2 Wdh. bzw. − 20 % Haltezeit, nie unter dem unteren Bereichsende. Gewicht und Satzzahl bleiben. RIR-Knopf auf 3 vorbelegt. |
| Abschluss | `session.light = true`, jeder Eintrag `light: true` | – |
| Vorschläge | `evaluate()` | bei `light`: keine Level-ups, keine Gewichts- oder Tempo-Steigerung, kein Downgrade |
| Downgrade-Vergleich | `lastEntry(…, { skipLight: true })` | leichte Einträge zählen nicht als „schlechte Einheit“ |
| Vorbefüllung danach | `lastEntry(…, { skipLight: true })` | nach der leichten Woche geht es vom letzten normalen Eintrag weiter |
| Leistungsabfall | `worseEntries` | ignoriert leichte Einträge |
| Volumen | `weeklyVolume` | zählt normal (RIR ≤ 3 kann knapp verfehlt werden, das ist gewollt) |

**Begründung.** Der Plan will „Sätze normal, RIR 3–4, keine Level-ups“. Damit eine leichte Woche später nicht als Leistungseinbruch gilt und keinen Downgrade auslöst, muss jeder Eintrag die Markierung `light` selbst tragen. Ein Wochen-Flag allein ginge beim Import oder bei einer geänderten Zeitzone verloren.

**Betroffene Dateien.** neu `js/logic/recovery.js` · `js/logic/progression.js` (`dayTarget`, `evaluate` mit `light`) · `js/logic/history.js` (`lastEntry` Option `skipLight`) · `js/session.js` (`startSession`, `finishSession`) · `js/ui/home.js` (Sheet „Erholung prüfen“, Mockup 5) · `js/ui/workout.js` (Banner) · neu `tests/recovery.test.js`.

**Risiken.**
- ⚠️ Fehlalarme sind möglich. Schlechter Schlaf oder Training im Park statt zuhause (anderer `exKey`) spielen hinein. Deshalb zählt nur der Vergleich am selben Ort, und der Hinweis kommt höchstens einmal pro Woche.
- ⚠️ Der Pause-Modus (`ABLAUF.md`) ist noch nicht modelliert. Andockpunkt: `meta.pause = { since, reason }` unterdrückt den Hinweis.

---

## 7. Migration von Version 1.x und Export/Import

### 7.1 Ablauf

Daten-Schema in `meta.schema`. Fehlt es, gilt Schema 1. Neu ist Schema 2.

```
loadAll()
  └─ roh = alle kv-Werte + sessions
  └─ wenn (roh.meta?.schema ?? 1) < 2:
        kv "preMigration" = Kopie von roh (einmalig, bleibt bis zum nächsten erfolgreichen Export)
        neu = migrate(roh)            // rein, js/logic/migrate.js
        db.replaceAll(neu.kv, neu.sessions)   // eine Transaktion
        Hinweis: „Daten auf Version 2 umgestellt. Bitte ein Backup machen.“
```

- `migrate()` ist rein, idempotent (Schema 2 bleibt unverändert) und wird für **Import** und **Start** gleich benutzt.
- Fehlt `preMigration` noch und schlägt die Transaktion fehl, bleibt alles beim Alten. `replaceAll` schreibt alles oder nichts.

### 7.2 Was `migrate()` tut

**a) Stufen-IDs** (feste Tabelle `V1_STAGES` = Stufenreihenfolge des Codes 1.x):

| Leiter | Stufe 1 … n in 1.x → ID |
|---|---|
| hspu | pike, pike-erhoeht, pike-defizit, wand-halten, wand-negativ, wand-teil, wand-voll, wand-defizit, frei |
| muscleup | klimmzug-brust, explosiv-huefte, stangen-dips, negativ, band-schwung, strikt |
| planche | lean, frog, tuck, adv-tuck, straddle |
| lsit | tuck, ein-bein, lsit, hoch, vsit |
| dragonflag | hollow, beinheben, tuck-negativ, negativ, voll |
| pistol | box, gegengewicht, festhalten, frei, rucksack |
| liegestuetz | defizit-rucksack, archer, pseudo-planche (gestrichen 10.12., T7: nur noch für alte Stände; Stufe 1 → Einzelübung, 2 → Einarm-Stufe 1, 3 → Pseudo-Planche-Leiter) |
| dips | stuetz, ring-dips, rucksack *(alt 2 → neu Stufe 3, alt 3 → neu Stufe 4, wie in Abschnitt 5 verlangt)* |
| nordic | negativ-abstuetzen, negativ-voll, teil-hoch, voll |

Umgestellt wird überall: `ladders` (Zahl → ID) · `exState`-Schlüssel (`dips.2@home` → `dips/ring-dips@home`) · `placement[leiter].level` → `stage` · `meta.pending[].fromLevel/toLevel/exKey` · `meta.levelLog[].from/to` · in jeder Einheit `entries[].exKey/baseKey/level` (+ `stage`) und `testSets[].level` · `active.slots[]` (falls offen).

**b) Einheiten:** Jede alte Einheit bekommt `kind: "strength"`, `split: "ou4"`, `day: unit` (`A`…`D`) und `dayType` (A → push, B → beine, C → pull, D → beine). `unit` bleibt stehen. Jeder Eintrag bekommt `sub` und `group` aus dem Katalog. Ist die Übung unbekannt, kommen sie aus `area`/`muscles`, sonst `null`.

**c) Auswahl:** `plan.selection` wird aus dem bisherigen Stand gebaut. Grundlage sind die Übungen, die A–D je Ort tatsächlich benutzt hätten: Vorschlag, überschrieben durch `settings.choices[ort][slotId]`. Sie werden nach Untergruppe einsortiert, doppelte entfernt, höchstens 2. Die Reihenfolge folgt A → D, damit `ou4` möglichst die alten Einheiten ergibt. Überzählige Übungen fallen heraus. Sie bleiben im Verlauf und im Tausch-Menü (⚠️ z. B. Pseudo-Planche in C-A2).

**d) Plan:**

```jsonc
"plan": { "rev": 1, "setupDone": false, "split": "ppl5",
          "week": ["push", "pull", "beine", "push", "pull", "lauf", null],
          "minutes": 60, "focus": "balanced",
          "skills": ["hspu", "planche", "muscleup", "lsit", "pistol", "kompression"],
          "places": ["home", "park", "gym"], "warmup": true, "selection": { … } }
```

**[A19]** `setupDone: false`: Beim ersten Start nach dem Update kommt die Einrichtung einmal, mit allen Werten vorbelegt. „Ober-/Unterkörper (A–D)“ steht dort als Split zur Wahl, falls man erst einmal weitermachen will wie bisher. `places` ohne Gym, wenn `settings.gym.setup === false`.

**e) Rotation:** `meta.cursor = { split: "ou4", pos: Index nach meta.lastUnit, cycle: 0 }`. Wählt man in der Einrichtung `ou4`, geht es nahtlos bei der nächsten Einheit weiter. Bei einem anderen Split beginnt `pos` bei 0. `meta.lastUnit` bleibt zum Nachlesen stehen.

**f) Einstellungen:** `settings.choices` wandert in `plan.selection` und wird danach entfernt. `settings.restBySlot` wird zu `settings.restByExercise`: Schlüssel ist die Übung, die auf dem Platz stand. **[A20]** Haben zwei Plätze mit derselben Übung verschiedene Pausen, gilt die längere. Inventar, Rucksack, Gym bleiben unverändert.

**g) Neu leer:** `custom: {}`, `notes: {}`, `meta.schema: 2`.

### 7.3 Export/Import

Backup-Datei Format 2:

```jsonc
{
  "app": "ritterreise",
  "format": 2,
  "schema": 2,
  "exportedAt": "2026-12-14T19:00:00.000Z",
  "data": {
    "settings": { … }, "plan": { … }, "custom": { … }, "notes": { … },
    "ladders": { "dips": "ring-dips", … }, "exState": { … }, "placement": { … },
    "meta": { "schema": 2, "cursor": { … }, "recovery": { … }, … },
    "active": null,
    "sessions": [ { "kind": "strength", … }, { "kind": "run", … } ]
  }
}
```

Änderungen an `js/logic/misc.js` und `js/store.js`:

| Punkt | Änderung |
|---|---|
| `BACKUP_FORMAT` | 2. `validateBackup` nimmt **1 und 2** an. Format 1 läuft danach durch `migrate()`. |
| Neue Bereiche | `plan`, `custom`, `notes` als Objekt prüfen (fehlen sie, gelten Standardwerte) |
| `ladders` | Format 1: ganze Zahl ≥ 1. Format 2: Stufen-ID, die es in der Leiter gibt. Unbekannte ID → Stufe 1 und Warnung, kein Abbruch. |
| `sessions` | `entries` bleibt Pflicht-Array. `kind: "run"` braucht `run`-Felder als Zahlen ≥ 0 (`distanceM`, `durationSec`). |
| `notes` | Text höchstens 500 Zeichen je Eintrag, sonst gekürzt |
| `exportData` | gibt alle `KV_KEYS` aus, **nicht** `preMigration` |
| `importData` | `normalizePlan()` neben `normalizeSettings()`. Nach dem Import `meta.schema = 2`. |
| Hinweis im Backup-Bildschirm | „Das Backup enthält auch deine Notizen und Läufe.“ |

- Ein Backup im Format 2 lässt sich in der alten App nicht laden („Unbekanntes Backup-Format (2)“). Das ist gewollt, weil Version 1.x die Stufen-IDs nicht versteht.
- `preMigration` wird gelöscht, sobald nach der Migration ein Export geklappt hat (`meta.lastBackupAt` > Migrationszeitpunkt). **[A21]**

**Begründung.** Eine einzige reine Funktion für Start und Import heißt: ein Codepfad, ein Test. Die Kopie `preMigration` erlaubt im Notfall ein Zurück, ohne dass die Daten das Gerät verlassen. iOS kann ohne Antippen keine Datei speichern, deshalb nur der Hinweis „bitte Backup machen“.

**Betroffene Dateien.** neu `js/logic/migrate.js` · `js/store.js` (`KV_KEYS`, `loadAll`, `exportData`, `importData`, `normalizePlan`) · `js/logic/misc.js` (`BACKUP_FORMAT`, `validateBackup`) · `js/db.js` unverändert (`replaceAll` reicht) · `js/ui/settings.js` (Hinweistexte) · `sw.js` und `js/version.js` (`VERSION` 2.0.0, neue Dateien in `FILES`) · `tests/app-files.test.js` (neue Dateien) · neu `tests/migrate.test.js` mit einer Vorlage `tests/fixtures/backup-v1.json`. Sie enthält nur ausgedachte Werte, keine echten Trainingsdaten.

**Risiken.**
- ⚠️ **Größtes Risiko des Umbaus.** Ein Fehler in `migrate()` verändert den echten Verlauf. Gegenmittel: `preMigration`, Test mit Vorlage, Test „migrate(migrate(x)) = migrate(x)“, Test „Anzahl Einheiten und Sätze vorher = nachher“.
- ⚠️ Eine laufende Einheit während des Updates: Der Service Worker aktiviert die neue Version erst beim Neuladen. `active` wird mit umgestellt. Weil `ou4` die alten Platz-IDs behält, lässt sie sich zu Ende führen.
- ⚠️ Zwei offene Tabs: `onblocked` greift schon heute. Die Migration läuft innerhalb von `loadAll` nur einmal, weil `meta.schema` danach 2 ist.
- ⚠️ Die Echtdaten nie in Tests oder ins Repo kopieren. Vorlagen nur mit erfundenen Zahlen.

---

## 8. Andockpunkte für das Spiel (nur vorgesehen)

| Andockpunkt | Wo | Was später passiert |
|---|---|---|
| `onSessionSaved(session)` | Ende von `finishSession` und Lauf speichern | ruft später `game.applySession()` auf. Bis dahin leer. |
| `GROUPS[x].klasse` | `js/catalog.js` | Übungs-XP an die Klasse der Muskelgruppe (Arme → Bogenschütze, Rumpf → Mönch; seit 04.12. sechs Klassen, Konsistenz N6) |
| `entry.goal` (**neu ab jetzt speichern**) | Eintrag in `sessions` | Tagesziel zum Zeitpunkt des Trainings. Daraus die Qualitäts-XP (verfehlt × 0,5 … Rekord × 1,5). Heute steht es nur in `active`. |
| `entry.sub`, `entry.group`, `entry.muscles` | Eintrag | XP-Profil bei Übungen für mehrere Gruppen |
| `sets` vs. `testSets`/`warmupSets` | Eintrag | XP nur aus `sets` |
| `session.light` | Einheit | XP-Berechnung entscheidet selbst (Plan sagt nichts) |
| `kind: "run"` | Einheit | Paladin-XP und Mana für eine Spezialattacke, zählt als Beintag |
| `plan.week` | kv `plan` | geplante Tage → „verpasst“, Nachholen am nächsten Tag, Wachfeuer „4 von 6“ |
| `ladders` (Stufen-ID) + `meta.levelLog` | kv | gebrochene Siegel bei 25/50/75/100 % eines Asts |
| Gym-Rekorde | aus `sessions` berechnet | persönliche Rekorde je Klasse. Kein eigener Speicher nötig. |
| kv `game` (später) | eigener Schlüssel | Spielstand getrennt vom Training. Aus `sessions` jederzeit neu berechenbar. |

Grundsatz: **XP werden nie in `sessions` geschrieben.** Der Verlauf bleibt die einzige Quelle. Das Spiel liest nur und hat einen eigenen Schlüssel. So kann „Spiel aus“ nichts am Training ändern (`ABLAUF.md` 0).

---

## 9. Annahmen im Überblick

**Übernommen am 10.12.** (Trainingsplan D9): Alle Annahmen A1–A19 gelten als gesetzt. Die Bau-Session prüft sie beim Bauen und meldet Abweichungen.

| Nr. | Annahme | Teil |
|---|---|---|
| A1 | Rumpf geteilt in „vorn“ und „seitlich“ | 1 |
| A2 | Pistol ist ein Skill (Skill-Platz am Beintag), Nordic und Dragon Flag sind Übungs-Leitern | 1 |
| A3 | Kompression bleibt Einzelübung auf einem Skill-Platz | 1 |
| A4 | Eigene Übungen: keine Geräte-Prüfung, keine Leiter, löschbar nur ohne Auswahl | 1 |
| A5 | Leere Untergruppe erlaubt, nur Warnung | 1 |
| A6 | 2 Übungen bei 1 Termin pro Woche → wochenweise abwechselnd | 1 |
| A7 | Untergruppe zweimal am Tag, aber nur 1 Übung → zweiter Platz entfällt, + 1 Satz | 1 |
| A8 | Plätze und Satzzahlen der neuen Tag-Typen sind ein Vorschlag | 2 |
| A9 | „Heute“ folgt der Rotation, Wochentage nur fürs Spiel und Hinweise | 2 |
| A10 | Reihenfolge beim Kürzen nach Zeitbudget | 2 |
| A11 | Wirkung des Schwerpunkts auf die Satzzahl | 2 |
| A12 | Kein automatischer Aufwärmsatz bei offenem Einstufungstest | 3 |
| A13 | Geplanter Lauf ist eine Wochenaufgabe und verfällt am Sonntag | 4 |
| A14 | Notiz ortsunabhängig | 5 |
| A15 | Notiz wird nicht in die Einheit kopiert | 5 |
| A16 | Definition „schlechter“ (≥ 10 % und ≥ 2 Wdh. unter dem Schnitt der letzten 2 Einheiten oder RIR 2 tiefer; gleicher Ort, Gewicht, Stufe, Tempo; entschieden 10.12.) | 6 |
| A17 | „Diese Woche leichter“ bis Sonntag | 6 |
| A18 | Tagesziel in der leichten Woche: − 2 Wdh. bzw. − 20 % | 6 |
| A19 | Nach dem Update einmal die Einrichtung, vorbelegt | 7 |
| A20 | Pause je Übung: bei Konflikt die längere | 7 |
| A21 | `preMigration` bleibt bis zum ersten Export danach | 7 |

Offen bleiben die Mockup-Fragen 2–5 (Aufwärmsätze eintragen, „leichter“ bis Sonntag oder 7 Tage, Intervall-Runden einzeln, Ort des Knopfs „zusätzlicher Lauf“). Das Datenmodell trägt jede der Antworten ohne Formatänderung.

## 10. Vorschlag für die Bau-Reihenfolge

1. Katalog mit Stufen-IDs + `migrate()` + Backup Format 2 (eine Session, viele Tests). Danach läuft die App mit `ou4` wie vorher.
2. `plan`, Rotation, `buildUnit`, Zeitbudget, Einrichtung und „Plan anpassen“.
3. Aufwärmen, Läufe, ⓘ und Notizen, Leistungsabfall.
