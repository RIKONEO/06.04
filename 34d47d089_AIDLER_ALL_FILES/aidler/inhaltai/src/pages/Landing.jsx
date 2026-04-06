import { useNavigate } from "react-router-dom";
export default function Landing() {
  const nav = useNavigate();
  return (
    <div style={{ fontFamily:"Inter,sans-serif",background:"#040d0b",color:"#fff",minHeight:"100vh" }}>
      <style>{`.c:hover{transform:translateY(-1px);box-shadow:0 8px 28px rgba(20,184,166,.5)}.c{transition:all .15s} @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <nav style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 32px",borderBottom:"1px solid rgba(255,255,255,.05)",position:"sticky",top:0,background:"rgba(4,13,11,.92)",backdropFilter:"blur(16px)",zIndex:100 }}>
        <div style={{ display:"flex",alignItems:"center",gap:10 }}>
          <div style={{ width:34,height:34,borderRadius:10,background:"linear-gradient(135deg,#14b8a6,#0d9488)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16 }}>✍️</div>
          <span style={{ fontWeight:900,fontSize:17 }}>InhaltAI</span>
          <span style={{ fontSize:10,color:"#14b8a6",fontWeight:700,background:"rgba(20,184,166,.1)",borderRadius:4,padding:"2px 6px",marginLeft:6 }}>by AIDLER</span>
        </div>
        <button onClick={()=>nav("/studio")} className="c" style={{ background:"linear-gradient(135deg,#14b8a6,#0d9488)",color:"#fff",border:"none",borderRadius:10,padding:"10px 22px",fontWeight:700,cursor:"pointer",fontSize:14 }}>Kostenlos testen →</button>
      </nav>
      <div style={{ maxWidth:860,margin:"0 auto",padding:"80px 24px 56px",textAlign:"center",animation:"fadeUp .5s ease" }}>
        <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(20,184,166,.1)",border:"1px solid rgba(20,184,166,.2)",borderRadius:100,padding:"7px 18px",fontSize:12,color:"#2dd4bf",fontWeight:700,marginBottom:26 }}>
          Für Marketing · Agenturen · Berater · Coaches · Selbstständige
        </div>
        <h1 style={{ fontSize:"clamp(34px,6vw,62px)",fontWeight:900,lineHeight:1.05,letterSpacing:-2.5,margin:"0 0 18px" }}>
          Ein Text.<br/>
          <span style={{ background:"linear-gradient(90deg,#14b8a6,#2dd4bf)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>Sechs Kanäle. Auf Deutsch.</span>
        </h1>
        <p style={{ fontSize:18,color:"#64748b",maxWidth:520,margin:"0 auto 36px",lineHeight:1.7 }}>Blog-Artikel, Interview oder Idee eingeben — InhaltAI erstellt daraus LinkedIn-Post, Newsletter, Twitter-Thread, Instagram-Caption, XING-Post und Blog-Teaser. Auf Deutsch, für den DACH-Markt.</p>
        <button onClick={()=>nav("/studio")} className="c" style={{ background:"linear-gradient(135deg,#14b8a6,#0d9488)",color:"#fff",border:"none",borderRadius:14,padding:"16px 36px",fontWeight:800,fontSize:17,cursor:"pointer" }}>Jetzt ausprobieren — kostenlos →</button>
        <div style={{ display:"flex",gap:20,justifyContent:"center",marginTop:22,flexWrap:"wrap" }}>
          {["✓ 6 Formate gleichzeitig","✓ DACH-optimiert","✓ 30 Sek. pro Content-Set","✓ Tone-Matching"].map(t=><span key={t} style={{ fontSize:13,color:"#475569" }}>{t}</span>)}
        </div>
      </div>
      <div style={{ maxWidth:800,margin:"0 auto",padding:"0 24px 60px" }}>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:40 }}>
          {["💼 LinkedIn Post","📧 Newsletter","🐦 Twitter Thread","📸 Instagram","🔷 XING Post","📰 Blog Teaser"].map(f=>(
            <div key={f} style={{ background:"rgba(20,184,166,.06)",border:"1px solid rgba(20,184,166,.12)",borderRadius:12,padding:"14px 16px",textAlign:"center",fontWeight:700,fontSize:14,color:"#2dd4bf" }}>{f}</div>
          ))}
        </div>
        <div style={{ display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap" }}>
          {[{ name:"Starter",price:"29€",features:["50 Generierungen/Mo","3 Formate","Verlauf 30 Tage"] },{ name:"Pro",price:"79€",features:["Unlimitiert","Alle 6 Formate","Tone-Matching","Direktes Posten","API-Zugang","Team (3 Nutzer)"],hot:true }].map(p=>(
            <div key={p.name} style={{ background:p.hot?"rgba(20,184,166,.08)":"rgba(255,255,255,.02)",border:`2px solid ${p.hot?"#14b8a6":"rgba(255,255,255,.06)"}`,borderRadius:20,padding:"26px 22px",flex:1,maxWidth:260,position:"relative" }}>
              {p.hot&&<div style={{ position:"absolute",top:-11,left:"50%",transform:"translateX(-50%)",background:"#14b8a6",color:"#fff",borderRadius:100,padding:"3px 14px",fontSize:11,fontWeight:800 }}>BELIEBT</div>}
              <div style={{ fontWeight:800,fontSize:17,marginBottom:4 }}>{p.name}</div>
              <div style={{ fontSize:34,fontWeight:900,color:p.hot?"#2dd4bf":"#fff" }}>{p.price}<span style={{ fontSize:12,fontWeight:400,color:"#64748b" }}>/Mo</span></div>
              <div style={{ margin:"12px 0",borderTop:"1px solid rgba(255,255,255,.06)" }}/>
              {p.features.map(f=><div key={f} style={{ color:"#94a3b8",fontSize:13,marginBottom:6,textAlign:"left" }}>✓ {f}</div>)}
              <button onClick={()=>nav("/studio")} style={{ marginTop:12,width:"100%",background:p.hot?"#14b8a6":"rgba(255,255,255,.05)",color:"#fff",border:"none",borderRadius:10,padding:"12px",fontWeight:700,cursor:"pointer" }}>{p.hot?"Kostenlos testen":"Starten"}</button>
            </div>
          ))}
        </div>
      </div>
      <div style={{ borderTop:"1px solid rgba(255,255,255,.04)",padding:"20px 32px",display:"flex",justifyContent:"space-between" }}>
        <div style={{ fontSize:12,color:"#0e2820" }}>© 2026 InhaltAI · by <span style={{ color:"#14b8a6",fontWeight:700 }}>AIDLER</span></div>
      </div>
    </div>
  );
}
