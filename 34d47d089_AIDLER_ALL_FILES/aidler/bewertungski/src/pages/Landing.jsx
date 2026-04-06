import { useNavigate } from "react-router-dom";

const FEATURES = [
  ["⭐","Automatische Bewertungssammlung","SMS nach jedem Besuch → Kunde bewertet in 1 Tap. Durchschnitt +28 neue Bewertungen im ersten Monat."],
  ["🤖","AI-Antworten in Ihrem Stil","GPT-4o analysiert Ihren Ton und antwortet auf jede Bewertung — positiv wie negativ. Sie genehmigen per Klick."],
  ["📊","Competitor-Monitoring","Sehen Sie wann Ihre Konkurrenz neue Bewertungen bekommt und was Kunden an ihr loben."],
  ["📱","QR-Code für Tische & Theke","Druckfertiger QR-Code den Kunden direkt zur Bewertungsseite führt. UTM-Tracking inklusive."],
  ["🔔","Sofort-Alert bei 1-2★","Sie werden sofort benachrichtigt wenn eine schlechte Bewertung eingeht — mit AI-Antwortvorschlag."],
  ["📈","Wöchentlicher Report","Jeden Montag: neue Bewertungen, Trendanalyse, was Kunden loben, was sie kritisieren."],
];

export default function Landing() {
  const nav = useNavigate();
  return (
    <div style={{ fontFamily:"Inter,sans-serif",background:"#07090f",color:"#fff",minHeight:"100vh" }}>
      <style>{`.cta:hover{transform:translateY(-1px);box-shadow:0 8px 28px rgba(99,102,241,.5)}.cta{transition:all .15s} @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}} .fc:hover{border-color:rgba(99,102,241,.3)!important;background:rgba(99,102,241,.05)!important;transform:translateY(-2px)}.fc{transition:all .15s}`}</style>

      <nav style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 32px",borderBottom:"1px solid rgba(255,255,255,.05)",position:"sticky",top:0,background:"rgba(7,9,15,.92)",backdropFilter:"blur(16px)",zIndex:100 }}>
        <div style={{ display:"flex",alignItems:"center",gap:10 }}>
          <div style={{ width:34,height:34,borderRadius:10,background:"linear-gradient(135deg,#6366f1,#8b5cf6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16 }}>⭐</div>
          <span style={{ fontWeight:900,fontSize:17 }}>BewertungsKI</span>
          <span style={{ fontSize:10,color:"#6366f1",fontWeight:700,background:"rgba(99,102,241,.1)",borderRadius:4,padding:"2px 6px",marginLeft:6 }}>by AIDLER</span>
        </div>
        <button onClick={()=>nav("/dashboard")} className="cta" style={{ background:"linear-gradient(135deg,#6366f1,#8b5cf6)",color:"#fff",border:"none",borderRadius:10,padding:"10px 22px",fontWeight:700,cursor:"pointer",fontSize:14 }}>
          Kostenlos testen →
        </button>
      </nav>

      <div style={{ maxWidth:880,margin:"0 auto",padding:"80px 24px 56px",textAlign:"center",animation:"fadeUp .5s ease" }}>
        <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(99,102,241,.1)",border:"1px solid rgba(99,102,241,.2)",borderRadius:100,padding:"7px 18px",fontSize:12,color:"#818cf8",fontWeight:700,marginBottom:26 }}>
          <span style={{ width:6,height:6,borderRadius:"50%",background:"#22c55e",display:"inline-block" }}/>
          Restaurant · Friseur · Arztpraxis · Hotel · Handwerk
        </div>
        <h1 style={{ fontSize:"clamp(34px,6vw,64px)",fontWeight:900,lineHeight:1.05,letterSpacing:-2.5,margin:"0 0 18px" }}>
          Mehr Google-Sterne.<br/>
          <span style={{ background:"linear-gradient(90deg,#6366f1,#a78bfa)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>Ohne einen Finger zu rühren.</span>
        </h1>
        <p style={{ fontSize:19,color:"#64748b",maxWidth:540,margin:"0 auto 36px",lineHeight:1.7 }}>
          BewertungsKI sammelt automatisch Google-Bewertungen per SMS und beantwortet jede einzelne — in Ihrem Stil, auf Deutsch. 24/7.
        </p>
        <div style={{ display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap" }}>
          <button onClick={()=>nav("/dashboard")} className="cta" style={{ background:"linear-gradient(135deg,#6366f1,#8b5cf6)",color:"#fff",border:"none",borderRadius:14,padding:"16px 36px",fontWeight:800,fontSize:17,cursor:"pointer" }}>
            30 Tage kostenlos →
          </button>
          <button style={{ background:"transparent",color:"#818cf8",border:"1px solid rgba(99,102,241,.3)",borderRadius:14,padding:"16px 28px",fontWeight:600,fontSize:17,cursor:"pointer" }}>
            Demo ansehen
          </button>
        </div>
        <div style={{ display:"flex",gap:20,justifyContent:"center",marginTop:22,flexWrap:"wrap" }}>
          {["✓ Keine Kreditkarte","✓ DSGVO-konform","✓ Setup 10 Min.","✓ Server Deutschland"].map(t=><span key={t} style={{ fontSize:13,color:"#475569" }}>{t}</span>)}
        </div>
      </div>

      {/* LIVE MOCKUP */}
      <div style={{ maxWidth:820,margin:"0 auto 60px",padding:"0 24px" }}>
        <div style={{ background:"#0f111a",border:"1px solid #1a1f2e",borderRadius:18,overflow:"hidden",boxShadow:"0 40px 80px rgba(0,0,0,.6)" }}>
          <div style={{ background:"#1a1f2e",padding:"10px 14px",display:"flex",alignItems:"center",gap:7 }}>
            {["#ef4444","#f59e0b","#22c55e"].map(c=><div key={c} style={{ width:10,height:10,borderRadius:"50%",background:c }}/>)}
            <div style={{ flex:1,background:"#07090f",borderRadius:6,padding:"4px 12px",fontSize:12,color:"#475569",textAlign:"center",maxWidth:260,margin:"0 auto" }}>app.bewertungski.de/dashboard</div>
          </div>
          <div style={{ padding:20 }}>
            <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:16 }}>
              {[["4,6★","Google Note","#f59e0b"],["287","Bewertungen","#22c55e"],["+28","Dieser Monat","#6366f1"],["94%","Antwortquote","#a78bfa"]].map(([v,l,c])=>(
                <div key={l} style={{ background:"#1a1f2e",borderRadius:10,padding:"14px",textAlign:"center" }}>
                  <div style={{ fontSize:22,fontWeight:900,color:c }}>{v}</div>
                  <div style={{ fontSize:11,color:"#64748b",marginTop:3 }}>{l}</div>
                </div>
              ))}
            </div>
            {/* REVIEWS */}
            {[
              { name:"Thomas W.",stars:5,text:"Super Service! Das Team ist immer hilfsbereit.",ai:"Vielen Dank, Thomas! Solche Worte motivieren unser ganzes Team. Wir freuen uns auf Ihren nächsten Besuch! 🙏",time:"vor 2h" },
              { name:"Maria S.",stars:2,text:"Wartezeit war sehr lang, keine Entschuldigung.",ai:"Liebe Maria, es tut uns sehr leid für die lange Wartezeit. Das entspricht nicht unserem Standard. Dürfen wir Sie zu einem Gutschein einladen? 🎁",time:"vor 5h",red:true },
            ].map((r,i)=>(
              <div key={i} style={{ background:"#1a1f2e",borderRadius:12,padding:"14px",marginBottom:10 }}>
                <div style={{ display:"flex",justifyContent:"space-between",marginBottom:8 }}>
                  <div style={{ display:"flex",gap:8,alignItems:"center" }}>
                    <div style={{ width:32,height:32,borderRadius:"50%",background:r.red?"rgba(239,68,68,.2)":"rgba(99,102,241,.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700 }}>{r.name[0]}</div>
                    <div>
                      <div style={{ fontWeight:700,fontSize:13 }}>{r.name}</div>
                      <div style={{ color:r.red?"#ef4444":"#f59e0b",fontSize:12 }}>{"★".repeat(r.stars)}{"☆".repeat(5-r.stars)} · {r.time}</div>
                    </div>
                  </div>
                  <span style={{ background:r.red?"rgba(239,68,68,.1)":"rgba(34,197,94,.1)",color:r.red?"#ef4444":"#22c55e",borderRadius:6,padding:"3px 9px",fontSize:11,fontWeight:700 }}>{r.red?"🚨 Negativ":"✅ Positiv"}</span>
                </div>
                <p style={{ fontSize:13,color:"#94a3b8",margin:"0 0 10px" }}>"{r.text}"</p>
                <div style={{ background:r.red?"rgba(239,68,68,.05)":"rgba(99,102,241,.05)",border:`1px solid ${r.red?"rgba(239,68,68,.15)":"rgba(99,102,241,.15)"}`,borderRadius:8,padding:"10px 12px" }}>
                  <div style={{ fontSize:10,color:"#6366f1",fontWeight:700,marginBottom:5 }}>🤖 AI-ANTWORT (BEREIT ZUM SENDEN)</div>
                  <p style={{ fontSize:12,color:"#94a3b8",margin:"0 0 8px" }}>{r.ai}</p>
                  <div style={{ display:"flex",gap:7 }}>
                    <button style={{ background:"#6366f1",color:"#fff",border:"none",borderRadius:6,padding:"5px 12px",cursor:"pointer",fontSize:11,fontWeight:700 }}>✓ Senden</button>
                    <button style={{ background:"transparent",color:"#64748b",border:"1px solid #2a2f3e",borderRadius:6,padding:"5px 12px",cursor:"pointer",fontSize:11 }}>Anpassen</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* STATS */}
      <div style={{ background:"rgba(99,102,241,.04)",borderTop:"1px solid rgba(99,102,241,.08)",borderBottom:"1px solid rgba(99,102,241,.08)",padding:"36px 24px" }}>
        <div style={{ display:"flex",justifyContent:"center",gap:56,flexWrap:"wrap" }}>
          {[["93%","Kunden lesen Bewertungen vor dem Kauf"],["+28","neue Bewertungen im 1. Monat Ø"],["2h","statt 2 Wochen Antwortzeit"],["4,8★","durchschn. Kundenzufriedenheit"]].map(([v,l])=>(
            <div key={v} style={{ textAlign:"center" }}>
              <div style={{ fontSize:30,fontWeight:900,color:"#818cf8" }}>{v}</div>
              <div style={{ fontSize:12,color:"#64748b",marginTop:3,maxWidth:160 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div style={{ maxWidth:1000,margin:"0 auto",padding:"60px 24px" }}>
        <h2 style={{ textAlign:"center",fontSize:28,fontWeight:900,marginBottom:36 }}>Alles was Sie brauchen.</h2>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14 }}>
          {FEATURES.map(([icon,title,desc])=>(
            <div key={title} className="fc" style={{ background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.05)",borderRadius:16,padding:22 }}>
              <div style={{ fontSize:28,marginBottom:12 }}>{icon}</div>
              <div style={{ fontWeight:800,fontSize:15,marginBottom:7 }}>{title}</div>
              <div style={{ color:"#64748b",fontSize:14,lineHeight:1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* PRICING */}
      <div style={{ maxWidth:820,margin:"0 auto",padding:"0 24px 60px",textAlign:"center" }}>
        <h2 style={{ fontSize:26,fontWeight:900,marginBottom:8 }}>Einfache Preise</h2>
        <p style={{ color:"#64748b",marginBottom:36 }}>Monatlich kündbar. Keine Verträge.</p>
        <div style={{ display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap" }}>
          {[
            { name:"Starter",price:"49€",features:["1 Standort","Google Reviews","100 SMS/Mo","Wöchentlicher Report","Email-Support"] },
            { name:"Business",price:"99€",features:["3 Standorte","Google + Facebook + TripAdvisor","500 SMS/Mo","AI-Antworten (Ihr Stil)","Competitor-Monitoring","QR-Code Generator","WhatsApp-Alert","Priority Support"],hot:true },
            { name:"Agentur",price:"299€",features:["Unbegrenzt Standorte","Alles aus Business","White-Label","API-Zugang","Reseller-Dashboard","Dedicated Manager"] },
          ].map(p=>(
            <div key={p.name} style={{ background:p.hot?"rgba(99,102,241,.08)":"rgba(255,255,255,.02)",border:`2px solid ${p.hot?"#6366f1":"rgba(255,255,255,.06)"}`,borderRadius:20,padding:"26px 22px",minWidth:220,flex:1,maxWidth:250,position:"relative" }}>
              {p.hot&&<div style={{ position:"absolute",top:-11,left:"50%",transform:"translateX(-50%)",background:"#6366f1",color:"#fff",borderRadius:100,padding:"3px 14px",fontSize:11,fontWeight:800 }}>BELIEBT</div>}
              <div style={{ fontWeight:800,fontSize:17,marginBottom:4 }}>{p.name}</div>
              <div style={{ fontSize:34,fontWeight:900,color:p.hot?"#818cf8":"#fff" }}>{p.price}<span style={{ fontSize:13,fontWeight:400,color:"#64748b" }}>/Mo</span></div>
              <div style={{ margin:"14px 0",borderTop:"1px solid rgba(255,255,255,.06)" }}/>
              {p.features.map(f=><div key={f} style={{ color:"#94a3b8",fontSize:13,marginBottom:7,textAlign:"left" }}>✓ {f}</div>)}
              <button onClick={()=>nav("/dashboard")} style={{ marginTop:14,width:"100%",background:p.hot?"#6366f1":"rgba(255,255,255,.05)",color:"#fff",border:"none",borderRadius:10,padding:"12px",fontWeight:700,cursor:"pointer",fontSize:14 }}>
                {p.hot?"30 Tage kostenlos":"Jetzt starten"}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderTop:"1px solid rgba(255,255,255,.04)",padding:"20px 32px",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10 }}>
        <div style={{ fontSize:12,color:"#1a1f2e" }}>© 2026 BewertungsKI · by <span style={{ color:"#6366f1",fontWeight:700 }}>AIDLER</span></div>
        <div style={{ fontSize:12,color:"#1a1f2e" }}>DSGVO · Server DE · Google API zertifiziert</div>
      </div>
    </div>
  );
}
