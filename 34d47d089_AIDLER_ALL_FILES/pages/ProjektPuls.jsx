import { useState } from "react";

const mockProjects = [
  { name: "Website Redesign — Müller GmbH", status: "🟢 Aktiv", progress: 68, deadline: "12. Apr", budget: "4.200€", spent: "2.856€", tasks: 12, done: 8, client: "Müller GmbH" },
  { name: "Logo & Brand Identity", status: "🟡 Review", progress: 90, deadline: "08. Apr", budget: "1.800€", spent: "1.620€", tasks: 6, done: 5, client: "StartupXY" },
  { name: "SEO Kampagne Q2", status: "🔵 Geplant", progress: 15, deadline: "30. Apr", budget: "3.000€", spent: "450€", tasks: 18, done: 3, client: "Handel Nord" },
];

const features = [
  { icon: "📌", title: "Projekt-Board", desc: "Aufgaben als Kanban oder Timeline — kein Slack-Chaos, alles an einem Ort." },
  { icon: "⏱️", title: "Zeiterfassung", desc: "Timer pro Aufgabe starten — automatisch in Rechnung übernehmen." },
  { icon: "💸", title: "Budget-Tracking", desc: "Sehen Sie sofort, ob ein Projekt profitabel ist — in Echtzeit." },
  { icon: "📬", title: "Kunden-Portal", desc: "Kunden sehen Fortschritt, geben Feedback, laden Dateien hoch — ohne E-Mail." },
  { icon: "🤖", title: "KI-Statusbericht", desc: "KI schreibt den Wochenbericht an den Kunden automatisch." },
  { icon: "🔔", title: "Deadline-Alerts", desc: "Verpassen Sie keine Frist — Erinnerungen per E-Mail oder WhatsApp." },
];

export default function ProjektPuls() {
  const [tab, setTab] = useState("dashboard");
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#06b6d4" }}>📡 ProjektPuls</span>
          <span style={{ fontSize: 11, background: "#1e293b", color: "#94a3b8", padding: "2px 8px", borderRadius: 20 }}>by AiDLER</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["dashboard", "landing", "features"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab === t ? "#06b6d4" : "#1e293b", color: tab === t ? "#000" : "#94a3b8" }}>
              {t === "dashboard" ? "Dashboard" : t === "landing" ? "Start" : "Features"}
            </button>
          ))}
        </div>
      </nav>

      {tab === "landing" && (
        <div style={{ textAlign: "center", padding: "80px 24px 60px" }}>
          <div style={{ display: "inline-block", background: "#0e7490", border: "1px solid #06b6d4", padding: "6px 16px", borderRadius: 20, fontSize: 12, color: "#67e8f9", marginBottom: 24, fontWeight: 600 }}>
            Für Freelancer & Agenturen
          </div>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 20px" }}>
            Projekte liefern —<br /><span style={{ color: "#06b6d4" }}>ohne den Overhead</span>
          </h1>
          <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.6 }}>
            ProjektPuls ist das Projektmanagement-Tool, das mitdenkt. Zeit, Budget, Kunden — alles in einer Ansicht.
          </p>
          <button onClick={() => setTab("dashboard")} style={{ background: "#06b6d4", color: "#000", border: "none", padding: "14px 36px", borderRadius: 10, fontSize: 16, fontWeight: 800, cursor: "pointer" }}>
            Dashboard ansehen →
          </button>
        </div>
      )}

      {tab === "features" && (
        <div style={{ padding: "60px 24px", maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", fontSize: 28, fontWeight: 800, marginBottom: 40 }}>Alles was Sie brauchen</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {features.map((f, i) => (
              <div key={i} style={{ background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #334155" }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{f.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>{f.title}</div>
                <div style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "dashboard" && (
        <div style={{ padding: "32px", maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>Meine Projekte</h2>
            <button style={{ background: "#06b6d4", color: "#000", border: "none", padding: "8px 20px", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}>+ Neues Projekt</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginBottom: 32 }}>
            {[["3", "Aktive Projekte", "#06b6d4"], ["€ 9.000", "Gesamtbudget", "#10b981"], ["€ 4.926", "Ausgegeben", "#f59e0b"], ["16 / 36", "Aufgaben erledigt", "#6366f1"]].map(([v, l, c]) => (
              <div key={l} style={{ background: "#1e293b", borderRadius: 12, padding: 20, border: "1px solid #334155" }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: c }}>{v}</div>
                <div style={{ color: "#94a3b8", fontSize: 13, marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
          {mockProjects.map((p, i) => (
            <div key={i} onClick={() => setSelected(selected === i ? null : i)} style={{ background: "#1e293b", borderRadius: 12, padding: 20, border: `1px solid ${selected === i ? "#06b6d4" : "#334155"}`, marginBottom: 14, cursor: "pointer" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{p.name}</div>
                  <div style={{ color: "#94a3b8", fontSize: 13 }}>{p.client} · Deadline: {p.deadline}</div>
                </div>
                <span style={{ fontSize: 13 }}>{p.status}</span>
              </div>
              <div style={{ background: "#0f172a", borderRadius: 99, height: 8, marginBottom: 10 }}>
                <div style={{ background: "#06b6d4", width: `${p.progress}%`, height: 8, borderRadius: 99 }} />
              </div>
              <div style={{ display: "flex", gap: 24 }}>
                <span style={{ fontSize: 13, color: "#94a3b8" }}>Aufgaben: <b style={{ color: "#f8fafc" }}>{p.done}/{p.tasks}</b></span>
                <span style={{ fontSize: 13, color: "#94a3b8" }}>Budget: <b style={{ color: "#10b981" }}>{p.spent}</b> / {p.budget}</span>
                <span style={{ fontSize: 13, color: "#94a3b8" }}>Fortschritt: <b style={{ color: "#06b6d4" }}>{p.progress}%</b></span>
              </div>
              {selected === i && (
                <div style={{ marginTop: 16, padding: "14px", background: "#0f172a", borderRadius: 8, border: "1px solid #0e7490" }}>
                  <div style={{ color: "#67e8f9", fontWeight: 700, marginBottom: 8 }}>🤖 KI-Statusbericht</div>
                  <p style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                    "Sehr geehrte/r {p.client}-Team, diese Woche haben wir {p.done} von {p.tasks} Aufgaben abgeschlossen ({p.progress}% Gesamtfortschritt). Das Projekt liegt im Zeitplan. Nächste Lieferung bis {p.deadline}."
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
