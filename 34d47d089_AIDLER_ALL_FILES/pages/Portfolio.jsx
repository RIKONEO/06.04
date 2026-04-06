import { useState } from "react";

const BRAND = {
  name: "AIDLER",
  tagline: "AI-Software für europäische Betriebe",
  color: "#6366f1",
  accent: "#a78bfa",
};

const PRODUCTS = [
  { id: "handwerkpro", name: "HandwerkPro", emoji: "🔨", tagline: "Das digitale Büro für Handwerker", desc: "Aufträge · Kunden · Rechnungen · Routenplanung — alles in einer App. Der deutsche Jobber.", price: "ab 79€/Mo", color: "#f97316", targets: ["Elektriker","Klempner","HVAC","Reinigung","Bau"], pitch: "1 Mio.+ Handwerksbetriebe in DE nutzen noch Excel. 2h täglich Zeitverschwendung.", category: "Field Service", hot: true },
  { id: "bewertungski", name: "BewertungsKI", emoji: "⭐", tagline: "Mehr Google-Sterne. Automatisch.", desc: "SMS nach dem Besuch → Google-Bewertung. AI antwortet auf alle Bewertungen. Reputation auf Autopilot.", price: "ab 49€/Mo", color: "#f59e0b", targets: ["Restaurants","Arztpraxen","Hotels","Handwerk","Shops"], pitch: "93% der Kunden lesen Bewertungen. Wer nicht antwortet verliert.", category: "Marketing", hot: true },
  { id: "sprachagent", name: "SprachAgent", emoji: "🎙️", tagline: "Ihr Telefon. Beantwortet sich selbst.", desc: "AI nimmt Anrufe entgegen, bucht Termine, beantwortet Fragen — in Ihrer Sprache, mit Ihrer Stimme.", price: "ab 149€/Mo", color: "#8b5cf6", targets: ["Arztpraxen","Zahnärzte","Handwerk","Tierärzte","Coaches"], pitch: "Jede verpasste Anfrage ist Geld. AI ist 24/7 erreichbar — für €149/Monat.", category: "AI Agents", hot: true },
  { id: "fotografenburo", name: "FotografenBüro", emoji: "📷", tagline: "CRM für Fotografen. Endlich.", desc: "Buchung + Vertrag + Galerie-Lieferung + Rechnung. Ein Tool statt fünf Apps.", price: "ab 29€/Mo", color: "#ec4899", targets: ["Fotografen","Videografen","Hochzeitsfotografen"], pitch: "Fotografen verlieren 8h/Woche mit Admin. FotografenBüro gibt sie zurück.", category: "Niche CRM" },
  { id: "therapieburo", name: "TherapieBüro", emoji: "🧠", tagline: "Software für Solo-Therapeuten", desc: "DSGVO-konform · Terminbuchung · AI-Sessionnotizen · GKV/PKV-Abrechnung. Alles für €49/Monat.", price: "ab 49€/Mo", color: "#14b8a6", targets: ["Psychologen","Therapeuten","Coaches","Heilpraktiker"], pitch: "30.000+ Therapeuten in DE. Kein einziges einfaches deutsches Tool.", category: "Niche CRM" },
  { id: "freelancerburo", name: "FreelancerBüro", emoji: "💼", tagline: "Angebot → Vertrag → Rechnung → Fertig", desc: "Das All-in-One Tool für Freelancer. AI schreibt Angebote, Verträge generiert, Rechnung mit DATEV-Export.", price: "ab 19€/Mo", color: "#06b6d4", targets: ["Freelancer","Designer","Entwickler","Berater","Texter"], pitch: "Zwischen Lexoffice (zu buchhalterisch) und nichts gibt es eine Lücke. Das ist FreelancerBüro.", category: "Finance & Admin" },
  { id: "angebotgpt", name: "AngebotGPT", emoji: "✍️", tagline: "Professionelles Angebot in 3 Minuten", desc: "Gewerk + Positionen antippen → druckfertiges Angebot mit Preisliste, Fotos und digitaler Unterschrift.", price: "ab 39€/Mo", color: "#22c55e", targets: ["Handwerk","Bau","Reinigung","Gartenbau","IT"], pitch: "Wer schneller anbietet gewinnt. Konkurrenz braucht 3 Tage — AngebotGPT 3 Minuten.", category: "Field Service" },
  { id: "inhaltai", name: "InhaltAI", emoji: "🎬", tagline: "1 Video → 10 Formate. Auf Deutsch.", desc: "Content hochladen → AI erstellt Shorts, Reels, LinkedIn-Posts, Newsletter — alles auf Deutsch, mit deutschen Hashtags.", price: "ab 29€/Mo", color: "#a78bfa", targets: ["YouTuber","TikToker","Podcaster","KMU","Coaches"], pitch: "Kein einziges Content-Repurposing-Tool ist auf Deutsch gebaut. InhaltAI ist das erste.", category: "Marketing" },
  // existing products
  { id: "ai_twin", name: "AI Twin", emoji: "🤖", tagline: "Ihr digitaler Doppelgänger", desc: "KI die genau wie Sie schreibt und antwortet. Kunden bekommen 24/7 Antworten.", price: "99€/Mo", color: "#6366f1", targets: ["Steuerberater","Rechtsanwälte","Ärzte","Coaches"], pitch: "Im Urlaub erreichbar sein — ohne im Urlaub zu arbeiten.", category: "AI Agents" },
  { id: "compliance_bot", name: "ComplianceBot", emoji: "🛡️", tagline: "DSGVO-Check in 3 Minuten", desc: "10-Fragen-Check findet alle rechtlichen Lücken und generiert Dokumente automatisch.", price: "49–149€/Mo", color: "#6366f1", targets: ["Alle Branchen","Handwerk","Gastronomie"], pitch: "73% der KMU haben kritische Lücken — wissen es nicht.", category: "Legal" },
  { id: "gutachten_gpt", name: "GutachtenGPT", emoji: "📄", tagline: "Gutachten in 2 Minuten", desc: "Schaden beschreiben → gerichtsverwertbares Gutachten als PDF.", price: "9€/Stück · 99€/Mo", color: "#d97706", targets: ["KFZ-Gutachter","Bausachverständige","Versicherungen"], pitch: "1h Schreibarbeit → 2 Minuten. Bei 10 Gutachten = 8h gespart.", category: "Legal" },
  { id: "menu_ai", name: "MenuAI", emoji: "🍽️", tagline: "Digitales Menü in 60 Sekunden", desc: "Foto → Menü auf DE/DK/EN mit QR-Code. Allergene automatisch.", price: "19–49€", color: "#f97316", targets: ["Restaurants","Cafés","Catering","Bars"], pitch: "30% Flensburger Gäste aus Dänemark. Dänische Karte = mehr Umsatz.", category: "Hospitality" },
];

