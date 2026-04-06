import { useNavigate } from "react-router-dom";

const SERVICES = [
  { name: "Komplettpaket Klein", price: "35–55 €", icon: "🐕", desc: "Waschen, Föhnen, Schneiden, Bürsten — für kleine Hunde" },
  { name: "Komplettpaket Mittel", price: "55–75 €", icon: "🐩", desc: "Waschen, Föhnen, Schneiden, Bürsten — für mittelgroße Hunde" },
  { name: "Komplettpaket Groß", price: "75–110 €", icon: "🦮", desc: "Waschen, Föhnen, Schneiden, Bürsten — für große Hunde" },
  { name: "Waschen & Föhnen", price: "ab 20 €", icon: "🛁", desc: "Hundeshampoo, Fell föhnen und bürsten" },
  { name: "Krallen schneiden", price: "10 €", icon: "✂️", desc: "Sichere Krallenpflege für alle Größen" },
  { name: "Ohren reinigen", price: "8 €", icon: "👂", desc: "Sanfte Ohrenreinigung" },
  { name: "Fell trimmen", price: "ab 25 €", icon: "🎨", desc: "Rassenspezifisches Trimmen nach Wunsch" },
  { name: "Welpen Ersttermin", price: "25 €", icon: "🐾", desc: "Sanfte Erstgewöhnung an den Salon für junge Hunde" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#10B981";

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#060e0a", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#060e0a", borderBottom:"1px solid #0d2018", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:26 }}>🐾</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff", lineHeight:1.1 }}>Kurz by Klein</div>
            <div style={{ fontSize:11, color:accent }}>Hundesalon · Flensburg · Tegelbarg 63</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:20, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Leistungen</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#fff", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>

      <div style={{ background:"linear-gradient(135deg,#060e0a 0%,#0a1a10 50%,#060e0a 100%)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #0d2018" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(16,185,129,0.1)", border:"1px solid rgba(16,185,129,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#6ee7b7" }}>
          ⭐⭐⭐⭐⭐ 4.9 bei 39 Bewertungen · Liebevoll & professionell
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.4rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Ihr Hund verdient<br />
          <span style={{ color:accent }}>das Beste</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:520, margin:"0 auto 14px", lineHeight:1.6 }}>
          Kurz by Klein — liebevolle Hundepflege in Flensburg mit 4.9 Sternen. Jetzt einfach online einen Termin buchen!
        </p>
        <p style={{ color:"#6b7280", fontSize:14, marginBottom:36 }}>
          Kein Telefonieren mehr — buche deinen Wunschtermin direkt hier.
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#fff", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>🐾 Termin buchen</button>
          <a href="tel:" style={{ background:"#0a1a10", color:"#fff", border:"1px solid #1a3025", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>📍 Tegelbarg 63</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:52, flexWrap:"wrap" }}>
          {[["4.9⭐","Google"],["39","Bewertungen"],["Alle","Rassen & Größen"],["NEU","Online buchen"]].map(([n,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:20, fontWeight:800, color:accent }}>{n}</div>
              <div style={{ fontSize:12, color:"#6b7280" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Unsere Leistungen</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Liebevolle Pflege für jeden Hund</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {SERVICES.map(s=>(
            <div key={s.name} style={{ background:"#0a1a10", border:"1px solid #1a3025", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:accent, fontWeight:800, fontSize:16, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ background:"#0a1a10", border:"1px solid #1a3025", borderRadius:12, padding:20, marginTop:20, fontSize:14, color:"#9ca3af", textAlign:"center" }}>
          💡 Preise abhängig von Rasse, Fellzustand und Aufwand. Genauen Preis gerne telefonisch erfragen.
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>🐾 Jetzt Termin buchen →</button>
        </div>
      </div>

      <div id="kontakt" style={{ background:"#0a1a10", borderTop:"1px solid #1a3025", padding:"60px 24px" }}>
        <div style={{ maxWidth:620, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontSize:26, fontWeight:700, marginBottom:8 }}>Kontakt & Öffnungszeiten</h2>
          <p style={{ color:"#6b7280", marginBottom:28 }}>Wir freuen uns auf euren Besuch 🐾</p>
          <div style={{ background:"#060e0a", border:"1px solid #1a3025", borderRadius:16, padding:28, marginBottom:18 }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, textAlign:"left" }}>
              {[["Adresse","Tegelbarg 63\nFlensburg"],["Öffnungszeiten","Mo–Fr: 09:00–17:00\nSa: 09:00–14:00"],["Online Buchung","Jetzt NEU!\nRund um die Uhr buchbar"],["Bewertung","4.9 ⭐ (39 Google-Bewertungen)"]].map(([k,v])=>(
                <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db", whiteSpace:"pre-line" }}>{v}</div></div>
              ))}
            </div>
          </div>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>🐾 Termin buchen</button>
        </div>
      </div>

      <div style={{ borderTop:"1px solid #0d2018", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Kurz by Klein — Hundesalon · Tegelbarg 63 · Flensburg
        <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
