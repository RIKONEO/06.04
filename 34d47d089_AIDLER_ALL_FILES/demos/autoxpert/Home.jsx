import { useNavigate } from "react-router-dom";

const SERVICES = [
  { name: "BMW Inspektion", price: "ab 129 €", icon: "🔵", desc: "Vollinspektion nach BMW-Standard — Ölwechsel, Filter, Checks" },
  { name: "Mercedes Service", price: "ab 129 €", icon: "⭐", desc: "A/B/C Service nach Mercedes-Standard" },
  { name: "Fahrzeugdiagnose", price: "ab 49 €", icon: "💻", desc: "Computerdiagnose mit Hersteller-Software für BMW & Mercedes" },
  { name: "Motorüberholung", price: "auf Anfrage", icon: "⚙️", desc: "Motorreparatur und Überholung — Spezialgebiet BMWs" },
  { name: "Getriebe", price: "ab 149 €", icon: "🔩", desc: "Automatik & Schaltgetriebe — Ölwechsel, Reparatur" },
  { name: "Fahrwerk / TÜV", price: "ab 79 €", icon: "🏎️", desc: "Fahrwerksoptimierung, TÜV-Vorbereitung, Achsvermessung" },
  { name: "Sport-Tuning", price: "auf Anfrage", icon: "🏁", desc: "Leistungssteigerung, Chip-Tuning, Sportabgasanlagen" },
  { name: "Alle Marken", price: "ab 89 €", icon: "🔧", desc: "Neben BMW & Mercedes auch alle anderen Marken willkommen" },
];

