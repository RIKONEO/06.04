import { useState } from "react";
import Booking from "./Booking";
export default function Home() {
  const [view, setView] = useState("home");
  if (view === "booking") return <Booking onBack={() => setView("home")} />;
  const services = [["Sehtest (kostenlos)","0€","👁️"],["Brillenanpassung","ab 0€","👓"],["Kontaktlinsen","ab 49€","🔵"],["Sonnenbrillen","ab 89€","🕶️"],["Bildschirmbrille","ab 129€","💻"],["Kinderbrille","ab 59€","👶"]];
  return (
    <div style={{ minHeight:"100vh", background:"#fff", fontFamily:"'Inter',sans-serif", color:"#0f172a" }}>
      <nav style={{ background:"#fff", borderBottom:"2px solid #0ea5e9", padding:"14px 32px", display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, zIndex:100 }}>
        <span style={{ fontWeight:900, fontSize:19, color:"#0284c7" }}>👓 Optiker Bode · Holm 58 · Flensburg</span>
        <div style={{ display:"flex", gap:12, alignItems:"center" }}>
          <a href="tel:04611404200" style={{ color:"#0284c7", textDecoration:"none", fontSize:14 }}>☎ 0461 1404200</a>
          <button onClick={() => setView("booking")} style={{ background:"#0284c7", color:"#fff", border:"none", padding:"10px 20px", borderRadius:8, fontWeight:700, cursor:"pointer" }}>Sehtest buchen</button>
        </div>
      </nav>
      <div style={{ background:"linear-gradient(135deg,#0284c7,#0ea5e9)", color:"#fff", padding:"80px 24px", textAlign:"center" }}>
        <h1 style={{ fontSize:"clamp(26px,5vw,48px)", fontWeight:900, margin:"0 0 16px" }}>Klarer Blick –<br />Sehtest jetzt online buchen</h1>
        <p style={{ fontSize:17, opacity:0.9, maxWidth:460, margin:"0 auto 32px", lineHeight:1.6 }}>Kostenloser Sehtest, riesige Brillenauswahl, persönliche Beratung im Herzen von Flensburg.</p>
        <button onClick={() => setView("booking")} style={{ background:"#fff", color:"#0284c7", border:"none", padding:"14px 32px", borderRadius:10, fontWeight:800, fontSize:16, cursor:"pointer" }}>Sehtest buchen (kostenlos) →</button>
      </div>
      <div style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))", gap:16 }}>
          {services.map(([n,p,ic],i) => <div key={i} onClick={() => setView("booking")} style={{ background:"#f0f9ff", borderRadius:12, padding:22, border:"1px solid #bae6fd", cursor:"pointer" }}><div style={{ fontSize:26, marginBottom:10 }}>{ic}</div><div style={{ fontWeight:700 }}>{n}</div><div style={{ color:"#0284c7", fontWeight:700, marginTop:6 }}>{p}</div></div>)}
        </div>
      </div>
      <footer style={{ background:"#0f172a", color:"#94a3b8", padding:"16px", textAlign:"center", fontSize:12 }}>Optiker Bode · Holm 58 · 24937 Flensburg · ☎ 0461 1404200 — Demo von AiDLER</footer>
    </div>
  );
}
