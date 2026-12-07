// Einstellungen für die Kühlsystem-Diagnose (Kennfeldthermostat).
// Gleiches Prinzip wie beim digitalen Fehlerbaum.
window.KD_EINSTELLUNGEN = {
  // "ntfy"  = über ntfy.sh (mehrere Geräte, braucht Internet)
  // "lokal" = nur in diesem Browser (mehrere Tabs, zum Ausprobieren ohne Internet)
  // Kann pro Aufruf mit ?verbindung=lokal überschrieben werden.
  verbindung: "ntfy",
  ntfyServer: "https://ntfy.sh",
  kanalVorsilbe: "kfz-kuehldiagnose-"
};
