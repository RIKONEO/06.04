// ============================================================
// AIDLER SHARED — Floating AI Chat Widget
// Działa na każdej stronie jako floating button
// ============================================================
import { useState, useRef, useEffect } from "react";

const BOT_RESPONSES = {
  default: "Ich helfe Ihnen gerne! Was möchten Sie wissen?",
  preise: "Unsere Preise starten ab 19€/Monat. Alle Pläne sind monatlich kündbar und DSGVO-konform. Möchten Sie eine kostenlose Demo?",
  demo: "Ich kann Ihnen sofort eine kostenlose Demo einrichten! Darf ich Ihre Telefonnummer notieren? Sie erhalten innerhalb von 2 Stunden einen Rückruf.",
  datev: "Ja! Alle unsere Produkte unterstützen DATEV-Export. Rechnungen können direkt an Ihren Steuerberater weitergeleitet werden.",
  dsgvo: "Alle Daten werden ausschließlich auf Servern in Deutschland gespeichert. Wir sind vollständig DSGVO-konform und ISO 27001 zertifiziert.",
  kosten: "Die Einrichtung ist kostenlos. Sie zahlen nur die monatliche Gebühr — keine versteckten Kosten, keine VertragsBindung.",
  support: "Unser Support-Team ist Mo–Fr 8–18 Uhr erreichbar. Business-Kunden bekommen zusätzlich Telefonischen Support und einen dedizierten Account Manager.",
  kündigung: "Sie können jederzeit zum Monatsende kündigen — kein Mindestvertrag, kein Aufwand.",
};

function getBotReply(msg) {
  const lower = msg.toLowerCase();
  if (lower.includes("preis") || lower.includes("kosten") || lower.includes("euro") || lower.includes("€")) return BOT_RESPONSES.preise;
  if (lower.includes("demo") || lower.includes("test") || lower.includes("ausprobier")) return BOT_RESPONSES.demo;
  if (lower.includes("datev") || lower.includes("buchhalt") || lower.includes("steuer")) return BOT_RESPONSES.datev;
  if (lower.includes("dsgvo") || lower.includes("datenschutz") || lower.includes("sicher")) return BOT_RESPONSES.dsgvo;
  if (lower.includes("einrichtung") || lower.includes("setup") || lower.includes("was kostet")) return BOT_RESPONSES.kosten;
  if (lower.includes("support") || lower.includes("hilfe") || lower.includes("problem")) return BOT_RESPONSES.support;
  if (lower.includes("kündig") || lower.includes("vertrag") || lower.includes("bindung")) return BOT_RESPONSES.kündigung;
  return BOT_RESPONSES.default;
}

const QUICK = ["Preise ansehen", "Demo anfragen", "DSGVO-Info", "DATEV-Export?"];

export function AIChatWidget({ accentColor = "#6366f1", productName = "AIDLER" }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { role: "bot", text: `Hallo! Ich bin der AIDLER AI-Assistent. Wie kann ich Ihnen helfen? 👋` }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(1);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing]);

  useEffect(() => {
    if (open) setUnread(0);
  }, [open]);

  const send = (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput("");
    setMsgs(m => [...m, { role: "user", text: msg }]);
    setTyping(true);
    setTimeout(() => {
      setMsgs(m => [...m, { role: "bot", text: getBotReply(msg) }]);
      setTyping(false);
      if (!open) setUnread(u => u + 1);
    }, 900 + Math.random() * 600);
  };

  return (
    <>
      {/* FLOATING BUTTON */}
      <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 8000 }}>
        {!open && (
          <button onClick={() => setOpen(true)}
            style={{ width: 56, height: 56, borderRadius: "50%", background: `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, boxShadow: `0 4px 24px ${accentColor}55`, position: "relative" }}>
            🤖
            {unread > 0 && (
              <div style={{ position: "absolute", top: -2, right: -2, width: 18, height: 18, borderRadius: "50%", background: "#ef4444", color: "#fff", fontSize: 10, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {unread}
              </div>
            )}
          </button>
        )}

        {/* CHAT WINDOW */}
        {open && (
          <div style={{ width: 340, background: "#0a0f1a", border: `1px solid ${accentColor}33`, borderRadius: 20, boxShadow: "0 24px 64px rgba(0,0,0,0.6)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            {/* HEADER */}
            <div style={{ background: `linear-gradient(135deg, ${accentColor}22, ${accentColor}11)`, borderBottom: `1px solid ${accentColor}22`, padding: "14px 18px", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${accentColor}, ${accentColor}aa)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🤖</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 14, color: "#f1f5f9" }}>AIDLER Assistant</div>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
                  <span style={{ fontSize: 11, color: "#22c55e" }}>Online · antwortet sofort</span>
                </div>
              </div>
              <button onClick={() => setOpen(false)} style={{ marginLeft: "auto", background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 20, lineHeight: 1 }}>×</button>
            </div>

            {/* MESSAGES */}
            <div style={{ flex: 1, overflowY: "auto", padding: 16, maxHeight: 320, display: "flex", flexDirection: "column", gap: 10 }}>
              {msgs.map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", gap: 8 }}>
                  {m.role === "bot" && (
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: `${accentColor}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>🤖</div>
                  )}
                  <div style={{ background: m.role === "bot" ? "#1e293b" : accentColor, borderRadius: m.role === "bot" ? "4px 14px 14px 14px" : "14px 4px 14px 14px", padding: "10px 14px", maxWidth: "82%", fontSize: 13, color: "#e2e8f0", lineHeight: 1.5 }}>
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div style={{ display: "flex", gap: 8 }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: `${accentColor}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🤖</div>
                  <div style={{ background: "#1e293b", borderRadius: "4px 14px 14px 14px", padding: "12px 16px", display: "flex", gap: 4, alignItems: "center" }}>
                    {[0,1,2].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: accentColor, animation: `bounce 1s ${i*0.2}s infinite` }} />)}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* QUICK REPLIES */}
            <div style={{ padding: "8px 12px", display: "flex", gap: 6, flexWrap: "wrap", borderTop: "1px solid #1e293b" }}>
              {QUICK.map(q => (
                <button key={q} onClick={() => send(q)}
                  style={{ background: `${accentColor}18`, color: accentColor, border: `1px solid ${accentColor}33`, borderRadius: 100, padding: "4px 10px", cursor: "pointer", fontSize: 11, fontWeight: 600 }}>
                  {q}
                </button>
              ))}
            </div>

            {/* INPUT */}
            <div style={{ padding: "10px 12px", borderTop: "1px solid #1e293b", display: "flex", gap: 8 }}>
              <input value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && send()}
                placeholder="Nachricht schreiben..."
                style={{ flex: 1, background: "#1e293b", border: "1px solid #334155", borderRadius: 10, padding: "9px 12px", color: "#fff", fontSize: 13, outline: "none", fontFamily: "Inter, sans-serif" }} />
              <button onClick={() => send()}
                style={{ background: accentColor, color: "#fff", border: "none", borderRadius: 10, padding: "9px 14px", cursor: "pointer", fontWeight: 700, fontSize: 14 }}>→</button>
            </div>
          </div>
        )}
      </div>
      <style>{`@keyframes bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }`}</style>
    </>
  );
}
