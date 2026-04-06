import { useState } from "react";
import Booking from "./Booking";
export default function Home() {
  const [view, setView] = useState("home");
  if (view === "booking") return <Booking onBack={() => setView("home")} />;
  const services = [["Einkommensteuererklärung","ab 250€","📋"],["Umsatzsteuervoranmeldung","ab 59€/Mo","📊"],["Jahresabschluss","ab 890€","📁"],["Buchhaltung laufend","ab 89€/Mo","💼"],["Unternehmensgründung","ab 350€","🚀"],["Betriebsprüfung","nach Aufwand","🔍"]];
  return (
    <div style={{ minHeight:"100vh", background:"#f8fafc", fontFamily:"'Inter',sans-serif", color:"#0f172a" }}>
      <nav style={{ background:"#fff", borderBottom:"1px solid #e2e8f0", padding:"14px 32px", display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, zIndex:100 }}>
        <span style={{ fontWeight:900, fontSize:19, color:"#1e40af" }}>📊 Steuerberatung Nissen · Flensburg</span>
        <div style={{ display:"flex", gap:12, alignItems:"center" }}>
          <a href="tel:04615749499" style={{ color:"#1e40af", textDecoration:"none", fontSize:14 }}>☎ 0461 57 49 499</a>
          <button onClick={() => setView("booking")} style={{ background:"#1e40af", color:"#fff", border:"none", padding:"10px 20px", borderRadius:8, fontWeight:700, cursor:"pointer" }}>Termin buchen</button>
        </div>
      </nav>
      <div style={{ background:"linear-gradient(135deg,#1e3a8a,#1d4ed8)", color:"#fff", padding:"80px 24px", textAlign:"center" }}>
        <h1 style={{ fontSize:"clamp(26px,5vw,48px)", fontWeight:900, margin:"0 0 16px", lineHeight:1.15 }}>Ihr Steuerberater in Flensburg –<br />Jetzt Termin online buchen</h1>
        <p style={{ fontSize:17, opacity:0.9, maxWidth:500, margin:"0 auto 32px", lineHeight:1.6 }}>Kein Warten in der Warteschleife. Erstberatung kostenlos & unverbindlich.</p>
        <button onClick={() => setView("booking")} style={{ background:"#fff", color:"#1d4ed8", border:"none", padding:"14px 32px", borderRadius:10, fontWeight:800, fontSize:16, cursor:"pointer" }}>Erstberatung buchen (kostenlos) →</button>
      </div>
      <div style={{ padding:"60px 24px", maxWidth:1000, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:16 }}>
          {services.map(([n,p,ic],i) => <div key={i} onClick={() => setView("booking")} style={{ background:"#fff", borderRadius:12, padding:22, border:"1px solid #e2e8f0", cursor:"pointer" }}><div style={{ fontSize:26, marginBottom:10 }}>{ic}</div><div style={{ fontWeight:700 }}>{n}</div><div style={{ color:"#1d4ed8", fontWeight:700, marginTop:6 }}>{p}</div></div>)}
        </div>
      </div>
      <div style={{ background:"#1d4ed8", color:"#fff", padding:"50px 24px", textAlign:"center" }}>
        <h2 style={{ fontWeight:800, marginBottom:8 }}>Erstberatung kostenlos & unverbindlich</h2>
        <button onClick={() => setView("booking")} style={{ background:"#fff", color:"#1d4ed8", border:"none", padding:"14px 32px", borderRadius:10, fontWeight:800, fontSize:15, cursor:"pointer", marginTop:16 }}>Jetzt Termin sichern →</button>
      </div>
      <footer style={{ background:"#0f172a", color:"#94a3b8", padding:"16px", textAlign:"center", fontSize:12 }}>Steuerberatung Nissen · Lise-Meitner-Str. 29 · 24941 Flensburg · Demo von AiDLER</footer>
    </div>
  );
}
