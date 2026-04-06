import { useNavigate } from "react-router-dom";

export default function Landing() {
  const nav = useNavigate();
  return (
    <div style={{ fontFamily:"Inter,sans-serif",background:"#060810",color:"#fff",minHeight:"100vh" }}>
      <style>{`.cta:hover{transform:translateY(-1px);box-shadow:0 8px 28px rgba(245,158,11,.5)}.cta{transition:all .15s} @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}} @keyframes ring{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}} .fc:hover{border-color:rgba(245,158,11,.3)!important;transform:translateY(-2px)}.fc{transition:all .15s}`}</style>

      <nav style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 32px",borderBottom:"1px solid rgba(255,255,255,.05)",position:"sticky",top:0,background:"rgba(6,8,16,.92)",backdropFilter:"blur(16px)",zIndex:100 }}>
        <div style={{ display:"flex",alignItems:"center",gap:10 }}>
          <div style={{ width:34,height:34,borderRadius:10,background:"linear-gradient(135deg,#f59e0b,#d97706)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16 }}>📞</div>
          <span style={{ fontWeight:900,fontSize:17 }}>SprachAgent</span>
          <span style={{ fontSize:10,color:"#f59e0b",fontWeight:700,background:"rgba(245,158,11,.12)",borderRadius:4,padding:"2px 6px",marginLeft:6 }}>by AIDLER</span>
        </div>
        <button onClick={()=>nav("/dashboard")} className="cta" style={{ background:"linear-gradient(135deg,#f59e0b,#d97706)",color:"#000",border:"none",borderRadius:10,padding:"10px 22px",fontWeight:700,cursor:"pointer",fontSize:14 }}>
          Kostenlos testen →
        </button>
      </nav>

      <div style={{ maxWidth:860,margin:"0 auto",padding:"80px 24px 56px",textAlign:"center",animation:"fadeUp .5s ease" }}>
        <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(245,158,11,.1)",border:"1px solid rgba(245,158,11,.2)",borderRadius:100,padding:"7px 18px",fontSize:12,color:"#fbbf24",fontWeight:700,marginBottom:26 }}>
          <span style={{ fontSize:18,animation:"ring .8s infinite" }}>📞</span>
          Arztpraxis · Zahnarzt · Tierarzt · Handwerk · Kanzlei
        </div>
        <h1 style={{ fontSize:"clamp(34px,6vw,64px)",fontWeight:900,lineHeight:1.05,letterSpacing:-2.5,margin:"0 0 18px" }}>
          Kein Anruf bleibt<br/>
          <span style={{ background:"linear-gradient(90deg,#f59e0b,#fbbf24)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>mehr unbeantwortet.</span>
        </h1>
        <p style={{ fontSize:19,color:"#64748b",maxWidth:540,margin:"0 auto 36px",lineHeight:1.7 }}>
          SprachAgent nimmt jeden Anruf an — 24/7, auf Deutsch, in Ihrem Stil. Termin buchen, Fragen beantworten, Notfälle eskalieren. Sie sehen alles auf dem Handy.
        </p>
        <div style={{ display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap" }}>
          <button onClick={()=>nav("/dashboard")} className="cta" style={{ background:"linear-gradient(135deg,#f59e0b,#d97706)",color:"#000",border:"none",borderRadius:14,padding:"16px 36px",fontWeight:800,fontSize:17,cursor:"pointer" }}>
            30 Tage kostenlos →
          </button>
          <button onClick={()=>nav("/anrufe")} style={{ background:"transparent",color:"#fbbf24",border:"1px solid rgba(245,158,11,.3)",borderRadius:14,padding:"16px 28px",fontWeight:600,fontSize:17,cursor:"pointer" }}>
            ROI berechnen
          </button>
        </div>
        <div style={{ display:"flex",gap:20,justifyContent:"center",marginTop:22,flexWrap:"wrap" }}>
          {["✓ Kein App-Download","✓ DSGVO-konform","✓ 5 Min. Setup","✓ Server Deutschland"].map(t=><span key={t} style={{ fontSize:13,color:"#475569" }}>{t}</span>)}
        </div>
      </div>

      <div style={{ background:"rgba(245,158,11,.04)",borderTop:"1px solid rgba(245,158,11,.08)",borderBottom:"1px solid rgba(245,158,11,.08)",padding:"36px 24px" }}>
        <div style={{ display:"flex",justifyContent:"center",gap:56,flexWrap:"wrap" }}>
          {[["43x","durchschnittlicher ROI"],["24/7","Erreichbarkeit"],["<1s","Annahme-Zeit"],["€6.480","Ø monatlicher Verlust durch verpasste Anrufe"]].map(([v,l])=>(
            <div key={v} style={{ textAlign:"center" }}><div style={{ fontSize:28,fontWeight:900,color:"#fbbf24" }}>{v}</div><div style={{ fontSize:12,color:"#64748b",marginTop:3,maxWidth:160 }}>{l}</div></div>
          ))}
        </div>
      </div>

      {[
        ["📞","Jeder Anruf sofort beantwortet","Keine Warteschleife, keine Mailbox. Ihr AI-Assistent meldet sich in unter 1 Sekunde."],
        ["🤖","Spricht in Ihrem Stil","Onboarding: einmal Ihre FAQ eingeben — der Assistent klingt wie Sie."],
        ["📅","Termine direkt buchen","Integration mit Ihrem Kalender: Patient nennt Wunschtermin → Buchung sofort."],
        ["🚨","Notfall-Eskalation","AI erkennt Notfälle automatisch und verbindet sofort mit Ihnen."],
        ["👂","Supervisor-Modus","Mithören ohne dass der Anrufer es merkt. Übernehmen per Knopfdruck."],
        ["📊","Wöchentlicher Report","Welche Themen, Spitzenzeiten, ROI-Nachweis in Euro."],
      ].reduce((acc,val,i)=>{ if(i%3===0) acc.push([]); acc[acc.length-1].push(val); return acc; },[]).map((row,ri)=>(
        <div key={ri} style={{ maxWidth:1000,margin:"0 auto",padding:ri===0?"60px 24px 0":"0 24px",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,paddingBottom:ri===1?"60px":0 }}>
          {row.map(([icon,title,desc])=>(
            <div key={title} className="fc" style={{ background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.05)",borderRadius:16,padding:22 }}>
              <div style={{ fontSize:28,marginBottom:12 }}>{icon}</div>
              <div style={{ fontWeight:800,fontSize:15,marginBottom:7 }}>{title}</div>
              <div style={{ color:"#64748b",fontSize:14,lineHeight:1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      ))}

      <div style={{ maxWidth:700,margin:"0 auto",padding:"0 24px 60px",textAlign:"center" }}>
        <h2 style={{ fontSize:26,fontWeight:900,marginBottom:32 }}>Preise</h2>
        <div style={{ display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap" }}>
          {[
            { name:"Basic",price:"99€",features:["200 Min./Mo","Terminbuchung","FAQ-Beantwortung","E-Mail-Report"] },
            { name:"Professional",price:"149€",features:["500 Min./Mo","Alles aus Basic","Supervisor-Modus","Kalender-Integration","Push-Notifications","Transkript-Archiv"],hot:true },
            { name:"Klinik",price:"299€",features:["Unlimitiert Min.","Multi-Abteilungs-Routing","Alles aus Pro","API-Zugang","Dedizierter Support"] },
          ].map(p=>(
            <div key={p.name} style={{ background:p.hot?"rgba(245,158,11,.08)":"rgba(255,255,255,.02)",border:`2px solid ${p.hot?"#f59e0b":"rgba(255,255,255,.06)"}`,borderRadius:20,padding:"26px 22px",minWidth:200,flex:1,maxWidth:230,position:"relative" }}>
              {p.hot&&<div style={{ position:"absolute",top:-11,left:"50%",transform:"translateX(-50%)",background:"#f59e0b",color:"#000",borderRadius:100,padding:"3px 14px",fontSize:11,fontWeight:800 }}>BELIEBT</div>}
              <div style={{ fontWeight:800,fontSize:17,marginBottom:4 }}>{p.name}</div>
              <div style={{ fontSize:32,fontWeight:900,color:p.hot?"#fbbf24":"#fff" }}>{p.price}<span style={{ fontSize:12,fontWeight:400,color:"#64748b" }}>/Mo</span></div>
              <div style={{ margin:"12px 0",borderTop:"1px solid rgba(255,255,255,.06)" }}/>
              {p.features.map(f=><div key={f} style={{ color:"#94a3b8",fontSize:13,marginBottom:6,textAlign:"left" }}>✓ {f}</div>)}
              <button onClick={()=>nav("/dashboard")} style={{ marginTop:12,width:"100%",background:p.hot?"#f59e0b":"rgba(255,255,255,.05)",color:p.hot?"#000":"#fff",border:"none",borderRadius:10,padding:"11px",fontWeight:700,cursor:"pointer" }}>
                {p.hot?"30 Tage kostenlos":"Starten"}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderTop:"1px solid rgba(255,255,255,.04)",padding:"20px 32px",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10 }}>
        <div style={{ fontSize:12,color:"#1a2030" }}>© 2026 SprachAgent · by <span style={{ color:"#f59e0b",fontWeight:700 }}>AIDLER</span></div>
        <div style={{ fontSize:12,color:"#1a2030" }}>DSGVO · Server DE · BÄO-konform</div>
      </div>
    </div>
  );
}
