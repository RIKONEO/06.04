import { useNavigate } from "react-router-dom";
export default function Landing() {
  const nav = useNavigate();
  return (
    <div style={{ fontFamily:"Inter,sans-serif",background:"#080a14",color:"#fff",minHeight:"100vh" }}>
      <style>{`.cta:hover{transform:translateY(-1px);box-shadow:0 8px 28px rgba(167,139,250,.5)}.cta{transition:all .15s} @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <nav style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 32px",borderBottom:"1px solid rgba(255,255,255,.05)",position:"sticky",top:0,background:"rgba(8,10,20,.92)",backdropFilter:"blur(16px)",zIndex:100 }}>
        <div style={{ display:"flex",alignItems:"center",gap:10 }}>
          <div style={{ width:34,height:34,borderRadius:10,background:"linear-gradient(135deg,#a78bfa,#7c3aed)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16 }}>💼</div>
          <span style={{ fontWeight:900,fontSize:17 }}>FreelancerBüro</span>
          <span style={{ fontSize:10,color:"#a78bfa",fontWeight:700,background:"rgba(167,139,250,.1)",borderRadius:4,padding:"2px 6px",marginLeft:6 }}>by AIDLER</span>
        </div>
        <button onClick={()=>nav("/dashboard")} className="cta" style={{ background:"linear-gradient(135deg,#a78bfa,#7c3aed)",color:"#fff",border:"none",borderRadius:10,padding:"10px 22px",fontWeight:700,cursor:"pointer",fontSize:14 }}>Kostenlos testen →</button>
      </nav>
      <div style={{ maxWidth:860,margin:"0 auto",padding:"80px 24px 56px",textAlign:"center",animation:"fadeUp .5s ease" }}>
        <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(167,139,250,.1)",border:"1px solid rgba(167,139,250,.2)",borderRadius:100,padding:"7px 18px",fontSize:12,color:"#c4b5fd",fontWeight:700,marginBottom:26 }}>
          IT-Freelancer · Designer · Texter · Berater · Entwickler
        </div>
        <h1 style={{ fontSize:"clamp(34px,6vw,64px)",fontWeight:900,lineHeight:1.05,letterSpacing:-2.5,margin:"0 0 18px" }}>
          Schluss mit Excel-Rechnungen<br/>
          <span style={{ background:"linear-gradient(90deg,#a78bfa,#c4b5fd)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>und Stundenzetteln.</span>
        </h1>
        <p style={{ fontSize:18,color:"#64748b",maxWidth:520,margin:"0 auto 36px",lineHeight:1.7 }}>Rechnung in 30 Sekunden. Zeiterfassung per Stoppuhr. DATEV-Export für Ihren Steuerberater. Alles §14 UStG-konform, DSGVO-sicher.</p>
        <div style={{ display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap" }}>
          <button onClick={()=>nav("/dashboard")} className="cta" style={{ background:"linear-gradient(135deg,#a78bfa,#7c3aed)",color:"#fff",border:"none",borderRadius:14,padding:"16px 36px",fontWeight:800,fontSize:17,cursor:"pointer" }}>30 Tage kostenlos →</button>
          <button onClick={()=>nav("/rechnungen")} style={{ background:"transparent",color:"#c4b5fd",border:"1px solid rgba(167,139,250,.3)",borderRadius:14,padding:"16px 28px",fontWeight:600,fontSize:17,cursor:"pointer" }}>Demo ansehen</button>
        </div>
        <div style={{ display:"flex",gap:20,justifyContent:"center",marginTop:22,flexWrap:"wrap" }}>
          {["✓ §14 UStG-konform","✓ DATEV-Export","✓ DSGVO","✓ Kleinunternehmer + Regelbesteuerung"].map(t=><span key={t} style={{ fontSize:13,color:"#475569" }}>{t}</span>)}
        </div>
      </div>
      <div style={{ background:"rgba(167,139,250,.04)",borderTop:"1px solid rgba(167,139,250,.08)",borderBottom:"1px solid rgba(167,139,250,.08)",padding:"36px 24px" }}>
        <div style={{ display:"flex",justifyContent:"center",gap:56,flexWrap:"wrap" }}>
          {[["30 Sek.","Rechnung erstellen"],["4h/Mo","durchschnittliche Zeitersparnis"],["€0","Kosten für Mahnungen (automatisch)"],["DATEV","Steuerberater-kompatibel"]].map(([v,l])=>(
            <div key={v} style={{ textAlign:"center" }}><div style={{ fontSize:28,fontWeight:900,color:"#a78bfa" }}>{v}</div><div style={{ fontSize:12,color:"#64748b",marginTop:3 }}>{l}</div></div>
          ))}
        </div>
      </div>
      <div style={{ maxWidth:900,margin:"0 auto",padding:"60px 24px" }}>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:14 }}>
          {[["🧾","Rechnungen §14 UStG","Inkl. USt-ID, Steuernummer, Rechnungsnummer. Kleinunternehmer (§19) und Regelbesteuerung. ZUGFeRD E-Rechnung ab 2025."],["⏱️","Zeiterfassung + Stoppuhr","Ein-Klick Start/Stop. Aufgabe, Kunde, Stundensatz. Wöchentlicher Stundennachweis als PDF."],["📤","DATEV-Export","EXTF-Format kompatibel. Kostenstellen automatisch. Steuerberater freut sich."],["🔔","Automatische Mahnungen","Nach 14 Tagen offener Rechnung: erste Erinnerung. Nach 28: zweite. Nach 42: Mahnung."],["📊","Cashflow-Übersicht","Ausstehende Zahlungen, Monats-Umsatz, MwSt-Rücklage automatisch berechnet."],["📄","Vertragsvorlagen","Freelancer-Vertrag, NDA, Werkvertrag — alle DE-rechtlich geprüft. Digitale Unterschrift."]].map(([i,t,d])=>(
            <div key={t} style={{ background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.05)",borderRadius:16,padding:22 }}>
              <div style={{ fontSize:28,marginBottom:12 }}>{i}</div>
              <div style={{ fontWeight:800,fontSize:15,marginBottom:7 }}>{t}</div>
              <div style={{ color:"#64748b",fontSize:13,lineHeight:1.6 }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ maxWidth:560,margin:"0 auto",padding:"0 24px 60px",textAlign:"center" }}>
        <div style={{ display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap" }}>
          {[{ name:"Starter",price:"29€",features:["10 Rechnungen/Mo","Zeiterfassung","DATEV-Export","Kleinunternehmer"] },{ name:"Pro",price:"49€",features:["Unlimitiert","Alles aus Starter","Mahnwesen auto","Vertragsvorlagen","Digitale Unterschrift","ZUGFeRD E-Rechnung"],hot:true }].map(p=>(
            <div key={p.name} style={{ background:p.hot?"rgba(167,139,250,.08)":"rgba(255,255,255,.02)",border:`2px solid ${p.hot?"#a78bfa":"rgba(255,255,255,.06)"}`,borderRadius:20,padding:"26px 22px",flex:1,maxWidth:240,position:"relative" }}>
              {p.hot&&<div style={{ position:"absolute",top:-11,left:"50%",transform:"translateX(-50%)",background:"#a78bfa",color:"#fff",borderRadius:100,padding:"3px 14px",fontSize:11,fontWeight:800 }}>BELIEBT</div>}
              <div style={{ fontWeight:800,fontSize:17,marginBottom:4 }}>{p.name}</div>
              <div style={{ fontSize:34,fontWeight:900,color:p.hot?"#c4b5fd":"#fff" }}>{p.price}<span style={{ fontSize:12,fontWeight:400,color:"#64748b" }}>/Mo</span></div>
              <div style={{ margin:"12px 0",borderTop:"1px solid rgba(255,255,255,.06)" }}/>
              {p.features.map(f=><div key={f} style={{ color:"#94a3b8",fontSize:13,marginBottom:6,textAlign:"left" }}>✓ {f}</div>)}
              <button onClick={()=>nav("/dashboard")} style={{ marginTop:12,width:"100%",background:p.hot?"#a78bfa":"rgba(255,255,255,.05)",color:"#fff",border:"none",borderRadius:10,padding:"12px",fontWeight:700,cursor:"pointer" }}>{p.hot?"30 Tage kostenlos":"Starten"}</button>
            </div>
          ))}
        </div>
      </div>
      <div style={{ borderTop:"1px solid rgba(255,255,255,.04)",padding:"20px 32px",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10 }}>
        <div style={{ fontSize:12,color:"#1e2035" }}>© 2026 FreelancerBüro · by <span style={{ color:"#a78bfa",fontWeight:700 }}>AIDLER</span></div>
        <div style={{ fontSize:12,color:"#1e2035" }}>§14 UStG · DATEV · DSGVO · ZUGFeRD</div>
      </div>
    </div>
  );
}
