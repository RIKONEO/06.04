import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SERVICES = [
  { name: "Inspektion", price: "ab 89 €", icon: "🔧", desc: "Vollständige Fahrzeuginspektion nach Herstellervorgabe — alle Marken" },
  { name: "Ölwechsel", price: "ab 49 €", icon: "🛢️", desc: "Motoröl & Filter wechseln inkl. Entsorgung" },
  { name: "Reifenwechsel", price: "ab 29 €", icon: "🔄", desc: "Sommer/Winter inkl. Einlagerung möglich" },
  { name: "Getriebespülung", price: "ab 149 €", icon: "⚙️", desc: "Automatikgetriebe spülen & Öl wechseln" },
  { name: "Fahrzeugdiagnose", price: "ab 39 €", icon: "💻", desc: "Elektronische Fehlersuche mit moderner Diagnosetechnik" },
  { name: "Klimaservice", price: "ab 69 €", icon: "❄️", desc: "Klimaanlage prüfen, befüllen & desinfizieren" },
  { name: "Karosseriearbeiten", price: "auf Anfrage", icon: "🚘", desc: "Unfallschäden, Dellen & Lackarbeiten" },
  { name: "Anhängerreparatur", price: "ab 39 €", icon: "🚛", desc: "Anhänger aller Art — Reparatur & Prüfung" },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", background: "#0e1118", color: "#f0f0f0", minHeight: "100vh" }}>
      <nav style={{ background: "#0e1118", borderBottom: "1px solid #1e2535", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 26 }}>⚙️</span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", lineHeight: 1.1 }}>KFZ-Service-Nord</div>
            <div style={{ fontSize: 11, color: "#F97316" }}>GmbH & Co. KG · Flensburg</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
          <a href="#leistungen" style={{ color: "#9ca3af", textDecoration: "none", fontSize: 14 }}>Leistungen</a>
          <a href="#kontakt" style={{ color: "#9ca3af", textDecoration: "none", fontSize: 14 }}>Kontakt</a>
          <button onClick={() => navigate("/booking")} style={{ background: "#F97316", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Termin buchen</button>
        </div>
      </nav>

      <div style={{ background: "linear-gradient(135deg, #0e1118 0%, #181e2a 50%, #0e1118 100%)", padding: "80px 24px 60px", textAlign: "center", borderBottom: "1px solid #1e2535" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)", borderRadius: 20, padding: "6px 16px", marginBottom: 24, fontSize: 13, color: "#fb923c" }}>
          ✓ KFZ-Meisterbetrieb · Alle Fabrikate · Flensburg Nord
        </div>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, margin: "0 0 16px", lineHeight: 1.1 }}>
          Ihre KFZ-Werkstatt<br />
          <span style={{ color: "#F97316" }}>KFZ-Service-Nord</span>
        </h1>
        <p style={{ fontSize: 17, color: "#9ca3af", maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.6 }}>
          Zuverlässige Kfz-Reparaturen für alle Marken — faire Preise, persönliche Beratung, schnelle Termine.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => navigate("/booking")} style={{ background: "#F97316", color: "#fff", border: "none", borderRadius: 10, padding: "16px 36px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>🗓️ Termin buchen</button>
          <a href="tel:046144755" style={{ background: "#181e2a", color: "#fff", border: "1px solid #2a3040", borderRadius: 10, padding: "16px 36px", fontWeight: 700, fontSize: 16, textDecoration: "none", display: "inline-block" }}>📞 0461-44755</a>
        </div>
        <div style={{ display: "flex", gap: 36, justifyContent: "center", marginTop: 56, flexWrap: "wrap" }}>
          {[["Alle","Marken"],["Mo–Fr","08:00–17:00"],["Nord","Apenrader Str. 73"],["TÜV","vor Ort möglich"]].map(([n,l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#F97316" }}>{n}</div>
              <div style={{ fontSize: 12, color: "#6b7280" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div id="leistungen" style={{ padding: "60px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ fontSize: 30, fontWeight: 700, textAlign: "center", marginBottom: 8 }}>Unsere Leistungen</h2>
        <p style={{ textAlign: "center", color: "#6b7280", marginBottom: 40 }}>Rundum-Service für Ihr Fahrzeug</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
          {SERVICES.map(s => (
            <div key={s.name} style={{ background: "#141a24", border: "1px solid #1e2535", borderRadius: 12, padding: 22 }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{s.name}</div>
              <div style={{ color: "#F97316", fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{s.price}</div>
              <div style={{ color: "#6b7280", fontSize: 13, lineHeight: 1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 36 }}>
          <button onClick={() => navigate("/booking")} style={{ background: "#F97316", color: "#fff", border: "none", borderRadius: 10, padding: "14px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Jetzt Termin buchen →</button>
        </div>
      </div>

      <div id="kontakt" style={{ background: "#141a24", borderTop: "1px solid #1e2535", padding: "60px 24px" }}>
        <div style={{ maxWidth: 660, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Kontakt</h2>
          <p style={{ color: "#6b7280", marginBottom: 32 }}>Wir sind für Sie da</p>
          <div style={{ background: "#0e1118", border: "1px solid #1e2535", borderRadius: 16, padding: 32, marginBottom: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, textAlign: "left" }}>
              {[["Adresse","Apenrader Straße 73\n24939 Flensburg"],["Telefon","0461-44755"],["Öffnungszeiten","Mo–Fr: 08:00–17:00\nSa & So: Geschlossen"],["E-Mail","kfznord@t-online.de"]].map(([k,v]) => (
                <div key={k}><div style={{ color: "#F97316", fontWeight: 700, fontSize: 11, textTransform: "uppercase", marginBottom: 6 }}>{k}</div><div style={{ fontSize: 14, color: "#d1d5db", whiteSpace: "pre-line" }}>{v}</div></div>
              ))}
            </div>
          </div>
          <button onClick={() => navigate("/booking")} style={{ background: "#F97316", color: "#fff", border: "none", borderRadius: 10, padding: "14px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer", width: "100%" }}>🗓️ Jetzt Termin buchen</button>
        </div>
      </div>

      <div style={{ borderTop: "1px solid #1e2535", padding: 20, textAlign: "center", color: "#4b5563", fontSize: 12 }}>
        © 2026 KFZ-Service-Nord GmbH & Co. KG · Apenrader Straße 73 · 24939 Flensburg
        <span style={{ marginLeft: 12, color: "#F97316", fontSize: 11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
