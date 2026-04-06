import { useState } from "react";

const features = [
  { icon: "🧾", title: "Belegerfassung per Foto", desc: "Foto aufnehmen → KI erkennt Betrag, Datum, Kategorie, MwSt. automatisch." },
  { icon: "📊", title: "Automatische Kategorisierung", desc: "Büromaterial, Reisekosten, Software — KI sortiert jeden Beleg in die richtige Steuerkategorie." },
  { icon: "📤", title: "ELSTER-Export", desc: "Vorbereitung für die Steuererklärung — als Excel oder direkt für Ihren Steuerberater." },
  { icon: "🤖", title: "Steuer-KI Chat", desc: "Stellen Sie konkrete Fragen: 'Kann ich das absetzen?' — KI antwortet sofort." },
  { icon: "📅", title: "Fristen-Kalender", desc: "Umsatzsteuervoranmeldung, EÜR, Körperschaftsteuer — alle Deadlines auf einen Blick." },
  { icon: "💰", title: "Steueroptimierung", desc: "KI zeigt aktiv Einsparungspotenzial — Abschreibungen, Betriebsausgaben, Pauschalbeträge." },
];

const categories = [
  { name: "Büromaterial", amount: "€ 234,50", count: 8, color: "#3b82f6" },
  { name: "Software & Tools", amount: "€ 1.247,80", count: 14, color: "#8b5cf6" },
  { name: "Reisekosten", amount: "€ 892,00", count: 6, color: "#f59e0b" },
  { name: "Fortbildung", amount: "€ 450,00", count: 3, color: "#10b981" },
  { name: "Telekommunikation", amount: "€ 312,00", count: 12, color: "#ef4444" },
];

