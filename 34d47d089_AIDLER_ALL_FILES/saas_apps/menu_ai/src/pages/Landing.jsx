import { useNavigate } from "react-router-dom";

export default function Landing() {
  const nav = useNavigate();
  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#fff", minHeight: "100vh", color: "#111" }}>
      {/* NAV */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 40px", borderBottom: "1px solid #f0f0f0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg,#f97316,#fb923c)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🍽️</div>
          <span style={{ fontWeight: 900, fontSize: 22, letterSpacing: -0.5 }}>MenuAI</span>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 14, color: "#777" }}>Preise</span>
          <button onClick={() => nav("/create")} style={{ background: "#f97316", color: "#fff", border: "none", borderRadius: 10, padding: "10px 24px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
            Kostenlos testen →
          </button>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "80px 24px 60px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
        <div>
          <div style={{ display: "inline-block", background: "#fff7ed", color: "#f97316", borderRadius: 100, padding: "6px 16px", fontSize: 13, fontWeight: 700, marginBottom: 20, border: "1px solid #fed7aa" }}>
            🇩🇪 Deutsch · 🇩🇰 Dansk · 🇬🇧 English
          </div>
          <h1 style={{ fontSize: "clamp(32px,5vw,54px)", fontWeight: 900, lineHeight: 1.05, margin: "0 0 20px", letterSpacing: -1.5 }}>
            Speisekarte<br />neu in<br />
            <span style={{ color: "#f97316" }}>60 Sekunden.</span>
          </h1>
          <p style={{ fontSize: 18, color: "#555", lineHeight: 1.7, marginBottom: 32, maxWidth: 460 }}>
            Foto Ihrer Handschrift oder alten Karte hochladen — MenuAI generiert ein professionelles, mehrsprachiges digitales Menü mit Allergenen, QR-Code und eigenem Link.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button onClick={() => nav("/create")} style={{ background: "#f97316", color: "#fff", border: "none", borderRadius: 12, padding: "16px 32px", fontWeight: 800, fontSize: 17, cursor: "pointer" }}>
              Jetzt erstellen →
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "#777" }}>
              <span>✓</span> Kein Design-Skill nötig
            </div>
          </div>
          <div style={{ display: "flex", gap: 20, marginTop: 28, flexWrap: "wrap" }}>
            {[["500+","Menüs erstellt"],["3 Spr.","DE, EN, DK"],["5 Min.","Einrichtung"]].map(([v,l]) => (
              <div key={v}>
                <div style={{ fontSize: 24, fontWeight: 900, color: "#f97316" }}>{v}</div>
                <div style={{ fontSize: 12, color: "#999" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* MOCKUP */}
        <div style={{ position: "relative" }}>
          <div style={{ background: "#111", borderRadius: 20, padding: 24, boxShadow: "0 40px 80px rgba(0,0,0,0.15)" }}>
            <div style={{ background: "#f97316", borderRadius: 12, padding: "16px 20px", marginBottom: 16 }}>
              <div style={{ color: "#fff", fontWeight: 900, fontSize: 20 }}>🍽️ Hafenküche Flensburg</div>
              <div style={{ color: "#fed7aa", fontSize: 12 }}>Mittagsmenü · Speisekarte</div>
            </div>
            {[
              { name: "Labskaus", price: "€14,50", desc: "Traditionsrezept · Matjeshering · Spiegelei", flag: "🇩🇪", allergen: "G, D, Ei" },
              { name: "Rødspætte", price: "€18,90", desc: "Gedünstete Scholle · Kartoffeln · Remoulade", flag: "🇩🇰", allergen: "Fi, D" },
              { name: "Fish & Chips", price: "€13,50", desc: "Battered cod · Tartare sauce · Coleslaw", flag: "🇬🇧", allergen: "G, Fi" },
            ].map(item => (
              <div key={item.name} style={{ background: "#1a1a1a", borderRadius: 10, padding: "12px 16px", marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontWeight: 700, color: "#fff", fontSize: 15 }}>{item.flag} {item.name}</div>
                    <div style={{ color: "#666", fontSize: 12 }}>{item.desc}</div>
                    <div style={{ color: "#f97316", fontSize: 11, marginTop: 3 }}>Allergene: {item.allergen}</div>
                  </div>
                  <div style={{ fontWeight: 800, color: "#f97316", fontSize: 16 }}>{item.price}</div>
                </div>
              </div>
            ))}
            <div style={{ textAlign: "center", background: "#f97316", borderRadius: 10, padding: 10, marginTop: 4 }}>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>📱 QR-Code für Tischkarten</div>
            </div>
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div style={{ background: "#fafafa", padding: "60px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", fontSize: 30, fontWeight: 900, marginBottom: 48, letterSpacing: -0.5 }}>So einfach geht's</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 32 }}>
            {[
              ["📷","Foto hochladen","Foto Ihrer Handgeschriebenen Karte oder Tippen Sie die Gerichte ein"],
              ["🤖","AI verarbeitet","Übersetzt automatisch ins Deutsche, Dänische und Englische · fügt Allergene hinzu"],
              ["🔗","Link & QR teilen","Eigener Link + QR-Code für Tischkarten sofort verfügbar"],
            ].map(([icon, title, desc], i) => (
              <div key={title} style={{ textAlign: "center" }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: i === 1 ? "#f97316" : "#fff", border: i !== 1 ? "2px solid #f0f0f0" : "none", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 16px", boxShadow: i === 1 ? "0 8px 24px rgba(249,115,22,0.3)" : "none" }}>{icon}</div>
                <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 8 }}>{title}</div>
                <div style={{ color: "#777", fontSize: 14, lineHeight: 1.6 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PRICING */}
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "60px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: 30, fontWeight: 900, marginBottom: 8, letterSpacing: -0.5 }}>Preise</h2>
        <p style={{ color: "#777", marginBottom: 36 }}>Kein Vertrag · einmalig oder monatlich</p>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { name: "Einmalig", price: "49€", sub: "einmalig", badge: null, features: ["1 Menü erstellen","QR-Code + Link","3 Sprachen","PDF-Download","6 Monate Updates"], cta: "Jetzt kaufen" },
            { name: "Monatlich", price: "19€", sub: "/Monat", badge: "BELIEBT", features: ["Unbegrenzte Menüs","Tägliche Updates","Eigene Domain (z.B. hafenkueche.menu)","Analytics: welche Gerichte werden geklickt","Saisonale Karten"], cta: "Kostenlos starten", highlight: true },
          ].map(p => (
            <div key={p.name} style={{ background: p.highlight ? "#fff7ed" : "#fff", border: `2px solid ${p.highlight ? "#f97316" : "#f0f0f0"}`, borderRadius: 20, padding: "28px 24px", minWidth: 250, position: "relative" }}>
              {p.badge && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "#f97316", color: "#fff", borderRadius: 100, padding: "4px 14px", fontSize: 11, fontWeight: 800 }}>{p.badge}</div>}
              <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 4 }}>{p.name}</div>
              <div style={{ fontSize: 38, fontWeight: 900, color: "#f97316" }}>{p.price}<span style={{ fontSize: 14, fontWeight: 400, color: "#999" }}> {p.sub}</span></div>
              <div style={{ margin: "16px 0", borderTop: "1px solid #f0f0f0" }} />
              {p.features.map(f => <div key={f} style={{ color: "#555", fontSize: 14, marginBottom: 8, textAlign: "left" }}>✓ {f}</div>)}
              <button onClick={() => nav("/create")} style={{ marginTop: 16, width: "100%", background: p.highlight ? "#f97316" : "#111", color: "#fff", border: "none", borderRadius: 10, padding: "12px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: "center", padding: "24px", color: "#ccc", fontSize: 13, borderTop: "1px solid #f0f0f0" }}>
        © 2026 MenuAI · Rikardo Adler AI Solutions · Flensburg
      </div>
    </div>
  );
}
