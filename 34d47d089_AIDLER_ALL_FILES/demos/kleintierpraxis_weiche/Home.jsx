import { useNavigate } from "react-router-dom";

const LEISTUNGEN = [
  { name: "Vorsorgeuntersuchung", price: "ab 45 €", icon: "🩺", desc: "Jährliche Gesundheitschecks für Hund, Katze & Co." },
  { name: "Impfungen", price: "ab 35 €", icon: "💉", desc: "Alle Standard- und Reiseimpfungen für Ihr Tier" },
  { name: "Kastration / Sterilisation", price: "ab 180 €", icon: "🏥", desc: "Ambulante oder stationäre OP — sicher und schonend" },
  { name: "Zahnbehandlung", price: "ab 80 €", icon: "🦷", desc: "Zahnsteinentfernung, Extraktion, Gebisscheck" },
  { name: "Blutuntersuchung", price: "ab 55 €", icon: "🔬", desc: "Großes Blutbild, Organ-Check, Blutgruppe" },
  { name: "Chip & Registrierung", price: "30 €", icon: "📡", desc: "Microchip setzen + TASSO/Findling Registrierung" },
  { name: "Parasitenschutz", price: "ab 15 €", icon: "🛡️", desc: "Floh, Zecken, Wurm — vorbeugend & therapeutisch" },
  { name: "Notfallbehandlung", price: "nach Aufwand", icon: "🚨", desc: "Akute Erkrankungen & Verletzungen — bitte anrufen" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#34D399";
  const accent2 = "#059669";

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#030d07", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#030d07", borderBottom:"1px solid #0d2a18", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:26 }}>🐾</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff", lineHeight:1.1 }}>Kleintierpraxis Weiche</div>
            <div style={{ fontSize:11, color:accent }}>Tierarztpraxis · Kirchenallee 1 · Flensburg-Weiche</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:20, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Leistungen</a>
          <a href="#team" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Praxis</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#000", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>

      <div style={{ background:"linear-gradient(135deg,#030d07 0%,#071a0f 50%,#030d07 100%)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #0d2a18" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(52,211,153,0.1)", border:"1px solid rgba(52,211,153,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#a7f3d0" }}>
          ⭐⭐⭐⭐⭐ 4.9 bei 48 Bewertungen · Flensburgs vertrauenswürdige Kleintierpraxis
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.4rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Ihr Tier in<br />
          <span style={{ background:`linear-gradient(135deg,${accent},${accent2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>besten Händen</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:540, margin:"0 auto 12px", lineHeight:1.6 }}>
          Kleintierpraxis Weiche — kompetente, einfühlsame Tiermedizin für Hunde, Katzen und Kleintiere. Jetzt online Termin buchen!
        </p>
        <p style={{ color:"#6b7280", fontSize:14, marginBottom:36 }}>
          Neu: Online-Termin rund um die Uhr — kein langes Warten in der Telefonleitung.
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#000", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>🐾 Termin buchen</button>
          <a href="tel:046140686133" style={{ background:"#071a0f", color:"#fff", border:"1px solid #1a3a24", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>📞 Notfall anrufen</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:52, flexWrap:"wrap" }}>
          {[["4.9⭐","48 Bewertungen"],["Weiche","Kirchenallee 1"],["Hund & Katze","& Kleintiere"],["Online","Termine buchbar"]].map(([n,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:800, color:accent }}>{n}</div>
              <div style={{ fontSize:12, color:"#6b7280" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Unsere Leistungen</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Umfassende medizinische Versorgung für Ihr Tier</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {LEISTUNGEN.map(s=>(
            <div key={s.name} style={{ background:"#071a0f", border:"1px solid #0d2a18", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:accent, fontWeight:800, fontSize:16, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ background:"#071a0f", border:"1px solid #0d2a18", borderRadius:12, padding:20, marginTop:16, textAlign:"center", fontSize:14, color:"#9ca3af" }}>
          🚨 <strong style={{ color:"#fca5a5" }}>Notfall?</strong> Bitte rufen Sie uns sofort an: <strong style={{ color:"#fff" }}>0461 40686133</strong>
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#000", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Termin buchen →</button>
        </div>
      </div>

      <div id="team" style={{ background:"#071a0f", borderTop:"1px solid #0d2a18", borderBottom:"1px solid #0d2a18", padding:"48px 24px" }}>
        <div style={{ maxWidth:880, margin:"0 auto", textAlign:"center" }}>
          <h3 style={{ fontSize:22, fontWeight:700, marginBottom:32 }}>Warum Kleintierpraxis Weiche?</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:20 }}>
            {[["🏆","4,9 Sterne","48 echte Bewertungen — höchstes Vertrauen in der Region"],["❤️","Einfühlsam","Wir behandeln Ihr Tier so, als wäre es unser eigenes"],["🔬","Modern","Aktuelle Diagnostik und Behandlungsmethoden"],["📅","Online Termin","NEU: Bequem rund um die Uhr online buchen"]].map(([icon,title,desc])=>(
              <div key={title}><div style={{ fontSize:32, marginBottom:10 }}>{icon}</div><div style={{ fontWeight:700, marginBottom:6 }}>{title}</div><div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{desc}</div></div>
            ))}
          </div>
        </div>
      </div>

      <div id="kontakt" style={{ padding:"52px 24px", maxWidth:600, margin:"0 auto", textAlign:"center" }}>
        <h2 style={{ fontSize:24, fontWeight:700, marginBottom:24 }}>Kontakt & Anfahrt</h2>
        <div style={{ background:"#071a0f", border:"1px solid #0d2a18", borderRadius:16, padding:28, marginBottom:18 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, textAlign:"left" }}>
            {[["Adresse","Kirchenallee 1\nFlensburg-Weiche"],["Telefon","0461 40686133"],["Öffnungszeiten","Mo–Fr: 09:00–18:00\nSa: 09:00–12:00"],["Online Termin","NEU: Rund um die Uhr\nbuchbar"]].map(([k,v])=>(
              <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db", whiteSpace:"pre-line" }}>{v}</div></div>
            ))}
          </div>
        </div>
        <button onClick={()=>navigate("/booking")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#000", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>🐾 Jetzt Termin buchen</button>
      </div>

      <div style={{ borderTop:"1px solid #0d2a18", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Kleintierpraxis Weiche · Kirchenallee 1 · Flensburg-Weiche · 0461 40686133
        <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
