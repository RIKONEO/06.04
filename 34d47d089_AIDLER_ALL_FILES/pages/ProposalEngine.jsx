import { useState } from "react";

const templates = [
  { id: 1, name: "Website-Entwicklung", icon: "🌐", fields: ["Projektumfang", "Technologie", "Laufzeit"] },
  { id: 2, name: "Marketing & SEO", icon: "📈", fields: ["Ziele", "Kanäle", "Monatliches Budget"] },
  { id: 3, name: "Beratung & Coaching", icon: "🎯", fields: ["Thema", "Stunden/Monat", "Laufzeit"] },
  { id: 4, name: "Softwareentwicklung", icon: "💻", fields: ["Feature-Liste", "Team-Größe", "Meilensteine"] },
];

const mockProposal = {
  client: "Müller GmbH",
  project: "Unternehmenswebsite Redesign",
  scope: ["Analyse & Konzept (10 Std.)", "UI/UX Design (20 Std.)", "Frontend-Entwicklung (40 Std.)", "CMS-Integration (15 Std.)", "Testing & Launch (8 Std.)", "3 Monate Support"],
  price: "€ 8.750",
  timeline: "6 Wochen",
  validity: "30 Tage",
};

export default function ProposalEngine() {
  const [tab, setTab] = useState("generator");
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [done, setDone] = useState(false);

  const generate = () => {
    setGenerating(true);
    setTimeout(() => { setGenerating(false); setDone(true); }, 2200);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#e879f9" }}>📝 ProposalEngine</span>
          <span style={{ fontSize: 11, background: "#1e293b", color: "#94a3b8", padding: "2px 8px", borderRadius: 20 }}>by AiDLER</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["generator", "preview", "vorlagen"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab === t ? "#e879f9" : "#1e293b", color: tab === t ? "#fff" : "#94a3b8" }}>
              {t === "generator" ? "Generator" : t === "preview" ? "Angebot-Preview" : "Vorlagen"}
            </button>
          ))}
        </div>
      </nav>

      {tab === "generator" && (
        <div style={{ maxWidth: 720, margin: "50px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>📝 Angebot erstellen</h2>
          <p style={{ color: "#94a3b8", marginBottom: 28 }}>Professionelles Angebot in 3 Schritten — mit KI-Unterstützung</p>

          <div style={{ display: "flex", gap: 8, marginBottom: 32 }}>
            {[1, 2, 3].map(n => (
              <div key={n} style={{ flex: 1, height: 4, borderRadius: 4, background: step >= n ? "#e879f9" : "#1e293b" }} />
            ))}
          </div>

          {step === 1 && (
            <div>
              <h3 style={{ marginBottom: 16 }}>1. Vorlage wählen</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {templates.map(t => (
                  <div key={t.id} onClick={() => setSelected(t.id)} style={{ background: "#1e293b", borderRadius: 12, padding: 20, border: `2px solid ${selected === t.id ? "#e879f9" : "#334155"}`, cursor: "pointer" }}>
                    <div style={{ fontSize: 24, marginBottom: 8 }}>{t.icon}</div>
                    <div style={{ fontWeight: 700 }}>{t.name}</div>
                  </div>
                ))}
              </div>
              <button onClick={() => selected && setStep(2)} style={{ marginTop: 20, width: "100%", background: selected ? "#e879f9" : "#334155", color: "#fff", border: "none", padding: 12, borderRadius: 10, fontWeight: 700, cursor: "pointer" }}>Weiter →</button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 style={{ marginBottom: 16 }}>2. Kundendaten eingeben</h3>
              {[["Kundenname / Firma", "Müller GmbH"], ["Ansprechpartner", "Hans Müller"], ["Projektname", "Website Redesign 2026"], ["Ihr Name", "Rikardo Adler"]].map(([l, v]) => (
                <div key={l} style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 4 }}>{l}</label>
                  <input defaultValue={v} style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#f1f5f9", fontSize: 14, boxSizing: "border-box" }} />
                </div>
              ))}
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setStep(1)} style={{ flex: 1, background: "#1e293b", color: "#94a3b8", border: "none", padding: 12, borderRadius: 10, cursor: "pointer" }}>← Zurück</button>
                <button onClick={() => setStep(3)} style={{ flex: 2, background: "#e879f9", color: "#fff", border: "none", padding: 12, borderRadius: 10, fontWeight: 700, cursor: "pointer" }}>Weiter →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 style={{ marginBottom: 16 }}>3. Umfang & Preis</h3>
              {[["Gesamtpreis", "€ 8.750"], ["Laufzeit", "6 Wochen"], ["Zahlungsbedingungen", "50% Anzahlung, 50% bei Lieferung"]].map(([l, v]) => (
                <div key={l} style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 4 }}>{l}</label>
                  <input defaultValue={v} style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#f1f5f9", fontSize: 14, boxSizing: "border-box" }} />
                </div>
              ))}
              <button onClick={generate} disabled={generating} style={{ width: "100%", background: generating ? "#334155" : "#e879f9", color: "#fff", border: "none", padding: 12, borderRadius: 10, fontWeight: 800, cursor: "pointer", marginTop: 8 }}>
                {generating ? "⏳ Generiere Angebot..." : "✨ Angebot generieren"}
              </button>
              {done && (
                <div style={{ marginTop: 14, background: "#2e1065", border: "1px solid #e879f9", borderRadius: 10, padding: 16, textAlign: "center" }}>
                  <div style={{ color: "#f0abfc", fontWeight: 700 }}>✅ Angebot erstellt!</div>
                  <button onClick={() => setTab("preview")} style={{ marginTop: 8, background: "#e879f9", color: "#fff", border: "none", padding: "8px 20px", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}>Preview ansehen →</button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {tab === "preview" && (
        <div style={{ maxWidth: 700, margin: "40px auto", padding: "0 24px" }}>
          <div style={{ background: "#1e293b", borderRadius: 16, padding: 36, border: "1px solid #334155" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24, alignItems: "flex-start" }}>
              <div>
                <div style={{ fontWeight: 900, fontSize: 22, color: "#e879f9" }}>AiDLER</div>
                <div style={{ color: "#94a3b8", fontSize: 13 }}>Rikardo Adler · Flensburg</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 700 }}>ANGEBOT</div>
                <div style={{ color: "#94a3b8", fontSize: 13 }}>Gültig bis: {mockProposal.validity}</div>
              </div>
            </div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{mockProposal.client}</div>
              <div style={{ color: "#94a3b8" }}>{mockProposal.project}</div>
            </div>
            <h3 style={{ fontWeight: 700, marginBottom: 12 }}>Leistungsumfang</h3>
            {mockProposal.scope.map(s => <div key={s} style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 6 }}>✓ {s}</div>)}
            <div style={{ marginTop: 24, padding: 20, background: "#0f172a", borderRadius: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><div style={{ color: "#94a3b8", fontSize: 13 }}>Laufzeit: {mockProposal.timeline}</div></div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: "#94a3b8", fontSize: 13 }}>Gesamtpreis</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: "#e879f9" }}>{mockProposal.price}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "vorlagen" && (
        <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 24 }}>📋 Angebot-Vorlagen</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
            {[...templates, { id: 5, name: "Event & Catering", icon: "🎪", fields: [] }, { id: 6, name: "Reinigung & Haushalt", icon: "🧹", fields: [] }].map(t => (
              <div key={t.id} onClick={() => { setSelected(t.id); setStep(1); setTab("generator"); }} style={{ background: "#1e293b", borderRadius: 12, padding: 22, border: "1px solid #334155", cursor: "pointer", textAlign: "center" }}>
                <div style={{ fontSize: 30, marginBottom: 10 }}>{t.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
