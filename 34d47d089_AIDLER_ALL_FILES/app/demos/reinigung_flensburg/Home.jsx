import { useNavigate } from "react-router-dom";

const LEISTUNGEN = [
  { name: "Büroreinigung", price: "auf Anfrage", icon: "🏢", desc: "Täglich, wöchentlich oder monatlich — Büros, Praxen, Kanzleien" },
  { name: "Haushaltsreinigung", price: "ab 25 €/h", icon: "🏠", desc: "Regelmäßige oder einmalige Grundreinigung Ihrer Wohnung" },
  { name: "Fensterreinigung", price: "ab 3 €/m²", icon: "🪟", desc: "Innen & außen, auch Hochparterre und Schaufenster" },
  { name: "Grundreinigung", price: "auf Anfrage", icon: "✨", desc: "Intensive Tiefenreinigung für Neu- und Altbauten" },
  { name: "Umzugsreinigung", price: "auf Anfrage", icon: "📦", desc: "Endreinigung beim Auszug — übergabefertig und stressfrei" },
  { name: "Treppenhausreinigung", price: "ab 20 €", icon: "🏗️", desc: "Regelmäßige Reinigung von Gemeinschaftsbereichen" },
  { name: "Baureinigung", price: "auf Anfrage", icon: "🔨", desc: "Nach Renovierung oder Neubau — komplett sauber übergeben" },
  { name: "Winterdienst", price: "auf Anfrage", icon: "❄️", desc: "Schneeräumung und Streudienst für Einfahrten und Gehwege" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#38BDF8";
  const accent2 = "#0369A1";

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#030b12", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#030b12", borderBottom:"1px solid #0d2030", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:24 }}>✨</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff", lineHeight:1.1 }}>Ahoi Reinigung</div>
            <div style={{ fontSize:11, color:accent }}>Gebäudereinigung · Flensburg & Umgebung</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:18, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Leistungen</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Angebot anfragen</button>
        </div>
      </nav>

      <div style={{ background:"linear-gradient(135deg,#030b12 0%,#051828 50%,#030b12 100%)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #0d2030" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(56,189,248,0.1)", border:"1px solid rgba(56,189,248,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#bae6fd" }}>
          ⭐⭐⭐⭐⭐ 5.0 Sterne · Zuverlässig & Professionell · Flensburg
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.4rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Sauber.<br />
          <span style={{ background:`linear-gradient(135deg,${accent},${accent2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Zuverlässig. Fair.</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:520, margin:"0 auto 12px", lineHeight:1.6 }}>
          Ahoi Reinigung — Ihr professioneller Reinigungsservice in Flensburg. Büro, Haushalt, Fenster, Umzug. Einfach Angebot anfragen!
        </p>
        <p style={{ color:"#6b7280", fontSize:14, marginBottom:36 }}>
          Kostenlose Anfrage in 2 Minuten — wir melden uns innerhalb von 24h.
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>✨ Angebot anfragen</button>
          <a href="tel:015205138856" style={{ background:"#051828", color:"#fff", border:"1px solid #1a3a50", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>📞 0152 05138856</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:52, flexWrap:"wrap" }}>
          {[["5.0⭐","Google"],["Flensburg","& Umgebung"],["Schnell","24h Antwort"],["Fair","Preise"]].map(([n,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:800, color:accent }}>{n}</div>
              <div style={{ fontSize:12, color:"#6b7280" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Unsere Leistungen</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Professionelle Reinigung für jeden Bedarf</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {LEISTUNGEN.map(s=>(
            <div key={s.name} style={{ background:"#071420", border:"1px solid #0d2030", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:accent, fontWeight:700, fontSize:14, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>✨ Kostenloses Angebot anfragen →</button>
        </div>
      </div>

      <div style={{ background:"#071420", borderTop:"1px solid #0d2030", borderBottom:"1px solid #0d2030", padding:"48px 24px" }}>
        <div style={{ maxWidth:880, margin:"0 auto", textAlign:"center" }}>
          <h3 style={{ fontSize:22, fontWeight:700, marginBottom:32 }}>Warum Ahoi Reinigung?</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:20 }}>
            {[["⭐","5,0 Sterne","Jeder Auftrag mit voller Sorgfalt — deshalb nur Topbewertungen"],["⏱️","Pünktlich","Wir kommen wann wir sagen — keine Überraschungen"],["🔒","Versichert","Vollversicherter Service — Ihr Eigentum ist bei uns sicher"],["📱","Einfach","Angebot online anfragen — Antwort binnen 24 Stunden"]].map(([icon,title,desc])=>(
              <div key={title}><div style={{ fontSize:32, marginBottom:10 }}>{icon}</div><div style={{ fontWeight:700, marginBottom:6 }}>{title}</div><div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{desc}</div></div>
            ))}
          </div>
        </div>
      </div>

      <div id="kontakt" style={{ padding:"52px 24px", maxWidth:580, margin:"0 auto", textAlign:"center" }}>
        <h2 style={{ fontSize:24, fontWeight:700, marginBottom:24 }}>Kontakt</h2>
        <div style={{ background:"#071420", border:"1px solid #0d2030", borderRadius:16, padding:28, marginBottom:18 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, textAlign:"left" }}>
            {[["Adresse","Waitzstraße 53\n24937 Flensburg"],["Telefon","0152 05138856"],["Einsatzgebiet","Flensburg\n& Umgebung"],["Angebot","Kostenlos & unverbindlich\nInnerhalb 24h"]].map(([k,v])=>(
              <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db", whiteSpace:"pre-line" }}>{v}</div></div>
            ))}
          </div>
        </div>
        <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>✨ Angebot anfragen</button>
      </div>

      <div style={{ borderTop:"1px solid #0d2030", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Ahoi Reinigung · Waitzstraße 53 · 24937 Flensburg · 0152 05138856
        <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