const TEAM = [
  { name: "André Nissen", role: "KFZ-Meister & Inhaber", icon: "👨‍🔧" },
  { name: "René Lausen", role: "KFZ-Mechatroniker", icon: "🔧" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#3B82F6";
  const accent2 = "#1D4ED8";

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#070910", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#070910", borderBottom:"1px solid #1a2040", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:36, height:36, background:"linear-gradient(135deg,#3B82F6,#1D4ED8)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, fontWeight:800, color:"#fff" }}>X</div>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff", lineHeight:1.1 }}>AutoXpert Technik</div>
            <div style={{ fontSize:11, color:accent }}>André Nissen · BMW & Mercedes Spezialist</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:20, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Leistungen</a>
          <a href="#team" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Team</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#fff", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>

      <div style={{ background:"linear-gradient(135deg,#070910 0%,#0c1128 50%,#070910 100%)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #1a2040" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(59,130,246,0.1)", border:"1px solid rgba(59,130,246,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:24, fontSize:13, color:"#93c5fd" }}>
          ✓ BMW & Mercedes Spezialist · KFZ-Meisterbetrieb · Sophienhof
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.2rem)", fontWeight:800, margin:"0 0 16px", lineHeight:1.1 }}>
          Ihr BMW & Mercedes<br />
          <span style={{ color:accent }}>Spezialist in Flensburg</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:560, margin:"0 auto 16px", lineHeight:1.6 }}>
          AutoXpert Technik — André Nissen & René Lausen. Qualitätsarbeit auf Markenniveau zum fairen Preis.
        </p>
        <div style={{ background:"rgba(59,130,246,0.08)", border:"1px solid rgba(59,130,246,0.2)", borderRadius:10, padding:"12px 20px", display:"inline-block", marginBottom:36, fontSize:14, color:"#93c5fd" }}>
          🏆 BMW & Mercedes mit <strong>Hersteller-Diagnosesoftware</strong> — kein Qualitätsverlust gegenüber der Markenwerkstatt
        </div>
        <br />
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#fff", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>🗓️ Termin buchen</button>
          <a href="tel:046199576549" style={{ background:"#101420", color:"#fff", border:"1px solid #1a2040", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>📞 0461 99576549</a>
        </div>
        <div style={{ display:"flex", gap:36, justifyContent:"center", marginTop:56, flexWrap:"wrap" }}>
          {[["BMW","Mercedes Spezialist"],["2","Meister/Techniker"],["Sophienhof","Am Sophienhof 23"],["Hersteller","Software"]].map(([n,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:800, color:accent }}>{n}</div>
              <div style={{ fontSize:12, color:"#6b7280" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* MARKEN HIGHLIGHT */}
      <div style={{ background:"#0d1020", borderBottom:"1px solid #1a2040", padding:"32px 24px" }}>
        <div style={{ maxWidth:900, margin:"0 auto", display:"flex", gap:20, justifyContent:"center", flexWrap:"wrap", alignItems:"center" }}>
          {[["🔵","BMW","Spezialist"],["⭐","Mercedes-Benz","Spezialist"],["🔵","MINI","Spezialist"],["🔧","Alle anderen","Marken willkommen"]].map(([icon,brand,label])=>(
            <div key={brand} style={{ background:"#131826", border:"1px solid #1a2040", borderRadius:12, padding:"16px 24px", textAlign:"center", minWidth:150 }}>
              <div style={{ fontSize:28, marginBottom:6 }}>{icon}</div>
              <div style={{ fontWeight:700, fontSize:15 }}>{brand}</div>
              <div style={{ color:"#3B82F6", fontSize:12, marginTop:2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:1100, margin:"0 auto" }}>
        <h2 style={{ fontSize:30, fontWeight:700, textAlign:"center", marginBottom:8 }}>Leistungen</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Meisterbetrieb — alles aus einer Hand</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16 }}>
          {SERVICES.map(s=>(
            <div key={s.name} style={{ background:"#0d1020", border:"1px solid #1a2040", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:accent, fontWeight:700, fontSize:14, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:36 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Jetzt echten Termin buchen →</button>
        </div>
      </div>

      <div id="team" style={{ background:"#0d1020", borderTop:"1px solid #1a2040", borderBottom:"1px solid #1a2040", padding:"50px 24px" }}>
        <div style={{ maxWidth:700, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontSize:26, fontWeight:700, marginBottom:8 }}>Das Team</h2>
          <p style={{ color:"#6b7280", marginBottom:36 }}>Zwei Profis, ein Ziel: Ihr Fahrzeug in Bestform</p>
          <div style={{ display:"flex", gap:20, justifyContent:"center", flexWrap:"wrap" }}>
            {TEAM.map(t=>(
              <div key={t.name} style={{ background:"#070910", border:"1px solid #1a2040", borderRadius:14, padding:"24px 32px" }}>
                <div style={{ fontSize:44, marginBottom:12 }}>{t.icon}</div>
                <div style={{ fontWeight:700, fontSize:16 }}>{t.name}</div>
                <div style={{ color:accent, fontSize:13, marginTop:4 }}>{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div id="kontakt" style={{ padding:"60px 24px", maxWidth:660, margin:"0 auto", textAlign:"center" }}>
        <h2 style={{ fontSize:28, fontWeight:700, marginBottom:8 }}>Kontakt</h2>
        <p style={{ color:"#6b7280", marginBottom:32 }}>Am Sophienhof — direkt am Einkaufszentrum</p>
        <div style={{ background:"#0d1020", border:"1px solid #1a2040", borderRadius:16, padding:32, marginBottom:20 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:22, textAlign:"left" }}>
            {[["Adresse","Am Sophienhof 23\n24941 Flensburg"],["Telefon","0461 99576549"],["Öffnungszeiten","Mo–Fr: 08:00–17:00\nSa: nach Vereinbarung"],["Spezialität","BMW · Mercedes-Benz · MINI\nAlle Marken"]].map(([k,v])=>(
              <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db", whiteSpace:"pre-line" }}>{v}</div></div>
            ))}
          </div>
        </div>
        <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>🗓️ Jetzt Termin buchen</button>
      </div>

      <div style={{ borderTop:"1px solid #1a2040", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 AutoXpert Technik GmbH · André Nissen · Am Sophienhof 23 · 24941 Flensburg
        <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
