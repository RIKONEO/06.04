import { useState } from "react";

const waitingPatients = [
  { name: "Müller, Hans", time: "09:15", waited: "23 min", type: "Termin", doctor: "Dr. Weber", urgency: "normal" },
  { name: "Schmidt, Anna", time: "09:30", waited: "8 min", type: "Termin", doctor: "Dr. Hoffmann", urgency: "normal" },
  { name: "Becker, Peter", time: "–", waited: "41 min", type: "Laufend", doctor: "Dr. Weber", urgency: "hoch" },
  { name: "Klein, Maria", time: "10:00", waited: "2 min", type: "Termin", doctor: "Dr. Schulz", urgency: "normal" },
];

const features = [
  { icon: "📱", title: "Digitales Patientenformular", desc: "Patienten füllen Anamnese auf dem Tablet im Wartezimmer aus — Papier adé." },
  { icon: "⏱️", title: "Echtzeit-Warteschlange", desc: "Arzt sieht live: Wer wartet wie lange, wie dringend ist der Fall." },
  { icon: "📲", title: "SMS-Wartezeit-Updates", desc: "Patient erhält automatisch SMS: 'In ca. 15 Minuten sind Sie dran.'" },
  { icon: "🤖", title: "KI-Triage-Assistent", desc: "Symptomeingabe → KI bewertet Dringlichkeit und leitet weiter." },
  { icon: "📋", title: "Aufnahme-Automatisierung", desc: "Stammkunde? Daten automatisch vorausgefüllt aus dem System." },
  { icon: "📊", title: "Auslastungs-Analytics", desc: "Welche Uhrzeit ist die stressigste? Optimieren Sie Personalplanung." },
];

