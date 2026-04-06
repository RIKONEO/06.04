import { useState } from "react";

const mockCourses = [
  { title: "React Grundlagen", students: 34, progress: 78, modules: 8, done: 6, color: "#06b6d4" },
  { title: "Buchführung für Selbstständige", students: 21, progress: 45, modules: 6, done: 3, color: "#10b981" },
  { title: "Verkaufsgespräch Meisterkurs", students: 12, progress: 92, modules: 5, done: 5, color: "#f59e0b" },
];

const features = [
  { icon: "🤖", title: "KI-Lernpfad-Generator", desc: "Thema eingeben → KI erstellt strukturierten Kursplan mit Modulen, Zielen und Aufgaben." },
  { icon: "🎯", title: "Adaptive Lernpfade", desc: "KI passt Tempo und Inhalte an den Lernfortschritt jedes Teilnehmers an." },
  { icon: "📊", title: "Fortschritts-Dashboard", desc: "Coach und Teilnehmer sehen jederzeit: Wo stehe ich? Was kommt als nächstes?" },
  { icon: "✅", title: "Quiz & Aufgaben", desc: "KI generiert automatisch Lernkontrollen passend zu jedem Modul." },
  { icon: "📜", title: "Zertifikate", desc: "Automatische Zertifikatserstellung beim Kursabschluss — mit Branding." },
  { icon: "💬", title: "KI-Lernbegleiter", desc: "Teilnehmer können Fragen stellen — KI beantwortet kontextbezogen." },
];

export default function LernPfad() {
  const [tab, setTab] = useState("landing");
  const [topic, setTopic] = useState("");
  const [generating, setGenerating] = useState(false);
  const [path, setPath] = useState(null);

  const generate = () => {
    if (!topic.trim()) return;
    setGenerating(true);
    setPath(null);
    setTimeout(() => {
      setGenerating(false);
      setPath({
        title: topic,
        duration: "4 Wochen",
        modules: [
          { num: 1, name: "Grundlagen & Übersicht", desc: "Basiswissen aufbauen, wichtigste Begriffe kennenlernen", duration: "3 Std." },
          { num: 2, name: "Kernkonzepte verstehen", desc: "Wichtigste Prinzipien mit praktischen Übungen", duration: "4 Std." },
          { num: 3, name: "Anwendung & Praxis", desc: "Echte Fallbeispiele bearbeiten, eigene Projekte starten", duration: "5 Std." },
          { num: 4, name: "Vertiefung & Spezialisierung", desc: "Fortgeschrittene Techniken und Workflows", duration: "4 Std." },
          { num: 5, name: "Abschluss & Zertifizierung", desc: "Abschlusstest + Zertifikat generieren", duration: "2 Std." },
        ],
      });
    }, 1800);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#22d3ee" }}>🎓 LernPfad</span>
          <span style={{ fontSize: 11, background: "#1e293b", color: "#94a3b8", padding: "2px 8px", borderRadius: 20 }}>by AiDLER</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["landing", "generator", "dashboard"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab === t ? "#22d3ee" : "#1e293b", color: tab === t ? "#000" : "#94a3b8" }}>
              {t === "landing" ? "Start" : t === "generator" ? "KI-Generator" : "Meine Kurse"}
            </button>
          ))}
        </div>
      </nav>

      {tab === "landing" && (
        <div>
          <div style={{ textAlign: "center", padding: "80px 24px 60px" }}>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 20px" }}>
              Wissen vermitteln —<br /><span style={{ color: "#22d3ee" }}>KI strukturiert alles</span>
            </h1>
            <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 500, margin: "0 auto 40px", lineHeight: 1.6 }}>
              LernPfad generiert komplette Kursstrukturen in Minuten. Für Coaches, Weiterbildungsanbieter und Unternehmen.
            </p>
            <button onClick={() => setTab("generator")} style={{ background: "#22d3ee", color: "#000", border: "none", padding: "14px 36px", borderRadius: 10, fontSize: 16, fontWeight: 800, cursor: "pointer" }}>Lernpfad erstellen →</button>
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

      {tab === "generator" && (
        <div style={{ maxWidth: 700, margin: "60px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>🤖 KI-Lernpfad-Generator</h2>
          <p style={{ color: "#94a3b8", marginBottom: 24 }}>Geben Sie ein Thema ein — KI erstellt den kompletten Kursplan.</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            {["Digital Marketing", "Python für Anfänger", "Verkaufstraining"].map(q => (
              <button key={q} onClick={() => setTopic(q)} style={{ background: "#1e293b", border: "1px solid #334155", color: "#94a3b8", padding: "6px 14px", borderRadius: 8, fontSize: 12, cursor: "pointer" }}>{q}</button>
            ))}
          </div>
          <input value={topic} onChange={e => setTopic(e.target.value)} placeholder="Kursthema eingeben..." style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 10, padding: "14px 16px", color: "#f1f5f9", fontSize: 14, boxSizing: "border-box" }} />
          <button onClick={generate} disabled={generating} style={{ marginTop: 10, width: "100%", background: generating ? "#334155" : "#22d3ee", color: generating ? "#fff" : "#000", border: "none", padding: 12, borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
            {generating ? "⏳ Generiere Lernpfad..." : "🎓 Kursplan erstellen"}
          </button>
          {path && (
            <div style={{ marginTop: 24, background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #22d3ee" }}>
              <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 4, color: "#22d3ee" }}>📚 {path.title}</div>
              <div style={{ color: "#94a3b8", fontSize: 13, marginBottom: 20 }}>Dauer: {path.duration} · {path.modules.length} Module</div>
              {path.modules.map(m => (
                <div key={m.num} style={{ display: "flex", gap: 16, marginBottom: 14, padding: "14px", background: "#0f172a", borderRadius: 10 }}>
                  <div style={{ width: 32, height: 32, background: "#22d3ee", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#000", flexShrink: 0, fontSize: 14 }}>{m.num}</div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{m.name}</div>
                    <div style={{ color: "#94a3b8", fontSize: 13 }}>{m.desc}</div>
                    <div style={{ color: "#22d3ee", fontSize: 12, marginTop: 4 }}>⏱️ {m.duration}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "dashboard" && (
        <div style={{ maxWidth: 900, margin: "40px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 24 }}>📊 Meine Kurse</h2>
          {mockCourses.map((c, i) => (
            <div key={i} style={{ background: "#1e293b", borderRadius: 12, padding: 20, border: "1px solid #334155", marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{c.title}</div>
                <div style={{ color: "#94a3b8", fontSize: 13 }}>{c.students} Teilnehmer</div>
              </div>
              <div style={{ background: "#0f172a", borderRadius: 99, height: 8, marginBottom: 10 }}>
                <div style={{ background: c.color, width: `${c.progress}%`, height: 8, borderRadius: 99 }} />
              </div>
              <div style={{ display: "flex", gap: 20 }}>
                <span style={{ fontSize: 13, color: "#94a3b8" }}>Module: <b style={{ color: "#f8fafc" }}>{c.done}/{c.modules}</b></span>
                <span style={{ fontSize: 13, color: "#94a3b8" }}>Fortschritt: <b style={{ color: c.color }}>{c.progress}%</b></span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
