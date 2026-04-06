import { useState } from "react";
import Booking from "./Booking";
export default function Home() {
  const [view, setView] = useState("home");
  if (view === "booking") return <Booking onBack={() => setView("home")} />;
  const services = [["Shellac Maniküre","ab 45€","💅"],["Gel-Nägel","ab 55€","✨"],["Auffüllen","ab 39€","🔧"],["Nageldesign","ab 5€/Nagel","🎨"],["Fußpflege","ab 35€","🦶"],["Nail-Art Special","ab 65€","🌸"]];
  return (
    <div style={{ minHeight:"100vh", background:"#fff0f5", fontFamily:"'Inter',sans-serif", color:"#0f172a" }}>
      <nav style={{ background:"#fff", borderBottom:"2px solid #ec4899", padding:"14px 32px", display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, zIndex:100 }}>
        <span style={{ fontWeight:900, fontSize:19, color:"#ec4899" }}>💅 Nagelstudio Holm · Flensburg</span>
        <div style={{ display:"flex", gap:12, alignItems:"center" }}>
          <a href="tel:046198765432" style={{ color:"#ec4899", textDecoration:"none", fontSize:14 }}>☎ 0461 987 654</a>
          <button onClick={() => setView("booking")} style={{ background:"#ec4899", color:"#fff", border:"none", padding:"10px 20px", borderRadius:8, fontWeight:700, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>
      <div style={{ background:"linear-gradient(135deg,#db2777,#ec4899)", color:"#fff", padding:"80px 24px", textAlign:"center" }}>
        <h1 style={{ fontSize:"clamp(26px,5vw,48px)", fontWeight:900, margin:"0 0 16px" }}>Schöne Nägel –<br />Termin jetzt online buchen</h1>
        <p style={{ fontSize:17, opacity:0.9, maxWidth:440, margin:"0 auto 32px", lineHeight:1.6 }}>Mitten in Flensburg. Höchste Qualität. Wunschtermin in Sekunden buchen.</p>
        <button onClick={() => setView("booking")} style={{ background:"#fff", color:"#db2777", border:"none", padding:"14px 32px", borderRadius:10, fontWeight:800, fontSize:16, cursor:"pointer" }}>Jetzt Termin buchen →</button>
      </div>
      <div style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:16 }}>
          {services.map(([n,p,ic],i) => <div key={i} onClick={() => setView("booking")} style={{ background:"#fff", borderRadius:12, padding:22, border:"1px solid #fbcfe8", cursor:"pointer" }}><div style={{ fontSize:26, marginBottom:10 }}>{ic}</div><div style={{ fontWeight:700 }}>{n}</div><div style={{ color:"#ec4899", fontWeight:700, marginTop:6 }}>{p}</div></div>)}
        </div>
      </div>
      <footer style={{ background:"#0f172a", color:"#94a3b8", padding:"16px", textAlign:"center", fontSize:12 }}>Nagelstudio Holm · Holm · 24937 Flensburg — Demo von AiDLER</footer>
    </div>
  );
}
