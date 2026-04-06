import { useNavigate } from "react-router-dom";

const SERVICES = [
  { name: "Wimpernverlängerung", price: "ab 65 €", icon: "👁️", desc: "Klassisch, Volume, Mega-Volume — perfekte Wimpern für jeden Look" },
  { name: "Wimpern Refill", price: "ab 35 €", icon: "✨", desc: "Nachfüllen nach 2–4 Wochen für dauerhaft schöne Wimpern" },
  { name: "Browlamination", price: "ab 45 €", icon: "🪄", desc: "Perfekte Augenbrauen für bis zu 8 Wochen" },
  { name: "Brow Design", price: "ab 25 €", icon: "🎨", desc: "Formen, Färben & Styling — Rahmen für Ihr Gesicht" },
  { name: "Gesichtsbehandlung", price: "ab 55 €", icon: "💆", desc: "Tiefenreinigung, Peeling, Maske — Haut zum Strahlen" },
  { name: "Dermaplaning", price: "ab 50 €", icon: "💎", desc: "Hauterneuerung durch sanftes Abtragen der Hornhaut" },
  { name: "Lash Lifting", price: "ab 55 €", icon: "🌟", desc: "Natürliche Wimpern aufgerollt und geschwungen für 6–8 Wochen" },
  { name: "Make-up", price: "ab 60 €", icon: "💄", desc: "Tages- & Abend-Make-up, Brautmake-up auf Anfrage" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#D946EF";
  const accent2 = "#A21CAF";

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#0a060d", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#0a060d", borderBottom:"1px solid #2a1535", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:26 }}>✨</span>
          <div>
            <div style={{ fontSize:16, fontWeight:700, color:"#fff", lineHeight:1.1 }}>Elite Aesthetik</div>
            <div style={{ fontSize:11, color:accent }}>Beauty · Wimpern · Kosmetik · Flensburg</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:20, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Leistungen</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:"linear-gradient(135deg,#D946EF,#A21CAF)", color:"#fff", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ background:"linear-gradient(135deg,#0a060d 0%,#1a0825 50%,#0a060d 100%)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #2a1535" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(217,70,239,0.1)", border:"1px solid rgba(217,70,239,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#e879f9" }}>
          ⭐⭐⭐⭐⭐ 5.0 bei 114 Bewertungen · Flensburgs Top-Beauty-Studio
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.5rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Beauty auf<br />
          <span style={{ background:"linear-gradient(135deg,#D946EF,#A21CAF)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>höchstem Niveau</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:520, margin:"0 auto 12px", lineHeight:1.6 }}>
          Elite Aesthetik Flensburg — Wimpernverlängerung, Browlamination, Gesichtsbehandlungen & mehr. Jetzt online buchen!
        </p>
        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap", marginTop:32 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:"linear-gradient(135deg,#D946EF,#A21CAF)", color:"#fff", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>✨ Termin buchen</button>
          <a href="tel:+49" style={{ background:"#1a0825", color:"#fff", border:"1px solid #3a1545", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>📍 Knuthstraße 24</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:52, flexWrap:"wrap" }}>
          {[["5.0⭐","Google Bewertung"],["114","Zufriedene Kunden"],["Innenstadt","Knuthstraße 24"],["Online","Buchbar 24/7"]].map(([n,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:20, fontWeight:800, color:accent }}>{n}</div>
              <div style={{ fontSize:12, color:"#6b7280" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Leistungen & Preise</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Professionelle Beauty-Behandlungen für Sie</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {SERVICES.map(s=>(
            <div key={s.name} style={{ background:"#110820", border:"1px solid #2a1535", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ background:"linear-gradient(135deg,#D946EF,#A21CAF)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", fontWeight:800, fontSize:16, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:36 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:"linear-gradient(135deg,#D946EF,#A21CAF)", color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Jetzt Wunschtermin buchen →</button>
        </div>
      </div>

      {/* WHY */}
      <div style={{ background:"#110820", borderTop:"1px solid #2a1535", borderBottom:"1px solid #2a1535", padding:"48px 24px" }}>
        <div style={{ maxWidth:880, margin:"0 auto", textAlign:"center" }}>
          <h3 style={{ fontSize:24, fontWeight:700, marginBottom:32 }}>Warum Elite Aesthetik?</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:20 }}>
            {[["🏆","5,0 Sterne","114 echte Bewertungen — Flensburgs bestbewertetes Beauty-Studio"],["💎","Premium-Qualität","Nur hochwertige Produkte für optimale und langanhaltende Ergebnisse"],["🎨","Individuelle Beratung","Jede Behandlung ist auf Sie persönlich abgestimmt"],["📅","Online buchbar","Jetzt rund um die Uhr buchen — bequem vom Handy"]].map(([icon,title,desc])=>(
              <div key={title}><div style={{ fontSize:32, marginBottom:10 }}>{icon}</div><div style={{ fontWeight:700, marginBottom:6 }}>{title}</div><div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{desc}</div></div>
            ))}
          </div>
        </div>
      </div>

      {/* KONTAKT */}
      <div id="kontakt" style={{ padding:"60px 24px", maxWidth:620, margin:"0 auto", textAlign:"center" }}>
        <h2 style={{ fontSize:26, fontWeight:700, marginBottom:8 }}>Kontakt & Lage</h2>
        <p style={{ color:"#6b7280", marginBottom:28 }}>Mitten in Flensburg — einfach zu finden</p>
        <div style={{ background:"#110820", border:"1px solid #2a1535", borderRadius:16, padding:28, marginBottom:18 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, textAlign:"left" }}>
            {[["Adresse","Knuthstraße 24\nFlensburg"],["Öffnungszeiten","Di–Sa: 10:00–18:00\nMo & So: Geschlossen"],["Buchung","Online rund um die Uhr\nbuchbar (NEU!)"],["Bewertung","5,0 ⭐ bei 114 Bewertungen\nGoogle Maps"]].map(([k,v])=>(
              <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db", whiteSpace:"pre-line" }}>{v}</div></div>
            ))}
          </div>
        </div>
        <button onClick={()=>navigate("/booking")} style={{ background:"linear-gradient(135deg,#D946EF,#A21CAF)", color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>✨ Jetzt Termin buchen</button>
      </div>

      <div style={{ borderTop:"1px solid #2a1535", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Elite Aesthetik · Knuthstraße 24 · Flensburg
        <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
