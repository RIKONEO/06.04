import { useNavigate } from "react-router-dom";

export default function Landing() {
  const nav = useNavigate();
  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#0f172a", minHeight: "100vh", color: "#fff" }}>
      {/* NAV */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 40px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🛡️</div>
          <span style={{ fontWeight: 700, fontSize: 20 }}>ComplianceBot</span>
        </div>
        <button onClick={() => nav("/check")} style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 8, padding: "10px 22px", fontWeight: 600, cursor: "pointer", fontSize: 15 }}>
          Jetzt prüfen →
        </button>
      </nav>

      {/* HERO */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "80px 24px 40px", textAlign: "center" }}>
        <div style={{ display: "inline-block", background: "#1e1b4b", color: "#a5b4fc", borderRadius: 100, padding: "6px 18px", fontSize: 13, fontWeight: 600, marginBottom: 24 }}>
          DSGVO · Arbeitsschutz · Datenschutz
        </div>
        <h1 style={{ fontSize: "clamp(36px,6vw,60px)", fontWeight: 800, lineHeight: 1.1, margin: "0 0 24px" }}>
          Ist Ihr Betrieb<br />
          <span style={{ background: "linear-gradient(90deg,#6366f1,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            rechtskonform?
          </span>
        </h1>
        <p style={{ fontSize: 20, color: "#94a3b8", maxWidth: 600, margin: "0 auto 40px" }}>
          ComplianceBot prüft Ihr Unternehmen in 3 Minuten auf DSGVO, Arbeitsschutz und Datenschutzpflichten — und generiert fehlende Dokumente automatisch.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => nav("/check")} style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 12, padding: "16px 36px", fontWeight: 700, fontSize: 17, cursor: "pointer" }}>
            Kostenlos prüfen →
          </button>
          <button style={{ background: "transparent", color: "#a5b4fc", border: "1px solid #334155", borderRadius: 12, padding: "16px 36px", fontWeight: 600, fontSize: 17, cursor: "pointer" }}>
            Demo ansehen
          </button>
        </div>
      </div>

      {/* STATS */}
      <div style={{ display: "flex", justifyContent: "center", gap: 48, padding: "40px 24px", flexWrap: "wrap" }}>
        {[["€8.000+","durchschnittliches Bußgeld bei DSGVO-Verstößen"],["73%","der KMU haben mindestens 1 Compliance-Lücke"],["3 Min.","vollständiger Check Ihres Unternehmens"]].map(([v,l]) => (
          <div key={v} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 36, fontWeight: 800, color: "#818cf8" }}>{v}</div>
            <div style={{ fontSize: 14, color: "#64748b", maxWidth: 160 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* FEATURES */}
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "40px 24px 80px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 24 }}>
        {[
          ["🔍","DSGVO-Check","Verarbeitung personenbezogener Daten, Einwilligungen, Datenschutzerklärung — alles geprüft."],
          ["⚠️","Arbeitsschutz","Gefährdungsbeurteilung, Betriebsanweisungen, Aushangpflichten — automatisch bewertet."],
          ["📄","Dokumente generieren","Fehlende Dokumente werden sofort als druckfertige PDFs erstellt."],
          ["🔔","Fristen-Erinnerungen","Nächste Prüftermine, Unterweisungspflichten — Sie werden rechtzeitig erinnert."],
        ].map(([icon,title,desc]) => (
          <div key={title} style={{ background: "#1e293b", borderRadius: 16, padding: 28, border: "1px solid #334155" }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>{icon}</div>
            <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{title}</div>
            <div style={{ color: "#94a3b8", fontSize: 15, lineHeight: 1.6 }}>{desc}</div>
          </div>
        ))}
      </div>

      {/* PRICING */}
      <div style={{ background: "#0f172a", borderTop: "1px solid #1e293b", padding: "60px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>Einfache Preisgestaltung</h2>
        <p style={{ color: "#64748b", marginBottom: 40 }}>Kein Vertrag. Jederzeit kündbar.</p>
        <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { name: "Starter", price: "49€", period: "/Monat", features: ["1 Unternehmen","DSGVO-Check","Basisreport PDF","E-Mail-Support"], accent: "#334155" },
            { name: "Business", price: "149€", period: "/Monat", features: ["Bis 5 Standorte","Alle Checks","Dokumente generieren","Fristen-Erinnerungen","Prioritäts-Support"], accent: "#6366f1", highlight: true },
          ].map(p => (
            <div key={p.name} style={{ background: p.highlight ? "linear-gradient(135deg,#1e1b4b,#312e81)" : "#1e293b", border: `2px solid ${p.highlight ? "#6366f1" : "#334155"}`, borderRadius: 20, padding: "32px 28px", minWidth: 260 }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{p.name}</div>
              <div style={{ fontSize: 40, fontWeight: 800, color: p.highlight ? "#a5b4fc" : "#fff" }}>{p.price}<span style={{ fontSize: 16, fontWeight: 400, color: "#64748b" }}>{p.period}</span></div>
              <div style={{ margin: "20px 0", borderTop: "1px solid #334155" }} />
              {p.features.map(f => <div key={f} style={{ color: "#94a3b8", fontSize: 14, marginBottom: 8 }}>✓ {f}</div>)}
              <button onClick={() => nav("/check")} style={{ marginTop: 20, width: "100%", background: p.highlight ? "#6366f1" : "#1e293b", color: "#fff", border: p.highlight ? "none" : "1px solid #475569", borderRadius: 10, padding: "12px 0", fontWeight: 600, cursor: "pointer", fontSize: 15 }}>
                Jetzt starten
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: "center", padding: "24px", color: "#475569", fontSize: 13 }}>
        © 2026 ComplianceBot · Rikardo Adler AI Solutions · Flensburg
      </div>
    </div>
  );
}
