
import { useNavigate } from "react-router-dom";
const BEHANDLUNGEN = [
  { name:"Gesichtsbehandlung Classic", price:"60 min — 65 €", icon:"🌸", desc:"Reinigung, Peeling, Maske, Pflege — für frische Haut" },
  { name:"Anti-Aging Behandlung", price:"75 min — 90 €", icon:"✨", desc:"Lifting, Faltenreduktion, Kollagen-Booster" },
  { name:"Microneedling", price:"80 min — 120 €", icon:"💎", desc:"Micro-Nadeln für straffere Haut und Pigmentreduktion" },
  { name:"Hyaluron Behandlung", price:"60 min — 95 €", icon:"💧", desc:"Tiefe Feuchtigkeitspflege mit Hyaluron" },
  { name:"Augenbrauen stylen", price:"30 min — 25 €", icon:"🖌️", desc:"Zupfen, Formen, Färben — perfekte Brauen" },
  { name:"Wimpernwelle", price:"45 min — 45 €", icon:"👁️", desc:"Natürliche Wimpern liften und tönen" },
  { name:"Maniküre", price:"45 min — 35 €", icon:"💅", desc:"Pflegemaniküre mit Lack oder ohne" },
  { name:"Peeling & Körperpflege", price:"60 min — 70 €", icon:"🛁", desc:"Ganzkörperpeeling und Körperpflegebehandlung" },
];
export default function Home() {
  const navigate = useNavigate();
  const accent = "#F9A8D4"; const accent2 = "#EC4899";
  const grad = `linear-gradient(135deg,${accent},${accent2})`;
  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#08030a", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#08030a", borderBottom:"1px solid #280518", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:26 }}>🌸</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff" }}>Kosmetikstudio Flensburg</div>
            <div style={{ fontSize:11, color:accent }}>Kosmetik & Beauty · Flensburg</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:18, alignItems:"center" }}>
          <a href="#behandlungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Behandlungen</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>
      <div style={{ background:"linear-gradient(135deg,#08030a,#180510)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #280518" }}>
        <div style={{ display:"inline-flex", gap:8, background:"rgba(249,168,212,0.1)", border:"1px solid rgba(249,168,212,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#fbcfe8" }}>
          🌸 Professionelle Kosmetik · Online buchbar · Flensburg
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.2rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Schönheit<br/><span style={{ background:grad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>von innen und außen.</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:520, margin:"0 auto 12px", lineHeight:1.6 }}>
          Professionelle Kosmetikbehandlungen in Flensburg — Gesichtspflege, Anti-Aging, Microneedling und mehr. Jetzt Termin buchen!
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>🌸 Termin buchen</button>
          <a href="#behandlungen" style={{ background:"#180510", color:"#fff", border:"1px solid #280518", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>Behandlungen & Preise</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:48, flexWrap:"wrap" }}>
          {[["Premium","Pflegeprodukte"],["Flensburg","Zentral"],["Online","24/7 buchbar"],["Gutscheine","Erhältlich"]].map(([n,l])=>(
            <div key={l}><div style={{ fontSize:18, fontWeight:800, color:accent }}>{n}</div><div style={{ fontSize:12, color:"#6b7280" }}>{l}</div></div>
          ))}
        </div>
      </div>
      <div id="behandlungen" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Behandlungen & Preise</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Für strahlende Haut und wohliges Körpergefühl</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {BEHANDLUNGEN.map(s=>(
            <div key={s.name} style={{ background:"#180510", border:"1px solid #280518", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:accent, fontWeight:700, fontSize:14, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ background:"#180510", border:"1px solid #280518", borderRadius:12, padding:18, marginTop:14, textAlign:"center", fontSize:13, color:"#9ca3af" }}>
          🎁 Geschenkgutscheine für alle Behandlungen erhältlich
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Jetzt Termin buchen →</button>
        </div>
      </div>
      <div id="kontakt" style={{ background:"#180510", borderTop:"1px solid #280518", padding:"52px 24px" }}>
        <div style={{ maxWidth:580, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontSize:24, fontWeight:700, marginBottom:24 }}>Kontakt</h2>
          <div style={{ background:"#08030a", border:"1px solid #280518", borderRadius:16, padding:28, marginBottom:18 }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, textAlign:"left" }}>
              {[["Standort","Flensburg"],["Termin","Online 24/7"],["Öffnungszeiten","Di–Sa: 09:00–18:00"],["Gutscheine","Auch digital"]].map(([k,v])=>(
                <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db" }}>{v}</div></div>
              ))}
            </div>
          </div>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>🌸 Termin buchen</button>
        </div>
      </div>
      <div style={{ borderTop:"1px solid #280518", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Kosmetikstudio Flensburg <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
