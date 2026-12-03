# Ritterreise – Hinweise für Claude

- Calisthenics-/Hypertrophie-PWA für das iPhone. **Alles Fachliche steht in `PROJEKTPLAN.md`.** Vor dem Bauen lesen, Änderungen dort zuerst eintragen.
- **Neue Session? Zuerst `PROJEKTPLAN.md` Abschnitt 13 lesen** (Stand der Planung, Mockup-Link, offene Punkte, nächste Schritte).
- Immer auf Deutsch antworten. Der Nutzer trainiert zuhause und im Calisthenics-Park.
- **Datenschutz ist Pflicht:**
  - Keine persönlichen Daten ins Repo (öffentlich auf GitHub Pages).
  - Keine externen Anfragen (CSP `default-src 'self'`).
  - Trainingsdaten nur lokal (IndexedDB).
  - Commits nur mit der noreply-Adresse aus `.git/config`, nie mit einer echten E-Mail.
- Technik: Vanilla-JS ohne Build-Schritt, Progressions-Logik als reine Funktionen mit `node --test`. Befehle und Festlegungen: `PROJEKTPLAN.md` Abschnitt 12.
- Eine Phase pro Session. Vorrang hat die Klausurvorbereitung: gebaut wird nur nach dem Lernen.
