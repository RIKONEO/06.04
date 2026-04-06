import { useState } from "react";
const SCRIPT = [
  { role: "caller", text: "Hallo, ich würde gerne einen Termin beim Doktor vereinbaren." },
  { role: "agent", text: "Hallo! Willkommen bei der Praxis Dr. Müller. Ich bin der digitale Assistent und helfe Ihnen gerne. Für welchen Tag hätten Sie einen Termin gern?" },
  { role: "caller", text: "Am Donnerstag, wenn möglich morgens." },
  { role: "agent", text: "Ich habe am Donnerstag, dem 10. April noch einen Termin um 9:15 Uhr und einen um 10:30 Uhr verfügbar. Welcher passt Ihnen besser?" },
  { role: "caller", text: "9:15 Uhr wäre super." },
  { role: "agent", text: "Perfekt! Ich trage Sie für Donnerstag, 10. April um 9:15 Uhr ein. Darf ich kurz Ihren Namen und Ihre Versichertennummer aufnehmen?" },
  { role: "caller", text: "Schmidt, Anna. Versichertennummer 123456789." },
  { role: "agent", text: "Vielen Dank, Frau Schmidt! Ihr Termin am Donnerstag, 10. April um 9:15 Uhr ist bestätigt. Sie erhalten in Kürze eine SMS-Bestätigung. Noch eine Frage: Ist es eine Erst- oder Folgebehandlung?" },
];
export default function Demo() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const visible = SCRIPT.slice(0, step);

  const play = () => {
    setPlaying(true); setStep(0);
    let s = 0;
    const interval = setInterval(() => {
      s++;
      setStep(s);
      if (s >= SCRIPT.length) { clearInterval(interval); setPlaying(false); }
    }, 1800);
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#06080f", minHeight: "100vh", color: "#fff", padding: 24 }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>🎙️</div>
          <h1 style={{ fontSize: 24, fontWeight: 900, margin: 0 }}>SprachAgent Live-Demo</h1>
          <p style={{ color: "#64748b", margin: "8px 0 0" }}>Sehen Sie wie SprachAgent ein echtes Gespräch führt</p>
        </div>
        <div style={{ background: "#0f1620", border: "1px solid #1e293b", borderRadius: 20, padding: 28, minHeight: 400, marginBottom: 20 }}>
          {step === 0 && !playing && (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#475569" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📞</div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>Klicken Sie auf "Demo starten"</div>
              <div style={{ fontSize: 13, marginTop: 6 }}>Ein Gespräch läuft simuliert ab</div>
            </div>
          )}
          {visible.map((msg, i) => (
            <div key={i} style={{ display: "flex", gap: 12, marginBottom: 16, justifyContent: msg.role === "caller" ? "flex-end" : "flex-start" }}>
              {msg.role === "agent" && <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#8b5cf6,#a78bfa)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>🎙️</div>}
              <div style={{ background: msg.role === "agent" ? "rgba(139,92,246,0.15)" : "rgba(255,255,255,0.05)", border: "1px solid " + (msg.role === "agent" ? "rgba(139,92,246,0.3)" : "rgba(255,255,255,0.08)"), borderRadius: 14, padding: "12px 16px", maxWidth: "75%" }}>
                <div style={{ fontSize: 11, color: msg.role === "agent" ? "#a78bfa" : "#64748b", fontWeight: 700, marginBottom: 4 }}>{msg.role === "agent" ? "🤖 SprachAgent" : "👤 Anrufer"}</div>
                <div style={{ fontSize: 14, color: "#e2e8f0", lineHeight: 1.6 }}>{msg.text}</div>
              </div>
            </div>
          ))}
          {playing && step < SCRIPT.length && (
            <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "12px 16px" }}>
              {[0,1,2].map(i => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: "#8b5cf6", opacity: 0.6 }} />)}
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={play} disabled={playing} style={{ background: playing ? "#334155" : "linear-gradient(135deg,#8b5cf6,#7c3aed)", color: "#fff", border: "none", borderRadius: 12, padding: "14px 32px", fontWeight: 700, cursor: playing ? "not-allowed" : "pointer", fontSize: 15 }}>
            {playing ? "⏳ Gespräch läuft..." : "▶ Demo starten"}
          </button>
          <button onClick={() => setStep(0)} style={{ background: "transparent", color: "#64748b", border: "1px solid #334155", borderRadius: 12, padding: "14px 20px", fontWeight: 600, cursor: "pointer" }}>↺ Reset</button>
        </div>
        <div style={{ textAlign: "center", marginTop: 24, background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 14, padding: "16px 24px" }}>
          <div style={{ fontWeight: 700, color: "#a78bfa", marginBottom: 4 }}>Das macht SprachAgent automatisch:</div>
          <div style={{ fontSize: 13, color: "#64748b" }}>Termine buchen · Fragen beantworten · Kundendaten erfassen · SMS-Bestätigung senden · Kalender aktualisieren</div>
        </div>
      </div>
    </div>
  );
}
