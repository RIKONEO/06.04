import { useNavigate } from "react-router-dom";

const SERVICES = [
  { name: "Wimpernverlängerung Klassisch", price: "60 €", icon: "👁️", desc: "Natürlicher Look — ein Haar pro Naturwimper" },
  { name: "Wimpernverlängerung Volume", price: "80 €", icon: "✨", desc: "2D–4D Volume für mehr Fülle und Drama" },
  { name: "Mega Volume / Russian Volume", price: "100 €", icon: "🌟", desc: "5D–10D für maximalen Wow-Effekt" },
  { name: "Refill Klassisch", price: "35 €", icon: "🔄", desc: "Nachfüllen nach 2–3 Wochen" },
  { name: "Refill Volume", price: "50 €", icon: "🔄", desc: "Volume Nachfüllen nach 2–3 Wochen" },
  { name: "Lash Lifting & Tinting", price: "65 €", icon: "🪄", desc: "Natürliche Wimpern heben & färben — hält 6–8 Wochen" },
  { name: "Browlamination", price: "50 €", icon: "🎨", desc: "Perfekte Augenbrauen für bis zu 8 Wochen" },
  { name: "Brow Henna", price: "35 €", icon: "🖌️", desc: "Augenbrauen formen & mit Henna färben" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#C084FC";
  const accent2 = "#7C3AED";

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#06030d", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#06030d", borderBottom:"1px solid #1a0f2e", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:26 }}>👁️</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff", lineHeight:1.1 }}>Wimpern Ekstase</div>
            <div style={{ fontSize:11, color:accent }}>by Natalja Fomin · Wimpernverlängerung · Flensburg</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:20, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Leistungen</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>

      <div style={{ background:"linear-gradient(135deg,#06030d 0%,#110820 50%,#06030d 100%)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #1a0f2e" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(192,132,252,0.1)", border:"1px solid rgba(192,132,252,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#e9d5ff" }}>
          ⭐⭐⭐⭐⭐ 5.0 bei 22 Bewertungen · Lash-Spezialistin in Flensburg
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.4rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Wimpern die<br />
          <span style={{ background:`linear-gradient(135deg,${accent},${accent2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>verzaubern</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:520, margin:"0 auto 12px", lineHeight:1.6 }}>
          Wimpern Ekstase by Natalja Fomin — professionelle Wimpernverlängerung, Lash Lifting & Brow-Behandlungen in Flensburg.
        </p>
        <p style={{ color:"#6b7280", fontSize:14, marginBottom:36 }}>
          5,0 Sterne · Jetzt einfach online buchen!
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>👁️ Termin buchen</button>
          <a href="#leistungen" style={{ background:"#110820", color:"#fff", border:`1px solid #2a1540`, borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>Leistungen ansehen</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:52, flexWrap:"wrap" }}>
          {[["5.0⭐","22 Bewertungen"],["Solo-Studio","Persönlich & intim"],["Flensburg","Beate-Rotermund-Str."],["Online","Buchbar 24/7"]].map(([n,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:800, color:accent }}>{n}</div>
              <div style={{ fontSize:12, color:"#6b7280" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:960, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Leistungen & Preise</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Wimpern, Lashes & Brows — alles aus einer Hand</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {SERVICES.map(s=>(
            <div key={s.name} style={{ background:"#0f0520", border:"1px solid #1a0f2e", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ background:`linear-gradient(135deg,${accent},${accent2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", fontWeight:800, fontSize:18, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ background:"#0f0520", border:"1px solid #1a0f2e", borderRadius:12, padding:20, marginTop:16, textAlign:"center", fontSize:14, color:"#9ca3af" }}>
          💜 Refill-Termin bitte innerhalb von 3 Wochen buchen für optimales Ergebnis.
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Jetzt Wunschtermin buchen →</button>
        </div>
      </div>

      <div style={{ background:"#0f0520", borderTop:"1px solid #1a0f2e", borderBottom:"1px solid #1a0f2e", padding:"48px 24px" }}>
        <div style={{ maxWidth:880, margin:"0 auto", textAlign:"center" }}>
          <h3 style={{ fontSize:22, fontWeight:700, marginBottom:32 }}>Warum Wimpern Ekstase?</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:20 }}>
            {[["💜","5,0 Sterne","22 begeisterte Kundinnen — jede einzelne zufrieden"],["🎯","Spezialistin","Natalja Fomin — ausschließlich Lash & Brow Treatments"],["✨","Premium-Material","Nur hochwertige, zertifizierte Materialien"],["📅","Online buchbar","Rund um die Uhr — direkt hier auf der Seite"]].map(([icon,title,desc])=>(
              <div key={title}><div style={{ fontSize:32, marginBottom:10 }}>{icon}</div><div style={{ fontWeight:700, marginBottom:6 }}>{title}</div><div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{desc}</div></div>
            ))}
          </div>
        </div>
      </div>

      <div id="kontakt" style={{ padding:"52px 24px", maxWidth:580, margin:"0 auto", textAlign:"center" }}>
        <h2 style={{ fontSize:24, fontWeight:700, marginBottom:24 }}>Kontakt & Anfahrt</h2>
        <div style={{ background:"#0f0520", border:"1px solid #1a0f2e", borderRadius:16, padding:28, marginBottom:18 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, textAlign:"left" }}>
            {[["Adresse","Beate-Rotermund-Str. 56\nFlensburg"],["Öffnungszeiten","Di–Sa: 08:00–18:00\nNach Vereinbarung"],["Buchung","Online rund um die Uhr\nbuchbar (NEU!)"],["Bewertung","5,0 ⭐ bei 22 Bewertungen"]].map(([k,v])=>(
              <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db", whiteSpace:"pre-line" }}>{v}</div></div>
            ))}
          </div>
        </div>
        <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>👁️ Jetzt Termin buchen</button>
      </div>

      <div style={{ borderTop:"1px solid #1a0f2e", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Wimpern Ekstase by Natalja Fomin · Flensburg
        <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
