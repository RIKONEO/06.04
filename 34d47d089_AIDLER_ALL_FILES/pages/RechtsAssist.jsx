import { useState } from "react";

const features = [
  { icon: "📄", title: "Vertragsanalyse", desc: "Laden Sie jeden Vertrag hoch — KI erklärt Risiken, Fallen und wichtige Klauseln in verständlicher Sprache." },
  { icon: "⚠️", title: "Abmahnungs-Check", desc: "Abmahnung erhalten? KI bewertet die Rechtslage und generiert eine erste Antwort." },
  { icon: "✍️", title: "Vertrags-Generator", desc: "Freelancer-Vertrag, NDA, Mietvertrag, AGB — in 2 Minuten fertig." },
  { icon: "🔍", title: "Klausel-Datenbank", desc: "Suchen Sie nach kritischen Klauseln in deutschen Standardverträgen." },
  { icon: "📬", title: "Anwaltsbrief-Entwurf", desc: "KI schreibt den ersten Entwurf — Sie prüfen, ein Anwalt bestätigt." },
  { icon: "🔔", title: "Fristentracker", desc: "Widerrufsfristen, Kündigungsfristen, Verjährungen — nie wieder verpassen." },
];

const plans = [
  { name: "SOLO", price: "29", per: "Monat", features: ["5 Vertragsanalysen/Monat", "Vertrags-Generator", "E-Mail Support"], accent: false },
  { name: "PRO", price: "69", per: "Monat", features: ["Unbegrenzte Analysen", "Abmahnungs-Check", "Fristentracker", "Priority Support"], accent: true },
  { name: "KANZLEI", price: "149", per: "Monat", features: ["Team bis 10 Nutzer", "API-Zugang", "White-Label Option", "Dedizierter Account Manager"], accent: false },
];

const demoTexts = [
  { label: "Muster-Klausel analysieren", text: "§ 9 Haftungsausschluss: Der Auftragnehmer haftet nicht für mittelbare Schäden, entgangenen Gewinn oder Datenverluste, unabhängig von der Ursache, selbst wenn auf die Möglichkeit solcher Schäden hingewiesen wurde." },
];