export default function SteuerPilot() {
  const [tab, setTab] = useState("landing");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(null);
  const [thinking, setThinking] = useState(false);

  const askKI = () => {
    if (!question.trim()) return;
    setThinking(true);
    setAnswer(null);
    setTimeout(() => {
      setThinking(false);
      const q = question.toLowerCase();
      if (q.includes("homeoffice") || q.includes("home office")) {
        setAnswer({ text: "Ja — Sie können die Homeoffice-Pauschale von 6€ pro Arbeitstag absetzen (max. 1.260€/Jahr ab 2023). Alternativ: Arbeitszimmer anteilig nach qm, falls es ausschließlich beruflich genutzt wird. Empfehlung: Pauschale ist einfacher und wird selten angefochten.", tags: ["§ 4 Abs. 5 EStG", "Homeoffice-Pauschale", "Arbeitszimmer"] });
      } else if (q.includes("laptop") || q.includes("computer")) {
        setAnswer({ text: "Laptops unter 800€ netto können sofort als geringwertiges Wirtschaftsgut (GWG) abgeschrieben werden. Über 800€: Abschreibung über 3 Jahre (36 Monate). Bei gemischter Nutzung: beruflicher Anteil schätzen (min. 50% für vollen Abzug).", tags: ["GWG § 6 Abs. 2 EStG", "AfA-Tabelle", "Sofortabschreibung"] });
      } else {
        setAnswer({ text: "Basierend auf Ihrer Frage: Als Selbstständiger können Sie alle Ausgaben absetzen, die betrieblich veranlasst sind (§ 4 EStG). Ich empfehle, diesen Beleg unter 'Sonstiges' zu erfassen und mit Ihrem Steuerberater kurz abzustimmen.", tags: ["§ 4 EStG", "Betriebsausgaben"] });
      }
    }, 1600);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#f59e0b" }}>🧭 SteuerPilot</span>
          <span style={{ fontSize: 11, background: "#1e293b", color: "#94a3b8", padding: "2px 8px", borderRadius: 20 }}>by AiDLER</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["landing", "demo", "dashboard"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab === t ? "#f59e0b" : "#1e293b", color: tab === t ? "#000" : "#94a3b8" }}>
              {t === "landing" ? "Start" : t === "demo" ? "KI-Chat" : "Dashboard"}
            </button>
          ))}
        </div>
      </nav>

      {tab === "landing" && (
        <div>
          <div style={{ textAlign: "center", padding: "80px 24px 60px" }}>
            <div style={{ display: "inline-block", background: "#451a03", border: "1px solid #f59e0b", padding: "6px 16px", borderRadius: 20, fontSize: 12, color: "#f59e0b", marginBottom: 24, fontWeight: 600 }}>
              🇩🇪 Für Selbstständige & Freelancer in Deutschland
            </div>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 20px" }}>
              Steuern stressfrei —<br /><span style={{ color: "#f59e0b" }}>KI macht die Vorarbeit</span>
            </h1>
            <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 540, margin: "0 auto 40px", lineHeight: 1.6 }}>
              Belege fotografieren, Fragen stellen, Steuerberater entlasten. SteuerPilot organisiert alles automatisch.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => setTab("demo")} style={{ background: "#f59e0b", color: "#000", border: "none", padding: "14px 32px", borderRadius: 10, fontSize: 16, fontWeight: 800, cursor: "pointer" }}>Steuer-KI testen →</button>
              <button onClick={() => setTab("dashboard")} style={{ background: "transparent", color: "#94a3b8", border: "1px solid #334155", padding: "14px 24px", borderRadius: 10, fontSize: 15, cursor: "pointer" }}>Dashboard ansehen</button>
            </div>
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
        <div style={{ maxWidth: 680, margin: "60px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>🤖 Steuer-KI Chat</h2>
          <p style={{ color: "#94a3b8", marginBottom: 24 }}>Stellen Sie eine Frage — z.B. "Kann ich mein Homeoffice absetzen?" oder "Laptop 900€ — abschreibbar?"</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            {["Homeoffice absetzen?", "Laptop abschreibbar?", "Fortbildungskosten?"].map(q => (
              <button key={q} onClick={() => setQuestion(q)} style={{ background: "#1e293b", border: "1px solid #334155", color: "#94a3b8", padding: "6px 14px", borderRadius: 8, fontSize: 12, cursor: "pointer" }}>{q}</button>
            ))}
          </div>
          <textarea value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ihre Steuerfrage..." style={{ width: "100%", minHeight: 100, background: "#1e293b", border: "1px solid #334155", borderRadius: 10, padding: 16, color: "#f1f5f9", fontSize: 14, lineHeight: 1.6, resize: "vertical", boxSizing: "border-box" }} />
          <button onClick={askKI} disabled={thinking || !question.trim()} style={{ marginTop: 10, width: "100%", background: thinking ? "#334155" : "#f59e0b", color: thinking ? "#fff" : "#000", border: "none", padding: "12px", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
            {thinking ? "⏳ KI denkt nach..." : "🧭 Antwort generieren"}
          </button>
          {answer && (
            <div style={{ marginTop: 24, background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #f59e0b" }}>
              <p style={{ color: "#fef9c3", lineHeight: 1.7, marginBottom: 16, fontSize: 15 }}>{answer.text}</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {answer.tags.map(t => <span key={t} style={{ background: "#451a03", color: "#fbbf24", padding: "4px 10px", borderRadius: 20, fontSize: 12 }}>{t}</span>)}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "dashboard" && (
        <div style={{ maxWidth: 900, margin: "60px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>📊 Steuerjahr 2026 — Übersicht</h2>
          <p style={{ color: "#94a3b8", marginBottom: 32 }}>Freelancer Mustermann · Stand: April 2026</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 32 }}>
            {[["€ 3.136,30", "Betriebsausgaben", "#f59e0b"], ["43", "Belege erfasst", "#10b981"], ["€ 628", "MwSt.-Erstattung (est.)", "#6366f1"], ["12", "Tage bis nächste Frist", "#ef4444"]].map(([v, l, c]) => (
              <div key={l} style={{ background: "#1e293b", borderRadius: 12, padding: 20, border: "1px solid #334155" }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: c }}>{v}</div>
                <div style={{ color: "#94a3b8", fontSize: 13, marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
          <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Ausgaben nach Kategorie</h3>
          {categories.map(c => (
            <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12, background: "#1e293b", borderRadius: 10, padding: "14px 18px" }}>
              <div style={{ width: 12, height: 12, borderRadius: 4, background: c.color, flexShrink: 0 }} />
              <div style={{ flex: 1, fontWeight: 600 }}>{c.name}</div>
              <div style={{ color: "#94a3b8", fontSize: 13 }}>{c.count} Belege</div>
              <div style={{ fontWeight: 800, color: c.color }}>{c.amount}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
