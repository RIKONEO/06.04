import { useState } from "react";
const ACC="#CA8A04"; const D="#09080A"; const CARD="#110F0A"; const B="#2A2010";
const SVCS=[
  {ic:"⚡",n:"Elektroinstallationen",p:"Festpreis auf Anfrage",d:"Neu-, Um- und Erweiterungsbauten. Normgerecht nach VDE 0100. Altbau & Neubau."},
  {ic:"🔌",n:"Reparatur & Störungsbehebung",p:"ab €89 Anfahrt+Std.",d:"Defekte Leitungen, Sicherungen, Steckdosen, Schalter — schnelle Behebung."},
  {ic:"🏠",n:"Smart Home & Loxone",p:"Beratung kostenlos",d:"Loxone-zertifizierter Partner. Licht, Heizung, Jalousien, Sicherheit — alles vernetzt."},
  {ic:"☀️",n:"Photovoltaik & Speicher",p:"Komplettangebot",d:"PV-Anlage inkl. Speicher, Wallbox, Einspeisezähler. Fördermittel-Beratung inklusive."},
  {ic:"🚨",n:"Notfalleinsatz 24/7",p:"Notfall-Aufpreis",d:"Stromausfall, Kurzschluss, Brandgefahr — wir kommen auch nachts und am Wochenende."},
  {ic:"🌐",n:"Netzwerk & Datentechnik",p:"ab €69/h",d:"LAN-Verkabelung, WLAN-Ausleuchtung, Serverschränke, CCTV-Anlagen."},
];
export default function RommelHome() {
  return (
    <div style={{ background:D, color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} @keyframes fU{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}} .fU{animation:fU .5s ease} .btn{background:${ACC};color:#fff;border:none;border-radius:10px;padding:13px 26px;font-weight:800;font-size:15px;cursor:pointer;transition:all .15s;font-family:Inter,sans-serif} .btn:hover{filter:brightness(1.1);transform:translateY(-1px)} .sc:hover{border-color:${ACC}44!important;transform:translateY(-2px)} .sc{transition:all .15s} a{text-decoration:none;color:inherit}`}</style>
      <nav style={{ background:"#0C0A06", borderBottom:`1px solid ${B}`, padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:`linear-gradient(135deg,${ACC},#A16207)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>⚡</div>
          <div><div style={{ fontWeight:900, fontSize:15 }}>Elektrotechnik Rommel</div><div style={{ fontSize:10, color:"#78716C" }}>Flensburg · Loxone-Partner · Geestbogen 16</div></div>
        </div>
        <a href="/RommelBooking"><button className="btn" style={{ padding:"9px 18px", fontSize:13 }}>Auftrag anfragen →</button></a>
      </nav>

      <div style={{ maxWidth:1040, margin:"0 auto", padding:"56px 24px 44px" }}>
        <div className="fU" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:44, alignItems:"center" }}>
          <div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:`rgba(202,138,4,.1)`, border:`1px solid rgba(202,138,4,.25)`, borderRadius:100, padding:"6px 16px", fontSize:12, color:ACC, fontWeight:700, marginBottom:18 }}>
              ✓ Meisterbetrieb · Loxone-Partner · Smart Home · PV · 24/7 Notfall
            </div>
            <h1 style={{ fontSize:"clamp(28px,4.5vw,50px)", fontWeight:900, lineHeight:1.08, letterSpacing:-1.5, marginBottom:16 }}>
              Ihr Elektriker in<br/><span style={{ color:ACC }}>Flensburg.</span><br/>Von der Steckdose<br/>bis zur PV-Anlage.
            </h1>
            <p style={{ fontSize:16, color:"#A8A29E", lineHeight:1.7, marginBottom:26, maxWidth:400 }}>
              Elektrotechnik Rommel — Ihr zertifizierter Meisterbetrieb für Elektroinstallationen, Smart Home (Loxone), Photovoltaik und 24/7 Notfalleinsätze.
            </p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <a href="/RommelBooking"><button className="btn">📋 Auftrag anfragen</button></a>
              <a href="tel:04615056581"><button style={{ background:"transparent", color:ACC, border:`2px solid ${ACC}`, borderRadius:10, padding:"11px 20px", fontWeight:700, fontSize:14, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>📞 0461 505 6581</button></a>
            </div>
            <div style={{ marginTop:16, background:`rgba(239,68,68,.06)`, border:`1px solid rgba(239,68,68,.15)`, borderRadius:10, padding:"10px 16px", display:"inline-flex", alignItems:"center", gap:10 }}>
              <span style={{ fontSize:16 }}>🚨</span>
              <div><div style={{ fontWeight:700, fontSize:13, color:"#FCA5A5" }}>24/7 Notfall-Hotline</div><div style={{ fontSize:12, color:"#78716C" }}>0152 2450 9701 — auch nachts</div></div>
            </div>
          </div>
          <div>
            <div style={{ background:CARD, border:`1px solid ${B}`, borderRadius:18, padding:24 }}>
              {[["⚡","Schnell","Reaktionszeit unter 2h bei Notfällen"],["🏅","Zertifiziert","Meisterbetrieb, Loxone-Partner, VDE-normgerecht"],["💡","Modern","Smart Home, PV, Wallbox, E-Mobilität"],["🛡️","Garantie","5 Jahre Gewährleistung auf alle Arbeiten"]].map(([ic,l,d])=>(
                <div key={l} style={{ display:"flex", gap:12, padding:"11px 12px", background:"#1A1406", borderRadius:9, marginBottom:8 }}>
                  <span style={{ fontSize:20 }}>{ic}</span>
                  <div><div style={{ fontWeight:700, fontSize:13 }}>{l}</div><div style={{ fontSize:12, color:"#78716C" }}>{d}</div></div>
                </div>
              ))}
              <a href="/RommelBooking"><button className="btn" style={{ width:"100%", marginTop:12 }}>Auftrag anfragen →</button></a>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background:"#0C0A06", borderTop:`1px solid ${B}`, borderBottom:`1px solid ${B}`, padding:"26px 24px" }}>
        <div style={{ maxWidth:800, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, textAlign:"center" }}>
          {[["Loxone","Smart Home Partner"],["24/7","Notfall-Service"],["VDE","zertifiziert"],["5 J.","Gewährleistung"]].map(([v,l])=>(
            <div key={l}><div style={{ fontSize:22, fontWeight:900, color:ACC }}>{v}</div><div style={{ fontSize:12, color:"#78716C", marginTop:3 }}>{l}</div></div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:1040, margin:"0 auto", padding:"56px 24px" }}>
        <h2 style={{ textAlign:"center", fontSize:26, fontWeight:900, marginBottom:8 }}>Leistungen</h2>
        <p style={{ textAlign:"center", color:"#78716C", marginBottom:32 }}>Von der Reparatur bis zur PV-Anlage — alles aus einer Hand.</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
          {SVCS.map(s=>(
            <div key={s.n} className="sc" style={{ background:CARD, border:`1px solid ${B}`, borderRadius:14, padding:20 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.ic}</div>
              <div style={{ fontWeight:800, fontSize:14, marginBottom:6 }}>{s.n}</div>
              <div style={{ color:"#78716C", fontSize:13, lineHeight:1.5, marginBottom:8 }}>{s.d}</div>
              <div style={{ color:ACC, fontWeight:900, fontSize:13 }}>{s.p}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background:`linear-gradient(135deg,rgba(202,138,4,.08),rgba(202,138,4,.03))`, borderTop:`1px solid rgba(202,138,4,.15)`, padding:"40px 24px", textAlign:"center" }}>
        <h2 style={{ fontSize:24, fontWeight:900, marginBottom:10 }}>Auftrag anfragen oder Notfall melden</h2>
        <p style={{ color:"#A8A29E", marginBottom:20 }}>Geestbogen 16 · 24941 Flensburg · 0461 505 6581</p>
        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
          <a href="/RommelBooking"><button className="btn" style={{ fontSize:15, padding:"13px 28px" }}>📋 Auftrag anfragen</button></a>
          <a href="tel:015224509701"><button style={{ background:"rgba(239,68,68,.1)", color:"#FCA5A5", border:"1px solid rgba(239,68,68,.2)", borderRadius:10, padding:"13px 24px", fontWeight:700, fontSize:14, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>🚨 Notfall: 0152 2450 9701</button></a>
        </div>
      </div>
      <div style={{ borderTop:`1px solid ${B}`, padding:"14px 24px", display:"flex", justifyContent:"space-between" }}>
        <div style={{ fontSize:11, color:"#2A2010" }}>© 2026 Elektrotechnik Rommel · Flensburg</div>
        <div style={{ fontSize:11, color:"#2A2010" }}>Demo powered by <span style={{ color:ACC, fontWeight:700 }}>AiDLER</span></div>
      </div>
    </div>
  );
}
