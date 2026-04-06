import { useNavigate } from "react-router-dom";

const SERVICES = [
  { name: "Shellac / Gel-Lack", price: "35 €", icon: "💅", desc: "Langanhaltende Farbe bis zu 3 Wochen — über 100 Farben zur Auswahl" },
  { name: "Gel-Nägel Neumodellage", price: "55 €", icon: "✨", desc: "Komplett neue Nägel mit Gel — Länge, Form, Farbe nach Wunsch" },
  { name: "Gel-Nägel Auffüllen", price: "45 €", icon: "🔄", desc: "Nachwachsende Nägel auffüllen — alle 3–4 Wochen" },
  { name: "Acryl Neumodellage", price: "60 €", icon: "💎", desc: "Robuste Acrylnägel in jeder Form — French, Mandel, Coffin" },
  { name: "Nageldesign / Nail Art", price: "ab 10 €", icon: "🎨", desc: "Steine, Folien, Chrome, Freihand-Designs — alles möglich" },
  { name: "Maniküre Classic", price: "25 €", icon: "🌸", desc: "Feilen, Pflegen, Hochglanz — natürlich und gepflegt" },
  { name: "French Variationen", price: "ab 40 €", icon: "🤍", desc: "Classic French, Baby Boomer, Reverse French — zeitlos elegant" },
  { name: "Abnahme", price: "15 €", icon: "🗑️", desc: "Professionelle Entfernung von Gel oder Acryl" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#F472B6";
  const accent2 = "#BE185D";

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#080509", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#080509", borderBottom:"1px solid #200a1a", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:24 }}>💅</span>
          <div>
            <div style={{ fontSize:15, fontWeight:800, color:"#fff", letterSpacing:1 }}>renailssance</div>
            <div style={{ fontSize:11, color:accent }}>Nagelstudio · Friesische Str. 60 · Flensburg</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:18, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Leistungen</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>

      <div style={{ background:"linear-gradient(135deg,#080509 0%,#180a14 50%,#080509 100%)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #200a1a" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(244,114,182,0.1)", border:"1px solid rgba(244,114,182,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#fbcfe8" }}>
          ⭐⭐⭐⭐⭐ 4.8 bei 42 Bewertungen · Mitten in der Flensburger Innenstadt
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.4rem)", fontWeight:900, margin:"0 0 14px", lineHeight:1.1, letterSpacing:"-1px" }}>
          Nägel die<br />
          <span style={{ background:`linear-gradient(135deg,${accent},${accent2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>begeistern</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:520, margin:"0 auto 12px", lineHeight:1.6 }}>
          renailssance — dein Nagelstudio in der Friesischen Straße. Gel, Shellac, Acryl, Nail Art — perfekte Nägel für jeden Anlass.
        </p>
        <p style={{ color:"#6b7280", fontSize:14, marginBottom:36 }}>Jetzt online buchen — einfach & schnell!</p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>💅 Termin buchen</button>
          <a href="#leistungen" style={{ background:"#180a14", color:"#fff", border:`1px solid #2a1020`, borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>Preisliste ansehen</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:52, flexWrap:"wrap" }}>
          {[["4.8⭐","42 Bewertungen"],["Innenstadt","Friesische Str. 60"],["100+","Farben & Designs"],["Online","Buchbar 24/7"]].map(([n,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:800, color:accent }}>{n}</div>
              <div style={{ fontSize:12, color:"#6b7280" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:960, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Leistungen & Preise</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Alles rund um perfekte Nägel</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))", gap:14 }}>
          {SERVICES.map(s=>(
            <div key={s.name} style={{ background:"#120510", border:"1px solid #200a1a", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ background:`linear-gradient(135deg,${accent},${accent2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", fontWeight:800, fontSize:18, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>💅 Jetzt Termin buchen →</button>
        </div>
      </div>

      <div id="kontakt" style={{ background:"#120510", borderTop:"1px solid #200a1a", padding:"52px 24px" }}>
        <div style={{ maxWidth:580, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontSize:24, fontWeight:700, marginBottom:24 }}>Kontakt & Öffnungszeiten</h2>
          <div style={{ background:"#080509", border:"1px solid #200a1a", borderRadius:16, padding:28, marginBottom:18 }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, textAlign:"left" }}>
              {[["Adresse","Friesische Str. 60\n24937 Flensburg"],["Öffnungszeiten","Mo–Fr: 09:00–18:00\nSa: 09:00–15:00"],["Online Booking","Jetzt NEU!\nRund um die Uhr buchbar"],["Bewertung","4.8 ⭐ (42 Google-Bewertungen)"]].map(([k,v])=>(
                <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db", whiteSpace:"pre-line" }}>{v}</div></div>
              ))}
            </div>
          </div>
          <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>💅 Termin buchen</button>
        </div>
      </div>

      <div style={{ borderTop:"1px solid #200a1a", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 renailssance Nagelstudio · Friesische Str. 60 · 24937 Flensburg
        <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
