
import { useNavigate } from "react-router-dom";

const ANGEBOTE = [
  { name: "Klassische Massage", price: "60 min — 65 €", icon: "💆", desc: "Entspannung pur — Muskeln lösen, Stress abbauen" },
  { name: "Hot Stone Massage", price: "75 min — 85 €", icon: "🪨", desc: "Warme Basaltsteine für tiefe Entspannung und Wärme" },
  { name: "Ayurveda Massage", price: "60 min — 75 €", icon: "🌿", desc: "Ganzheitliche Massage mit Ayurveda-Ölen — Körper & Geist" },
  { name: "Sportmassage", price: "60 min — 70 €", icon: "💪", desc: "Gezielte Behandlung von Muskelverspannungen" },
  { name: "Fußreflexzonenmassage", price: "45 min — 55 €", icon: "🦶", desc: "Entspannung über die Fußreflexzonen — ganzheitlich" },
  { name: "Aromaöl-Massage", price: "75 min — 80 €", icon: "🌸", desc: "Duftöle, sanfte Techniken, vollkommene Ruhe" },
  { name: "Rückenmassage", price: "30 min — 40 €", icon: "🔙", desc: "Gezielt Rücken und Schultern — ideal im Alltag" },
  { name: "Wellness-Paket 2h", price: "120 €", icon: "✨", desc: "Kombinationsbehandlung nach Wahl — inkl. Tee & Entspannungszeit" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#34D399"; const accent2 = "#10B981";
  const grad = `linear-gradient(135deg,${accent},${accent2})`;
  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#020d09", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#020d09", borderBottom:"1px solid #083020", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:26 }}>💆</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff" }}>Massage & Wellness Flensburg</div>
            <div style={{ fontSize:11, color:accent }}>Massagepraxis · Flensburg</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:18, alignItems:"center" }}>
          <a href="#angebote" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Angebote</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#000", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>
      <div style={{ background:"linear-gradient(135deg,#020d09,#041a10)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #083020" }}>
        <div style={{ display:"inline-flex", gap:8, background:"rgba(52,211,153,0.1)", border:"1px solid rgba(52,211,153,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#a7f3d0" }}>
          💆 Entspannung & Wohlbefinden · Online buchbar · Flensburg
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.2rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Entspannen.<br/><span style={{ background:grad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Regenerieren. Wohlfühlen.</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:520, margin:"0 auto 28px", lineHeight:1.6 }}>
          Professionelle Massagen und Wellnessbehandlungen in Flensburg. Klassisch, Hot Stone, Ayurveda und mehr — Termin online buchen!
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#000", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>💆 Termin buchen</button>
          <a href="#angebote" style={{ background:"#041a10", color:"#fff", border:"1px solid #083020", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>Angebote & Preise</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:48, flexWrap:"wrap" }}>
          {[["8+","Massagearten"],["Flensburg","Zentral"],["Online","Buchbar 24/7"],["Geschenk","Gutscheine"]].map(([n,l])=>(
            <div key={l}><div style={{ fontSize:18, fontWeight:800, color:accent }}>{n}</div><div style={{ fontSize:12, color:"#6b7280" }}>{l}</div></div>
          ))}
        </div>
      </div>
      <div id="angebote" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Massagen & Preise</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Für jeden Bedarf das Richtige</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {ANGEBOTE.map(s=>(
            <div key={s.name} style={{ background:"#041a10", border:"1px solid #083020", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:accent, fontWeight:700, fontSize:14, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ background:"#041a10", border:"1px solid #083020", borderRadius:12, padding:18, marginTop:14, textAlign:"center", fontSize:13, color:"#9ca3af" }}>
          🎁 Geschenkgutscheine erhältlich — perfekt für jeden Anlass!
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#000", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Termin buchen →</button>
        </div>
      </div>
      <div id="kontakt" style={{ background:"#041a10", borderTop:"1px solid #083020", padding:"52px 24px" }}>
        <div style={{ maxWidth:580, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontSize:24, fontWeight:700, marginBottom:24 }}>Kontakt & Lage</h2>
          <div style={{ background:"#020d09", border:"1px solid #083020", borderRadius:16, padding:28, marginBottom:18 }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, textAlign:"left" }}>
              {[["Standort","Flensburg"],["Termin","Online buchbar 24/7"],["Öffnungszeiten","Mo–Sa: 09:00–19:00"],["Gutscheine","Erhältlich (auch digital)"]].map(([k,v])=>(
                <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db" }}>{v}</div></div>
              ))}
            </div>
          </div>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#000", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>💆 Jetzt Termin buchen</button>
        </div>
      </div>
      <div style={{ borderTop:"1px solid #083020", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Massage & Wellness Flensburg <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
