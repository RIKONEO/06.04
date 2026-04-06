import { useNavigate } from "react-router-dom";

const SERVICES = [
  { name: "Herrenhaarschnitt", price: "18 €", icon: "✂️", desc: "Schnitt + Styling — klassisch oder modern" },
  { name: "Bart trimmen", price: "10 €", icon: "🧔", desc: "Konturschnitt, Rasur mit heißem Tuch, Bartöl" },
  { name: "Schnitt + Bart Kombi", price: "25 €", icon: "💈", desc: "Komplettpaket: Schnitt + Bart + Styling" },
  { name: "Kinderhaarschnitt", price: "12 €", icon: "👦", desc: "Für Kinder bis 14 Jahre" },
  { name: "Türkische Rasur", price: "15 €", icon: "🪒", desc: "Traditionelle Nassrasur mit heißem Handtuch und Rasiermesser" },
  { name: "Haarpflege", price: "20 €", icon: "💆", desc: "Haarkur, Kopfmassage & Styling" },
  { name: "Färben", price: "ab 30 €", icon: "🎨", desc: "Haarfärbung, Strähnen, Strähnchen" },
  { name: "Augenbrauen", price: "8 €", icon: "👁️", desc: "Formen, Zupfen oder Wachsen" },
];

const STAFF = [
  { name: "Mustafa Oguz", role: "Inhaber & Friseurmeister", icon: "💈" },
  { name: "Team Istanbul", role: "Erfahrene Barber & Stylisten", icon: "✂️" },
];

