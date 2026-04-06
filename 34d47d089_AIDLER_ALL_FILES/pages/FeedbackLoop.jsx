import { useState } from "react";

const mockFeedbacks = [
  { source: "Google", rating: 5, text: "Schnelle Terminvergabe, super freundlich! Komme definitiv wieder.", sentiment: "🟢 Positiv", topic: "Service", date: "heute" },
  { source: "Direkt-Link", rating: 4, text: "Wartezeit war etwas lang, aber das Ergebnis hat überzeugt.", sentiment: "🟡 Neutral", topic: "Wartezeit", date: "gestern" },
  { source: "WhatsApp", rating: 2, text: "Telefonisch sehr schwer erreichbar. Bitte mehr Online-Buchung.", sentiment: "🔴 Kritisch", topic: "Erreichbarkeit", date: "vor 2 Tagen" },
  { source: "Google", rating: 5, text: "Professionell, sauber, pünktlich. Absolute Empfehlung!", sentiment: "🟢 Positiv", topic: "Qualität", date: "vor 3 Tagen" },
];

const features = [
  { icon: "⭐", title: "Multi-Kanal Feedback", desc: "Google, WhatsApp-Link, QR-Code, E-Mail — alles landet in einer Inbox." },
  { icon: "🤖", title: "KI-Sentiment-Analyse", desc: "KI kategorisiert jede Bewertung nach Thema, Stimmung und Dringlichkeit." },
  { icon: "📊", title: "NPS Dashboard", desc: "Ihr Net Promoter Score auf einen Blick — wöchentlich, monatlich, im Trend." },
  { icon: "🔔", title: "Kritik-Alerts", desc: "Schlechte Bewertung? Sie erhalten sofort eine Benachrichtigung." },
  { icon: "✍️", title: "Antwort-Generator", desc: "KI schreibt die perfekte Antwort auf jede Bewertung — in Ihrem Ton." },
  { icon: "📈", title: "Verbesserungs-Insights", desc: "KI aggregiert alle Kritik und zeigt: Was sollten Sie als erstes verbessern?" },
];

export default function FeedbackLoop() {
  const [tab, setTab] = useState("landing");
  const [replyFor, setReplyFor] = useState(null);
  const [reply, setReply] = useState("");

  const generateReply = (fb) => {
    setReplyFor(fb.source + fb.date);
    setReply("");
    setTimeout(() => {
      if (fb.rating >= 4) {
        setReply(`Vielen herzlichen Dank für Ihr tolles Feedback! 😊 Wir freuen uns sehr, dass Sie mit unserem Service zufrieden sind, und freuen uns auf Ihren nächsten Besuch!`);
      } else {
        setReply(`Vielen Dank für Ihr ehrliches Feedback. Es tut uns leid, dass Sie ${fb.topic === "Wartezeit" ? "auf Sie warten mussten" : "Schwierigkeiten hatten, uns zu erreichen"}. Wir arbeiten aktiv daran, das zu verbessern. Darf ich Sie zu einem kostenlosen Folgetermin einladen?`);
      }
    }, 1200);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#ec4899" }}>💬 FeedbackLoop</span>
          <span style={{ fontSize: 11, background: "#1e293b", color: "#94a3b8", padding: "2px 8px", borderRadius: 20 }}>by AiDLER</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["landing", "inbox", "insights"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab === t ? "#ec4899" : "#1e293b", color: tab === t ? "#fff" : "#94a3b8" }}>
              {t === "landing" ? "Start" : t === "inbox" ? "Feedback-Inbox" : "KI-Insights"}
            </button>
          ))}
        </div>
      </nav>

      {tab === "landing" && (
        <div>
          <div style={{ textAlign: "center", padding: "80px 24px 60px" }}>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 20px" }}>
              Kundenfeedback —<br /><span style={{ color: "#ec4899" }}>endlich strukturiert</span>
            </h1>
            <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.6 }}>
              FeedbackLoop sammelt Bewertungen von überall, analysiert sie mit KI und zeigt Ihnen genau, was Kunden bewegt.
            </p>
            <button onClick={() => setTab("inbox")} style={{ background: "#ec4899", color: "#fff", border: "none", padding: "14px 36px", borderRadius: 10, fontSize: 16, fontWeight: 800, cursor: "pointer" }}>
              Feedback-Inbox ansehen →
            </button>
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

      {tab === "inbox" && (
        <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>📬 Feedback-Inbox</h2>
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ background: "#052e16", color: "#86efac", padding: "4px 12px", borderRadius: 20, fontSize: 12 }}>3× Positiv</span>
              <span style={{ background: "#450a0a", color: "#fca5a5", padding: "4px 12px", borderRadius: 20, fontSize: 12 }}>1× Kritisch</span>
            </div>
          </div>
          {mockFeedbacks.map((fb, i) => (
            <div key={i} style={{ background: "#1e293b", borderRadius: 12, padding: 20, border: "1px solid #334155", marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <div>
                  <span style={{ fontWeight: 700 }}>{fb.source}</span>
                  <span style={{ color: "#94a3b8", fontSize: 13, marginLeft: 8 }}>{fb.date}</span>
                  <span style={{ marginLeft: 8 }}>{"⭐".repeat(fb.rating)}</span>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <span style={{ fontSize: 12 }}>{fb.sentiment}</span>
                  <span style={{ background: "#334155", color: "#cbd5e1", padding: "2px 8px", borderRadius: 20, fontSize: 11 }}>{fb.topic}</span>
                </div>
              </div>
              <p style={{ color: "#cbd5e1", fontSize: 14, lineHeight: 1.6, margin: "0 0 12px" }}>"{fb.text}"</p>
              <button onClick={() => generateReply(fb)} style={{ background: "#1e293b", border: "1px solid #ec4899", color: "#ec4899", padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                ✍️ KI-Antwort generieren
              </button>
              {replyFor === fb.source + fb.date && reply && (
                <div style={{ marginTop: 12, background: "#0f172a", borderRadius: 8, padding: 14, border: "1px solid #334155" }}>
                  <div style={{ color: "#ec4899", fontSize: 12, fontWeight: 700, marginBottom: 6 }}>KI-Antwortvorschlag:</div>
                  <p style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.6, margin: 0 }}>{reply}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "insights" && (
        <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 24 }}>📊 KI-Analyse · Letzte 30 Tage</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 32 }}>
            {[["4.3★", "Ø Bewertung", "#f59e0b"], ["72", "NPS Score", "#10b981"], ["28", "Feedbacks total", "#6366f1"], ["1", "Kritisch offen", "#ef4444"]].map(([v, l, c]) => (
              <div key={l} style={{ background: "#1e293b", borderRadius: 12, padding: 20 }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: c }}>{v}</div>
                <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #334155" }}>
            <div style={{ fontWeight: 700, marginBottom: 12, color: "#ec4899" }}>🤖 KI-Verbesserungs-Insights</div>
            {[
              ["🔴 Dringend", "Telefonische Erreichbarkeit verbessern", "3 Kunden nannten das als Problem in den letzten 30 Tagen"],
              ["🟡 Wichtig", "Wartezeiten reduzieren", "2 Bewertungen mit 3★ oder weniger erwähnten zu lange Wartezeiten"],
              ["🟢 Positiv", "Service-Qualität beibehalten", "Wird in 18 von 28 Feedbacks lobend erwähnt — Ihr größter USP"],
            ].map(([prio, title, detail]) => (
              <div key={title} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid #334155" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontSize: 13 }}>{prio}</span>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{title}</span>
                </div>
                <div style={{ color: "#94a3b8", fontSize: 13, paddingLeft: 28 }}>{detail}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