export default function KlinikFlow() {
  const [tab, setTab] = useState("landing");
  const [symptoms, setSymptoms] = useState("");
  const [triaging, setTriaging] = useState(false);
  const [triage, setTriage] = useState(null);

  const runTriage = () => {
    if (!symptoms.trim()) return;
    setTriaging(true);
    setTriage(null);
    setTimeout(() => {
      setTriaging(false);
      const s = symptoms.toLowerCase();
      if (s.includes("brust") || s.includes("atemnot") || s.includes("schmerz")) {
        setTriage({ level: "🔴 Dringend", label: "Sofort zum Arzt", color: "#ef4444", note: "Brustschmerzen und Atemnot können auf ein kardiovaskuläres Ereignis hindeuten. Bitte sofort den diensthabenden Arzt informieren.", dept: "Innere Medizin / Notfall" });
      } else if (s.includes("fieber") || s.includes("husten")) {
        setTriage({ level: "🟡 Bald", label: "Innerhalb 2 Stunden", color: "#f59e0b", note: "Fieber über 38°C oder persistierender Husten sollte zeitnah abgeklärt werden. Allgemeinmedizin empfohlen.", dept: "Allgemeinmedizin" });
      } else {
        setTriage({ level: "🟢 Regulär", label: "Normaler Wartebereich", color: "#10b981", note: "Keine Anzeichen für einen Notfall. Reguläre Einbestellung ist ausreichend.", dept: "Allgemeinmedizin" });
      }
    }, 1500);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#14b8a6" }}>🏥 KlinikFlow</span>
          <span style={{ fontSize: 11, background: "#1e293b", color: "#94a3b8", padding: "2px 8px", borderRadius: 20 }}>by AiDLER</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["landing", "triage", "warteschlange"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab === t ? "#14b8a6" : "#1e293b", color: tab === t ? "#fff" : "#94a3b8" }}>
              {t === "landing" ? "Start" : t === "triage" ? "KI-Triage" : "Warteschlange"}
            </button>
          ))}
        </div>
      </nav>

      {tab === "landing" && (
        <div>
          <div style={{ textAlign: "center", padding: "80px 24px 60px" }}>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 20px" }}>
              Praxis-Chaos reduzieren —<br /><span style={{ color: "#14b8a6" }}>mit smartem Patientenfluss</span>
            </h1>
            <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 500, margin: "0 auto 40px", lineHeight: 1.6 }}>
              KlinikFlow digitalisiert Wartebereich und Patientenaufnahme. Weniger Papierkram, weniger Wartezeit-Stress, zufriedenere Patienten.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => setTab("warteschlange")} style={{ background: "#14b8a6", color: "#fff", border: "none", padding: "14px 32px", borderRadius: 10, fontSize: 16, fontWeight: 800, cursor: "pointer" }}>Warteschlange Demo →</button>
              <button onClick={() => setTab("triage")} style={{ background: "transparent", color: "#94a3b8", border: "1px solid #334155", padding: "14px 24px", borderRadius: 10, fontSize: 15, cursor: "pointer" }}>KI-Triage testen</button>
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

      {tab === "triage" && (
        <div style={{ maxWidth: 640, margin: "60px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>🤖 KI-Triage-Assistent</h2>
          <p style={{ color: "#94a3b8", marginBottom: 24 }}>Symptome beschreiben — KI bewertet Dringlichkeit.</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            {["Brustschmerzen, Atemnot", "Fieber 39°C, Husten", "Rückenschmerzen seit 3 Tagen"].map(s => (
              <button key={s} onClick={() => setSymptoms(s)} style={{ background: "#1e293b", border: "1px solid #334155", color: "#94a3b8", padding: "6px 12px", borderRadius: 8, fontSize: 12, cursor: "pointer" }}>{s}</button>
            ))}
          </div>
          <textarea value={symptoms} onChange={e => setSymptoms(e.target.value)} placeholder="Symptome des Patienten..." style={{ width: "100%", minHeight: 100, background: "#1e293b", border: "1px solid #334155", borderRadius: 10, padding: 16, color: "#f1f5f9", fontSize: 14, resize: "vertical", boxSizing: "border-box" }} />
          <button onClick={runTriage} disabled={triaging} style={{ marginTop: 10, width: "100%", background: triaging ? "#334155" : "#14b8a6", color: "#fff", border: "none", padding: 12, borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
            {triaging ? "⏳ Analysiere..." : "🏥 Triage starten"}
          </button>
          {triage && (
            <div style={{ marginTop: 24, background: "#1e293b", borderRadius: 12, padding: 24, border: `2px solid ${triage.color}` }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: triage.color, marginBottom: 4 }}>{triage.level}</div>
              <div style={{ fontWeight: 700, marginBottom: 12 }}>{triage.label}</div>
              <p style={{ color: "#cbd5e1", fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>{triage.note}</p>
              <div style={{ color: "#94a3b8", fontSize: 13 }}>📍 Empfohlene Abteilung: <strong style={{ color: "#f8fafc" }}>{triage.dept}</strong></div>
            </div>
          )}
        </div>
      )}

      {tab === "warteschlange" && (
        <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>⏱️ Live-Warteschlange</h2>
            <div style={{ background: "#134e4a", color: "#6ee7b7", padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>● Live</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24 }}>
            {[["4", "Wartende", "#14b8a6"], ["23 min", "Ø Wartezeit", "#f59e0b"], ["1", "Dringend", "#ef4444"]].map(([v, l, c]) => (
              <div key={l} style={{ background: "#1e293b", borderRadius: 10, padding: 16, textAlign: "center" }}>
                <div style={{ fontSize: 26, fontWeight: 900, color: c }}>{v}</div>
                <div style={{ color: "#94a3b8", fontSize: 12 }}>{l}</div>
              </div>
            ))}
          </div>
          {waitingPatients.map((p, i) => (
            <div key={i} style={{ background: "#1e293b", borderRadius: 10, padding: "14px 18px", marginBottom: 10, border: p.urgency === "hoch" ? "1px solid #ef4444" : "1px solid #334155", display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ fontWeight: 800, color: p.urgency === "hoch" ? "#ef4444" : "#14b8a6", fontSize: 20, minWidth: 28 }}>#{i + 1}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{p.name}</div>
                <div style={{ color: "#94a3b8", fontSize: 12 }}>{p.doctor} · {p.type}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 13, color: p.urgency === "hoch" ? "#fca5a5" : "#94a3b8" }}>⏱️ {p.waited}</div>
                {p.time !== "–" && <div style={{ fontSize: 12, color: "#94a3b8" }}>Termin: {p.time}</div>}
              </div>
              {p.urgency === "hoch" && <span style={{ background: "#7f1d1d", color: "#fca5a5", padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>DRINGEND</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
