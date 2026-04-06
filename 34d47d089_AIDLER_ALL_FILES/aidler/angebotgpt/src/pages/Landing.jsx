import { useNavigate } from "react-router-dom";

export default function Landing() {
  const nav = useNavigate();
  return (
    <div style={{ fontFamily:"Inter,sans-serif", background:"#060e08", color:"#fff", minHeight:"100vh" }}>
      <style>{`.cta:hover{transform:translateY(-1px);box-shadow:0 8px 24px rgba(34,197,94,.4)}.cta{transition:all .15s} @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <nav style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"16px 32px", borderBottom:"1px solid rgba(255,255,255,.05)", position:"sticky", top:0, background:"rgba(6,14,8,.92)", backdropFilter:"blur(16px)", zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:10, background:"linear-gradient(135deg,#22c55e,#16a34a)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>✍️</div>
          <span style={{ fontWeight:900, fontSize:17 }}>AngebotGPT</span>
          <span style={{ fontSize:10, color:"#22c55e", fontWeight:700, background:"rgba(34,197,94,.1)", borderRadius:4, padding:"2px 6px", marginLeft:6 }}>by AIDLER</span>
        </div>
        <button onClick={() => nav("/generator")} className="cta" style={{ background:"#22c55e", color:"#000", border:"none", borderRadius:10, padding:"10px 22px", fontWeight:700, cursor:"pointer" }}>
          Angebot erstellen →
        </button>
      </nav>

      <div style={{ maxWidth:860, margin:"0 auto", padding:"80px 24px 56px", textAlign:"center", animation:"fadeUp .5s ease" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(34,197,94,.1)", border:"1px solid rgba(34,197,94,.2)", borderRadius:100, padding:"7px 18px", fontSize:12, color:"#86efac", fontWeight:700, marginBottom:26 }}>
          ⚡ Für Elektriker · Klempner · HVAC · Bau · Gartenbau · IT
        </div>
        <h1 style={{ fontSize:"clamp(34px,6vw,62px)", fontWeight:900, lineHeight:1.05, letterSpacing:-2.5, margin:"0 0 18px" }}>
          Professionelles Angebot<br/>
          <span style={{ background:"linear-gradient(90deg,#22c55e,#86efac)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>in 3 Minuten.</span>
        </h1>
        <p style={{ fontSize:19, color:"#64748b", maxWidth:540, margin:"0 auto 36px", lineHeight:1.7 }}>
          Gewerk wählen → Positionen antippen → AI schreibt professionellen Angebotstext → PDF mit Unterschrift raus. Wer schneller anbietet, gewinnt den Auftrag.
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={() => nav("/generator")} className="cta" style={{ background:"linear-gradient(135deg,#22c55e,#16a34a)", color:"#fff", border:"none", borderRadius:14, padding:"16px 36px", fontWeight:800, fontSize:17, cursor:"pointer" }}>
            Jetzt Angebot erstellen →
          </button>
          <button onClick={() => nav("/vorlagen")} style={{ background:"transparent", color:"#86efac", border:"1px solid rgba(34,197,94,.3)", borderRadius:14, padding:"16px 28px", fontWeight:600, fontSize:17, cursor:"pointer" }}>
            Vorlagen ansehen
          </button>
        </div>
      </div>

      {/* STATS */}
      <div style={{ background:"rgba(34,197,94,.04)", borderTop:"1px solid rgba(34,197,94,.08)", borderBottom:"1px solid rgba(34,197,94,.08)", padding:"36px 24px" }}>
        <div style={{ display:"flex", justifyContent:"center", gap:56, flexWrap:"wrap" }}>
          {[["3 Min.","Angebot erstellen statt 3 Tage"],["40%","mehr gewonnene Aufträge"],["€0","Zusatzkosten pro Angebot"],["100+","fertige Positionen-Vorlagen"]].map(([v,l]) => (
            <div key={v} style={{ textAlign:"center" }}>
              <div style={{ fontSize:28, fontWeight:900, color:"#22c55e" }}>{v}</div>
              <div style={{ fontSize:12, color:"#64748b", marginTop:3 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div style={{ maxWidth:900, margin:"0 auto", padding:"60px 24px" }}>
        <h2 style={{ textAlign:"center", fontSize:28, fontWeight:900, marginBottom:40 }}>So funktioniert's</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:16 }}>
          {[
            ["1","🔧","Gewerk wählen","Elektriker, Klempner, HVAC, Bau, Gartenbau — Vorlagen sofort geladen."],
            ["2","📋","Positionen antippen","Fertige Preisliste antippen. Menge eingeben. Fertig."],
            ["3","🤖","AI schreibt Text","Professioneller Angebotstext wird automatisch generiert."],
            ["4","📥","PDF raus · Digital unterschreiben","Kunde unterschreibt digital. Sie erhalten sofort Bestätigung."],
          ].map(([nr,icon,title,desc]) => (
            <div key={nr} style={{ background:"rgba(255,255,255,.02)", border:"1px solid rgba(34,197,94,.1)", borderRadius:16, padding:22, position:"relative" }}>
              <div style={{ position:"absolute", top:-10, left:16, width:24, height:24, borderRadius:"50%", background:"#22c55e", color:"#000", fontSize:11, fontWeight:900, display:"flex", alignItems:"center", justifyContent:"center" }}>{nr}</div>
              <div style={{ fontSize:28, marginBottom:12, marginTop:8 }}>{icon}</div>
              <div style={{ fontWeight:800, fontSize:15, marginBottom:7 }}>{title}</div>
              <div style={{ color:"#64748b", fontSize:13, lineHeight:1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* PRICING */}
      <div style={{ maxWidth:700, margin:"0 auto", padding:"0 24px 60px", textAlign:"center" }}>
        <h2 style={{ fontSize:26, fontWeight:900, marginBottom:32 }}>Einfache Preise</h2>
        <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
          {[
            { name:"Starter", price:"29€", features:["10 Angebote/Monat","5 Gewerke","PDF-Export","E-Mail-Versand"] },
            { name:"Pro", price:"59€", features:["Unlimitierte Angebote","Alle Gewerke","Digitale Unterschrift","DATEV-Export","Eigenes Briefpapier","Angebotsverfolgung"], hot:true },
          ].map(p => (
            <div key={p.name} style={{ background:p.hot?"rgba(34,197,94,.07)":"rgba(255,255,255,.02)", border:`2px solid ${p.hot?"#22c55e":"rgba(255,255,255,.06)"}`, borderRadius:20, padding:"26px 22px", minWidth:240, flex:1, maxWidth:280, position:"relative" }}>
              {p.hot && <div style={{ position:"absolute", top:-11, left:"50%", transform:"translateX(-50%)", background:"#22c55e", color:"#000", borderRadius:100, padding:"3px 14px", fontSize:11, fontWeight:800 }}>BELIEBT</div>}
              <div style={{ fontWeight:800, fontSize:17, marginBottom:4 }}>{p.name}</div>
              <div style={{ fontSize:34, fontWeight:900, color:p.hot?"#22c55e":"#fff" }}>{p.price}<span style={{ fontSize:13, fontWeight:400, color:"#64748b" }}>/Mo</span></div>
              <div style={{ margin:"14px 0", borderTop:"1px solid rgba(255,255,255,.06)" }}/>
              {p.features.map(f => <div key={f} style={{ color:"#94a3b8", fontSize:13, marginBottom:7, textAlign:"left" }}>✓ {f}</div>)}
              <button onClick={() => nav("/generator")} style={{ marginTop:14, width:"100%", background:p.hot?"#22c55e":"rgba(255,255,255,.05)", color:p.hot?"#000":"#fff", border:"none", borderRadius:10, padding:"12px", fontWeight:700, cursor:"pointer" }}>
                Jetzt starten
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderTop:"1px solid rgba(255,255,255,.04)", padding:"20px 32px", display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
        <div style={{ fontSize:12, color:"#1a3a20" }}>© 2026 AngebotGPT · by <span style={{ color:"#22c55e", fontWeight:700 }}>AIDLER</span></div>
        <div style={{ fontSize:12, color:"#1a3a20" }}>DSGVO · Server DE · DATEV-Export</div>
      </div>
    </div>
  );
}
