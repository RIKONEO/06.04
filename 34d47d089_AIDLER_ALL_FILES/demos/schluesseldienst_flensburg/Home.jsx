
import { useNavigate } from "react-router-dom";
const LEISTUNGEN = [
  { name:"Türöffnung", price:"ab 59 €", icon:"🚪", desc:"Ausgesperrt? Wir öffnen Ihre Tür — schnell, ohne Beschädigung" },
  { name:"Schloss austauschen", price:"ab 89 €", icon:"🔒", desc:"Sicherheitsschloss wechseln — nach Einbruch oder Umzug" },
  { name:"Schloss nachrüsten", price:"auf Anfrage", icon:"🛡️", desc:"Zusatzschloss, Sicherheitsriegel, Einsteckschloss" },
  { name:"Einbruchschutz", price:"auf Anfrage", icon:"🔐", desc:"Beratung und Nachrüstung — Fenster, Türen, Terrassentüren" },
  { name:"Autoschloss / Fahrzeug", price:"auf Anfrage", icon:"🚗", desc:"Autoschlüssel verloren, Fahrzeugtür öffnen" },
  { name:"Tresor öffnen", price:"auf Anfrage", icon:"💰", desc:"Tresor ohne Schlüssel / Code öffnen — diskret & professionell" },
  { name:"Briefkasten öffnen", price:"ab 39 €", icon:"📬", desc:"Briefkasten verloren oder klemmt — Öffnung & neues Schloss" },
  { name:"Notdienst 24/7", price:"Soforteinsatz", icon:"🚨", desc:"Tag und Nacht — auch nachts, Wochenende, Feiertag" },
];
export default function Home() {
  const navigate = useNavigate();
  const accent = "#A78BFA"; const accent2 = "#7C3AED";
  const grad = `linear-gradient(135deg,${accent},${accent2})`;
  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#040209", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#040209", borderBottom:"1px solid #150830", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:26 }}>🔑</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff" }}>Schlüsseldienst Flensburg</div>
            <div style={{ fontSize:11, color:accent }}>24/7 Notdienst · Türöffnung · Flensburg</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:18, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Leistungen</a>
          <a href="tel:046100000000" style={{ background:"linear-gradient(135deg,#ef4444,#dc2626)", color:"#fff", textDecoration:"none", borderRadius:8, padding:"10px 18px", fontWeight:700, fontSize:13, display:"inline-block" }}>🚨 NOTFALL ANRUFEN</a>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:8, padding:"10px 18px", fontWeight:700, fontSize:13, cursor:"pointer" }}>Anfrage</button>
        </div>
      </nav>
      <div style={{ background:"linear-gradient(135deg,#040209,#0d0420)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #150830" }}>
        <div style={{ display:"inline-flex", gap:8, background:"rgba(239,68,68,0.15)", border:"1px solid rgba(239,68,68,0.5)", borderRadius:20, padding:"8px 20px", marginBottom:20, fontSize:14, color:"#fca5a5", fontWeight:700 }}>
          🚨 NOTDIENST: 24 Stunden · 7 Tage · Feiertage
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.2rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Ausgesperrt?<br/><span style={{ background:grad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Wir sind in 20 min da.</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:520, margin:"0 auto 12px", lineHeight:1.6 }}>
          Schlüsseldienst Flensburg — schnell, fair, ohne Mondpreise. Türöffnung ab 59 €, Notdienst 24/7. Einfach anrufen!
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap", marginTop:28 }}>
          <a href="tel:046100000000" style={{ background:"linear-gradient(135deg,#ef4444,#dc2626)", color:"#fff", textDecoration:"none", borderRadius:10, padding:"18px 36px", fontWeight:700, fontSize:17, display:"inline-block" }}>🚨 JETZT ANRUFEN</a>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:10, padding:"18px 36px", fontWeight:700, fontSize:17, cursor:"pointer" }}>Anfrage stellen</button>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:48, flexWrap:"wrap" }}>
          {[["24/7","Notdienst"],["20 min","Reaktionszeit"],["ab 59 €","Türöffnung"],["Flensburg","& Umgebung"]].map(([n,l])=>(
            <div key={l}><div style={{ fontSize:18, fontWeight:800, color:accent }}>{n}</div><div style={{ fontSize:12, color:"#6b7280" }}>{l}</div></div>
          ))}
        </div>
      </div>
      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Leistungen & Preise</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Transparent, fair, ohne versteckte Kosten</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {LEISTUNGEN.map(s=>(
            <div key={s.name} style={{ background:"#0d0420", border:"1px solid #150830", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:s.price.includes("59")||s.price.includes("89")||s.price.includes("39")?"#34d399":accent, fontWeight:700, fontSize:15, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)", borderRadius:12, padding:20, marginTop:14, textAlign:"center" }}>
          <div style={{ color:"#fca5a5", fontWeight:700, fontSize:15, marginBottom:6 }}>🚨 Im Notfall: einfach anrufen!</div>
          <div style={{ color:"#9ca3af", fontSize:13 }}>Wir kommen innerhalb von 20 Minuten — Tag, Nacht, Wochenende, Feiertag.</div>
        </div>
      </div>
      <div style={{ borderTop:"1px solid #150830", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Schlüsseldienst Flensburg <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
