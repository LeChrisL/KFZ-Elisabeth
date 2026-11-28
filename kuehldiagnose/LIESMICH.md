# Kühlsystem-Diagnose (Kennfeldthermostat) – BW4, LF 5

Digitale, simulierte Diagnose für Partnerarbeit. Die Paare arbeiten am iPad und füllen parallel das **Diagnoseprotokoll** (Papier) aus. Verdacht, Fortschritt, WIS-Eintrag und Missionen gehen an den **Master** (Beamer / iPad der Lehrkraft).

## Ins Repo
Den Ordner `kuehldiagnose/` neben `fehlerbaum/` in das Repo `LeChrisL/KFZ-Elisabeth` legen.
Adresse danach: `https://lechrisl.github.io/KFZ-Elisabeth/kuehldiagnose/`

## Vor der Stunde (ca. 5 min)
1. Laptop/Beamer: `master.html` öffnen → es entsteht ein neuer Sitzungscode.
2. „QR-Codes“ → ein Code für alle Paare (Tafel oder je Tisch) und ein roter Code für die Lehrkraft (iPad).
3. iPad: roten Code scannen, oben „Lehrkraft-Ansicht“ einschalten (gilt nur auf diesem Gerät). Am Beamer bleibt sie aus.
4. Prüfen: beide Geräte „● verbunden“.

## Ablauf
| Phase | Master-Reiter |
|---|---|
| Einstieg: WIS-Auszug, Kundenbeanstandung, Historie (Befunde der Vorprüfung bleiben verdeckt, am Lehrkraft-iPad aufdeckbar) | **Auftrag** |
| ZFG: Paare senden ihren Verdacht | **Verdacht** (am iPad „Verdachte am Beamer zeigen“) |
| Prüfschritt 1 gemeinsam vormachen, dann Paare selbstständig | **Fortschritt** |
| Sicherung: 2–3 WIS-Einträge freigeben, Klassenbefund formulieren | **WIS-Einträge** |
| Fehlerkette von rechts nach links aufdecken („Warum?“) | **Fehlerkette** |
| Reflexion: Verdacht vorher/nachher, Fehlerspeicher (Mission 1), knifflige Stellen | **Reflexion** |

Am Ende „Bild speichern“ (PNG für Mebis).

## Paaransicht
Anmeldung über eine freie **Hebebühne 1–16** (keine Namen). Bereits gewählte Bühnen sind grau und gesperrt, so gibt es keine doppelten Kennungen. Im Master erscheinen die Paare als „Bühne n“. Schritte: Auftrag → Probefahrt und Vorprüfung selbst durchführen (antippen, Befund bewerten) → Verdacht → Werkstattwissen Kennfeldthermostat (Pflicht vor dem Messwertblock, danach jederzeit aufklappbar) → Prüfschritt 1 Messwertblock → 2 Stellglieddiagnose → 3 Elektrische Prüfung (Multimeter mit Messspitzen im Schaltbild) → Erforderliche Arbeiten → WIS-Eintrag → Missionen. Nach jedem Schritt: „Haben wir ins Protokoll eingetragen“ abhaken. Hilfe in drei Stufen (wird im Master gezählt). Der Stand bleibt beim Neuladen erhalten.

## Probelauf zu Hause
`master.html?verbindung=lokal` öffnen, über „QR-Codes“ den Paar-Link im zweiten Tab desselben Browsers öffnen. „Testdaten“ legt fünf Beispielpaare an.

## Inhalte ändern
Alle Werte, Fragen, Tipps, Missionen, Fehlerkette und Erwartungshorizont stehen in `js/fall.js`.

## Fallback
Schul-WLAN vorher testen (ntfy.sh, github.io), notfalls Hotspot. Bei Ausfall: Diagnoseprotokoll mit ausgedruckten Messwerten (Messwertblock, Stellglied, Messprotokoll) bearbeiten, Sicherung an der Tafel.

## Datenschutz
Übertragen werden nur Sitzungscode, Bühnennummer und Texte der Paare, keine Namen. Nachrichten liegen ca. 12 h bei ntfy.sh.
