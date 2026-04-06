
import { useNavigate } from "react-router-dom";

const LEISTUNGEN = [
  { name: "Prophylaxe / Zahnreinigung", price: "ab 80 €", icon: "✨", desc: "Professionelle Zahnreinigung — Zahnstein, Belag, Politur" },
  { name: "Füllung (Komposit)", price: "ab 60 €", icon: "🦷", desc: "Zahnfarbene Kunststofffüllungen — modern und ästhetisch" },
  { name: "Zahnbleaching", price: "ab 250 €", icon: "⚡", desc: "Home-Bleaching oder In-Office — strahlendes Lächeln" },
  { name: "Zahnersatz / Prothese", price: "auf Anfrage", icon: "💎", desc: "Kronen, Brücken, Implantate, Teil- und Vollprothesen" },
  { name: "Implantat", price: "ab 1.200 €", icon: "🔩", desc: "Hochwertiger Zahnersatz — fühlt sich an wie der eigene Zahn" },
  { name: "Wurzelbehandlung", price: "ab 200 €", icon: "🏥", desc: "Schmerzfreie Wurzelkanalbehandlung mit modernster Technik" },
  { name: "Kinderzahnheilkunde", price: "ab 40 €", icon: "🧸", desc: "Einfühlsame Behandlung für die Kleinen" },
  { name: "Invisalign / Schienen", price: "ab 1.800 €", icon: "😁", desc: "Unsichtbare Zahnkorrektur ohne feste Klammern" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#0EA5E9";
  const accent2 = "#0284C7";
  const grad = `linear-gradient(135deg,${accent},${accent2})`;

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#020d14", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#020d14", borderBottom:"1px solid #0d2a38", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:26 }}>🦷</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff" }}>Zahnarztpraxis Flensburg</div>
            <div style={{ fontSize:11, color:accent }}>Ihre Zahnarztpraxis · Flensburg</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:18, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Leistungen</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>

      <div style={{ background:"linear-gradient(135deg,#020d14,#041d2c)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #0d2a38" }}>
        <div style={{ display:"inline-flex", gap:8, background:"rgba(14,165,233,0.1)", border:"1px solid rgba(14,165,233,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:20, fontSize:13, color:"#bae6fd" }}>
          🦷 Moderne Zahnarztpraxis · Online-Termin 24/7 · Flensburg
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.2rem)", fontWeight:800, margin:"0 0 14px", lineHeight:1.1 }}>
          Ihr Lächeln.<br/>
          <span style={{ background:grad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Unsere Leidenschaft.</span>
        </h1>
        <p style={{ fontSize:17, color:"#9ca3af", maxWidth:520, margin:"0 auto 12px", lineHeight:1.6 }}>
          Moderne Zahnmedizin in Flensburg — von der Prophylaxe bis zum Implantat. Jetzt bequem online Termin buchen!
        </p>
        <p style={{ color:"#6b7280", fontSize:14, marginBottom:36 }}>Kein Warten in der Telefonleitung — Termin in 2 Minuten gebucht.</p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>🦷 Termin buchen</button>
          <a href="#leistungen" style={{ background:"#041d2c", color:"#fff", border:"1px solid #0d2a38", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>Leistungen ansehen</a>
        </div>
        <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:48, flexWrap:"wrap" }}>
          {[["24/7","Online buchbar"],["Angstfrei","Einfühlsame Behandlung"],["Modern","Neueste Technik"],["Kasse+Privat","Alle Versicherungen"]].map(([n,l])=>(
            <div key={l}><div style={{ fontSize:18, fontWeight:800, color:accent }}>{n}</div><div style={{ fontSize:12, color:"#6b7280" }}>{l}</div></div>
          ))}
        </div>
      </div>

      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:28, fontWeight:700, textAlign:"center", marginBottom:8 }}>Leistungen</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Von Vorsorge bis Ästhetik — alles unter einem Dach</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {LEISTUNGEN.map(s=>(
            <div key={s.name} style={{ background:"#041d2c", border:"1px solid #0d2a38", borderRadius:12, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:accent, fontWeight:700, fontSize:15, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Jetzt Termin buchen →</button>
        </div>
      </div>

      <div style={{ background:"#041d2c", borderTop:"1px solid #0d2a38", borderBottom:"1px solid #0d2a38", padding:"48px 24px" }}>
        <div style={{ maxWidth:880, margin:"0 auto", textAlign:"center" }}>
          <h3 style={{ fontSize:22, fontWeight:700, marginBottom:32 }}>Warum online buchen?</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:20 }}>
            {[["📱","24/7 buchbar","Auch nachts und am Wochenende — keine Warteschleife"],["⚡","Sofort bestätigt","Sofortige Buchungsbestätigung per E-Mail"],["🔒","Datensicher","Ihre Daten sind verschlüsselt und sicher"],["😊","Kein Stress","Termin buchen von Zuhause aus — entspannt"]].map(([i,t,d])=>(
              <div key={t}><div style={{ fontSize:32, marginBottom:10 }}>{i}</div><div style={{ fontWeight:700, marginBottom:6 }}>{t}</div><div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{d}</div></div>
            ))}
          </div>
        </div>
      </div>

      <div id="kontakt" style={{ padding:"52px 24px", maxWidth:580, margin:"0 auto", textAlign:"center" }}>
        <h2 style={{ fontSize:24, fontWeight:700, marginBottom:24 }}>Kontakt & Öffnungszeiten</h2>
        <div style={{ background:"#041d2c", border:"1px solid #0d2a38", borderRadius:16, padding:28, marginBottom:18 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, textAlign:"left" }}>
            {[["Adresse","Flensburg"],["Telefon","Auf Anfrage"],["Öffnungszeiten","Mo–Fr: 08:00–18:00\nSa: nach Vereinbarung"],["Kassenpatienten","Gesetzlich & Privat\nwillkommen"]].map(([k,v])=>(
              <div key={k}><div style={{ color:accent, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db", whiteSpace:"pre-line" }}>{v}</div></div>
            ))}
          </div>
        </div>
        <button onClick={()=>navigate("/booking")} style={{ background:grad, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>🦷 Termin buchen</button>
      </div>
      <div style={{ borderTop:"1px solid #0d2a38", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Zahnarztpraxis Flensburg <span style={{ marginLeft:12, color:accent, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
