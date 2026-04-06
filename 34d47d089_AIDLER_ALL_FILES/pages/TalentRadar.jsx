import { useState } from "react";

const features = [
  { icon: "🤖", title: "KI-Bewerbungsranking", desc: "Laden Sie CVs hoch — KI bewertet und rankt Bewerber nach Ihren Kriterien automatisch." },
  { icon: "📋", title: "Interview-Fragen Generator", desc: "Für jeden Kandidaten personalisierte Interviewfragen basierend auf seinem Lebenslauf." },
  { icon: "🎯", title: "Job-Match Score", desc: "Jeder Bewerber erhält einen Match-Score (0–100%) zur ausgeschriebenen Stelle." },
  { icon: "📊", title: "Kandidaten-Dashboard", desc: "Alle Bewerber in einer Übersicht — filtern, vergleichen, Notizen hinzufügen." },
  { icon: "📬", title: "Automatische Absagen", desc: "Höfliche, personalisierte Absage-E-Mails per Klick generieren." },
  { icon: "🔗", title: "ATS-Integration", desc: "Export zu gängigen HR-Systemen — oder direkt per CSV." },
];

const plans = [
  { name: "STARTER", price: "49", features: ["3 offene Stellen gleichzeitig", "50 CVs/Monat", "Basis-Ranking"], accent: false },
  { name: "GROWTH", price: "99", features: ["10 Stellen", "200 CVs/Monat", "Interview-Fragen", "E-Mail Vorlagen"], accent: true },
  { name: "ENTERPRISE", price: "249", features: ["Unbegrenzt", "ATS-Integration", "Team-Accounts", "API"], accent: false },
];

const mockCandidates = [
  { name: "Sarah M.", score: 92, match: "🟢 Top Match", skills: ["React", "Node.js", "5 Jahre Erfahrung"], note: "Sehr gute technische Basis, Führungserfahrung vorhanden." },
  { name: "Thomas K.", score: 74, match: "🟡 Guter Kandidat", skills: ["Vue.js", "PHP", "3 Jahre Erfahrung"], note: "Solide, aber kein React. Einarbeitungszeit einplanen." },
  { name: "Lisa B.", score: 58, match: "🟠 Bedingt geeignet", skills: ["HTML/CSS", "1 Jahr Erfahrung"], note: "Junior-Level. Für Seniorposition nicht empfohlen." },
];

