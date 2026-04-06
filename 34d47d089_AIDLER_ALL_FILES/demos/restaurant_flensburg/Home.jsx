
import { useNavigate } from "react-router-dom";
const SPEISEN = [
  { name:"Vorspeisen", icon:"🥗", desc:"Frische Salate, Suppen, hausgemachte Dips" },
  { name:"Hauptgerichte", icon:"🍽️", desc:"Saisonale Gerichte, Fleisch, Fisch, Vegetarisch" },
  { name:"Burger & Grill", icon:"🍔", desc:"Hausgemachte Burger, Steaks vom Grill, Ribs" },
  { name:"Pasta & Pizza", icon:"🍕", desc:"Frische Pasta, knusprige Steinofen-Pizza" },
  { name:"Fisch & Meeresfrüchte", icon:"🐟", desc:"Frischer Fisch aus der Region — Flensburger Förde" },
  { name:"Desserts", icon:"🍰", desc:"Hausgemachte Kuchen, Torten, Eis" },
  { name:"Getränke & Bar", icon:"🍺", desc:"Flensburger Bier, Weine, Cocktails, Softdrinks" },
  { name:"Business Lunch", icon:"🏢", desc:"Mo–Fr: 3-Gang Mittagsmenü für Gruppen & Teams" },
];
export default function Home() {
  const navigate = useNavigate();
  const accent = "#F87171"; const accent2 = "#DC2626";
  const grad = `linear-gradient(135deg,${accent},${accent2})`;
  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#080201", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#080201", borderBottom:"1px solid #2a0808", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:26 }}>🍽️</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff" }}>Restaurant Flensburg</div>
            <div style={{ fontSize:11, color:accent }}>Tischreservierung · Online buchbar · Flensburg</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:18, alignItems:"center" }}>
          <a href="#speisekarte" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Speisekarte</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Tisch reservieren</button>
        </div>
      </nav>
      <div style={{ background:"linear-gradient(135deg,#080201,#1a0505)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #2a0808" }}>
        <div style={{ display:"inline-flex", gap:8, background:"rgba(248,113,113,0.1)", border:"1px solid rgba(248,113,113,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#fecaca" }}>
          🍽️ Gemütliches Restaurant · Online reservieren · Flensburg
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.2rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Gutes Essen.<br/><span style={{ background:grad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Schöne Momente.</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:520, margin:"0 auto 12px", lineHeight:1.6 }}>
          Frische, saisonale Küche mitten in Flensburg. Perfekt für jeden Anlass — Tisch einfach online reservieren!
        </p>
        <p style={{ color:"#6b7280", fontSize:14, marginBottom:36 }}>Online reservieren — kein Warten am Telefon.</p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>🍽️ Tisch reservieren</button>
          <a href="#speisekarte" style={{ background:"#1a0505", color:"#fff", border:"1px solid #2a0808", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>Speisekarte ansehen</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:48, flexWrap:"wrap" }}>
          {[["Täglich","Geöffnet"],["Flensburg","Innenstadt"],["Online","Tisch reservieren"],["Gruppen","Willkommen"]].map(([n,l])=>(
            <div key={l}><div style={{ fontSize:18, fontWeight:800, color:accent }}>{n}</div><div style={{ fontSize:12, color:"#6b7280" }}>{l}</div></div>
          ))}
        </div>
      </div>
      <div id="speisekarte" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Unsere Küche</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Frisch, regional, lecker</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))", gap:14 }}>
          {SPEISEN.map(s=>(
            <div key={s.name} style={{ background:"#1a0505", border:"1px solid #2a0808", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:8 }}>{s.name}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Jetzt Tisch reservieren →</button>
        </div>
      </div>
      <div id="kontakt" style={{ background:"#1a0505", borderTop:"1px solid #2a0808", padding:"52px 24px" }}>
        <div style={{ maxWidth:580, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontSize:24, fontWeight:700, marginBottom:24 }}>Kontakt & Öffnungszeiten</h2>
          <div style={{ background:"#080201", border:"1px solid #2a0808", borderRadius:16, padding:28, marginBottom:18 }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, textAlign:"left" }}>
              {[["Adresse","Flensburg Innenstadt"],["Öffnungszeiten","Mo–So: 11:00–22:00"],["Küche","bis 21:30 Uhr"],["Reservierung","Online 24/7"]].map(([k,v])=>(
                <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db" }}>{v}</div></div>
              ))}
            </div>
          </div>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>🍽️ Tisch reservieren</button>
        </div>
      </div>
      <div style={{ borderTop:"1px solid #2a0808", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Restaurant Flensburg <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
