import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SERVICES = [
  { name: "Krankengymnastik", price: "42 €", icon: "🏃", desc: "Aktive & passive Therapieformen zur Verbesserung von Bewegung und Funktion" },
  { name: "Manuelle Therapie", price: "47 €", icon: "🙌", desc: "Gezielte Behandlung von Gelenk-, Muskel- und Nervenbeschwerden" },
  { name: "Lymphdrainage", price: "42 €", icon: "💧", desc: "Entstauung von Schwellungen an Armen und Beinen" },
  { name: "Massage", price: "42 €", icon: "💆", desc: "Klassische und therapeutische Massagen zur Entspannung" },
  { name: "Fango / Heißluft", price: "10 €", icon: "🌡️", desc: "Wärmetherapie zur Muskellockerung" },
  { name: "Kinesio-Tape", price: "8 €", icon: "🩹", desc: "Unterstützung von Gelenken und Muskeln" },
  { name: "KG nach Bobath", price: "47 €", icon: "🧠", desc: "Neurologische Therapie für Erwachsene und Kinder" },
  { name: "Kiefergelenkstherapie", price: "47 €", icon: "😮", desc: "Behandlung von CMD und Kiefergelenksbeschwerden" },
];

const TEAM = [
  { name: "Michaela Harms", role: "Physiotherapeutin & Inhaberin", icon: "👩‍⚕️" },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", background: "#0a0f1a", color: "#f0f0f0", minHeight: "100vh" }}>
      {/* NAV */}
      <nav style={{ background: "#0a0f1a", borderBottom: "1px solid #1e2535", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 26 }}>🌿</span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", lineHeight: 1.1 }}>Physiotherapie Gartenstadt</div>
            <div style={{ fontSize: 11, color: "#2563EB" }}>Michaela Harms · Flensburg Weiche</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <a href="#leistungen" style={{ color: "#9ca3af", textDecoration: "none", fontSize: 14 }}>Leistungen</a>
          <a href="#team" style={{ color: "#9ca3af", textDecoration: "none", fontSize: 14 }}>Team</a>
          <a href="#kontakt" style={{ color: "#9ca3af", textDecoration: "none", fontSize: 14 }}>Kontakt</a>
          <button onClick={() => navigate("/booking")} style={{ background: "#2563EB", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
            Termin buchen
          </button>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ background: "linear-gradient(135deg, #0a0f1a 0%, #0d1829 50%, #0a0f1a 100%)", padding: "80px 24px 60px", textAlign: "center", borderBottom: "1px solid #1e2535" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.3)", borderRadius: 20, padding: "6px 16px", marginBottom: 24, fontSize: 13, color: "#60a5fa" }}>
          ✓ Seit 2004 in Flensburg Weiche · Zertifizierte Therapeuten
        </div>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, margin: "0 0 16px", lineHeight: 1.1 }}>
          Ihre Physiotherapie<br />
          <span style={{ color: "#2563EB" }}>in Flensburg</span>
        </h1>
        <p style={{ fontSize: 18, color: "#9ca3af", maxWidth: 580, margin: "0 auto 40px", lineHeight: 1.6 }}>
          Physiotherapie Gartenstadt — individuelle Behandlung, persönliche Betreuung. Wir helfen Ihnen zurück in Bewegung.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => navigate("/booking")} style={{ background: "#2563EB", color: "#fff", border: "none", borderRadius: 10, padding: "16px 36px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
            🗓️ Termin buchen
          </button>
          <a href="tel:046150515511" style={{ background: "#1a2035", color: "#fff", border: "1px solid #2a3550", borderRadius: 10, padding: "16px 36px", fontWeight: 700, fontSize: 16, textDecoration: "none", display: "inline-block" }}>
            📞 0461 5051511
          </a>
        </div>
        <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 60, flexWrap: "wrap" }}>
          {[["20+", "Jahre Erfahrung"], ["8", "Behandlungsarten"], ["Mo–Fr", "8:00–19:00 Uhr"], ["Weiche", "Jägerweg 14"]].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: "#2563EB" }}>{num}</div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* LEISTUNGEN */}
      <div id="leistungen" style={{ padding: "60px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ fontSize: 30, fontWeight: 700, textAlign: "center", marginBottom: 8 }}>Unsere Leistungen</h2>
        <p style={{ textAlign: "center", color: "#6b7280", marginBottom: 40 }}>Kassenleistungen & Privatbehandlungen</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
          {SERVICES.map(s => (
            <div key={s.name} style={{ background: "#111827", border: "1px solid #1e2535", borderRadius: 12, padding: 22 }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{s.name}</div>
              <div style={{ color: "#2563EB", fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{s.price}</div>
              <div style={{ color: "#6b7280", fontSize: 13, lineHeight: 1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 36 }}>
          <button onClick={() => navigate("/booking")} style={{ background: "#2563EB", color: "#fff", border: "none", borderRadius: 10, padding: "14px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
            Jetzt Termin vereinbaren →
          </button>
        </div>
      </div>

      {/* TEAM */}
      <div id="team" style={{ background: "#111827", borderTop: "1px solid #1e2535", borderBottom: "1px solid #1e2535", padding: "60px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Unser Team</h2>
          <p style={{ color: "#6b7280", marginBottom: 40 }}>Erfahrene Therapeuten für Ihre Gesundheit</p>
          <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
            {TEAM.map(t => (
              <div key={t.name} style={{ background: "#0a0f1a", border: "1px solid #1e2535", borderRadius: 14, padding: "28px 32px", minWidth: 200 }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>{t.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{t.name}</div>
                <div style={{ color: "#2563EB", fontSize: 13, marginTop: 4 }}>{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KONTAKT */}
      <div id="kontakt" style={{ padding: "60px 24px", maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Kontakt & Öffnungszeiten</h2>
        <p style={{ color: "#6b7280", marginBottom: 32 }}>Wir freuen uns auf Ihren Besuch</p>
        <div style={{ background: "#111827", border: "1px solid #1e2535", borderRadius: 16, padding: 32, marginBottom: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, textAlign: "left" }}>
            {[
              ["Adresse", "Jägerweg 14\n24941 Flensburg"],
              ["Telefon", "0461 5051511"],
              ["Öffnungszeiten", "Mo–Do: 08:00–19:00\nFr: 08:00–15:00"],
              ["E-Mail", "info@physiotherapie-gartenstadt.de"],
            ].map(([k, v]) => (
              <div key={k}>
                <div style={{ color: "#2563EB", fontWeight: 700, fontSize: 11, textTransform: "uppercase", marginBottom: 6 }}>{k}</div>
                <div style={{ fontSize: 14, color: "#d1d5db", whiteSpace: "pre-line" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        <button onClick={() => navigate("/booking")} style={{ background: "#2563EB", color: "#fff", border: "none", borderRadius: 10, padding: "14px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer", width: "100%" }}>
          🗓️ Jetzt Termin buchen
        </button>
      </div>

      <div style={{ borderTop: "1px solid #1e2535", padding: 20, textAlign: "center", color: "#4b5563", fontSize: 12 }}>
        © 2026 Physiotherapie Gartenstadt · Michaela Harms · Jägerweg 14 · 24941 Flensburg
        <span style={{ marginLeft: 12, color: "#2563EB", fontSize: 11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