export default function TalentRadar() {
  const [tab, setTab] = useState("landing");
  const [scanning, setScanning] = useState(false);
  const [results, setResults] = useState(null);

  const runDemo = () => {
    setScanning(true);
    setResults(null);
    setTimeout(() => { setScanning(false); setResults(mockCandidates); }, 2200);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#10b981" }}>🎯 TalentRadar</span>
          <span style={{ fontSize: 11, background: "#1e293b", color: "#94a3b8", padding: "2px 8px", borderRadius: 20 }}>by AiDLER</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["landing", "demo", "pricing"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab === t ? "#10b981" : "#1e293b", color: tab === t ? "#fff" : "#94a3b8" }}>
              {t === "landing" ? "Start" : t === "demo" ? "Demo" : "Preise"}
            </button>
          ))}
        </div>
      </nav>

      {tab === "landing" && (
        <div>
          <div style={{ textAlign: "center", padding: "80px 24px 60px" }}>
            <div style={{ display: "inline-block", background: "#052e16", border: "1px solid #10b981", padding: "6px 16px", borderRadius: 20, fontSize: 12, color: "#10b981", marginBottom: 24, fontWeight: 600 }}>
              🚀 KI-Recruiting für den Mittelstand
            </div>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 20px" }}>
              Den besten Kandidaten finden —<br /><span style={{ color: "#10b981" }}>in Minuten, nicht Wochen</span>
            </h1>
            <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 540, margin: "0 auto 40px", lineHeight: 1.6 }}>
              TalentRadar liest, bewertet und rankt Bewerbungen automatisch. Sie sehen nur die Top-Kandidaten.
            </p>
            <button onClick={() => setTab("demo")} style={{ background: "#10b981", color: "#fff", border: "none", padding: "14px 36px", borderRadius: 10, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
              Demo ansehen →
            </button>
          </div>
          <div style={{ padding: "0 24px 80px", maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
              {features.map((f, i) => (
                <div key={i} style={{ background: "#111827", borderRadius: 12, padding: 24, border: "1px solid #1f2937" }}>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{f.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>{f.title}</div>
                  <div style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.6 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "demo" && (
        <div style={{ maxWidth: 760, margin: "60px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>🎯 Kandidaten-Screening Demo</h2>
          <p style={{ color: "#94a3b8", marginBottom: 32 }}>Simulieren Sie das Screening für eine Stelle: "Senior Frontend Developer"</p>
          {!results && (
            <div style={{ background: "#111827", borderRadius: 12, padding: 28, border: "1px dashed #334155", textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📂</div>
              <p style={{ color: "#94a3b8", marginBottom: 20 }}>3 Bewerbungen bereit für Analyse<br /><span style={{ fontSize: 13 }}>Sarah M., Thomas K., Lisa B.</span></p>
              <button onClick={runDemo} disabled={scanning} style={{ background: "#10b981", color: "#fff", border: "none", padding: "12px 32px", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
                {scanning ? "⏳ Scanne Bewerbungen..." : "🤖 KI-Screening starten"}
              </button>
            </div>
          )}
          {results && (
            <div>
              <div style={{ marginBottom: 12, color: "#10b981", fontWeight: 700 }}>✅ Screening abgeschlossen — {results.length} Kandidaten bewertet</div>
              {results.map((c, i) => (
                <div key={i} style={{ background: "#111827", borderRadius: 12, padding: 20, border: "1px solid #1f2937", marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <div style={{ fontWeight: 800, fontSize: 16 }}>#{i + 1} {c.name}</div>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <span style={{ fontSize: 13 }}>{c.match}</span>
                      <span style={{ background: "#10b981", color: "#fff", padding: "4px 12px", borderRadius: 20, fontWeight: 800, fontSize: 14 }}>{c.score}%</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                    {c.skills.map(s => <span key={s} style={{ background: "#1e3a2f", color: "#6ee7b7", padding: "3px 10px", borderRadius: 20, fontSize: 12 }}>{s}</span>)}
                  </div>
                  <p style={{ color: "#94a3b8", fontSize: 13, margin: 0 }}>💬 {c.note}</p>
                </div>
              ))}
              <button onClick={() => { setResults(null); setScanning(false); }} style={{ marginTop: 8, background: "#1e293b", color: "#94a3b8", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>
                ← Zurücksetzen
              </button>
            </div>
          )}
        </div>
      )}

      {tab === "pricing" && (
        <div style={{ maxWidth: 860, margin: "60px auto", padding: "0 24px" }}>
          <h2 style={{ textAlign: "center", fontSize: 32, fontWeight: 800, marginBottom: 48 }}>Transparente Preise</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {plans.map(p => (
              <div key={p.name} style={{ background: p.accent ? "#052e16" : "#111827", borderRadius: 16, padding: 28, border: p.accent ? "2px solid #10b981" : "1px solid #1f2937", position: "relative" }}>
                {p.accent && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "#10b981", color: "#fff", padding: "4px 14px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>EMPFOHLEN</div>}
                <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 8 }}>{p.name}</div>
                <div style={{ fontSize: 40, fontWeight: 900, color: "#10b981" }}>{p.price}€<span style={{ fontSize: 15, color: "#94a3b8", fontWeight: 400 }}>/Mo</span></div>
                <ul style={{ listStyle: "none", padding: 0, margin: "20px 0", lineHeight: 2 }}>
                  {p.features.map(f => <li key={f} style={{ fontSize: 14, color: "#d1fae5" }}>✓ {f}</li>)}
                </ul>
                <button style={{ width: "100%", background: p.accent ? "#10b981" : "#1f2937", color: "#fff", border: "none", padding: 12, borderRadius: 10, fontWeight: 700, cursor: "pointer" }}>Starten</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
