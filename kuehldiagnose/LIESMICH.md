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

## Nach einem Update
GitHub Pages und Safari speichern die Dateien bis zu ca. 10 min zwischen. Nach dem Hochladen deshalb kurz warten und neu laden (oder privaten Tab nutzen). Die Skripte werden mit `?v=…` geladen (aktuell v=11) – bei Änderungen an `js/` die Nummer in `paar.html`, `master.html` und `qr.html` hochzählen.


## Ansichten des Masters (ab v6)
- **Tafel** (`master.html?s=CODE`, Beamer oder Smartboard): Inhalte der Paare erscheinen als verdeckte Karten 🔒 – **antippen = aufdecken**, nochmal „verdecken“. Je Reiter „Alle aufdecken / Alle verdecken“. Fehlerkette: Glied antippen oder Knopf „Warum?“. Klassenbefund: „✎ Klassenbefund schreiben“ oder „Erwartungshorizont einblenden“.
- **Steuerzentrale** (`…&ansicht=steuer`, roter QR-Code bzw. Knopf „Steuerzentrale öffnen“): sieht alle Texte schon vorher (gestrichelt = noch verdeckt) und deckt per Knopf an der Tafel auf. Für Lehrkraft-iPad oder zweiten Bildschirm – nicht am Beamer zeigen.
- **Paare** (`paar.html`).
- Tafel und Steuerzentrale bleiben synchron (Versionszähler, kein Uhrzeitvergleich mehr). Ein neu geöffnetes Gerät holt sich den aktuellen Stand automatisch.
- **Lösung vorstellen** (ab v7): Ein Paar meldet sich → Hebebühne antippen → nur dessen Lösung (Verdacht, WIS-Eintrag, Missionen) erscheint an der Tafel. In der Steuerzentrale stehen darunter alle Lösungen als Vorschau zum Aussuchen.
- **Wiedereinstieg** (ab v8): Gleiches Gerät und gleicher Browser → das Spiel öffnet automatisch die eigene Bühne. Tab im privaten Modus geschlossen oder Gerät gewechselt → auf die eigene (graue) Bühne tippen → „Ja, das ist unsere – weiterarbeiten“. Das Spiel liest die bereits gesendeten Meldungen (Verdacht, Fortschritt, WIS, Missionen) und springt zum nächsten offenen Schritt; im Master bleibt das Paar unter derselben Nummer.
- **Simulation erklären** (ab v9, `stellglied_erklaert.html`, Knopf in der Master-Leiste): Stellglieddiagnose in 5 Schritten für den Beamer – Messstellen, Soll (intakter Thermostat), Ist, Motor weiter belastet, Folgerung. Je Schritt „▶ abspielen“ (Schema mit Strömung + Diagramm wachsen mit), Pfeiltasten/Leertaste bzw. Presenter. **Schritte 1–2 verraten nichts** (während der Arbeitsphase nutzbar), Schritte 3–5 lösen auf.

## Daten bleiben erhalten (ab v11)
- Der **Master speichert alle Paardaten dauerhaft auf seinem Gerät** (Browser-Speicher, pro Sitzungscode). Auch Tage später: Master mit demselben Code öffnen → alles ist wieder da (Verdacht, WIS, Missionen, Fortschritt).
- **„Frühere Sitzungen …“** (Auswahlliste in der Leiste): alle Sitzungen dieses Geräts mit Datum und Paarzahl – antippen öffnet sie.
- **„💾 Sitzung sichern“** lädt eine Datei (JSON) herunter – für Archiv, Evaluation oder Schulrechner, die beim Abmelden alles löschen. **„📂 laden“** liest sie wieder ein (auch auf einem anderen Rechner) und verteilt sie an Steuerzentrale und Paare.
- Steuerzentrale und Paar-Geräte holen sich die Daten beim Öffnen vom Master (der Server ntfy.sh hält Nachrichten nur ca. 12 h). Belegte Bühnen und der Wiedereinstieg funktionieren deshalb auch noch in der nächsten Stunde – solange der Master offen ist.
- Wichtig: Schulrechner mit Profil-Löschung beim Abmelden → am Stundenende immer „💾 Sitzung sichern“.
