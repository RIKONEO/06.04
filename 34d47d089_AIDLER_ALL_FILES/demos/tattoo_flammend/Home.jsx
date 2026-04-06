import { useState } from "react";
import Booking from "./Booking";
export default function Home() {
  const [view, setView] = useState("home");
  if (view === "booking") return <Booking onBack={() => setView("home")} />;
  const styles = [["Black & Grey","Realismus, Portraits","🖤"],["Traditional","Klassisch, Anker, Rosen","⚓"],["Fineline","Zarte Linien, Schriften","✏️"],["Watercolor","Farbverläufe, Kunst","🎨"],["Neo-Traditional","Modern & klassisch","🌹"],["Cover-Up","Altes überdecken","🔄"]];
  return (
    <div style={{ minHeight:"100vh", background:"#09090b", fontFamily:"'Inter',sans-serif", color:"#f4f4f5" }}>
      <nav style={{ background:"#18181b", borderBottom:"1px solid #27272a", padding:"14px 32px", display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, zIndex:100 }}>
        <span style={{ fontWeight:900, fontSize:20, color:"#ef4444" }}>🔥 Flammend Herz Tattoo · Flensburg</span>
        <div style={{ display:"flex", gap:12, alignItems:"center" }}>
          <a href="tel:046197654321" style={{ color:"#ef4444", textDecoration:"none", fontSize:14 }}>☎ 0461 976 543</a>
          <button onClick={() => setView("booking")} style={{ background:"#ef4444", color:"#fff", border:"none", padding:"10px 20px", borderRadius:8, fontWeight:700, cursor:"pointer" }}>Beratung buchen</button>
        </div>
      </nav>
      <div style={{ padding:"90px 24px", textAlign:"center", borderBottom:"1px solid #27272a" }}>
        <h1 style={{ fontSize:"clamp(30px,5vw,56px)", fontWeight:900, margin:"0 0 16px", lineHeight:1.1 }}>Dein Tattoo –<br /><span style={{ color:"#ef4444" }}>Deine Geschichte</span></h1>
        <p style={{ fontSize:17, color:"#a1a1aa", maxWidth:480, margin:"0 auto 36px", lineHeight:1.6 }}>Handwerkskunst seit 2012. Kostenlose Erstberatung. Jetzt online buchen.</p>
        <button onClick={() => setView("booking")} style={{ background:"#ef4444", color:"#fff", border:"none", padding:"14px 32px", borderRadius:10, fontWeight:800, fontSize:16, cursor:"pointer" }}>Beratung buchen →</button>
      </div>
      <div style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:16 }}>
          {styles.map(([n,d,ic],i) => <div key={i} onClick={() => setView("booking")} style={{ background:"#18181b", borderRadius:12, padding:22, border:"1px solid #27272a", cursor:"pointer" }}><div style={{ fontSize:28, marginBottom:10 }}>{ic}</div><div style={{ fontWeight:700, fontSize:15 }}>{n}</div><div style={{ color:"#71717a", fontSize:13, marginTop:6 }}>{d}</div></div>)}
        </div>
      </div>
      <footer style={{ background:"#000", color:"#52525b", padding:"16px", textAlign:"center", fontSize:12 }}>Flammend Herz Tattoo · Schiffbrücke · Flensburg — Demo von AiDLER</footer>
    </div>
  );
}
