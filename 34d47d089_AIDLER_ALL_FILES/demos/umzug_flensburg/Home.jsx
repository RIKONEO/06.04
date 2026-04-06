
import { useNavigate } from "react-router-dom";
const LEISTUNGEN = [
  { name:"Privatumzug", price:"auf Anfrage", icon:"🏠", desc:"Kompletter Umzug inkl. Verpacken, Transport & Aufbau" },
  { name:"Firmenumzug", price:"auf Anfrage", icon:"🏢", desc:"Büroumzüge, IT-Ausstattung, Akten — sicher und diskret" },
  { name:"Einpackservice", price:"ab 25 €/h", icon:"📦", desc:"Wir packen alles professionell ein — sicher & schnell" },
  { name:"Möbelmontage", price:"ab 25 €/h", icon:"🔧", desc:"Aufbau und Abbau von IKEA & Co — kein Stress mehr" },
  { name:"Einlagerung", price:"auf Anfrage", icon:"🏭", desc:"Kurzfristige oder langfristige Einlagerung Ihrer Möbel" },
  { name:"Entrümpelung", price:"auf Anfrage", icon:"🗑️", desc:"Keller, Wohnung, Haus räumen — schnell und sauber" },
  { name:"Klaviertransport", price:"auf Anfrage", icon:"🎹", desc:"Spezialtransport für Klavier, Flügel, schwere Objekte" },
  { name:"Fernumzug", price:"auf Anfrage", icon:"🚛", desc:"Umzüge quer durch Deutschland und ins EU-Ausland" },
];
export default function Home() {
  const navigate = useNavigate();
  const accent = "#FB923C"; const accent2 = "#EA580C";
  const grad = `linear-gradient(135deg,${accent},${accent2})`;
  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#080300", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#080300", borderBottom:"1px solid #2a1000", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:26 }}>🚛</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff" }}>Umzug Flensburg</div>
            <div style={{ fontSize:11, color:accent }}>Umzugsunternehmen · Flensburg & Umgebung</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:18, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Leistungen</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Angebot anfragen</button>
        </div>
      </nav>
      <div style={{ background:"linear-gradient(135deg,#080300,#180800)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #2a1000" }}>
        <div style={{ display:"inline-flex", gap:8, background:"rgba(251,146,60,0.1)", border:"1px solid rgba(251,146,60,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#fed7aa" }}>
          🚛 Ihr Umzugsunternehmen in Flensburg · Günstig · Zuverlässig
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.2rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Stressfrei umziehen<br/><span style={{ background:grad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>mit Profis aus Flensburg.</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:520, margin:"0 auto 12px", lineHeight:1.6 }}>
          Privatumzug, Firmenumzug, Einpackservice, Möbelmontage — alles aus einer Hand. Jetzt kostenloses Angebot anfragen!
        </p>
        <p style={{ color:"#6b7280", fontSize:14, marginBottom:36 }}>Angebot in 24h — kein versteckter Zusatzkosten.</p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>🚛 Angebot anfragen</button>
          <a href="#leistungen" style={{ background:"#180800", color:"#fff", border:"1px solid #2a1000", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>Leistungen ansehen</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:48, flexWrap:"wrap" }}>
          {[["Gratis","Angebot in 24h"],["Flensburg","& Bundesweit"],["Komplett","Service"],["Erfahren","& Versichert"]].map(([n,l])=>(
            <div key={l}><div style={{ fontSize:18, fontWeight:800, color:accent }}>{n}</div><div style={{ fontSize:12, color:"#6b7280" }}>{l}</div></div>
          ))}
        </div>
      </div>
      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Unsere Leistungen</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Alles für Ihren stressfreien Umzug</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {LEISTUNGEN.map(s=>(
            <div key={s.name} style={{ background:"#180800", border:"1px solid #2a1000", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:accent, fontWeight:700, fontSize:14, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Kostenloses Angebot →</button>
        </div>
      </div>
      <div id="kontakt" style={{ background:"#180800", borderTop:"1px solid #2a1000", padding:"52px 24px" }}>
        <div style={{ maxWidth:580, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontSize:24, fontWeight:700, marginBottom:24 }}>Kontakt</h2>
          <div style={{ background:"#080300", border:"1px solid #2a1000", borderRadius:16, padding:28, marginBottom:18 }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, textAlign:"left" }}>
              {[["Standort","Flensburg"],["Einsatzgebiet","Flensburg, SH, bundesweit"],["Angebot","Kostenlos in 24h"],["Versichert","Transportversicherung"]].map(([k,v])=>(
                <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db" }}>{v}</div></div>
              ))}
            </div>
          </div>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>🚛 Angebot anfragen</button>
        </div>
      </div>
      <div style={{ borderTop:"1px solid #2a1000", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Umzug Flensburg <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
