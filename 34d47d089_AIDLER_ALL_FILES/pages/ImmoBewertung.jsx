import { useState } from "react";

const features = [
  { icon: "📸", title: "Foto-basierter Zustandsbericht", desc: "Fotos hochladen → KI erkennt Schäden, Zustand, Renovierungsbedarf automatisch." },
  { icon: "📊", title: "Marktwert-Schätzung", desc: "Adresse + Kenndaten → sofortige Marktwertindikation mit Vergleichsobjekten." },
  { icon: "📄", title: "Professioneller PDF-Report", desc: "Vollständiger Immobilienbericht in Makler-Qualität — in 3 Minuten." },
  { icon: "🗺️", title: "Lage-Analyse", desc: "Infrastruktur, Schulen, ÖPNV, Lärmkarte — KI bewertet die Mikrolage." },
  { icon: "🔧", title: "Renovierungskosten-Kalkulator", desc: "Welche Maßnahmen welche Kosten? KI schätzt Aufwand für Modernisierungen." },
  { icon: "📬", title: "Kunden-Exposé Generator", desc: "Aus Ihren Daten wird automatisch ein ansprechendes Exposé generiert." },
];

const mockReport = {
  address: "Musterstraße 12, Flensburg",
  type: "Eigentumswohnung · 3 Zimmer · 78 qm",
  year: "1987",
  condition: "🟡 Gepflegt mit Modernisierungsbedarf",
  marketValue: "€ 195.000 – 215.000",
  sqmPrice: "€ 2.500 – 2.757 / qm",
  issues: [
    { area: "Badezimmer", level: "⚠️ Mittel", detail: "Fliesen veraltet, Armatur zeigt Kalkspuren — Modernisierung empfohlen" },
    { area: "Fenster", level: "⚠️ Mittel", detail: "Einfachverglasung — Wärmeverlust, Lärmschutz unzureichend" },
    { area: "Elektroinstallation", level: "🔴 Prüfen", detail: "Sicherungskasten älter als 30 Jahre — Elektriker empfohlen" },
    { area: "Grundriss", level: "✅ Gut", detail: "Funktionaler Grundriss, ausreichend Tageslicht" },
  ],
  renovCost: "€ 18.000 – 26.000",
};

export default function ImmoBewertung() {
  const [tab, setTab] = useState("landing");
  const [showReport, setShowReport] = useState(false);
  const [loading, setLoading] = useState(false);

  const generate = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setShowReport(true); }, 2000);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#84cc16" }}>🏠 ImmoBewertung</span>
          <span style={{ fontSize: 11, background: "#1e293b", color: "#94a3b8", padding: "2px 8px", borderRadius: 20 }}>by AiDLER</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["landing", "demo", "report"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab === t ? "#84cc16" : "#1e293b", color: tab === t ? "#000" : "#94a3b8" }}>
              {t === "landing" ? "Start" : t === "demo" ? "Bewertung starten" : "Beispiel-Report"}
            </button>
          ))}
        </div>
      </nav>

      {tab === "landing" && (
        <div>
          <div style={{ textAlign: "center", padding: "80px 24px 60px" }}>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 20px" }}>
              Immobilien bewerten —<br /><span style={{ color: "#84cc16" }}>wie ein Profi, in Minuten</span>
            </h1>
            <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 500, margin: "0 auto 40px", lineHeight: 1.6 }}>
              ImmoBewertung analysiert Fotos, Lage und Kenndaten — und erstellt einen professionellen Bewertungsbericht automatisch.
            </p>
            <button onClick={() => setTab("demo")} style={{ background: "#84cc16", color: "#000", border: "none", padding: "14px 36px", borderRadius: 10, fontSize: 16, fontWeight: 800, cursor: "pointer" }}>Bewertung starten →</button>
          </div>
          <div style={{ padding: "0 24px 80px", maxWidth: 1100, margin: "0 auto" }}>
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
        </div>
      )}

      {tab === "demo" && (
        <div style={{ maxWidth: 640, margin: "60px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 24 }}>🏠 Neue Immobilienbewertung</h2>
          {[["Adresse", "Musterstraße 12, 24937 Flensburg"], ["Typ", "Eigentumswohnung"], ["Wohnfläche", "78 qm"], ["Baujahr", "1987"], ["Zustand", "Gepflegt"]].map(([l, v]) => (
            <div key={l} style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 4 }}>{l}</label>
              <input defaultValue={v} style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#f1f5f9", fontSize: 14, boxSizing: "border-box" }} />
            </div>
          ))}
          <div style={{ background: "#1e293b", border: "2px dashed #334155", borderRadius: 10, padding: "28px", textAlign: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>📸</div>
            <div style={{ color: "#94a3b8", fontSize: 14 }}>Fotos hier ablegen oder klicken zum Hochladen</div>
          </div>
          <button onClick={generate} disabled={loading} style={{ width: "100%", background: loading ? "#334155" : "#84cc16", color: loading ? "#fff" : "#000", border: "none", padding: 12, borderRadius: 10, fontSize: 15, fontWeight: 800, cursor: "pointer" }}>
            {loading ? "⏳ Analysiere Immobilie..." : "🏠 Bewertung erstellen"}
          </button>
          {showReport && (
            <div style={{ marginTop: 16, background: "#052e16", border: "1px solid #84cc16", borderRadius: 10, padding: 16, textAlign: "center" }}>
              <div style={{ color: "#86efac", fontWeight: 700 }}>✅ Bewertung erstellt!</div>
              <button onClick={() => setTab("report")} style={{ marginTop: 8, background: "#84cc16", color: "#000", border: "none", padding: "8px 20px", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}>Report ansehen →</button>
            </div>
          )}
        </div>
      )}

      {tab === "report" && (
        <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 24px" }}>
          <div style={{ background: "#1e293b", borderRadius: 16, padding: 32, border: "1px solid #334155" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 20 }}>{mockReport.address}</div>
                <div style={{ color: "#94a3b8", fontSize: 14 }}>{mockReport.type} · Baujahr {mockReport.year}</div>
              </div>
              <div style={{ background: "#1a2e05", border: "1px solid #84cc16", padding: "6px 14px", borderRadius: 8, fontSize: 13, color: "#84cc16", fontWeight: 700 }}>AiDLER Report</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 28 }}>
              {[["Marktwert", mockReport.marketValue, "#84cc16"], ["€/qm", mockReport.sqmPrice, "#22d3ee"], ["Renovierung", mockReport.renovCost, "#f59e0b"]].map(([l, v, c]) => (
                <div key={l} style={{ background: "#0f172a", borderRadius: 10, padding: 16, textAlign: "center" }}>
                  <div style={{ color: c, fontWeight: 800, fontSize: 15 }}>{v}</div>
                  <div style={{ color: "#94a3b8", fontSize: 12 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 8, fontWeight: 700 }}>Zustand: {mockReport.condition}</div>
            <h3 style={{ fontWeight: 700, marginBottom: 14 }}>🔍 Befunde nach Bereich</h3>
            {mockReport.issues.map((issue, i) => (
              <div key={i} style={{ background: "#0f172a", borderRadius: 8, padding: "12px 16px", marginBottom: 10 }}>
                <div style={{ display: "flex", gap: 10, marginBottom: 4 }}>
                  <span style={{ fontWeight: 700 }}>{issue.area}</span>
                  <span style={{ fontSize: 13 }}>{issue.level}</span>
                </div>
                <div style={{ color: "#94a3b8", fontSize: 13 }}>{issue.detail}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
