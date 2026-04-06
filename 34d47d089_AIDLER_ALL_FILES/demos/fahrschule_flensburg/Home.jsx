
import { useNavigate } from "react-router-dom";

const KLASSEN = [
  { name: "Führerschein Klasse B", price: "ab 1.600 €", icon: "🚗", desc: "PKW — der klassische Führerschein. Theorie + Fahrstunden inkl." },
  { name: "Klasse A / A2 / A1", price: "ab 800 €", icon: "🏍️", desc: "Motorrad — alle Klassen, stufenweise oder direkt" },
  { name: "Klasse BE (Anhänger)", price: "ab 350 €", icon: "🚚", desc: "Anhängerführerschein — Pflicht für Trailer über 750 kg" },
  { name: "Klasse C / CE", price: "auf Anfrage", icon: "🚛", desc: "LKW / Berufskraftfahrer — inkl. BKrFQG Modul" },
  { name: "Klasse T (Traktor)", price: "ab 600 €", icon: "🚜", desc: "Land- und Forstwirtschaft — auch als Jugendliche ab 16" },
  { name: "Aufbaukurs ASF", price: "ab 200 €", icon: "📋", desc: "Punkteabbau in Flensburg — nach Einladung durch KBA" },
  { name: "Intensivkurs", price: "auf Anfrage", icon: "⚡", desc: "Führerschein in 2–3 Wochen — intensiv und effizient" },
  { name: "Erste Hilfe Kurs", price: "ab 35 €", icon: "🏥", desc: "Pflicht für den Führerschein — bei uns buchbar" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#F59E0B";
  const accent2 = "#D97706";
  const grad = `linear-gradient(135deg,${accent},${accent2})`;

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#0a0800", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#0a0800", borderBottom:"1px solid #2a1f00", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:26 }}>🚗</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff" }}>Fahrschule Flensburg</div>
            <div style={{ fontSize:11, color:accent }}>Alle Führerscheinklassen · Flensburg</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:18, alignItems:"center" }}>
          <a href="#klassen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Führerscheinklassen</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#000", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Anmelden</button>
        </div>
      </nav>

      <div style={{ background:"linear-gradient(135deg,#0a0800,#1a1200)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #2a1f00" }}>
        <div style={{ display:"inline-flex", gap:8, background:"rgba(245,158,11,0.1)", border:"1px solid rgba(245,158,11,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#fde68a" }}>
          🚗 Fahrschule mit Top-Bewertungen · Online anmelden · Flensburg
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.2rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Führerschein<br/>
          <span style={{ background:grad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>schnell & sicher.</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:520, margin:"0 auto 12px", lineHeight:1.6 }}>
          Alle Führerscheinklassen in Flensburg — professionelle Ausbildung, hohe Bestehensquote, faire Preise. Online anmelden!
        </p>
        <p style={{ color:"#6b7280", fontSize:14, marginBottom:36 }}>Kostenlose Erstberatung — wir finden die richtige Klasse für Sie.</p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#000", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>🚗 Jetzt anmelden</button>
          <a href="#klassen" style={{ background:"#1a1200", color:"#fff", border:"1px solid #2a1f00", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>Führerscheinklassen</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:48, flexWrap:"wrap" }}>
          {[["Alle Klassen","B, A, BE, C, T"],["Intensivkurs","In 2–3 Wochen"],["Online","24/7 anmelden"],["Flensburg","Zentral gelegen"]].map(([n,l])=>(
            <div key={l}><div style={{ fontSize:18, fontWeight:800, color:accent }}>{n}</div><div style={{ fontSize:12, color:"#6b7280" }}>{l}</div></div>
          ))}
        </div>
      </div>

      <div id="klassen" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Führerscheinklassen & Preise</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Transparent, fair, vollständig</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {KLASSEN.map(s=>(
            <div key={s.name} style={{ background:"#1a1200", border:"1px solid #2a1f00", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:accent, fontWeight:700, fontSize:15, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ background:"#1a1200", border:"1px solid #2a1f00", borderRadius:12, padding:20, marginTop:14, fontSize:13, color:"#9ca3af", textAlign:"center" }}>
          💡 Alle Preise sind Richtwerte — abhängig von der Anzahl der Fahrstunden. Detailliertes Angebot im Erstgespräch.
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#000", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Jetzt anmelden →</button>
        </div>
      </div>

      <div id="kontakt" style={{ background:"#1a1200", borderTop:"1px solid #2a1f00", padding:"52px 24px" }}>
        <div style={{ maxWidth:580, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontSize:24, fontWeight:700, marginBottom:24 }}>Kontakt & Anfahrt</h2>
          <div style={{ background:"#0a0800", border:"1px solid #2a1f00", borderRadius:16, padding:28, marginBottom:18 }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, textAlign:"left" }}>
              {[["Standort","Flensburg"],["Öffnungszeiten","Mo–Fr: 09:00–18:00\nSa: 09:00–13:00"],["Klassen","B, A, A2, A1, BE, C, T"],["Anmeldung","Online 24/7 möglich"]].map(([k,v])=>(
                <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db", whiteSpace:"pre-line" }}>{v}</div></div>
              ))}
            </div>
          </div>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#000", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>🚗 Jetzt anmelden</button>
        </div>
      </div>
      <div style={{ borderTop:"1px solid #2a1f00", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Fahrschule Flensburg <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
