import { useNavigate } from "react-router-dom";

export default function Landing() {
  const nav = useNavigate();
  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#0a0a0a", minHeight: "100vh", color: "#fff" }}>
      {/* NAV */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 40px", borderBottom: "1px solid #1a1a1a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#d97706,#f59e0b)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📋</div>
          <span style={{ fontWeight: 800, fontSize: 20, letterSpacing: -0.5 }}>GutachtenGPT</span>
        </div>
        <button onClick={() => nav("/generate")} style={{ background: "#f59e0b", color: "#000", border: "none", borderRadius: 8, padding: "10px 22px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
          Gutachten erstellen →
        </button>
      </nav>

      {/* HERO */}
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "80px 24px 60px", textAlign: "center" }}>
        <div style={{ display: "inline-block", background: "#1a1000", color: "#f59e0b", borderRadius: 100, padding: "6px 18px", fontSize: 13, fontWeight: 600, marginBottom: 24, border: "1px solid #92400e" }}>
          Für Sachverständige · Versicherungen · Bausachverständige
        </div>
        <h1 style={{ fontSize: "clamp(36px,6vw,62px)", fontWeight: 900, lineHeight: 1.05, margin: "0 0 24px", letterSpacing: -2 }}>
          Professionelle Gutachten<br />
          <span style={{ color: "#f59e0b" }}>in 2 Minuten.</span>
        </h1>
        <p style={{ fontSize: 20, color: "#737373", maxWidth: 580, margin: "0 auto 40px", lineHeight: 1.6 }}>
          Beschäden beschreiben — GutachtenGPT generiert ein vollständiges, gerichtsverwertbares Gutachten mit Kostenvoranschlag, Foto-Verzeichnis und rechtssicherer Struktur.
        </p>
        <button onClick={() => nav("/generate")} style={{ background: "#f59e0b", color: "#000", border: "none", borderRadius: 14, padding: "18px 44px", fontWeight: 800, fontSize: 18, cursor: "pointer" }}>
          Kostenloses Demo-Gutachten erstellen
        </button>
        <div style={{ color: "#525252", fontSize: 13, marginTop: 12 }}>Kein Account nötig · sofort loslegen</div>
      </div>

      {/* USE CASES */}
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px 60px" }}>
        <h2 style={{ textAlign: "center", fontSize: 28, fontWeight: 800, marginBottom: 40 }}>Wer nutzt GutachtenGPT?</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
          {[
            ["🏠","Bausachverständige","Schäden an Gebäuden, Feuchtigkeitsschäden, Risse"],
            ["🚗","KFZ-Gutachter","Unfallschäden, Totalschaden, Wertminderung"],
            ["🔒","Versicherungen","Schadensberichte für Hausrat, Haftpflicht, KFZ"],
            ["⚖️","Rechtsanwälte","Beweisgutachten für Gerichtsverfahren"],
            ["🏗️","Bauunternehmen","Mängelberichte, Abnahmeprotokolle"],
            ["🌊","Wasserschaden-Service","Dokumentation für Versicherungsabwicklung"],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{ background: "#111", borderRadius: 16, padding: 24, border: "1px solid #222" }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>{title}</div>
              <div style={{ color: "#737373", fontSize: 13, lineHeight: 1.5 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* EXAMPLE OUTPUT */}
      <div style={{ background: "#111", borderTop: "1px solid #1a1a1a", borderBottom: "1px solid #1a1a1a", padding: "60px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", fontSize: 28, fontWeight: 800, marginBottom: 40 }}>So sieht ein Gutachten aus</h2>
          <div style={{ background: "#fff", borderRadius: 16, padding: 36, color: "#000", fontFamily: "Georgia, serif" }}>
            <div style={{ borderBottom: "2px solid #000", paddingBottom: 16, marginBottom: 20, display: "flex", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 18 }}>SCHADENGUTACHTEN Nr. SG-2026-0042</div>
                <div style={{ fontSize: 13, color: "#666" }}>Erstellungsdatum: 06.04.2026</div>
              </div>
              <div style={{ textAlign: "right", fontSize: 13, color: "#444" }}>
                <div style={{ fontWeight: 700 }}>GutachtenGPT</div>
                <div>Rikardo Adler AI Solutions</div>
              </div>
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.8, color: "#222" }}>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>1. AUFTRAGGEBER</div>
              <div style={{ marginBottom: 16 }}>Mustermann GmbH, Flensburg · Beauftragt am 06.04.2026</div>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>2. SCHADENBESCHREIBUNG</div>
              <div style={{ marginBottom: 16 }}>Am Objekt Musterstraße 12, 24943 Flensburg wurden folgende Schäden festgestellt: Feuchtigkeitsschäden im Kellerbereich (ca. 14 m²), Schimmelbildung an der nordwestlichen Außenwand, Rissbildung im Mauerwerk (Haarrisse, Breite 0,3–1,2 mm)...</div>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>3. SCHADENSUMFANG & KOSTEN</div>
              <div style={{ background: "#f9f9f9", padding: 12, borderRadius: 8, marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}><span>Trocknungsarbeiten (14 m²)</span><span style={{ fontWeight: 700 }}>€ 2.800,–</span></div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}><span>Schimmelbeseitigung</span><span style={{ fontWeight: 700 }}>€ 1.400,–</span></div>
                <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #ccc", paddingTop: 8, marginTop: 8 }}><span style={{ fontWeight: 700 }}>GESAMT (netto)</span><span style={{ fontWeight: 800, color: "#d97706" }}>€ 4.200,–</span></div>
              </div>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>4. FAZIT</div>
              <div>Die festgestellten Schäden sind auf eindringende Feuchtigkeit zurückzuführen. Es wird eine sofortige Trocknung sowie Schimmelbehandlung empfohlen. Das Gutachten ist gerichtsverwertbar gemäß § 402 ZPO.</div>
            </div>
          </div>
        </div>
      </div>

      {/* PRICING */}
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "60px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Preise</h2>
        <p style={{ color: "#737373", marginBottom: 32 }}>Pro Gutachten oder monatliche Flatrate</p>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { name: "Pay-per-Use", price: "9€", sub: "pro Gutachten", features: ["1 Gutachten","PDF-Download","Alle Vorlagen"] },
            { name: "Business Flat", price: "99€", sub: "/Monat", features: ["Unbegrenzte Gutachten","Eigenes Briefpapier","Word + PDF Export","Kundenportal"], highlight: true },
          ].map(p => (
            <div key={p.name} style={{ background: p.highlight ? "#1a0f00" : "#111", border: `2px solid ${p.highlight ? "#f59e0b" : "#222"}`, borderRadius: 20, padding: "28px 24px", minWidth: 240 }}>
              <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 4 }}>{p.name}</div>
              <div style={{ fontSize: 38, fontWeight: 900, color: p.highlight ? "#f59e0b" : "#fff" }}>{p.price}<span style={{ fontSize: 14, fontWeight: 400, color: "#737373" }}> {p.sub}</span></div>
              <div style={{ margin: "16px 0", borderTop: "1px solid #222" }} />
              {p.features.map(f => <div key={f} style={{ color: "#a3a3a3", fontSize: 14, marginBottom: 6 }}>✓ {f}</div>)}
              <button onClick={() => nav("/generate")} style={{ marginTop: 16, width: "100%", background: p.highlight ? "#f59e0b" : "#1a1a1a", color: p.highlight ? "#000" : "#fff", border: p.highlight ? "none" : "1px solid #333", borderRadius: 10, padding: "12px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
                Jetzt starten
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: "center", padding: "20px", color: "#404040", fontSize: 13, borderTop: "1px solid #1a1a1a" }}>
        © 2026 GutachtenGPT · Rikardo Adler AI Solutions · Flensburg
      </div>
    </div>
  );
}
