
import { useNavigate } from "react-router-dom";

const LEISTUNGEN = [
  { name: "Elektroinstallation", price: "auf Anfrage", icon: "⚡", desc: "Steckdosen, Leitungen, Unterverteilung — Neubau & Sanierung" },
  { name: "Smarthome Installation", price: "auf Anfrage", icon: "🏠", desc: "Licht, Heizung, Rollläden — alles per App steuerbar" },
  { name: "Photovoltaik / Solar", price: "auf Anfrage", icon: "☀️", desc: "Planung und Installation von PV-Anlagen inkl. Speicher" },
  { name: "E-Auto Ladestation", price: "ab 800 €", icon: "🔌", desc: "Wallbox Installation für zuhause — alle gängigen Fabrikate" },
  { name: "Beleuchtung / LED", price: "auf Anfrage", icon: "💡", desc: "Altbeleuchtung ersetzen, LED Umbau, Außenbeleuchtung" },
  { name: "Sicherheitstechnik", price: "auf Anfrage", icon: "🔒", desc: "Einbruchmeldeanlagen, Kameras, Zugangskontrolle" },
  { name: "Notfallservice", price: "Soforteinsatz", icon: "🚨", desc: "Stromausfall, Kurzschluss, Sicherung fliegt — wir kommen schnell" },
  { name: "Zählerkasten / Unterverteilung", price: "auf Anfrage", icon: "🧱", desc: "Modernisierung und Erweiterung von Sicherungskästen" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#FBBF24"; const accent2 = "#F59E0B";
  const grad = `linear-gradient(135deg,${accent},${accent2})`;
  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#080600", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#080600", borderBottom:"1px solid #201800", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:26 }}>⚡</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff" }}>Elektriker Flensburg</div>
            <div style={{ fontSize:11, color:accent }}>Elektroinstallation · Smarthome · Solar · Flensburg</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:18, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Leistungen</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#000", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Anfrage senden</button>
        </div>
      </nav>
      <div style={{ background:"linear-gradient(135deg,#080600,#160e00)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #201800" }}>
        <div style={{ display:"inline-flex", gap:8, background:"rgba(251,191,36,0.1)", border:"1px solid rgba(251,191,36,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#fde68a" }}>
          ⚡ Ihr Elektriker in Flensburg · Schnell · Zuverlässig · Günstig
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.2rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Ihr Elektriker.<br/><span style={{ background:grad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Schnell. Sauber. Fair.</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:520, margin:"0 auto 12px", lineHeight:1.6 }}>
          Elektroinstallation, Smarthome, Wallbox, Solar — professionell ausgeführt in Flensburg und Umgebung. Einfach Anfrage online stellen!
        </p>
        <p style={{ color:"#6b7280", fontSize:14, marginBottom:36 }}>Antwort innerhalb von 24 Stunden. Kostenloser Kostenvoranschlag.</p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#000", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>⚡ Anfrage senden</button>
          <a href="#leistungen" style={{ background:"#160e00", color:"#fff", border:"1px solid #201800", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>Leistungen ansehen</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:48, flexWrap:"wrap" }}>
          {[["24h","Antwortzeit"],["Flensburg","& Umgebung"],["Notfall","Soforteinsatz"],["Gratis","Kostenvoranschlag"]].map(([n,l])=>(
            <div key={l}><div style={{ fontSize:18, fontWeight:800, color:accent }}>{n}</div><div style={{ fontSize:12, color:"#6b7280" }}>{l}</div></div>
          ))}
        </div>
      </div>
      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Leistungen</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Von Steckdose bis Smarthome — alles aus einer Hand</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {LEISTUNGEN.map(s=>(
            <div key={s.name} style={{ background:"#160e00", border:"1px solid #201800", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:accent, fontWeight:700, fontSize:14, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#000", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>⚡ Kostenlose Anfrage →</button>
        </div>
      </div>
      <div id="kontakt" style={{ background:"#160e00", borderTop:"1px solid #201800", padding:"52px 24px" }}>
        <div style={{ maxWidth:580, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontSize:24, fontWeight:700, marginBottom:24 }}>Kontakt</h2>
          <div style={{ background:"#080600", border:"1px solid #201800", borderRadius:16, padding:28, marginBottom:18 }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, textAlign:"left" }}>
              {[["Standort","Flensburg & Umgebung"],["Kostenvoranschlag","Kostenlos & unverbindlich"],["Notfall","Soforteinsatz möglich"],["Anfrage","Online 24/7"]].map(([k,v])=>(
                <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db" }}>{v}</div></div>
              ))}
            </div>
          </div>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#000", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>⚡ Anfrage senden</button>
        </div>
      </div>
      <div style={{ borderTop:"1px solid #201800", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Elektriker Flensburg <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
