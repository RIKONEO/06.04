import { useState } from "react";
const ACC="#16A34A"; const D="#06080A"; const CARD="#0D120F"; const B="#1A2E1F";
const SVCS=[
  {ic:"🏢",n:"Büroreinigung",p:"ab €18/h",d:"Regelmäßige Reinigung Ihrer Büroräume, Sanitäranlagen, Böden und Oberflächen."},
  {ic:"🏠",n:"Haushaltsreinigung",p:"ab €18/h",d:"Privathaushalt, Wohnung, Haus — zuverlässig, gründlich, diskret."},
  {ic:"🪟",n:"Fensterreinigung",p:"ab €3/Fenster",d:"Innen und außen, inkl. Rahmen und Fensterbänke. Streifenfrei."},
  {ic:"🏗️",n:"Baureinigung / Grundreinigung",p:"Festpreis",d:"Nach Umbau oder Neueinzug — intensive Tiefenreinigung bis ins Detail."},
  {ic:"🏥",n:"Arztpraxen & Kanzleien",p:"auf Anfrage",d:"Hygienekonforme Reinigung medizinischer und rechtlicher Einrichtungen."},
  {ic:"🌴",n:"Ferienwohnungsreinigung",p:"ab €50/Obj.",d:"Nur am Wochenende — zwischen Gästen, pünktlich und verlässlich."},
];
export default function KathHome() {
  return (
    <div style={{ background:D, color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} @keyframes fU{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}} .fU{animation:fU .5s ease} .btn{background:${ACC};color:#fff;border:none;border-radius:10px;padding:13px 26px;font-weight:800;font-size:15px;cursor:pointer;transition:all .15s;font-family:Inter,sans-serif} .btn:hover{filter:brightness(1.1);transform:translateY(-1px)} .sc:hover{border-color:${ACC}44!important;transform:translateY(-2px)} .sc{transition:all .15s} a{text-decoration:none;color:inherit}`}</style>
      <nav style={{ background:"#080D09", borderBottom:`1px solid ${B}`, padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:`linear-gradient(135deg,${ACC},#15803D)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>🧹</div>
          <div><div style={{ fontWeight:900, fontSize:15 }}>Reinigungsservice Kath</div><div style={{ fontSize:10, color:"#64748B" }}>Flensburg · über 20 Jahre Erfahrung</div></div>
        </div>
        <a href="/KathBooking"><button className="btn" style={{ padding:"9px 18px", fontSize:13 }}>Angebot anfragen →</button></a>
      </nav>

      <div style={{ maxWidth:1040, margin:"0 auto", padding:"56px 24px 44px" }}>
        <div className="fU" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:44, alignItems:"center" }}>
          <div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:`rgba(22,163,74,.1)`, border:`1px solid rgba(22,163,74,.25)`, borderRadius:100, padding:"6px 16px", fontSize:12, color:ACC, fontWeight:700, marginBottom:18 }}>
              ✓ Flensburg & Kreis SL-FL · seit 2025 · Handwerkskammer
            </div>
            <h1 style={{ fontSize:"clamp(28px,4.5vw,50px)", fontWeight:900, lineHeight:1.1, letterSpacing:-1.5, marginBottom:16 }}>
              Sauberkeit die<br/><span style={{ color:ACC }}>Sie entlastet.</span><br/>Seit über 20 Jahren.
            </h1>
            <p style={{ fontSize:16, color:"#94A3B8", lineHeight:1.7, marginBottom:26, maxWidth:400 }}>
              Marion Kath — persönlich, zuverlässig, gründlich. Privathaushalte, Büros, Arztpraxen und Ferienwohnungen im Raum Flensburg.
            </p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <a href="/KathBooking"><button className="btn">📋 Kostenlos anfragen</button></a>
              <a href="tel:046140716407"><button style={{ background:"transparent", color:ACC, border:`2px solid ${ACC}`, borderRadius:10, padding:"11px 20px", fontWeight:700, fontSize:14, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>📞 0461 40716407</button></a>
            </div>
            <div style={{ display:"flex", gap:14, marginTop:18, flexWrap:"wrap" }}>
              {["✓ DSGVO-konform","✓ Versichert","✓ Festpreise möglich","✓ Wochenenddienst"].map(t=><span key={t} style={{ fontSize:12, color:"#64748B" }}>{t}</span>)}
            </div>
          </div>
          <div>
            <div style={{ background:CARD, border:`1px solid ${B}`, borderRadius:18, padding:24 }}>
              <div style={{ fontSize:13, color:ACC, fontWeight:800, marginBottom:14 }}>✅ WAS SIE GEWINNEN</div>
              {[["⏰","Zeitersparnis","Ø 4 Stunden/Woche die Sie zurückbekommen"],["💰","Faire Preise","Stundenlohn ab €18 · Festpreise auf Anfrage"],["🔒","Vertrauen","Über 20 Jahre Erfahrung · persönlicher Kontakt"],["🌍","Regional","Nur Flensburg & Kreis SL-FL — kein Riesenbetrieb"]].map(([ic,l,d])=>(
                <div key={l} style={{ display:"flex", gap:12, padding:"10px 12px", background:"#131F15", borderRadius:9, marginBottom:8 }}>
                  <span style={{ fontSize:18 }}>{ic}</span>
                  <div><div style={{ fontWeight:700, fontSize:13 }}>{l}</div><div style={{ fontSize:12, color:"#64748B" }}>{d}</div></div>
                </div>
              ))}
              <a href="/KathBooking"><button className="btn" style={{ width:"100%", marginTop:12, fontSize:14 }}>Jetzt Angebot anfragen →</button></a>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background:"#080D09", borderTop:`1px solid ${B}`, borderBottom:`1px solid ${B}`, padding:"28px 24px" }}>
        <div style={{ maxWidth:800, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, textAlign:"center" }}>
          {[["20+","Jahre Erfahrung"],["5★","Kundenbewertungen"],["Flensburg","& Umgebung"],["Mo–Sa","flexibel verfügbar"]].map(([v,l])=>(
            <div key={l}><div style={{ fontSize:22, fontWeight:900, color:ACC }}>{v}</div><div style={{ fontSize:12, color:"#64748B", marginTop:3 }}>{l}</div></div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:1040, margin:"0 auto", padding:"56px 24px" }}>
        <h2 style={{ textAlign:"center", fontSize:26, fontWeight:900, marginBottom:8 }}>Leistungen</h2>
        <p style={{ textAlign:"center", color:"#64748B", marginBottom:32 }}>Alles rund um Sauberkeit — persönlich und zuverlässig.</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
          {SVCS.map(s=>(
            <div key={s.n} className="sc" style={{ background:CARD, border:`1px solid ${B}`, borderRadius:14, padding:20 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.ic}</div>
              <div style={{ fontWeight:800, fontSize:14, marginBottom:6 }}>{s.n}</div>
              <div style={{ color:"#64748B", fontSize:13, lineHeight:1.5, marginBottom:8 }}>{s.d}</div>
              <div style={{ color:ACC, fontWeight:900, fontSize:14 }}>{s.p}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background:`linear-gradient(135deg,rgba(22,163,74,.08),rgba(22,163,74,.03))`, borderTop:`1px solid rgba(22,163,74,.15)`, padding:"40px 24px", textAlign:"center" }}>
        <h2 style={{ fontSize:24, fontWeight:900, marginBottom:10 }}>Kostenloses Angebot anfragen</h2>
        <p style={{ color:"#94A3B8", marginBottom:20 }}>Duburger Str. 13 · 24939 Flensburg · 0461 40716407</p>
        <a href="/KathBooking"><button className="btn" style={{ fontSize:15, padding:"14px 32px" }}>📋 Jetzt anfragen</button></a>
      </div>
      <div style={{ borderTop:`1px solid ${B}`, padding:"14px 24px", display:"flex", justifyContent:"space-between" }}>
        <div style={{ fontSize:11, color:"#1A2E1F" }}>© 2026 Reinigungsservice Marion Kath · Flensburg</div>
        <div style={{ fontSize:11, color:"#1A2E1F" }}>Demo powered by <span style={{ color:ACC, fontWeight:700 }}>AiDLER</span></div>
      </div>
    </div>
  );
}
