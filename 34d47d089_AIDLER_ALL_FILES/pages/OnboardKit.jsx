import { useState } from "react";

// OnboardKit — Client Onboarding System for AiDLER customers
// When you close a deal, this is the first thing you send the client

const steps = [
  { id: 1, title: "Willkommen & Überblick", desc: "Was passiert jetzt? Wer ist Ihr Ansprechpartner? Wie läuft das Projekt ab?", icon: "👋", done: true },
  { id: 2, title: "Zugangsdaten sammeln", desc: "Domain, Hosting, Google-Konto, bestehende Fotos — wir brauchen das alles.", icon: "🔑", done: true },
  { id: 3, title: "Briefing-Formular", desc: "Farben, Logo, Texte, Öffnungszeiten, Services — alles an einem Ort.", icon: "📋", done: false },
  { id: 4, title: "Erster Entwurf", desc: "Wir zeigen Ihnen die erste Version Ihres Projekts.", icon: "🎨", done: false },
  { id: 5, title: "Feedback & Korrekturen", desc: "Sie sagen uns, was geändert werden soll.", icon: "✏️", done: false },
  { id: 6, title: "Live-Schaltung", desc: "Alles geprüft — Ihr Projekt geht live!", icon: "🚀", done: false },
];

const briefingFields = [
  { label: "Unternehmensname", placeholder: "z.B. Elite Aesthetik Flensburg" },
  { label: "Slogan / Tagline", placeholder: "z.B. Schönheit mit Leidenschaft" },
  { label: "Hauptfarbe (Hex)", placeholder: "z.B. #6366f1" },
  { label: "Services (kommagetrennt)", placeholder: "z.B. Wimpern, Nails, Augenbrauen" },
  { label: "Öffnungszeiten", placeholder: "z.B. Mo-Sa 9-19 Uhr" },
  { label: "Telefon", placeholder: "0461 ..." },
  { label: "E-Mail", placeholder: "info@meinbusiness.de" },
  { label: "Adresse", placeholder: "Musterstraße 1, Flensburg" },
];

