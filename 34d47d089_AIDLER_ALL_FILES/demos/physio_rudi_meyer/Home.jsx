import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SERVICES = [
  { name: "Krankengymnastik", price: "42 €", icon: "🏃", desc: "Aktive Therapie zur Verbesserung von Kraft, Ausdauer und Beweglichkeit" },
  { name: "Manuelle Therapie", price: "47 €", icon: "🙌", desc: "Gezielte Behandlung von Gelenk- und Muskelbeschwerden" },
  { name: "Lymphdrainage", price: "42 €", icon: "💧", desc: "Sanfte Drainage bei Schwellungen und Ödemen" },
  { name: "Cranio-Sacral-Therapie", price: "65 €", icon: "✨", desc: "Ganzheitlicher Osteopathie-Ansatz für tiefe Entspannung" },
  { name: "Fango", price: "10 €", icon: "🌡️", desc: "Wärmetherapie mit mineralreichem Vulkanschlamm" },
  { name: "Kinesio-Tape", price: "8 €", icon: "🩹", desc: "Entlastung und Unterstützung von Muskeln und Gelenken" },
  { name: "Klassische Massage", price: "42 €", icon: "💆", desc: "Entspannungsmassage und Muskellockerung" },
  { name: "Hausbesuche", price: "auf Anfrage", icon: "🏠", desc: "Wir kommen zu Ihnen — auf Anfrage" },
];

