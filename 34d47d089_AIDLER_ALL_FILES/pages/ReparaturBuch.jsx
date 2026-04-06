import { useState } from "react";

const mockDevices = [
  { id: 1, name: "BMW 3er (FG-RL 420)", type: "🚗 Fahrzeug", lastService: "12. Feb 2026", nextService: "12. Aug 2026", repairs: 4, status: "✅ OK" },
  { id: 2, name: "Waschmaschine Miele W1", type: "🏠 Haushaltsgerät", lastService: "05. Jan 2026", nextService: "05. Jan 2027", repairs: 2, status: "⚠️ Fällig" },
  { id: 3, name: "MacBook Pro 14\" (2023)", type: "💻 Gerät", lastService: "–", nextService: "–", repairs: 0, status: "✅ Neu" },
];

const mockHistory = [
  { date: "12. Feb 2026", type: "Inspektion", cost: "€ 420", note: "Ölwechsel, Luftfilter, Bremsflüssigkeit", mechanic: "Autohaus Nordwest" },
  { date: "03. Sep 2025", type: "Reparatur", cost: "€ 1.240", note: "Vorderachse komplett erneuert", mechanic: "KFZ Schmidt" },
  { date: "15. Apr 2025", type: "TÜV", cost: "€ 89", note: "Hauptuntersuchung bestanden — keine Mängel", mechanic: "TÜV Nord Flensburg" },
];

export default function ReparaturBuch() {
  const [tab, setTab] = useState("geraete");
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#f97316" }}>🔧 ReparaturBuch</span>
          <span style={{ fontSize: 11, background: "#1e293b", color: "#94a3b8", padding: "2px 8px", borderRadius: 20 }}>by AiDLER</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["geraete", "history", "landing"].map(t => (
            <button key={t} onClick={() => { setTab(t); setSelected(null); }} style={{ padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab === t ? "#f97316" : "#1e293b", color: tab === t ? "#fff" : "#94a3b8" }}>
              {t === "geraete" ? "Meine Geräte" : t === "history" ? "Reparaturhistorie" : "Über uns"}
            </button>
          ))}
        </div>
      </nav>

      {tab === "landing" && (
        <div style={{ textAlign: "center", padding: "80px 24px" }}>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 20px" }}>
            Nie wieder fragen:<br /><span style={{ color: "#f97316" }}>"Wann war das letzte Mal?"</span>
          </h1>
          <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 500, margin: "0 auto 40px", lineHeight: 1.6 }}>
            ReparaturBuch ist das digitale Wartungslogbuch für Autos, Maschinen, Hausgeräte — mit Erinnerungen und kompletter Historie.
          </p>
          <button onClick={() => setTab("geraete")} style={{ background: "#f97316", color: "#fff", border: "none", padding: "14px 36px", borderRadius: 10, fontSize: 16, fontWeight: 800, cursor: "pointer" }}>
            Meine Geräte →
          </button>
        </div>
      )}

      {tab === "geraete" && (
        <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>Meine Geräte & Fahrzeuge</h2>
            <button style={{ background: "#f97316", color: "#fff", border: "none", padding: "8px 18px", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}>+ Gerät hinzufügen</button>
          </div>
          <div style={{ background: "#451a03", borderRadius: 10, padding: "12px 18px", marginBottom: 20, border: "1px solid #ea580c" }}>
            ⚠️ <strong>Wartung fällig:</strong> Waschmaschine Miele W1 — letzter Service vor 3 Monaten
          </div>
          {mockDevices.map((d, i) => (
            <div key={i} onClick={() => setSelected(selected === i ? null : i)} style={{ background: "#1e293b", borderRadius: 12, padding: 20, border: `1px solid ${selected === i ? "#f97316" : "#334155"}`, marginBottom: 14, cursor: "pointer" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{d.type} {d.name}</div>
                  <div style={{ color: "#94a3b8", fontSize: 13 }}>Letzter Service: {d.lastService}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 14 }}>{d.status}</div>
                  <div style={{ color: "#94a3b8", fontSize: 12 }}>Nächster: {d.nextService}</div>
                </div>
              </div>
              {selected === i && (
                <div style={{ marginTop: 16, borderTop: "1px solid #334155", paddingTop: 16 }}>
                  <div style={{ display: "flex", gap: 20 }}>
                    <div style={{ textAlign: "center" }}><div style={{ fontSize: 22, fontWeight: 800, color: "#f97316" }}>{d.repairs}</div><div style={{ fontSize: 12, color: "#94a3b8" }}>Einträge</div></div>
                    <div style={{ flex: 1 }}>
                      <button onClick={e => { e.stopPropagation(); setTab("history"); }} style={{ background: "#f97316", color: "#fff", border: "none", padding: "8px 18px", borderRadius: 8, fontWeight: 700, cursor: "pointer", fontSize: 13 }}>📋 Verlauf anzeigen</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "history" && (
        <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>📋 Reparaturhistorie — BMW 3er</h2>
          <p style={{ color: "#94a3b8", marginBottom: 24 }}>FG-RL 420 · Gesamtkosten: <strong style={{ color: "#f97316" }}>€ 1.749</strong></p>
          {mockHistory.map((h, i) => (
            <div key={i} style={{ background: "#1e293b", borderRadius: 12, padding: 20, border: "1px solid #334155", marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontWeight: 700 }}>{h.type}</div>
                <div style={{ fontWeight: 800, color: "#f97316" }}>{h.cost}</div>
              </div>
              <div style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 6 }}>{h.note}</div>
              <div style={{ color: "#94a3b8", fontSize: 12 }}>{h.mechanic} · {h.date}</div>
            </div>
          ))}
          <button style={{ background: "#f97316", color: "#fff", border: "none", padding: "10px 22px", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}>+ Neuen Eintrag hinzufügen</button>
        </div>
      )}
    </div>
  );
}
