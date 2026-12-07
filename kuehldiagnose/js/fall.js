// Falldaten: Auftrag 2026-11-0583, Kennfeldthermostat (BW4, LF 5).
// Alle Werte an einer Stelle, damit Protokoll, Spiel und Master zusammenpassen.
// Sollwerte nach Arbeitsheft S. 32 und FKB S. 236 (Teillast bis ca. 106 °C, Volllast ca. 95 °C).
window.FALL = {
  titel: "Kühlsystem-Diagnose · Auftrag 2026-11-0583",

  auftrag: {
    werkstatt: "Kfz-Werkstatt Lechtal GmbH",
    nr: "2026-11-0583",
    annahme: "Mo, 30.11.2026",
    fahrzeug: "VW Passat Variant 2.0 TSI",
    ez: "06/2017",
    km: "118 640 km",
    beanstandung: "„Auf langen Autobahnfahrten kommt immer wieder die Meldung ‚Motor heiß – bitte Geschwindigkeit reduzieren‘. In der Stadt passiert das nie.“"
  },

  historie: [
    ["06/2019", "31 200 km", "Inspektion, Ölwechsel"],
    ["07/2021", "62 900 km", "Inspektion, Bremsbeläge vorn"],
    ["06/2023", "88 450 km", "Inspektion, Zündkerzen"],
    ["03/2026", "109 870 km", "Fahrzeugaufbereitung innen/außen inkl. Motorwäsche (Hochdruck)"],
    ["09/2026", "115 200 km", "Inspektion, Ölwechsel"]
  ],

  // Vorprüfung: führen die Paare selbst durch (antippen → Befund → bewerten)
  // wahl: Antwortmöglichkeiten wie im Protokoll; ok = Index der richtigen
  vorpruefung: [
    { id: "fahrt", icon: "🚗", name: "Eure Probefahrt (Autobahn, 12 min)", befund: "Ihr fahrt mit dem Kundenfahrzeug 12 min Autobahn unter Volllast. Dann erscheint im Kombiinstrument „Motor heiß – bitte Geschwindigkeit reduzieren“. Ihr habt den Fehler reproduziert.", frage: "Beanstandung bestätigt?", wahl: ["ja", "nein"], ok: 0, rueck: "Bei eurer Probefahrt tritt der Fehler genau wie vom Kunden beschrieben auf – Beanstandung bestätigt." },
    { id: "stand", icon: "💧", name: "Kühlmittelstand / Frostschutz", befund: "Stand an MAX. Refraktometer: Frostschutz bis −30 °C.", wahl: ["i. O.", "n. i. O."], ok: 0, rueck: "Stand MAX und Frostschutz −30 °C sind genau richtig." },
    { id: "dicht", icon: "🔧", name: "Dichtheit (Druckprüfung)", befund: "Prüfdruck 1,5 bar – nach 2 min kein Druckabfall, keine Leckstelle.", wahl: ["i. O.", "n. i. O."], ok: 0, rueck: "Der Druck wurde gehalten – das System ist dicht." },
    { id: "kuehler", icon: "🌡️", name: "Kühler (Sichtprüfung, Wärmebild)", befund: "Lamellen sauber. Wärmebild bei warmem Motor: oben am Eintritt am wärmsten (ca. 100 °C), nach unten zum Austritt gleichmäßig kühler (ca. 85 °C). Keine kalten Zonen.", wahl: ["i. O.", "n. i. O."], ok: 0, rueck: "Ein gleichmäßiges Temperaturgefälle vom Eintritt zum Austritt ist richtig – so gibt der Kühler Wärme ab. Kalte Zonen (verstopfte Rohre) gibt es nicht." },
    { id: "luefter", icon: "🌀", name: "Kühlerlüfter (Funktion)", befund: "Stellglieddiagnose Lüfter: läuft in Stufe 1 und Stufe 2.", wahl: ["i. O.", "n. i. O."], ok: 0, rueck: "Der Lüfter läuft in beiden Stufen – er funktioniert." },
    { id: "fsp", icon: "💻", name: "Fehlerspeicher Motorsteuergerät", befund: "Diagnosetester: 0 Fehler gespeichert.", wahl: ["Eintrag", "kein Eintrag"], ok: 1, rueck: "0 Fehler gespeichert heißt: kein Eintrag." }
  ],

  // Werkstattwissen Kennfeldthermostat (nach FKB S. 235–236, AH S. 32; Werte „ca.“)
  wissen: [
    ["Aufbau", "Im Dehnstoffelement (Wachs) des Thermostats sitzt eine elektrische <b>Heizwendel</b>. Sie wird vom <b>Motorsteuergerät</b> über einen Stecker angesteuert."],
    ["Ohne Strom", "Der Thermostat arbeitet wie ein normaler Thermostat: Er öffnet erst bei hoher Kühlmitteltemperatur, <b>ca. 106 °C</b>."],
    ["Teillast (Leerlauf, Stadt)", "Heizung aus, <b>Tastverhältnis 0 %</b>. Der Motor läuft heiß (ca. 106 °C): weniger Reibung, weniger Verbrauch."],
    ["Volllast (Autobahn)", "Das Steuergerät bestromt die Heizwendel (<b>Tastverhältnis bis ca. 90 %</b>). Der Dehnstoff wird zusätzlich erwärmt – der Thermostat öffnet schon bei <b>ca. 95 °C</b>. Mehr Kühlung: bessere Füllung, weniger Klopfen."],
    ["Kennfeld", "Welche Solltemperatur gilt, berechnet das Steuergerät aus einem Kennfeld (vor allem Last und Drehzahl). Der Messwertblock zeigt sie als <b>Soll</b>."],
    ["Tastverhältnis", "Anteil der Zeit, in der Strom fließt: 0 % = aus, 90 % = fast dauernd an."]
  ],

  // Prüfschritt 1: Messwertblock der Probefahrt
  messwertblock: [
    { id: "leerlauf", name: "Leerlauf (Ampel)", n: 780, last: 14, v: 0, tv: 0, soll: 106, ist: 104, ka: 58, luefter: "aus", meldung: false },
    { id: "stadt", name: "Stadt, 50 km/h", n: 1650, last: 24, v: 50, tv: 0, soll: 106, ist: 105, ka: 71, luefter: "aus", meldung: false },
    { id: "volllast", name: "Autobahn, 180 km/h (Volllast)", n: 5200, last: 86, v: 180, tv: 90, soll: 95, ist: 104, ka: 61, luefter: "aus (Fahrtwind)", meldung: false },
    { id: "zehn", name: "Autobahn, nach 10 min Volllast", n: 5300, last: 88, v: 180, tv: 90, soll: 95, ist: 117, ka: 98, luefter: "aus (Fahrtwind)", meldung: true }
  ],

  // Prüfschritt 2: Stellglieddiagnose (Motor betriebswarm, 100 % angesteuert)
  stellglied: {
    start: { motor: 101, kuehler: 63 },
    nach3min: { motor: 101, kuehler: 64 },
    referenz: "Intaktes Fahrzeug: Der Thermostat öffnet bestromt schon ab ca. 95 °C – der Kühlerausgang wird innerhalb von 1 min deutlich wärmer (ca. 85–90 °C).",
    oeffnetBei: 106,
    sollBestromt: 95
  },

  // Prüfschritt 3: elektrische Prüfung
  elektrik: [
    { id: "r", name: "Widerstand Heizwendel", wie: "Stecker abgezogen, Multimeter (Ω) an Pin 1 und Pin 2 am Thermostat", wert: "15,2", einheit: "Ω", soll: "13 … 16 Ω (Reparaturleitfaden)", io: true },
    { id: "u1", name: "Spannung vor dem Stecker", wie: "Stecker gesteckt, Stellglied 100 % angesteuert, Messspitze an Pin 1 der Leitungsseite gegen Masse", wert: "13,8", einheit: "V", soll: "Bordnetzspannung 13,5 … 14,5 V", io: true },
    { id: "u2", name: "Spannung an der Heizwendel", wie: "Stecker gesteckt, Stellglied 100 % angesteuert, Messspitze an Pin 1 am Thermostat (hinter dem Stecker) gegen Masse", wert: "7,9", einheit: "V", soll: "fast Bordnetzspannung (höchstens 0,5 V weniger)", io: false }
  ],
  spannungsfall: { wert: 5.9, min: 5.7, max: 6.1, soll: "höchstens 0,5 V" },
  sichtpruefung: "Am Stecker des Kennfeldthermostats: grünlich-weißer Belag an Pin 1, Kontakt angelaufen, Feuchtigkeitsspuren unter der Dichtung.",

  // Fragen je Schritt. ok = richtige Option(en); bei mehreren Antworten mehrfach: true
  fragen: {
    p1: [
      { text: "Wann bestromt das Motorsteuergerät die Heizung im Kennfeldthermostat?",
        optionen: ["Immer, sobald der Motor läuft", "Bei Volllast – damit der Thermostat früher öffnet", "Im Leerlauf – damit der Motor schneller warm wird", "Nur wenn ein Fehler erkannt wird"],
        ok: [1],
        rueck: { 0: "Schaut auf das Tastverhältnis: Im Leerlauf und in der Stadt steht dort 0 %.", 2: "Im Leerlauf steht das Tastverhältnis bei 0 %.", 3: "Es gibt keinen Fehlerspeichereintrag – trotzdem wird bei Volllast angesteuert." } },
      { text: "In welchen Betriebszuständen passen Soll und Ist NICHT zusammen? (mehrere möglich)",
        mehrfach: true,
        optionen: ["Leerlauf (Ampel)", "Stadt, 50 km/h", "Autobahn, 180 km/h (Volllast)", "Autobahn, nach 10 min Volllast"],
        ok: [2, 3],
        rueck: { allgemein: "Vergleicht in jedem Zustand die Solltemperatur mit der Isttemperatur. Ein paar Grad unter dem Soll sind normal, deutlich darüber nicht." } }
    ],
    p2: [
      { text: "Wie reagiert der Thermostat auf die Ansteuerung?",
        optionen: ["Er öffnet sofort – alles in Ordnung", "Er öffnet zu spät: erst bei ca. 106 °C statt bei ca. 95 °C", "Er öffnet überhaupt nie"],
        ok: [1],
        rueck: { 0: "Der Kühlerausgang bleibt in den 3 min fast gleich kalt – der Weg zum Kühler ist noch zu.", 2: "Lasst den Motor weiter belasten: Irgendwann wird der Kühlerausgang doch warm. Bei welcher Temperatur?" } },
      { text: "Was schließt ihr daraus?",
        optionen: ["Der Dehnstoff ist defekt – der Thermostat klemmt", "Die Heizung im Thermostat wirkt nicht richtig – er öffnet wie ein Thermostat ohne Heizung", "Das Steuergerät steuert die Heizung gar nicht an", "Der Kühler ist verstopft"],
        ok: [1],
        rueck: { 0: "Er öffnet ja – bei ca. 106 °C. Der Dehnstoff funktioniert also.", 2: "Der Messwertblock zeigt bei Volllast 90 % Ansteuerung – das Steuergerät tut seinen Teil.", 3: "Der Kühler war in der Vorprüfung in Ordnung – und wird warm, sobald der Thermostat öffnet." } }
    ],
    p3: [
      { text: "Wo liegt die Fehlerquelle?",
        optionen: ["Heizwendel im Thermostat defekt", "Steckverbindung am Thermostat (Übergangswiderstand)", "Motorsteuergerät defekt", "Leitung ist unterbrochen"],
        ok: [1],
        rueck: { 0: "Der Widerstand der Heizwendel liegt im Sollbereich.", 2: "Vor dem Stecker kommen 13,8 V an – das Steuergerät liefert also.", 3: "Bei einer Unterbrechung käme gar keine Spannung an – und das Steuergerät würde einen Fehler speichern." } }
    ],
    arbeiten: [
      { text: "Welche Arbeiten sind nötig? (mehrere möglich)",
        mehrfach: true,
        optionen: ["Kennfeldthermostat ersetzen", "Steckverbindung instand setzen / Reparaturleitung", "Kühler ersetzen", "Stellglieddiagnose wiederholen", "Kühlmittelpumpe ersetzen", "Probefahrt mit Messwertblock"],
        ok: [1, 3, 5],
        rueck: { 0: "Die Heizwendel hat 15,2 Ω – sie ist in Ordnung. Tauscht nur, was nachweislich defekt ist.", 2: "Der Kühler war in der Vorprüfung in Ordnung und wird warm, sobald der Thermostat öffnet.", 4: "Die Pumpe fördert – sonst würde der Kühler auch nach dem Öffnen nicht warm.",
          fehlt: "Die Reparatur stimmt – aber es fehlt noch etwas: Nach jeder Reparatur wird kontrolliert, ob der Fehler wirklich weg ist. Wählt die zwei Kontrollen." } }
    ]
  },

  tipps: {
    start: ["Lest die Fahrzeughistorie genau – jeder Eintrag kann wichtig sein.", "Was wurde in der Vorprüfung schon geprüft und war in Ordnung? Das scheidet aus.", "Welches Bauteil regelt, wann der große Kühlkreislauf geöffnet wird?"],
    p1: ["FKB S. 236: Lest die Absätze „Eco-Modus“ und „Volllast-Modus“.", "Vergleicht das Tastverhältnis in der Stadt und auf der Autobahn. Wann ist es 0 %?", "Beispiel aus einem anderen Bereich: Ein Thermostat in der Heizung zu Hause regelt auf einen Sollwert. Ist es im Raum deutlich wärmer als eingestellt, stimmt etwas nicht."],
    p2: ["FKB S. 236, Bild 1: Was erwärmt die Heizwendel – und was passiert dann?", "Bei welcher Temperatur öffnet der Thermostat ohne Heizung? (AH S. 32 / FKB S. 236)", "Vergleicht mit dem Referenzwert des intakten Fahrzeugs: Wann sollte der Kühlerausgang warm werden?"],
    p3: ["Messt nacheinander alle drei Werte und vergleicht jeweils mit dem Soll.", "Spannungsfall = Spannung vor dem Stecker − Spannung an der Heizwendel.", "Wo zwischen Steuergerät und Heizwendel geht die Spannung verloren? Genau dort sitzt der Fehler."],
    wis: ["Beanstandung = was der Kunde bemerkt hat (und ob ihr es bestätigt habt).", "Ursache = was defekt ist UND warum es zum Fehler führt. Nennt einen Messwert.", "Abhilfe = was repariert wurde und wie ihr kontrolliert habt."]
  },

  missionen: [
    { nr: 1, titel: "Das Steuergerät schweigt", text: "Warum hat das Motorsteuergerät keinen Fehler gespeichert, obwohl die Heizwendel kaum heizt?",
      optionen: ["Weil die Heizwendel nicht überwacht wird", "Weil noch Strom fließt – das Steuergerät erkennt nur Unterbrechung und Kurzschluss, keinen erhöhten Übergangswiderstand", "Weil der Fehlerspeicher bei der Inspektion gelöscht wurde"],
      ok: [1], begruendung: true },
    { nr: 2, titel: "Wie viel Heizleistung fehlt?", text: "Heizwendel R = 15 Ω. Erst schätzen, dann rechnen (P = U² / R): Wie viel Prozent der Heizleistung fehlen bei 7,9 V statt 13,8 V?",
      zahl: { min: 60, max: 72, loesung: "P bei 13,8 V ≈ 12,7 W, bei 7,9 V ≈ 4,2 W → es fehlen rund 67 %." } },
    { nr: 3, titel: "Heizung voll auf", text: "Die Fahrerin dreht im Winter die Heizung ganz auf. Welche Kühlmitteltemperatur stellt das Steuergerät dann eher ein – und warum?",
      optionen: ["Höher als 106 °C, damit es im Innenraum wärmer wird", "Etwa 95 °C (Heizung bestromt) – damit die Temperatur am Heizungswärmetauscher gleichmäßig bleibt", "Das ist dem Steuergerät egal"],
      ok: [1] }
  ],

  fehlerkette: [
    "Motorwäsche mit Hochdruck (03/2026)",
    "Wasser im Stecker – Kontakte korrodiert",
    "Übergangswiderstand: 5,9 V fallen am Stecker ab",
    "Heizwendel bekommt nur 7,9 V – heizt zu schwach",
    "Thermostat öffnet erst bei ca. 106 °C statt ca. 95 °C",
    "Motor heiß bei Volllast – kein Fehlerspeichereintrag"
  ],

  musterbefund: {
    beanstandung: "Warnmeldung „Motor heiß“ bei längerer Volllast (Autobahn); bei Probefahrt bestätigt. Fehlerspeicher ohne Eintrag.",
    ursache: "Steckverbindung am Kennfeldthermostat korrodiert (Feuchtigkeit nach Motorwäsche). Spannungsfall am Stecker 5,9 V, Heizwendel erhält nur 7,9 V. Thermostat öffnet bei Volllast erst bei ca. 106 °C statt ca. 95 °C.",
    abhilfe: "Steckverbindung instand gesetzt (Reparaturleitung). Stellglieddiagnose und Probefahrt mit Messwertblock: Soll- und Isttemperatur bei Volllast stimmen überein."
  }
};