export default function RechtsAssist() {
  const [tab, setTab] = useState("landing");
  const [demoText, setDemoText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const analyze = () => {
    if (!demoText.trim()) return;
    setAnalyzing(true);
    setResult(null);
    setTimeout(() => {
      setAnalyzing(false);
      setResult({
        risk: "⚠️ Mittleres Risiko",
        summary: "Diese Klausel schließt nahezu jede Haftung des Auftragnehmers aus — auch bei grober Fahrlässigkeit. In Deutschland ist ein vollständiger Haftungsausschluss für Personenschäden unwirksam (§ 309 Nr. 7 BGB). Für Vermögensschäden ist die Klausel in dieser Form zu weit gefasst.",
        action: "Empfehlung: Klausel auf fahrlässig verursachte Schäden begrenzen. Formulierungsvorschlag kann generiert werden.",
        tags: ["§ 309 BGB", "AGB-Recht", "Haftungsbeschränkung"],
      });
    }, 1800);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f1f5f9", fontFamily: "'Inter', sans-serif" }}>
      {/* NAV */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#6366f1" }}>⚖️ RechtsAssist</span>
          <span style={{ fontSize: 11, background: "#1e293b", color: "#94a3b8", padding: "2px 8px", borderRadius: 20 }}>by AiDLER</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["landing", "demo", "pricing"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab === t ? "#6366f1" : "#1e293b", color: tab === t ? "#fff" : "#94a3b8" }}>
              {t === "landing" ? "Start" : t === "demo" ? "Demo" : "Preise"}
            </button>
          ))}
        </div>
      </nav>

      {tab === "landing" && (
        <div>
          {/* HERO */}
          <div style={{ textAlign: "center", padding: "80px 24px 60px" }}>
            <div style={{ display: "inline-block", background: "#1e293b", border: "1px solid #6366f1", padding: "6px 16px", borderRadius: 20, fontSize: 12, color: "#6366f1", marginBottom: 24, fontWeight: 600 }}>
              🇩🇪 Deutsches Recht · KI-gestützt
            </div>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 20px" }}>
              Rechtsfragen lösen —<br />
              <span style={{ color: "#6366f1" }}>ohne teuren Anwalt</span>
            </h1>
            <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.6 }}>
              RechtsAssist analysiert Verträge, prüft Abmahnungen und generiert rechtssichere Dokumente — in Sekunden, auf Deutsch.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => setTab("demo")} style={{ background: "#6366f1", color: "#fff", border: "none", padding: "14px 32px", borderRadius: 10, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
                Kostenlos testen →
              </button>
              <button onClick={() => setTab("pricing")} style={{ background: "transparent", color: "#94a3b8", border: "1px solid #334155", padding: "14px 24px", borderRadius: 10, fontSize: 15, cursor: "pointer" }}>
                Preise ansehen
              </button>
            </div>
          </div>

          {/* FEATURES */}
          <div style={{ padding: "0 24px 80px", maxWidth: 1100, margin: "0 auto" }}>
            <h2 style={{ textAlign: "center", fontSize: 28, fontWeight: 800, marginBottom: 40 }}>Was RechtsAssist für Sie tut</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
              {features.map((f, i) => (
                <div key={i} style={{ background: "#1e293b", borderRadius: 12, padding: "24px", border: "1px solid #334155" }}>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{f.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{f.title}</div>
                  <div style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.6 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* SOCIAL PROOF */}
          <div style={{ background: "#1e293b", padding: "60px 24px", textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "center", gap: "60px", flexWrap: "wrap" }}>
              {[["2.400+", "Verträge analysiert"], ["94%", "Nutzer sparten Anwaltskosten"], ["€ 380", "Durchschnittliche Ersparnis"], ["4.9★", "Bewertung auf Trustpilot"]].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontSize: 36, fontWeight: 900, color: "#6366f1" }}>{n}</div>
                  <div style={{ color: "#94a3b8", fontSize: 14 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "demo" && (
        <div style={{ maxWidth: 700, margin: "60px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>⚖️ Vertragsanalyse Demo</h2>
          <p style={{ color: "#94a3b8", marginBottom: 24 }}>Fügen Sie eine Klausel oder einen Vertragsabschnitt ein — KI erklärt Risiken sofort.</p>
          <div style={{ marginBottom: 12 }}>
            <button onClick={() => setDemoText(demoTexts[0].text)} style={{ background: "#1e293b", border: "1px solid #334155", color: "#94a3b8", padding: "6px 14px", borderRadius: 8, fontSize: 12, cursor: "pointer" }}>
              📋 Beispiel-Klausel einfügen
            </button>
          </div>
          <textarea
            value={demoText}
            onChange={e => setDemoText(e.target.value)}
            placeholder="Klausel oder Vertragstext hier einfügen..."
            style={{ width: "100%", minHeight: 140, background: "#1e293b", border: "1px solid #334155", borderRadius: 10, padding: 16, color: "#f1f5f9", fontSize: 14, lineHeight: 1.6, resize: "vertical", boxSizing: "border-box" }}
          />
          <button onClick={analyze} disabled={analyzing || !demoText.trim()} style={{ marginTop: 12, background: analyzing ? "#334155" : "#6366f1", color: "#fff", border: "none", padding: "12px 28px", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer", width: "100%" }}>
            {analyzing ? "⏳ Analysiere..." : "⚖️ Jetzt analysieren"}
          </button>
          {result && (
            <div style={{ marginTop: 24, background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #6366f1" }}>
              <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 12 }}>{result.risk}</div>
              <p style={{ color: "#cbd5e1", lineHeight: 1.7, marginBottom: 16 }}>{result.summary}</p>
              <div style={{ background: "#0f172a", borderRadius: 8, padding: 14, color: "#86efac", fontSize: 14, marginBottom: 16 }}>💡 {result.action}</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {result.tags.map(t => <span key={t} style={{ background: "#312e81", color: "#a5b4fc", padding: "4px 10px", borderRadius: 20, fontSize: 12 }}>{t}</span>)}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "pricing" && (
        <div style={{ maxWidth: 900, margin: "60px auto", padding: "0 24px" }}>
          <h2 style={{ textAlign: "center", fontSize: 32, fontWeight: 800, marginBottom: 8 }}>Einfache Preise</h2>
          <p style={{ textAlign: "center", color: "#94a3b8", marginBottom: 48 }}>Erster Monat gratis. Kein Risiko.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {plans.map(p => (
              <div key={p.name} style={{ background: p.accent ? "#312e81" : "#1e293b", borderRadius: 16, padding: 28, border: p.accent ? "2px solid #6366f1" : "1px solid #334155", position: "relative" }}>
                {p.accent && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "#6366f1", color: "#fff", padding: "4px 16px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>BELIEBTESTE</div>}
                <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 8 }}>{p.name}</div>
                <div style={{ fontSize: 42, fontWeight: 900, color: "#6366f1" }}>{p.price}€<span style={{ fontSize: 16, color: "#94a3b8", fontWeight: 400 }}>/{p.per}</span></div>
                <ul style={{ listStyle: "none", padding: 0, margin: "20px 0", lineHeight: 2 }}>
                  {p.features.map(f => <li key={f} style={{ fontSize: 14, color: "#cbd5e1" }}>✓ {f}</li>)}
                </ul>
                <button style={{ width: "100%", background: p.accent ? "#6366f1" : "#334155", color: "#fff", border: "none", padding: "12px", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Jetzt starten</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