export default function OnboardKit() {
  const [tab, setTab] = useState("portal");
  const [saved, setSaved] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#34d399" }}>🎁 OnboardKit</span>
          <span style={{ fontSize: 11, background: "#1e293b", color: "#94a3b8", padding: "2px 8px", borderRadius: 20 }}>by AiDLER</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["portal", "briefing", "manager"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab === t ? "#34d399" : "#1e293b", color: tab === t ? "#000" : "#94a3b8" }}>
              {t === "portal" ? "Kunden-Portal" : t === "briefing" ? "Briefing-Form" : "Rikardo's View"}
            </button>
          ))}
        </div>
      </nav>

      {tab === "portal" && (
        <div style={{ maxWidth: 700, margin: "50px auto", padding: "0 24px" }}>
          <div style={{ background: "#1e293b", borderRadius: 16, padding: 32, border: "1px solid #334155", marginBottom: 24 }}>
            <div style={{ fontWeight: 900, fontSize: 22, color: "#34d399", marginBottom: 4 }}>Willkommen! 👋</div>
            <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Elite Aesthetik Flensburg</div>
            <p style={{ color: "#94a3b8", lineHeight: 1.6, marginBottom: 16 }}>
              Schön, dass Sie dabei sind. Hier können Sie den Fortschritt Ihres Projekts verfolgen, Ihr Briefing ausfüllen und jederzeit sehen, was als nächstes passiert.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ background: "#0f172a", borderRadius: 8, padding: "12px 16px", flex: 1 }}>
                <div style={{ color: "#34d399", fontWeight: 800 }}>Rikardo Adler</div>
                <div style={{ color: "#94a3b8", fontSize: 13 }}>Ihr Ansprechpartner</div>
              </div>
              <div style={{ background: "#0f172a", borderRadius: 8, padding: "12px 16px", flex: 1 }}>
                <div style={{ color: "#f59e0b", fontWeight: 800 }}>Schritt 3 / 6</div>
                <div style={{ color: "#94a3b8", fontSize: 13 }}>Briefing ausfüllen</div>
              </div>
            </div>
          </div>

          <h3 style={{ fontWeight: 700, marginBottom: 16 }}>📍 Ihr Fortschritt</h3>
          {steps.map(s => (
            <div key={s.id} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 14, background: "#1e293b", borderRadius: 10, padding: 16, border: s.id === 3 ? "1px solid #34d399" : "1px solid #334155", opacity: s.id > 3 ? 0.5 : 1 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: s.done ? "#052e16" : s.id === 3 ? "#1a3a2a" : "#0f172a", border: `2px solid ${s.done ? "#34d399" : s.id === 3 ? "#34d399" : "#334155"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>
                {s.done ? "✅" : s.icon}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: s.id === 3 ? "#34d399" : "#f8fafc" }}>{s.id === 3 && "→ JETZT: "}{s.title}</div>
                <div style={{ color: "#94a3b8", fontSize: 13 }}>{s.desc}</div>
                {s.id === 3 && <button onClick={() => setTab("briefing")} style={{ marginTop: 8, background: "#34d399", color: "#000", border: "none", padding: "6px 16px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Briefing ausfüllen →</button>}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "briefing" && (
        <div style={{ maxWidth: 680, margin: "50px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>📋 Projekt-Briefing</h2>
          <p style={{ color: "#94a3b8", marginBottom: 28 }}>Bitte füllen Sie alle Felder aus — das ermöglicht uns, Ihr Projekt schnell und korrekt zu erstellen.</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {briefingFields.map(f => (
              <div key={f.label} style={{ gridColumn: f.label === "Services (kommagetrennt)" || f.label === "Öffnungszeiten" ? "span 2" : "span 1" }}>
                <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 4 }}>{f.label}</label>
                <input placeholder={f.placeholder} style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#f1f5f9", fontSize: 14, boxSizing: "border-box" }} />
              </div>
            ))}
          </div>
          <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 3000); }} style={{ marginTop: 20, width: "100%", background: "#34d399", color: "#000", border: "none", padding: 12, borderRadius: 10, fontSize: 15, fontWeight: 800, cursor: "pointer" }}>
            {saved ? "✅ Gespeichert!" : "💾 Briefing einreichen"}
          </button>
        </div>
      )}

      {tab === "manager" && (
        <div style={{ maxWidth: 900, margin: "40px auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 24 }}>🎛️ Rikardo's Onboarding-Übersicht</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 28 }}>
            {[["3", "Aktive Projekte", "#34d399"], ["1", "Briefing ausstehend", "#f59e0b"], ["2", "Starten diese Woche", "#06b6d4"]].map(([v, l, c]) => (
              <div key={l} style={{ background: "#1e293b", borderRadius: 10, padding: 18, textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: c }}>{v}</div>
                <div style={{ color: "#94a3b8", fontSize: 12 }}>{l}</div>
              </div>
            ))}
          </div>
          {[
            { name: "Elite Aesthetik", step: 3, status: "🟡 Briefing ausstehend", contact: "0461 809 9060" },
            { name: "renailssance", step: 2, status: "✅ Zugangsdaten erhalten", contact: "0151 22425672" },
            { name: "Kleintierpraxis Weiche", step: 1, status: "✅ Onboarding gestartet", contact: "0461 502830" },
          ].map((p, i) => (
            <div key={i} style={{ background: "#1e293b", borderRadius: 10, padding: 18, marginBottom: 12, border: "1px solid #334155", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 700 }}>{p.name}</div>
                <div style={{ color: "#94a3b8", fontSize: 13 }}>{p.contact} · Schritt {p.step}/6</div>
              </div>
              <span style={{ fontSize: 13 }}>{p.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
