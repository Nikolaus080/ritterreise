# Ritterreise – Hinweise für Claude

- Calisthenics-/Hypertrophie-PWA für das iPhone. **Alles Fachliche steht in `PROJEKTPLAN.md` (Übersicht) und `plan/` (Details).** Vor dem Bauen die Übersicht und nur die passende Datei in `plan/` lesen, nicht alle. Änderungen dort zuerst eintragen. „`PROJEKTPLAN.md` Abschnitt N“ meint den Abschnitt N laut Tabelle in der Übersicht.
- **Neue Session? Zuerst `START-HIER.md` lesen** (Übersicht, Arbeitsbereiche, Links), dann die passende Datei in `uebergaben/` und den obersten Stand in `plan/verlauf.md` (Abschnitt 13).
- Ordner: `Desktop\Ritterreise` (seit 10.12., vorher `Documents\Ritterreise`). GitHub: öffentliches Repo `Nikolaus080/ritterreise`.
- **Am Ende jeder Session committen und pushen.** Ältere Startaufträge mit „Committe nichts“ sind überholt (das galt nur, solange mehrere Sessions parallel am Plan schrieben).
- Mockups für das iPhone als normale HTML-Seite bauen, nicht als Design-Canvas (öffnet sich auf dem iPhone nicht).
- Immer auf Deutsch antworten. Der Nutzer trainiert zuhause und im Calisthenics-Park.
- **Entscheidungen immer zum Anklicken** (Wunsch 04.12.): jede Frage an den Nutzer mit dem Auswahl-Werkzeug (AskUserQuestion) stellen, 2–4 Optionen, Empfehlung zuerst mit „(Empfohlen)“, kurze Begründung je Option. Nicht als Fließtext-Frage. Bei vielen Fragen bis zu 4 pro Runde bündeln.
- **Datenschutz ist Pflicht:**
  - Keine persönlichen Daten ins Repo (es ist öffentlich, die App läuft über GitHub Pages).
  - Keine externen Anfragen (CSP `default-src 'self'`). Einzige Ausnahme: Turnier-Server der PvP-Beta (`plan/turnier.md`), nur Heerbanner, nur bei eingeschaltetem Turnier.
  - Trainingsdaten nur lokal (IndexedDB).
  - Commits nur mit der noreply-Adresse aus `.git/config`, nie mit einer echten E-Mail.
- Technik: Vanilla-JS ohne Build-Schritt, Progressions-Logik als reine Funktionen mit `node --test`. Befehle und Festlegungen: `plan/technik.md`. GitHub führt die Tests bei jedem Pull Request aus.
- Eine Phase pro Session. Vorrang hat die Klausurvorbereitung: gebaut wird nur nach dem Lernen.
