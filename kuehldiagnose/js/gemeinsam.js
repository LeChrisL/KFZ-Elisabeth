// Gemeinsame Hilfsfunktionen für Paaransicht, Master und QR-Seite.
(function () {
  "use strict";
  const P = new URLSearchParams(location.search);
  window.kd = {
    param(name, standard) { const w = P.get(name); return w === null ? standard : w; },
    neuerCode() {
      const z = "abcdefghjkmnpqrstuvwxyz23456789";
      const a = new Uint32Array(6); crypto.getRandomValues(a);
      return Array.from(a, x => z[x % z.length]).join("");
    },
    instanzId() { return Math.random().toString(36).slice(2, 10); },
    esc(t) {
      return String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    },
    speichern(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    laden(k, std) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : std; } catch (e) { return std; } },
    // Schritte in fester Reihenfolge (für Fortschritt im Master)
    SCHRITTE: [
      { id: "verdacht", kurz: "Verdacht" },
      { id: "p1", kurz: "Prüfschritt 1" },
      { id: "p2", kurz: "Prüfschritt 2" },
      { id: "p3", kurz: "Prüfschritt 3" },
      { id: "arbeiten", kurz: "Arbeiten" },
      { id: "wis", kurz: "WIS-Eintrag" }
    ]
  };
})();
