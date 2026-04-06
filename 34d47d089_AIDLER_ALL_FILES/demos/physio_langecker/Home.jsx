import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SERVICES = [
  { name: "Physiotherapie", price: "42 €", icon: "🤸", desc: "Individuelle Behandlung — ohne Umweg direkt zur Therapie (Heilpraktikerin für Physio)" },
  { name: "Manuelle Therapie", price: "47 €", icon: "🙌", desc: "Gezielte Mobilisation von Gelenken und Muskeln" },
  { name: "Cranio-Sacrale Therapie", price: "65 €", icon: "✨", desc: "Ganzheitliche Osteopathie-Methode für tiefe Entspannung" },
  { name: "Klassische Massage", price: "42 €", icon: "💆", desc: "Entspannung und Muskellockerung" },
  { name: "Akupunktmassage", price: "50 €", icon: "🎯", desc: "Stimulation von Energiepunkten nach Penzel" },
  { name: "Fango / Wärmetherapie", price: "10 €", icon: "🌡️", desc: "Tiefenwärme zur Muskelentspannung" },
  { name: "Kinesio-Taping", price: "8 €", icon: "🩹", desc: "Unterstützung und Entlastung von Gelenken" },
  { name: "Hausbesuche", price: "auf Anfrage", icon: "🏠", desc: "Behandlung bei Ihnen zu Hause möglich" },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", background: "#080d12", color: "#f0f0f0", minHeight: "100vh" }}>
      {/* NAV */}
      <nav style={{ background: "#080d12", borderBottom: "1px solid #1a2030", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 26 }}>✨</span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", lineHeight: 1.1 }}>Physiotherapie Langecker</div>
            <div style={{ fontSize: 11, color: "#0D9488" }}>Kirsten Langecker · Flensburg Innenstadt</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <a href="#leistungen" style={{ color: "#9ca3af", textDecoration: "none", fontSize: 14 }}>Leistungen</a>
          <a href="#kontakt" style={{ color: "#9ca3af", textDecoration: "none", fontSize: 14 }}>Kontakt</a>
          <button onClick={() => navigate("/booking")} style={{ background: "#0D9488", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
            Termin buchen
          </button>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ background: "linear-gradient(135deg, #080d12 0%, #0d1a1a 50%, #080d12 100%)", padding: "80px 24px 60px", textAlign: "center", borderBottom: "1px solid #1a2030" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(13,148,136,0.1)", border: "1px solid rgba(13,148,136,0.3)", borderRadius: 20, padding: "6px 16px", marginBottom: 24, fontSize: 13, color: "#2dd4bf" }}>
          ✓ 20 Jahre im Herzen von Flensburg · Heilpraktikerin für Physiotherapie
        </div>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, margin: "0 0 16px", lineHeight: 1.1 }}>
          Ganzheitliche Körpertherapie<br />
          <span style={{ color: "#0D9488" }}>in Flensburg</span>
        </h1>
        <p style={{ fontSize: 17, color: "#9ca3af", maxWidth: 580, margin: "0 auto 16px", lineHeight: 1.6 }}>
          Physiotherapie-Praxis Kirsten Langecker — direkte Behandlung ohne Arztumweg dank Heilpraktiker-Zulassung.
        </p>
        <div style={{ background: "rgba(13,148,136,0.08)", border: "1px solid rgba(13,148,136,0.2)", borderRadius: 10, padding: "12px 20px", display: "inline-block", marginBottom: 36, fontSize: 14, color: "#2dd4bf" }}>
          💡 <strong>Kein Arzttermin nötig</strong> — direkt zur Therapie, Diagnose & Behandlung unter einem Dach
        </div>
        <br />
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => navigate("/booking")} style={{ background: "#0D9488", color: "#fff", border: "none", borderRadius: 10, padding: "16px 36px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
            🗓️ Termin buchen
          </button>
          <a href="tel:046112601" style={{ background: "#111827", color: "#fff", border: "1px solid #1a2030", borderRadius: 10, padding: "16px 36px", fontWeight: 700, fontSize: 16, textDecoration: "none", display: "inline-block" }}>
            📞 0461-12601
          </a>
        </div>
        <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 56, flexWrap: "wrap" }}>
          {[["20+", "Jahre Erfahrung"], ["Heilpraktikerin", "für Physiotherapie"], ["Direkt", "ohne Arztumweg"], ["Innenstadt", "Große Straße 87"]].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#0D9488" }}>{num}</div>
              <div style={{ fontSize: 12, color: "#6b7280" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* USP HIGHLIGHT */}
      <div style={{ background: "#0d1a1a", borderBottom: "1px solid #1a2030", padding: "40px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>Was uns besonders macht</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {[
              ["🩺", "Heilpraktikerin für Physio", "Keine Wartezeit beim Arzt — direkt zur Behandlung"],
              ["🎯", "Individuelle Diagnose", "Ausführliche Befunderhebung für optimale Therapie"],
              ["🏠", "Hausbesuche möglich", "Wir kommen zu Ihnen nach Hause"],
              ["❤️", "20 Jahre Vertrauen", "Stammkunden und persönliche Betreuung"],
            ].map(([icon, title, desc]) => (
              <div key={title} style={{ background: "#080d12", border: "1px solid #1a2030", borderRadius: 12, padding: 20, textAlign: "left" }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{title}</div>
                <div style={{ color: "#6b7280", fontSize: 13, lineHeight: 1.5 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LEISTUNGEN */}
      <div id="leistungen" style={{ padding: "60px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ fontSize: 30, fontWeight: 700, textAlign: "center", marginBottom: 8 }}>Behandlungen</h2>
        <p style={{ textAlign: "center", color: "#6b7280", marginBottom: 40 }}>Ganzheitlich und individuell auf Sie abgestimmt</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
          {SERVICES.map(s => (
            <div key={s.name} style={{ background: "#111827", border: "1px solid #1a2030", borderRadius: 12, padding: 22 }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{s.name}</div>
              <div style={{ color: "#0D9488", fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{s.price}</div>
              <div style={{ color: "#6b7280", fontSize: 13, lineHeight: 1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 36 }}>
          <button onClick={() => navigate("/booking")} style={{ background: "#0D9488", color: "#fff", border: "none", borderRadius: 10, padding: "14px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
            Jetzt Termin buchen →
          </button>
        </div>
      </div>

      {/* KONTAKT */}
      <div id="kontakt" style={{ background: "#111827", borderTop: "1px solid #1a2030", padding: "60px 24px" }}>
        <div style={{ maxWidth: 660, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Kontakt</h2>
          <p style={{ color: "#6b7280", marginBottom: 32 }}>Mitten in der Flensburger Innenstadt</p>
          <div style={{ background: "#080d12", border: "1px solid #1a2030", borderRadius: 16, padding: 32, marginBottom: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, textAlign: "left" }}>
              {[["Adresse", "Große Straße 87\n24937 Flensburg"], ["Telefon", "0461-12601"], ["Öffnungszeiten", "Mo–Fr nach Vereinbarung\nHausbesuche möglich"], ["Zulassung", "Heilpraktikerin für\nPhysiotherapie"]].map(([k, v]) => (
                <div key={k}>
                  <div style={{ color: "#0D9488", fontWeight: 700, fontSize: 11, textTransform: "uppercase", marginBottom: 6 }}>{k}</div>
                  <div style={{ fontSize: 14, color: "#d1d5db", whiteSpace: "pre-line" }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <button onClick={() => navigate("/booking")} style={{ background: "#0D9488", color: "#fff", border: "none", borderRadius: 10, padding: "14px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer", width: "100%" }}>
            🗓️ Jetzt Termin buchen
          </button>
        </div>
      </div>

      <div style={{ borderTop: "1px solid #1a2030", padding: 20, textAlign: "center", color: "#4b5563", fontSize: 12 }}>
        © 2026 Physiotherapie Kirsten Langecker · Große Straße 87 · 24937 Flensburg
        <span style={{ marginLeft: 12, color: "#0D9488", fontSize: 11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