export default function Home() {
  const navigate = useNavigate();
  const accent = "#C2410C";
  const accent2 = "#EA580C";

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:"#0a0906", color:"#f0f0f0", minHeight:"100vh" }}>
      <nav style={{ background:"#0a0906", borderBottom:"1px solid #2a1a0e", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:28 }}>💈</span>
          <div>
            <div style={{ fontSize:16, fontWeight:700, color:"#fff", lineHeight:1.1 }}>Friseur Istanbul</div>
            <div style={{ fontSize:11, color:accent2 }}>Barbershop · Flensburg · @friseur_istanbul_barbier</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:20, alignItems:"center" }}>
          <a href="#leistungen" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Preise</a>
          <a href="#kontakt" style={{ color:"#9ca3af", textDecoration:"none", fontSize:14 }}>Kontakt</a>
          <a href="https://www.instagram.com/friseur_istanbul_barbier" target="_blank" rel="noreferrer" style={{ color:"#9ca3af", textDecoration:"none", fontSize:22 }}>📸</a>
          <button onClick={()=>navigate("/booking")} style={{ background:accent2, color:"#fff", border:"none", borderRadius:8, padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ background:"linear-gradient(135deg,#0a0906 0%,#1a0e08 40%,#0a0906 100%)", padding:"80px 24px 60px", textAlign:"center", borderBottom:"1px solid #2a1a0e" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(234,88,12,0.12)", border:"1px solid rgba(234,88,12,0.35)", borderRadius:20, padding:"6px 16px", marginBottom:24, fontSize:13, color:"#fb923c" }}>
          📸 22.000 Follower auf Instagram · Flensburgs beliebtester Barbershop
        </div>
        <h1 style={{ fontSize:"clamp(2.2rem,5vw,3.8rem)", fontWeight:800, margin:"0 0 16px", lineHeight:1.1 }}>
          Barbershop &<br />
          <span style={{ color:accent2 }}>Friseur Istanbul</span>
        </h1>
        <p style={{ fontSize:18, color:"#9ca3af", maxWidth:560, margin:"0 auto 12px", lineHeight:1.6 }}>
          Flensburgs bekanntester Barbershop — Mustafa Oguz und sein Team. Perfekter Schnitt, echter Service, authentische türkische Rasur.
        </p>
        <p style={{ color:"#6b7280", fontSize:14, marginBottom:36 }}>
          Neu: Online-Terminbuchung — kein Warten mehr an der Tür!
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>navigate("/booking")} style={{ background:accent2, color:"#fff", border:"none", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, cursor:"pointer" }}>💈 Termin buchen</button>
          <a href="tel:046140787080" style={{ background:"#1a0e08", color:"#fff", border:"1px solid #3a2010", borderRadius:10, padding:"16px 36px", fontWeight:700, fontSize:16, textDecoration:"none", display:"inline-block" }}>📞 0461 40787080</a>
        </div>

        {/* IG EMBED PLACEHOLDER */}
        <div style={{ marginTop:50, background:"#1a0e08", border:"1px solid #2a1a0e", borderRadius:16, padding:"24px", maxWidth:560, margin:"50px auto 0" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
            <span style={{ fontSize:24 }}>📸</span>
            <div style={{ textAlign:"left" }}>
              <div style={{ fontWeight:700, fontSize:15 }}>@friseur_istanbul_barbier</div>
              <div style={{ color:"#fb923c", fontSize:13 }}>22.000 Follower · Täglich neue Posts</div>
            </div>
            <a href="https://www.instagram.com/friseur_istanbul_barbier" target="_blank" rel="noreferrer" style={{ marginLeft:"auto", background:"linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)", color:"#fff", border:"none", borderRadius:8, padding:"8px 16px", fontWeight:700, fontSize:13, textDecoration:"none" }}>Folgen</a>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8 }}>
            {["💈","✂️","🧔","👨","🪒","💇"].map((em,i)=>(
              <div key={i} style={{ aspectRatio:"1", background:"#2a1a0e", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:32 }}>{em}</div>
            ))}
          </div>
          <div style={{ marginTop:12, fontSize:13, color:"#6b7280" }}>Folge uns auf Instagram für Styles, Angebote & mehr</div>
        </div>
      </div>

      {/* PREISE */}
      <div id="leistungen" style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <h2 style={{ fontSize:30, fontWeight:700, textAlign:"center", marginBottom:8 }}>Preisliste</h2>
        <p style={{ textAlign:"center", color:"#6b7280", marginBottom:40 }}>Fair, transparent, ohne Überraschungen</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
          {SERVICES.map(s=>(
            <div key={s.name} style={{ background:"#1a0e08", border:"1px solid #2a1a0e", borderRadius:12, padding:20 }}>
              <div style={{ fontSize:28, marginBottom:8 }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{s.name}</div>
              <div style={{ color:accent2, fontWeight:800, fontSize:18, marginBottom:8 }}>{s.price}</div>
              <div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:36 }}>
          <button onClick={()=>navigate("/booking")} style={{ background:accent2, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>💈 Jetzt Termin buchen</button>
        </div>
      </div>

      {/* USPs */}
      <div style={{ background:"#1a0e08", borderTop:"1px solid #2a1a0e", borderBottom:"1px solid #2a1a0e", padding:"48px 24px" }}>
        <div style={{ maxWidth:900, margin:"0 auto", textAlign:"center" }}>
          <h3 style={{ fontSize:24, fontWeight:700, marginBottom:32 }}>Warum Friseur Istanbul?</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:20 }}>
            {[["🏆","22K Community","Flensburgs bekanntester Barbershop auf Instagram"],["💈","Türkische Rasur","Echte Nassrasur mit heißem Tuch — das Original"],["⏰","Online Termine","Ab sofort kein Warten — direkt buchen"],["❤️","Seit Jahren","Mustafa und sein Team kennen ihre Kunden"]].map(([icon,title,desc])=>(
              <div key={title}><div style={{ fontSize:32, marginBottom:10 }}>{icon}</div><div style={{ fontWeight:700, marginBottom:6 }}>{title}</div><div style={{ color:"#6b7280", fontSize:13, lineHeight:1.5 }}>{desc}</div></div>
            ))}
          </div>
        </div>
      </div>

      <div id="kontakt" style={{ padding:"60px 24px", maxWidth:640, margin:"0 auto", textAlign:"center" }}>
        <h2 style={{ fontSize:28, fontWeight:700, marginBottom:8 }}>Wo wir sind</h2>
        <p style={{ color:"#6b7280", marginBottom:32 }}>Mitten in Flensburg — einfach zu erreichen</p>
        <div style={{ background:"#1a0e08", border:"1px solid #2a1a0e", borderRadius:16, padding:32, marginBottom:20 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:22, textAlign:"left" }}>
            {[["Telefon","0461 40787080"],["Instagram","@friseur_istanbul_barbier"],["Öffnungszeiten","Mo–Sa: 09:00–19:00\nSo: Geschlossen"],["Termine","Walk-in oder online buchen"]].map(([k,v])=>(
              <div key={k}><div style={{ color:accent2, fontWeight:700, fontSize:11, textTransform:"uppercase", marginBottom:6 }}>{k}</div><div style={{ fontSize:14, color:"#d1d5db", whiteSpace:"pre-line" }}>{v}</div></div>
            ))}
          </div>
        </div>
        <button onClick={()=>navigate("/booking")} style={{ background:accent2, color:"#fff", border:"none", borderRadius:10, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer", width:"100%" }}>💈 Jetzt Termin buchen</button>
      </div>

      <div style={{ borderTop:"1px solid #2a1a0e", padding:20, textAlign:"center", color:"#4b5563", fontSize:12 }}>
        © 2026 Friseur Istanbul & Barbier Shop · Mustafa Oguz · Flensburg
        <span style={{ marginLeft:12, color:accent2, fontSize:11 }}>✦ DEMO — AiDLER</span>
      </div>
    </div>
  );
}
