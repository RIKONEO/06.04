import { useState } from "react";

// AuftragRadar — KI-Ausschreibungsscanner für Handwerker, Dienstleister & KMU
// Scannt öffentliche Ausschreibungen, Anfragen-Portale und Marktplätze automatisch

const mockJobs = [
  { id: 1, title: "Malerarbeiten Mehrfamilienhaus", location: "Flensburg", value: "€ 8.000–12.000", source: "MyHammer", match: 94, deadline: "15. Apr", urgency: "🔥 Heute", category: "Maler" },
  { id: 2, title: "IT-Support KMU Flensburg, 20h/Monat", location: "Flensburg-Nord", value: "€ 1.200/Mo", source: "Freelancermap", match: 87, deadline: "20. Apr", urgency: "⚡ Diese Woche", category: "IT" },
  { id: 3, title: "Fensterreinigung Bürokomplex", location: "Schleswig", value: "€ 3.500/Quartal", source: "Direktanfrage", match: 79, deadline: "30. Apr", urgency: "🟡 Normal", category: "Reinigung" },
  { id: 4, title: "Webseite für Physiopraxis", location: "Flensburg", value: "€ 2.500–4.000", source: "Upwork DE", match: 96, deadline: "10. Apr", urgency: "🔥 Heute", category: "Webdesign" },
  { id: 5, title: "Steuererklärung 2025 — Selbstständig", location: "Remote", value: "€ 400–800", source: "Fiverr DE", match: 72, deadline: "25. Apr", urgency: "🟡 Normal", category: "Buchhaltung" },
];

const features = [
  { icon: "🔍", title: "Multi-Portal Scanner", desc: "MyHammer, Fiverr, Upwork, DTVP, regionale Portale — alles in einer Übersicht." },
  { icon: "🤖", title: "KI-Match-Score", desc: "Jede Ausschreibung bekommt einen Score (0–100%) basierend auf Ihrem Profil." },
  { icon: "🔔", title: "Push-Alerts", desc: "Sofortige Benachrichtigung wenn ein hochrelevanter Auftrag erscheint." },
  { icon: "✍️", title: "Angebot-Assistent", desc: "KI schreibt den ersten Angebotsentwurf basierend auf der Ausschreibung." },
  { icon: "📊", title: "Marktpreisanalyse", desc: "Was bieten Konkurrenten für ähnliche Aufträge? KI zeigt Marktpreise." },
  { icon: "📅", title: "Deadline-Tracker", desc: "Keine Frist verpassen — alle Abgabetermine im Kalender." },
];

