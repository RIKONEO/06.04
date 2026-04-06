import { useNavigate } from "react-router-dom";

const KURSE = [
  { name: "Hatha Yoga", level: "Alle Levels", icon: "🧘", desc: "Klassisches Yoga für Körper und Geist — ideal für Einsteiger und Fortgeschrittene" },
  { name: "Yin Yoga", level: "Alle Levels", icon: "🌙", desc: "Langsames, tiefes Dehnen für Gelenke und Bindegewebe — sehr entspannend" },
  { name: "Vinyasa Flow", level: "Mittel", icon: "🌊", desc: "Dynamisches Yoga mit fließenden Bewegungen — Kraft und Flexibilität" },
  { name: "Yoga für Rücken", level: "Alle Levels", icon: "💪", desc: "Gezieltes Yoga gegen Rücken- und Nackenschmerzen" },
  { name: "Prenatal Yoga", level: "Schwangere", icon: "🤰", desc: "Sanftes Yoga speziell für Schwangere — alle Trimester willkommen" },
  { name: "Meditation", level: "Alle Levels", icon: "🕯️", desc: "Geführte Meditationen für mehr Ruhe und Klarheit im Alltag" },
  { name: "Yoga Kids", level: "Kinder 6–12", icon: "🧒", desc: "Spaßiges Yoga für Kinder — Bewegung, Kreativität und Entspannung" },
  { name: "Privatkurs", level: "Individuell", icon: "⭐", desc: "Einzelstunde oder Kleingruppe — ganz nach deinen Bedürfnissen" },
];

const PREISE = [
  { name: "Einzelkurs", price: "16 €", desc: "Pro Einheit, ohne Abo" },
  { name: "10er-Karte", price: "130 €", desc: "13 € pro Einheit, gültig 6 Monate" },
  { name: "Monatsbeitrag", price: "69 €", desc: "Unbegrenzt alle Kurse, monatlich kündbar" },
  { name: "Jahresbeitrag", price: "599 €", desc: "Unbegrenzt, 2 Monate gratis" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#F59E0B";

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#0a0906", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#0a0906", borderBottom:"1px solid #2a2010", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:26 }}>🧘</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff", lineHeight:1.1 }}>Die Yogaschule Flensburg</div>
            <div style={{ fontSize:11, color:accent }}>Yoga · Meditation · Entspannung</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:20, alignItems:"center" }}>
          <a href="#kurse" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kurse</a>
          <a href="#preise" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Preise</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#000", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Kurs buchen</button>
        </div>
      </nav>

      <div style={{ background:"linear-gradient(135deg,#0a0906 0%,#1a1408 50%,#0a0906 100%)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #2a2010" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(245,158,11,0.1)", border:"1px solid rgba(245,158,11,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#fcd34d" }}>
          ⭐⭐⭐⭐⭐ 4.9 bei 29 Bewertungen · Flensburgs Top-Yogaschule
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.4rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Finde deine Mitte<br />
          <span style={{ color:accent }}>in Flensburg</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:540, margin:"0 auto 12px", lineHeight:1.6 }}>
          Die Yogaschule Flensburg — dein Ort für Yoga, Meditation und Entspannung. Kurse für alle Levels, Körper und Geist.
        </p>
        <p style={{ color:"#6b7280", fontSize:14, marginBottom:36 }}>
          Neu: Online-Kursbuchung — kein Telefonieren, kein Warten.
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#000", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>🧘 Kurs buchen</button>
          <a href="#kurse" style={{ background:"#1a1408", color:"#fff", border:"1px solid #3a2a10", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>Kursübersicht</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:52, flexWrap:"wrap" }}>
          {[["4.9⭐","Google"],["8","Kursarten"],["Alle","Levels"],["Mo–Sa","Kurse verfügbar"]].map(([n,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:20, fontWeight:800, color:accent }}>{n}</div>
              <div style={{ fontSize:12, color:"#6b7280" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* KURSE */}
      <div id="kurse" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Unsere Kurse</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Für jeden das Richtige — egal ob Anfänger oder Fortgeschrittener</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {KURSE.map(k=>(
            <div key={k.name} style={{ background:"#141008", border:"1px solid #2a2010", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{k.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{k.name}</div>
              <div style={{ color:accent, fontWeight:600, fontSize:12, marginBottom:8 }}>{k.level}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{k.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#000", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Kurs buchen →</button>
        </div>
      </div>

      {/* PREISE */}
      <div id="preise" style={{ background:"#141008", borderTop:"1px solid #2a2010", borderBottom:"1px solid #2a2010", padding:"52px 24px" }}>
        <div style={{ maxWidth:880, margin:"0 auto" }}>
          <h2 style={{ fontSize:26, fontWeight:700, textAlign:"center", marginBottom:8 }}>Mitgliedschaft & Preise</h2>
          <p style={{ textAlign:"center", color:"#6b7280", marginBottom:36 }}>Flexibel, fair und transparent</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:14 }}>
            {PREISE.map(p=>(
              <div key={p.name} style={{ background:"#0a0906", border:"1px solid #2a2010", borderRadius:12, padding:22, textAlign:"center" }}>
                <div style={{ fontWeight:700, fontSize:16, marginBottom:8 }}>{p.name}</div>
                <div style={{ color:accent, fontWeight:800, fontSize:28, marginBottom:8 }}>{p.price}</div>
                <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div id="kontakt" style={{ padding:"52px 24px", maxWidth:620, margin:"0 auto", textAlign:"center" }}>
        <h2 style={{ fontSize:26, fontWeight:700, marginBottom:8 }}>Kontakt & Lage</h2>
        <p style={{ color:"#6b7280", marginBottom:28 }}>Flensburg — dein Weg zu uns</p>
        <div style={{ background:"#141008", border:"1px solid #2a2010", borderRadius:16, padding:28, marginBottom:18 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, textAlign:"left" }}>
            {[["Adresse","Hochfelder Landstraße 19\nFlensburg"],["Kurse","Mo–Sa, verschiedene Zeiten\nSiehe Kursplan"],["Online Buchung","NEU: Rund um die Uhr\nKurse online buchen"],["Erster Kurs","Schnupperstunde buchbar\nKein Abo nötig"]].map(([k,v])=>(
              <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db", whiteSpace:"pre-line" }}>{v}</div></div>
            ))}
          </div>
        </div>
        <button onClick={()=>navigate("/booking")} style={{ background:accent, color:"#000", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>🧘 Jetzt Kurs buchen</button>
      </div>

      <div style={{ borderTop:"1px solid #2a2010", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Die Yogaschule Flensburg · Hochfelder Landstraße 19
        <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