const TEAM = [
  { name: "Rudi Meyer", role: "Physiotherapeut & Inhaber", icon: "👨‍⚕️" },
  { name: "Heike Legies", role: "Physiotherapeutin", icon: "👩‍⚕️" },
  { name: "Nici Jürgensen", role: "Physiotherapeutin", icon: "👩‍⚕️" },
  { name: "Stephanie Roest", role: "Physiotherapeutin", icon: "👩‍⚕️" },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", background: "#0a0d14", color: "#f0f0f0", minHeight: "100vh" }}>
      <nav style={{ background: "#0a0d14", borderBottom: "1px solid #1c2230", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 26 }}>💪</span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", lineHeight: 1.1 }}>Physiotherapie Rudi Meyer</div>
            <div style={{ fontSize: 11, color: "#2563EB" }}>Flensburg Weiche · Seit 2004</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <a href="#leistungen" style={{ color: "#9ca3af", textDecoration: "none", fontSize: 14 }}>Leistungen</a>
          <a href="#team" style={{ color: "#9ca3af", textDecoration: "none", fontSize: 14 }}>Team</a>
          <a href="#kontakt" style={{ color: "#9ca3af", textDecoration: "none", fontSize: 14 }}>Kontakt</a>
          <button onClick={() => navigate("/booking")} style={{ background: "#2563EB", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Termin buchen</button>
        </div>
      </nav>

      <div style={{ background: "linear-gradient(135deg, #0a0d14 0%, #0f1628 50%, #0a0d14 100%)", padding: "80px 24px 60px", textAlign: "center", borderBottom: "1px solid #1c2230" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.3)", borderRadius: 20, padding: "6px 16px", marginBottom: 24, fontSize: 13, color: "#60a5fa" }}>
          ✓ Seit 2004 mit Begeisterung in Weiche · 4 erfahrene Therapeuten
        </div>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, margin: "0 0 16px", lineHeight: 1.1 }}>
          Physiotherapie<br />
          <span style={{ color: "#2563EB" }}>Rudi Meyer</span>
        </h1>
        <p style={{ fontSize: 17, color: "#9ca3af", maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.6 }}>
          Ihr Team für Physiotherapie in Flensburg Weiche — mit Begeisterung und Umsicht seit über 20 Jahren.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => navigate("/booking")} style={{ background: "#2563EB", color: "#fff", border: "none", borderRadius: 10, padding: "16px 36px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>🗓️ Termin buchen</button>
          <a href="tel:046116839000" style={{ background: "#141a28", color: "#fff", border: "1px solid #1c2230", borderRadius: 10, padding: "16px 36px", fontWeight: 700, fontSize: 16, textDecoration: "none", display: "inline-block" }}>📞 0461 16 83 900</a>
        </div>
        <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 56, flexWrap: "wrap" }}>
          {[["20+", "Jahre Erfahrung"], ["4", "Therapeuten"], ["Weiche", "Husumer Str. 309"], ["Kassenärztl.", "zugelassen"]].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#2563EB" }}>{n}</div>
              <div style={{ fontSize: 12, color: "#6b7280" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* LEISTUNGEN */}
      <div id="leistungen" style={{ padding: "60px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ fontSize: 30, fontWeight: 700, textAlign: "center", marginBottom: 8 }}>Unser Leistungsangebot</h2>
        <p style={{ textAlign: "center", color: "#6b7280", marginBottom: 40 }}>Kassenleistungen & Selbstzahler willkommen</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
          {SERVICES.map(s => (
            <div key={s.name} style={{ background: "#111827", border: "1px solid #1c2230", borderRadius: 12, padding: 22 }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{s.name}</div>
              <div style={{ color: "#2563EB", fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{s.price}</div>
              <div style={{ color: "#6b7280", fontSize: 13, lineHeight: 1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 36 }}>
          <button onClick={() => navigate("/booking")} style={{ background: "#2563EB", color: "#fff", border: "none", borderRadius: 10, padding: "14px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Jetzt Termin vereinbaren →</button>
        </div>
      </div>

      {/* TEAM */}
      <div id="team" style={{ background: "#111827", borderTop: "1px solid #1c2230", borderBottom: "1px solid #1c2230", padding: "60px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Unser Team</h2>
          <p style={{ color: "#6b7280", marginBottom: 40 }}>Erfahren, engagiert und persönlich</p>
          <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
            {TEAM.map(t => (
              <div key={t.name} style={{ background: "#0a0d14", border: "1px solid #1c2230", borderRadius: 14, padding: "24px 28px", minWidth: 180 }}>
                <div style={{ fontSize: 44, marginBottom: 12 }}>{t.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                <div style={{ color: "#2563EB", fontSize: 12, marginTop: 4 }}>{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KONTAKT */}
      <div id="kontakt" style={{ padding: "60px 24px", maxWidth: 660, margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Kontakt & Anfahrt</h2>
        <p style={{ color: "#6b7280", marginBottom: 32 }}>Ausreichend Parkplätze direkt vor der Praxis</p>
        <div style={{ background: "#111827", border: "1px solid #1c2230", borderRadius: 16, padding: 32, marginBottom: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, textAlign: "left" }}>
            {[["Adresse","Husumer Straße 309\n24941 Flensburg"],["Telefon","0461 16 83 900"],["Öffnungszeiten","Mo–Fr nach Vereinbarung\nParkplätze direkt vor Ort"],["Behandlungen","Kranken-/Privatkasse\nSelbstzahler willkommen"]].map(([k,v]) => (
              <div key={k}><div style={{ color: "#2563EB", fontWeight: 700, fontSize: 11, textTransform: "uppercase", marginBottom: 6 }}>{k}</div><div style={{ fontSize: 14, color: "#d1d5db", whiteSpace: "pre-line" }}>{v}</div></div>
            ))}
          </div>
        </div>
        <button onClick={() => navigate("/booking")} style={{ background: "#2563EB", color: "#fff", border: "none", borderRadius: 10, padding: "14px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer", width: "100%" }}>🗓️ Jetzt Termin buchen</button>
      </div>

      <div style={{ borderTop: "1px solid #1c2230", padding: 20, textAlign: "center", color: "#4b5563", fontSize: 12 }}>
        © 2026 Physiotherapie Rudi Meyer · Husumer Straße 309 · 24941 Flensburg
        <span style={{ marginLeft: 12, color: "#2563EB", fontSize: 11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