export default function AuftragRadar() {
  const [tab, setTab] = useState("radar");
  const [writing, setWriting] = useState(null);
  const [draft, setDraft] = useState(null);

  const generateOffer = (job) => {
    setWriting(job.id);
    setDraft(null);
    setTimeout(() => {
      setWriting(null);
      setDraft({ jobId: job.id, text: `Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Ausschreibung "${job.title}" gesehen. Als erfahrener Dienstleister aus Flensburg bringe ich genau die Erfahrung mit, die Sie suchen.\n\nIch würde das Projekt für ${job.value} übernehmen und kann die Arbeiten innerhalb von 2–3 Wochen nach Auftragserteilung abschließen.\n\nIch freue mich auf ein kurzes Gespräch.\n\nMit freundlichen Grüßen,\nRikardo Adler · AiDLER` });
    }, 1800);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#fb923c" }}>📡 AuftragRadar</span>
          <span style={{ fontSize: 11, background: "#1e293b", color: "#94a3b8", padding: "2px 8px", borderRadius: 20 }}>by AiDLER</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["radar", "landing", "alerts"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab === t ? "#fb923c" : "#1e293b", color: tab === t ? "#fff" : "#94a3b8" }}>
              {t === "radar" ? "Live-Radar" : t === "landing" ? "Start" : "Alerts"}
            </button>
          ))}
        </div>
      </nav>

      {tab === "landing" && (
        <div>
          <div style={{ textAlign: "center", padding: "80px 24px 60px" }}>
            <div style={{ display: "inline-block", background: "#431407", border: "1px solid #fb923c", padding: "6px 16px", borderRadius: 20, fontSize: 12, color: "#fb923c", marginBottom: 24, fontWeight: 600 }}>
              📡 Täglich neue Aufträge — automatisch gefunden
            </div>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 20px" }}>
              Aufträge finden —<br /><span style={{ color: "#fb923c" }}>bevor es die Konkurrenz tut</span>
            </h1>
            <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.6 }}>
              AuftragRadar scannt täglich 12+ Portale und zeigt Ihnen nur die Ausschreibungen, die wirklich zu Ihnen passen — mit KI-Match-Score.
            </p>
            <button onClick={() => setTab("radar")} style={{ background: "#fb923c", color: "#fff", border: "none", padding: "14px 36px", borderRadius: 10, fontSize: 16, fontWeight: 800, cursor: "pointer" }}>Live-Radar öffnen →</button>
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

      {tab === "radar" && (
        <div style={{ maxWidth: 900, margin: "40px auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>📡 Live-Radar</h2>
              <div style={{ color: "#94a3b8", fontSize: 13 }}>Zuletzt aktualisiert: vor 4 Minuten · 5 neue Treffer</div>
            </div>
            <div style={{ background: "#431407", color: "#fb923c", padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>● Scanning</div>
          </div>
          <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            {["Alle", "🔥 Heute", "Flensburg", "Webdesign", "Reinigung"].map(f => (
              <button key={f} style={{ background: "#111827", border: "1px solid #1f2937", color: "#94a3b8", padding: "6px 14px", borderRadius: 20, fontSize: 12, cursor: "pointer" }}>{f}</button>
            ))}
          </div>
          {mockJobs.map(job => (
            <div key={job.id} style={{ background: "#111827", borderRadius: 12, padding: 20, border: `1px solid ${job.match >= 90 ? "#fb923c" : "#1f2937"}`, marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{job.title}</div>
                  <div style={{ color: "#94a3b8", fontSize: 13 }}>📍 {job.location} · 🔗 {job.source}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ background: job.match >= 90 ? "#431407" : "#1e293b", color: job.match >= 90 ? "#fb923c" : "#94a3b8", padding: "4px 12px", borderRadius: 20, fontWeight: 800, fontSize: 14 }}>{job.match}% Match</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#34d399" }}>{job.value}</span>
                <span style={{ fontSize: 13 }}>{job.urgency}</span>
                <span style={{ color: "#94a3b8", fontSize: 13 }}>Deadline: {job.deadline}</span>
              </div>
              <button onClick={() => generateOffer(job)} disabled={writing === job.id} style={{ background: writing === job.id ? "#1e293b" : "#fb923c", color: writing === job.id ? "#94a3b8" : "#fff", border: "none", padding: "8px 18px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                {writing === job.id ? "⏳ Schreibe Angebot..." : "✍️ Angebot per KI"}
              </button>
              {draft && draft.jobId === job.id && (
                <div style={{ marginTop: 12, background: "#0a0a0a", borderRadius: 8, padding: 14, border: "1px solid #1f2937" }}>
                  <div style={{ color: "#fb923c", fontSize: 12, fontWeight: 700, marginBottom: 8 }}>KI-Angebotsentwurf:</div>
                  <pre style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.6, margin: 0, whiteSpace: "pre-wrap", fontFamily: "inherit" }}>{draft.text}</pre>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "alerts" && (
        <div style={{ maxWidth: 700, margin: "40px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 24 }}>🔔 Alert-Einstellungen</h2>
          {[["Meine Branchen", "Webdesign, IT, Marketing"], ["Standort-Radius", "50 km um Flensburg"], ["Mindest-Match-Score", "75%"], ["Benachrichtigung via", "E-Mail + WhatsApp"], ["Scan-Frequenz", "Täglich 8:00 Uhr"]].map(([l, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#111827", borderRadius: 10, padding: "14px 18px", marginBottom: 10, border: "1px solid #1f2937" }}>
              <div style={{ fontWeight: 600 }}>{l}</div>
              <div style={{ color: "#fb923c", fontSize: 14, fontWeight: 600 }}>{v}</div>
            </div>
          ))}
          <button style={{ width: "100%", background: "#fb923c", color: "#fff", border: "none", padding: 12, borderRadius: 10, fontWeight: 800, cursor: "pointer", marginTop: 8 }}>✅ Alerts aktivieren</button>
        </div>
      )}
    </div>
  );
}
