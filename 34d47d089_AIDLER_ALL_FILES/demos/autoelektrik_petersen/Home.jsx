import { useNavigate } from "react-router-dom";

const SERVICES = [
  { name: "Fahrzeugelektrik", price: "ab 59 €", icon: "⚡", desc: "Fehlersuche & Reparatur an Beleuchtung, Anlasser, Lichtmaschine" },
  { name: "Motorelektronik", price: "ab 79 €", icon: "💻", desc: "Steuergeräte, Einspritzanlagen, Motormanagement" },
  { name: "Klimaanlagen", price: "ab 69 €", icon: "❄️", desc: "Klimaservice: Prüfen, Befüllen, Reparatur" },
  { name: "Diagnose", price: "ab 39 €", icon: "🔍", desc: "Computerdiagnose — Fehlercodes auslesen & interpretieren" },
  { name: "Alarmanlage / Radio", price: "ab 49 €", icon: "📻", desc: "Einbau & Reparatur von Audiosystemen und Alarmanlagen" },
  { name: "Standheizung", price: "ab 89 €", icon: "🔥", desc: "Webasto / Eberspächer — Einbau, Wartung, Reparatur" },
  { name: "Batterie & Laden", price: "ab 29 €", icon: "🔋", desc: "Batterie wechseln, Ladeanlage prüfen, Start-Stopp-Systeme" },
  { name: "Kfz-Inspektion", price: "ab 89 €", icon: "🔧", desc: "Vollinspektion aller Marken — zuverlässig & fair" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#EAB308";

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#0c0e12", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#0c0e12", borderBottom:"1px solid #1e2030", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:26 }}>⚡</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff", lineHeight:1.1 }}>Autoelektrik Petersen</div>
            <div style={{ fontSize:11, color:accent }}>KFZ-Elektrik · Flensburg Weiche</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:20, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Leistungen</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#000", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>

      <div style={{ background:"linear-gradient(135deg,#0c0e12 0%,#161408 50%,#0c0e12 100%)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #1e2030" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(234,179,8,0.1)", border:"1px solid rgba(234,179,8,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:24, fontSize:13, color:"#fbbf24" }}>
          ✓ Spezialist für KFZ-Elektrik · Alle Marken · Flensburg Weiche
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.2rem)", fontWeight:800, margin:"0 0 16px", lineHeight:1.1 }}>
          KFZ-Elektrik & Diagnose<br />
          <span style={{ color:accent }}>Autoelektrik Petersen</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:560, margin:"0 auto 40px", lineHeight:1.6 }}>
          Ihr Spezialist für Fahrzeugelektrik in Flensburg — von der Diagnose bis zur Reparatur, fair und kompetent.
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#000", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>🗓️ Termin buchen</button>
          <a href="tel:046155900" style={{ background:"#161a24", color:"#fff", border:"1px solid #2a2a40", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>📞 0461 55900</a>
        </div>
        <div style={{ display:"flex", gap:36, justifyContent:"center", marginTop:56, flexWrap:"wrap" }}>
          {[["Elektrik","Spezialist"],["Alle","Marken"],["Weiche","Am Friedenshügel 26"],["Mo–Fr","08:00–17:00"]].map(([n,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:20, fontWeight:800, color:accent }}>{n}</div>
              <div style={{ fontSize:12, color:"#6b7280" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:1100, margin:"0 auto" }}>
        <h2 style={{ fontSize:30, fontWeight:700, textAlign:"center", marginBottom:8 }}>Leistungen</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Elektrik, Elektronik & Diagnose für alle Fahrzeuge</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16 }}>
          {SERVICES.map(s=>(
            <div key={s.name} style={{ background:"#13171f", border:"1px solid #1e2030", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:accent, fontWeight:700, fontSize:14, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:36 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#000", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Jetzt Termin buchen →</button>
        </div>
      </div>

      <div style={{ background:"#13171f", borderTop:"1px solid #1e2030", padding:"40px 24px" }}>
        <div style={{ maxWidth:860, margin:"0 auto" }}>
          <h3 style={{ fontSize:22, fontWeight:700, textAlign:"center", marginBottom:28 }}>Warum zu Autoelektrik Petersen?</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:20, textAlign:"center" }}>
            {[["⚡","Elektrik-Spezialist","Jahrelange Erfahrung mit Fahrzeugelektrik aller Art"],["🔬","Modernste Diagnose","Computergestützte Fehleranalyse für alle Systeme"],["💶","Faire Preise","Transparente Kostenvoranschläge ohne böse Überraschungen"],["🚗","Alle Marken","VW, BMW, Mercedes, Ford, Opel und viele mehr"]].map(([icon,title,desc])=>(
              <div key={title}><div style={{ fontSize:32, marginBottom:10 }}>{icon}</div><div style={{ fontWeight:700, marginBottom:6 }}>{title}</div><div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{desc}</div></div>
            ))}
          </div>
        </div>
      </div>

      <div id="kontakt" style={{ padding:"60px 24px", maxWidth:660, margin:"0 auto", textAlign:"center" }}>
        <h2 style={{ fontSize:28, fontWeight:700, marginBottom:8 }}>Kontakt</h2>
        <p style={{ color:"#6b7280", marginBottom:32 }}>Flensburg Weiche — Am Friedenshügel</p>
        <div style={{ background:"#13171f", border:"1px solid #1e2030", borderRadius:16, padding:32, marginBottom:20 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:22, textAlign:"left" }}>
            {[["Adresse","Am Friedenshügel 26\n24941 Flensburg"],["Telefon","0461 55900"],["Öffnungszeiten","Mo–Fr: 08:00–17:00\nSa: nach Vereinbarung"],["E-Mail","autoelektrik-petersen@t-online.de"]].map(([k,v])=>(
              <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db", whiteSpace:"pre-line" }}>{v}</div></div>
            ))}
          </div>
        </div>
        <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#000", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>🗓️ Jetzt Termin buchen</button>
      </div>

      <div style={{ borderTop:"1px solid #1e2030", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Autoelektrik Petersen · Am Friedenshügel 26 · 24941 Flensburg
        <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
