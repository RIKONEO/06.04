import { useState } from "react";

const mockEvent = {
  name: "Sommerfest Firma Müller GmbH",
  date: "21. Juni 2026",
  guests: 85,
  venue: "Eventlocation Flensburg Nord",
  status: "🟡 In Planung",
};

const timeline = [
  { time: "15:00", task: "Aufbau & Dekoration", done: true, person: "Team" },
  { time: "17:00", task: "Gäste-Einlass", done: false, person: "Empfang" },
  { time: "18:00", task: "Begrüßungsrede", done: false, person: "Geschäftsführer" },
  { time: "18:30", task: "Buffet öffnet", done: false, person: "Catering Team" },
  { time: "20:00", task: "Live-Musik Start", done: false, person: "DJ Marco" },
  { time: "23:00", task: "Abbau", done: false, person: "Team" },
];

const features = [
  { icon: "🗓️", title: "Event-Timeline", desc: "Stunde für Stunde geplant — wer macht was, wann." },
  { icon: "🍽️", title: "Catering-Manager", desc: "Menüplanung, Diätvorschriften, Bestellmengen — alles berechnet." },
  { icon: "👥", title: "Gästeverwaltung", desc: "Einladungen, RSVPs, Sitzplan, Tischkarten — digital verwaltet." },
  { icon: "🤖", title: "KI-Eventplaner", desc: "Beschreiben Sie Ihr Event — KI erstellt komplette Planung in Minuten." },
  { icon: "📋", title: "Anbieter-Briefing", desc: "Automatisch Briefings für Catering, DJ, Fotograf generieren." },
  { icon: "📊", title: "Budget-Tracking", desc: "Echtzeitübersicht über alle Kosten — Budget niemals überschreiten." },
];

export default function EventCraft() {
  const [tab, setTab] = useState("landing");
  const [generating, setGenerating] = useState(false);
  const [brief, setBrief] = useState(null);
  const [input, setInput] = useState("");

  const generatePlan = () => {
    if (!input.trim()) return;
    setGenerating(true);
    setBrief(null);
    setTimeout(() => {
      setGenerating(false);
      setBrief({
        name: input,
        timeline: ["14:00 Aufbau", "17:00 Einlass", "18:00 Programm", "19:00 Dinner", "22:00 Abbau"],
        catering: "Fingerfood-Buffet für Ø Gäste, 1 vegetarische Option empfohlen",
        budget: "Geschätztes Budget: 2.800–4.200€ je nach Gästezahl",
        tips: ["QR-Code RSVP spart Koordinationsaufwand", "Catering 14 Tage vorher bestätigen", "Backup-Plan für Regen einplanen"],
      });
    }, 2000);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#a855f7" }}>🎪 EventCraft</span>
          <span style={{ fontSize: 11, background: "#1e293b", color: "#94a3b8", padding: "2px 8px", borderRadius: 20 }}>by AiDLER</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["landing", "planner", "event"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab === t ? "#a855f7" : "#1e293b", color: tab === t ? "#fff" : "#94a3b8" }}>
              {t === "landing" ? "Start" : t === "planner" ? "KI-Planer" : "Event-Demo"}
            </button>
          ))}
        </div>
      </nav>

      {tab === "landing" && (
        <div>
          <div style={{ textAlign: "center", padding: "80px 24px 60px" }}>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 20px" }}>
              Perfekte Events —<br /><span style={{ color: "#a855f7" }}>geplant in Minuten</span>
            </h1>
            <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 500, margin: "0 auto 40px", lineHeight: 1.6 }}>
              EventCraft ist der KI-Eventplaner für lokale Venues, Firmen und Veranstalter. Von der Idee bis zum Briefing — automatisch.
            </p>
            <button onClick={() => setTab("planner")} style={{ background: "#a855f7", color: "#fff", border: "none", padding: "14px 36px", borderRadius: 10, fontSize: 16, fontWeight: 800, cursor: "pointer" }}>KI-Planer starten →</button>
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

      {tab === "planner" && (
        <div style={{ maxWidth: 680, margin: "60px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>🤖 KI-Event-Planer</h2>
          <p style={{ color: "#94a3b8", marginBottom: 24 }}>Beschreiben Sie Ihr Event — KI erstellt einen kompletten Plan.</p>
          <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="z.B. 'Firmenjubiläum für 60 Personen im Juli, Abendveranstaltung, Budget ca. 5.000€'" style={{ width: "100%", minHeight: 110, background: "#1e293b", border: "1px solid #334155", borderRadius: 10, padding: 16, color: "#f1f5f9", fontSize: 14, lineHeight: 1.6, resize: "vertical", boxSizing: "border-box" }} />
          <button onClick={generatePlan} disabled={generating} style={{ marginTop: 10, width: "100%", background: generating ? "#334155" : "#a855f7", color: "#fff", border: "none", padding: 12, borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
            {generating ? "⏳ Erstelle Plan..." : "🎪 Event-Plan generieren"}
          </button>
          {brief && (
            <div style={{ marginTop: 24, background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #a855f7" }}>
              <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 16, color: "#a855f7" }}>📋 Event-Plan: {brief.name}</div>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontWeight: 700, marginBottom: 8 }}>⏱️ Timeline:</div>
                {brief.timeline.map(t => <div key={t} style={{ color: "#94a3b8", fontSize: 14, marginBottom: 4 }}>• {t}</div>)}
              </div>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>🍽️ Catering:</div>
                <div style={{ color: "#94a3b8", fontSize: 14 }}>{brief.catering}</div>
              </div>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>💰 Budget:</div>
                <div style={{ color: "#86efac", fontSize: 14, fontWeight: 600 }}>{brief.budget}</div>
              </div>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 8 }}>💡 Tipps:</div>
                {brief.tips.map(t => <div key={t} style={{ color: "#94a3b8", fontSize: 13, marginBottom: 4 }}>✓ {t}</div>)}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "event" && (
        <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0 }}>{mockEvent.name}</h2>
              <div style={{ color: "#94a3b8", fontSize: 13 }}>{mockEvent.date} · {mockEvent.guests} Gäste · {mockEvent.venue}</div>
            </div>
            <span style={{ fontSize: 14 }}>{mockEvent.status}</span>
          </div>
          <h3 style={{ fontWeight: 700, marginBottom: 16 }}>⏱️ Event-Timeline</h3>
          {timeline.map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 16, alignItems: "center", background: "#1e293b", borderRadius: 10, padding: "14px 18px", marginBottom: 10, border: t.done ? "1px solid #10b981" : "1px solid #334155" }}>
              <div style={{ fontWeight: 800, color: "#a855f7", minWidth: 50 }}>{t.time}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, color: t.done ? "#86efac" : "#f8fafc" }}>{t.done ? "✅ " : ""}{t.task}</div>
                <div style={{ color: "#94a3b8", fontSize: 12 }}>{t.person}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
