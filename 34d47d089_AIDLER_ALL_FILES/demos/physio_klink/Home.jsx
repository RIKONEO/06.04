import { useNavigate } from "react-router-dom";

const SERVICES = [
  { name: "Krankengymnastik", price: "42 €", icon: "🏃", desc: "Aktive Therapie zur Verbesserung von Bewegung, Kraft und Koordination" },
  { name: "Manuelle Therapie", price: "47 €", icon: "🙌", desc: "Gelenk- und Weichteilbehandlung bei Rücken-, Nacken- und Gelenkbeschwerden" },
  { name: "Lymphdrainage", price: "42 €", icon: "💧", desc: "Entstauungstherapie bei Schwellungen und Ödemen" },
  { name: "Massage", price: "42 €", icon: "💆", desc: "Klassische Massage zur Entspannung und Durchblutungsförderung" },
  { name: "Fango / Wärme", price: "10 €", icon: "🌡️", desc: "Wärmetherapie zur Muskelentspannung" },
  { name: "Elektrotherapie", price: "12 €", icon: "⚡", desc: "TENS, Ultraschall, Iontophorese" },
  { name: "KG auf neurolog. Basis", price: "47 €", icon: "🧠", desc: "Bobath / PNF für neurologisch betroffene Patienten" },
  { name: "Hausbesuche", price: "auf Anfrage", icon: "🏠", desc: "Behandlung bei Ihnen zu Hause möglich" },
];

const TEAM = [
  { name: "Vladimir Klink", role: "Physiotherapeut & Inhaber", icon: "👨‍⚕️" },
  { name: "Team Klink", role: "6 weitere Therapeuten", icon: "👥" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#7C3AED";

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#0b0d14", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#0b0d14", borderBottom:"1px solid #1e1f2e", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:26 }}>🩺</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff", lineHeight:1.1 }}>Krankengymnastik Klink</div>
            <div style={{ fontSize:11, color:accent }}>Vladimir Klink · Flensburg Weiche</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:22, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Leistungen</a>
          <a href="#team" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Team</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#fff", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>

      <div style={{ background:"linear-gradient(135deg,#0b0d14 0%,#12102a 50%,#0b0d14 100%)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #1e1f2e" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(124,58,237,0.1)", border:"1px solid rgba(124,58,237,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:24, fontSize:13, color:"#a78bfa" }}>
          ✓ 7-köpfiges Team · Kassenärztlich zugelassen · Weiche
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.2rem)", fontWeight:800, margin:"0 0 16px", lineHeight:1.1 }}>
          Physiotherapie für<br />
          <span style={{ color:accent }}>Flensburg & Umgebung</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:560, margin:"0 auto 40px", lineHeight:1.6 }}>
          Krankengymnastik Klink — modernes 7-Therapeuten-Team für alle Altersgruppen. Kassenärztlich zugelassen, faire Selbstzahlerpreise.
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#fff", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>🗓️ Termin buchen</button>
          <a href="tel:046190937580" style={{ background:"#141420", color:"#fff", border:"1px solid #2a2a40", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>📞 0461 9093 758</a>
        </div>
        <div style={{ display:"flex", gap:36, justifyContent:"center", marginTop:56, flexWrap:"wrap" }}>
          {[["7","Therapeuten"],["Alle","Kassen"],["Weiche","Husumer Str. 310"],["Mo–Fr","nach Vereinb."]].map(([n,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:22, fontWeight:800, color:accent }}>{n}</div>
              <div style={{ fontSize:12, color:"#6b7280" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:1100, margin:"0 auto" }}>
        <h2 style={{ fontSize:30, fontWeight:700, textAlign:"center", marginBottom:8 }}>Unsere Leistungen</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Kassen- und Privatleistungen · Alle Behandlungsformen</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16 }}>
          {SERVICES.map(s=>(
            <div key={s.name} style={{ background:"#111827", border:"1px solid #1e1f2e", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:accent, fontWeight:700, fontSize:14, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:36 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Jetzt Termin vereinbaren →</button>
        </div>
      </div>

      <div id="team" style={{ background:"#111827", borderTop:"1px solid #1e1f2e", borderBottom:"1px solid #1e1f2e", padding:"60px 24px" }}>
        <div style={{ maxWidth:800, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontSize:28, fontWeight:700, marginBottom:8 }}>Unser Team</h2>
          <p style={{ color:"#6b7280", marginBottom:40 }}>Erfahren, engagiert, persönlich</p>
          <div style={{ display:"flex", gap:20, justifyContent:"center", flexWrap:"wrap" }}>
            {TEAM.map(t=>(
              <div key={t.name} style={{ background:"#0b0d14", border:"1px solid #1e1f2e", borderRadius:14, padding:"24px 28px", minWidth:180 }}>
                <div style={{ fontSize:44, marginBottom:12 }}>{t.icon}</div>
                <div style={{ fontWeight:700, fontSize:15 }}>{t.name}</div>
                <div style={{ color:accent, fontSize:12, marginTop:4 }}>{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div id="kontakt" style={{ padding:"60px 24px", maxWidth:660, margin:"0 auto", textAlign:"center" }}>
        <h2 style={{ fontSize:28, fontWeight:700, marginBottom:8 }}>Kontakt</h2>
        <p style={{ color:"#6b7280", marginBottom:32 }}>Wir sind für Sie da</p>
        <div style={{ background:"#111827", border:"1px solid #1e1f2e", borderRadius:16, padding:32, marginBottom:20 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:22, textAlign:"left" }}>
            {[["Adresse","Husumer Straße 310\n24941 Flensburg"],["Telefon","0461 9093 758"],["E-Mail","vladi.klink@web.de"],["Öffnungszeiten","Mo–Fr nach Vereinbarung\nParkplätze vorhanden"]].map(([k,v])=>(
              <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db", whiteSpace:"pre-line" }}>{v}</div></div>
            ))}
          </div>
        </div>
        <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>🗓️ Jetzt Termin buchen</button>
      </div>

      <div style={{ borderTop:"1px solid #1e1f2e", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Krankengymnastik Klink · Vladimir Klink · Husumer Straße 310 · 24941 Flensburg
        <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