const CATEGORIES = ["Alle", "Field Service", "AI Agents", "Marketing", "Niche CRM", "Finance & Admin", "Legal", "Hospitality"];

const INDUSTRIES = [
  { name: "🔧 Handwerk & Bau", products: ["handwerkpro","angebotgpt","compliance_bot","gutachten_gpt","freelancerburo"] },
  { name: "🍽️ Gastronomie", products: ["menu_ai","bewertungski","ai_twin","compliance_bot"] },
  { name: "💆 Medizin & Therapie", products: ["therapieburo","sprachagent","bewertungski","compliance_bot"] },
  { name: "📷 Kreative & Freelancer", products: ["fotografenburo","freelancerburo","inhaltai","angebotgpt"] },
  { name: "🏠 Reinigung & Service", products: ["handwerkpro","angebotgpt","bewertungski","compliance_bot"] },
  { name: "⚖️ Beratung & Recht", products: ["ai_twin","compliance_bot","freelancerburo"] },
  { name: "🎬 Content & Marketing", products: ["inhaltai","bewertungski","ai_twin"] },
];

export default function Portfolio() {
  const [tab, setTab] = useState("products");
  const [cat, setCat] = useState("Alle");
  const [selInd, setSelInd] = useState(null);
  const [hov, setHov] = useState(null);
  const [contactSent, setContactSent] = useState(false);

  const filtered = cat === "Alle" ? PRODUCTS : PRODUCTS.filter(p => p.category === cat);

  return (
    <div style={{ fontFamily: "'Inter',-apple-system,sans-serif", background: "#06060f", minHeight: "100vh", color: "#fff" }}>

      {/* AMBIENT GLOW */}
      <div style={{ position: "fixed", inset: 0, background: "radial-gradient(ellipse 80% 40% at 50% -10%, rgba(99,102,241,0.14), transparent)", pointerEvents: "none", zIndex: 0 }} />

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(6,6,15,0.88)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "0 32px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg,#6366f1,#a78bfa)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 14, color: "#fff", letterSpacing: -0.5 }}>AI</div>
          <div>
            <span style={{ fontWeight: 900, fontSize: 17, letterSpacing: -0.5 }}>AIDLER</span>
            <span style={{ fontSize: 10, color: "#6366f1", fontWeight: 700, marginLeft: 8, letterSpacing: 1 }}>AI SOLUTIONS</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {[["products","Produkte"],["industries","Branchen"],["contact","Kontakt"]].map(([t,l]) => (
            <button key={t} onClick={() => setTab(t)} style={{ background: tab===t ? "rgba(99,102,241,0.15)" : "transparent", color: tab===t ? "#a5b4fc" : "#64748b", border: tab===t ? "1px solid rgba(99,102,241,0.3)" : "1px solid transparent", borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>{l}</button>
          ))}
        </div>
      </nav>

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* HERO */}
        <div style={{ maxWidth: 920, margin: "0 auto", padding: "70px 24px 52px", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 100, padding: "6px 18px", fontSize: 12, color: "#a5b4fc", fontWeight: 700, marginBottom: 26, letterSpacing: 0.3 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block", boxShadow: "0 0 6px #22c55e" }} />
            {PRODUCTS.length} AI-Produkte · Europa-first · DSGVO-konform
          </div>
          <h1 style={{ fontSize: "clamp(40px,7vw,72px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: -3, margin: "0 0 18px" }}>
            AI-Software<br />
            <span style={{ background: "linear-gradient(90deg,#6366f1,#a78bfa,#ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Made for Europe.</span>
          </h1>
          <p style={{ fontSize: 19, color: "#64748b", maxWidth: 540, margin: "0 auto 36px", lineHeight: 1.7 }}>
            US-bewährte SaaS-Modelle. Für deutsche Betriebe gebaut. DSGVO. Auf Deutsch. Server in Deutschland.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => setTab("industries")} style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 12, padding: "13px 28px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>Meine Branche →</button>
            <button onClick={() => setTab("contact")} style={{ background: "transparent", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 12, padding: "13px 28px", fontWeight: 600, fontSize: 16, cursor: "pointer" }}>Kostenlose Demo</button>
          </div>

          {/* STATS */}
          <div style={{ display: "flex", justifyContent: "center", marginTop: 52, borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)", flexWrap: "wrap" }}>
            {[["12+","Produkte"],["8","Branchen"],["ab 19€","/ Monat"],["🇩🇪","Server DE"]].map(([v,l],i) => (
              <div key={l} style={{ padding: "20px 36px", borderRight: i<3 ? "1px solid rgba(255,255,255,0.04)" : "none", textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 900, background: "linear-gradient(135deg,#6366f1,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{v}</div>
                <div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== PRODUCTS ===== */}
        {tab === "products" && (
          <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 24px 80px" }}>
            {/* HOT badge row */}
            <div style={{ background: "rgba(249,115,22,0.06)", border: "1px solid rgba(249,115,22,0.15)", borderRadius: 14, padding: "14px 20px", marginBottom: 24, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <span style={{ fontSize: 12, color: "#f97316", fontWeight: 800, letterSpacing: 1 }}>🔥 NEU IN 2026</span>
              {PRODUCTS.filter(p=>p.hot).map(p => (
                <span key={p.id} style={{ background: p.color+"22", color: p.color, borderRadius: 100, padding: "3px 12px", fontSize: 12, fontWeight: 700 }}>{p.emoji} {p.name}</span>
              ))}
              <span style={{ fontSize: 12, color: "#64748b", marginLeft: "auto" }}>Keine europäische Alternative bisher</span>
            </div>

            {/* FILTER */}
            <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
              {CATEGORIES.map(c => (
                <button key={c} onClick={() => setCat(c)} style={{ background: cat===c ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.03)", color: cat===c ? "#a5b4fc" : "#64748b", border: "1px solid "+(cat===c ? "rgba(99,102,241,0.4)" : "rgba(255,255,255,0.06)"), borderRadius: 100, padding: "6px 16px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>{c}</button>
              ))}
            </div>

            {/* GRID */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 14 }}>
              {filtered.map(p => (
                <div key={p.id}
                  onMouseEnter={() => setHov(p.id)} onMouseLeave={() => setHov(null)}
                  style={{ background: hov===p.id ? "rgba(99,102,241,0.05)" : "rgba(255,255,255,0.02)", border: "1px solid "+(hov===p.id ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.05)"), borderRadius: 18, padding: 22, transition: "all 0.15s", position: "relative" }}
                >
                  {p.hot && <div style={{ position: "absolute", top: 14, right: 14, background: "#f97316", color: "#fff", borderRadius: 6, padding: "2px 8px", fontSize: 10, fontWeight: 800 }}>NEU</div>}
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 13, background: p.color+"22", border: "1px solid "+p.color+"44", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{p.emoji}</div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 15, color: "#f1f5f9" }}>{p.name}</div>
                      <div style={{ fontSize: 10, color: "#475569", fontWeight: 700, letterSpacing: 0.5 }}>{p.category.toUpperCase()}</div>
                    </div>
                    <div style={{ marginLeft: "auto", background: p.color+"22", color: p.color, borderRadius: 8, padding: "3px 9px", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap", flexShrink: 0 }}>{p.price}</div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: "#cbd5e1", marginBottom: 6 }}>{p.tagline}</div>
                  <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6, marginBottom: 12 }}>{p.desc}</div>
                  <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 9, padding: "9px 12px", fontSize: 12, color: "#94a3b8", fontStyle: "italic", marginBottom: 12 }}>💡 {p.pitch}</div>
                  <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 14 }}>
                    {p.targets.slice(0,3).map(t => <span key={t} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 100, padding: "2px 9px", fontSize: 11, color: "#94a3b8" }}>{t}</span>)}
                  </div>
                  <button onClick={() => setTab("contact")} style={{ width: "100%", background: p.color+"18", color: p.color, border: "1px solid "+p.color+"44", borderRadius: 10, padding: "9px", fontWeight: 700, cursor: "pointer", fontSize: 13 }}>Demo anfragen →</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== INDUSTRIES ===== */}
        {tab === "industries" && (
          <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px 80px" }}>
            <h2 style={{ fontSize: 26, fontWeight: 900, marginBottom: 6, letterSpacing: -0.5 }}>Für Ihre Branche</h2>
            <p style={{ color: "#64748b", marginBottom: 24, fontSize: 14 }}>Klicken Sie auf Ihre Branche.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 12, marginBottom: 24 }}>
              {INDUSTRIES.map(ind => (
                <div key={ind.name} onClick={() => setSelInd(selInd?.name===ind.name ? null : ind)}
                  style={{ background: selInd?.name===ind.name ? "rgba(99,102,241,0.1)" : "rgba(255,255,255,0.02)", border: "1px solid "+(selInd?.name===ind.name ? "rgba(99,102,241,0.4)" : "rgba(255,255,255,0.05)"), borderRadius: 14, padding: "18px 20px", cursor: "pointer", transition: "all 0.15s" }}>
                  <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6 }}>{ind.name}</div>
                  <div style={{ fontSize: 12, color: "#475569" }}>{ind.products.length} passende Produkte</div>
                </div>
              ))}
            </div>
            {selInd && (
              <div style={{ background: "rgba(99,102,241,0.05)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 20, padding: 24 }}>
                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>{selInd.name}</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 10 }}>
                  {selInd.products.map(pid => {
                    const p = PRODUCTS.find(x => x.id === pid); if (!p) return null;
                    return (
                      <div key={pid} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 12, padding: "14px 16px", border: "1px solid "+p.color+"22" }}>
                        <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                          <span style={{ fontSize: 20 }}>{p.emoji}</span>
                          <div><div style={{ fontWeight: 700, fontSize: 13 }}>{p.name}</div><div style={{ fontSize: 11, color: p.color, fontWeight: 600 }}>{p.price}</div></div>
                        </div>
                        <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.5 }}>{p.pitch}</div>
                      </div>
                    );
                  })}
                </div>
                <button onClick={() => setTab("contact")} style={{ marginTop: 18, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 12, padding: "13px 24px", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>
                  Kostenlose Demo für {selInd.name.replace(/^\S+\s/,"")} →
                </button>
              </div>
            )}
          </div>
        )}

        {/* ===== CONTACT ===== */}
        {tab === "contact" && (
          <div style={{ maxWidth: 660, margin: "0 auto", padding: "0 24px 80px" }}>
            <div style={{ background: "linear-gradient(135deg,rgba(99,102,241,0.12),rgba(139,92,246,0.08))", border: "1px solid rgba(99,102,241,0.22)", borderRadius: 22, padding: 36, marginBottom: 18 }}>
              <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 26 }}>
                <div style={{ width: 66, height: 66, borderRadius: 18, background: "linear-gradient(135deg,#6366f1,#a78bfa)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 24, color: "#fff", flexShrink: 0 }}>AI</div>
                <div>
                  <div style={{ fontWeight: 900, fontSize: 22, letterSpacing: -0.5 }}>AIDLER</div>
                  <div style={{ color: "#a5b4fc", fontWeight: 600, fontSize: 14 }}>AI Solutions · Flensburg</div>
                  <div style={{ color: "#475569", fontSize: 12, marginTop: 2 }}>Europa-first AI Software für lokale Betriebe</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 22 }}>
                {[["📍","Standort","Flensburg · SH · DE"],["🕐","Reaktion","< 2 Stunden"],["💰","Preise","19€ – 299€ / Mo"],["🎯","Demo","Kostenlos · 20 Min."]].map(([icon,label,val]) => (
                  <div key={label} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 11, padding: "12px 14px" }}>
                    <div style={{ fontSize: 16, marginBottom: 3 }}>{icon}</div>
                    <div style={{ fontSize: 10, color: "#475569", fontWeight: 700, marginBottom: 2, letterSpacing: 0.5 }}>{label.toUpperCase()}</div>
                    <div style={{ fontSize: 13, color: "#e2e8f0" }}>{val}</div>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 18 }}>
                <div style={{ fontSize: 11, color: "#475569", fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>WAS PASSIERT IM DEMO-CALL</div>
                {["15 Min.: Ich zeige das Produkt live in Aktion für Ihren Betrieb","5 Min.: Ich erkläre konkret was ich einrichte und was es kostet","Sie entscheiden — kein Druck, kein Vertrag, kein Bullshit"].map(s => (
                  <div key={s} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                    <span style={{ color: "#22c55e", fontWeight: 700, flexShrink: 0 }}>✓</span>
                    <span style={{ fontSize: 13, color: "#94a3b8" }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>

            {!contactSent ? (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, padding: 28 }}>
                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 18 }}>Demo anfragen</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {["Ihr Name *","Betrieb / Firma *","Telefon oder E-Mail *"].map(ph => (
                    <input key={ph} placeholder={ph} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 10, padding: "12px 14px", color: "#fff", fontSize: 14, outline: "none", fontFamily: "inherit" }} />
                  ))}
                  <select defaultValue="" style={{ background: "rgba(15,15,30,0.9)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 10, padding: "12px 14px", color: "#94a3b8", fontSize: 14, outline: "none" }}>
                    <option value="">Branche wählen...</option>
                    {INDUSTRIES.map(i => <option key={i.name} style={{ background: "#111" }}>{i.name}</option>)}
                  </select>
                  <textarea rows={3} placeholder="Was ist Ihr größtes Problem? (optional)" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 10, padding: "12px 14px", color: "#fff", fontSize: 14, resize: "none", outline: "none", fontFamily: "inherit" }} />
                  <button onClick={() => setContactSent(true)} style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 12, padding: "15px", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
                    Demo anfragen →
                  </button>
                  <div style={{ textAlign: "center", fontSize: 12, color: "#334155" }}>Kostenlos · Unverbindlich · Kein Vertrag</div>
                </div>
              </div>
            ) : (
              <div style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: 20, padding: 40, textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Anfrage erhalten!</div>
                <div style={{ color: "#94a3b8", fontSize: 14 }}>Ich melde mich innerhalb von 2 Stunden bei Ihnen.</div>
              </div>
            )}

            <div style={{ marginTop: 16, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)", borderRadius: 14, padding: 18 }}>
              <div style={{ fontSize: 11, color: "#475569", fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>ALLE AIDLER PRODUKTE</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                {PRODUCTS.map(p => (
                  <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <span style={{ fontSize: 13 }}>{p.emoji}</span>
                    <span style={{ fontSize: 12, color: "#64748b" }}>{p.name}</span>
                    <span style={{ fontSize: 11, color: "#334155", marginLeft: "auto" }}>{p.price.split("·")[0].trim()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.04)", padding: "20px 32px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <div style={{ fontSize: 12, color: "#1e293b" }}>© 2026 <span style={{ color: "#6366f1", fontWeight: 700 }}>AIDLER</span> · AI Solutions · Flensburg · Deutschland</div>
        <div style={{ fontSize: 12, color: "#1e293b" }}>DSGVO · Server DE · Europa-first</div>
      </div>
    </div>
  );
}
