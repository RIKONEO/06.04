import { useNavigate } from "react-router-dom";
export default function Landing() {
  const nav = useNavigate();
  return (
    <div style={{ fontFamily:"Inter,sans-serif",background:"#0a0812",color:"#fff",minHeight:"100vh" }}>
      <style>{`.c:hover{transform:translateY(-1px);box-shadow:0 8px 28px rgba(236,72,153,.5)}.c{transition:all .15s} @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <nav style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 32px",borderBottom:"1px solid rgba(255,255,255,.05)",position:"sticky",top:0,background:"rgba(10,8,18,.92)",backdropFilter:"blur(16px)",zIndex:100 }}>
        <div style={{ display:"flex",alignItems:"center",gap:10 }}>
          <div style={{ width:34,height:34,borderRadius:10,background:"linear-gradient(135deg,#ec4899,#db2777)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16 }}>📸</div>
          <span style={{ fontWeight:900,fontSize:17 }}>FotografenBüro</span>
          <span style={{ fontSize:10,color:"#ec4899",fontWeight:700,background:"rgba(236,72,153,.1)",borderRadius:4,padding:"2px 6px",marginLeft:6 }}>by AIDLER</span>
        </div>
        <button onClick={()=>nav("/dashboard")} className="c" style={{ background:"linear-gradient(135deg,#ec4899,#db2777)",color:"#fff",border:"none",borderRadius:10,padding:"10px 22px",fontWeight:700,cursor:"pointer",fontSize:14 }}>Kostenlos testen →</button>
      </nav>
      <div style={{ maxWidth:860,margin:"0 auto",padding:"80px 24px 56px",textAlign:"center",animation:"fadeUp .5s ease" }}>
        <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(236,72,153,.1)",border:"1px solid rgba(236,72,153,.2)",borderRadius:100,padding:"7px 18px",fontSize:12,color:"#f9a8d4",fontWeight:700,marginBottom:26 }}>
          📸 Hochzeit · Business · Familie · Editorial · Events
        </div>
        <h1 style={{ fontSize:"clamp(34px,6vw,62px)",fontWeight:900,lineHeight:1.05,letterSpacing:-2.5,margin:"0 0 18px" }}>
          Ihr Büro. Automatisch.<br/>
          <span style={{ background:"linear-gradient(90deg,#ec4899,#f9a8d4)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>Sie fotografieren.</span>
        </h1>
        <p style={{ fontSize:18,color:"#64748b",maxWidth:520,margin:"0 auto 36px",lineHeight:1.7 }}>Buchung, Vertrag, Galerie-Lieferung, Rechnung — FotografenBüro macht die Büroarbeit. Sie machen die Fotos.</p>
        <div style={{ display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap" }}>
          <button onClick={()=>nav("/dashboard")} className="c" style={{ background:"linear-gradient(135deg,#ec4899,#db2777)",color:"#fff",border:"none",borderRadius:14,padding:"16px 36px",fontWeight:800,fontSize:17,cursor:"pointer" }}>30 Tage kostenlos →</button>
        </div>
      </div>
      <div style={{ maxWidth:900,margin:"0 auto",padding:"0 24px 60px" }}>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:14 }}>
          {[["📅","Online-Buchung mit Deposit","Kunden buchen und zahlen Deposit direkt online. Kein PayPal hin-und-her."],["🤖","AI Shot-List Generator","Kunde füllt Fragebogen aus → AI erstellt perfekte Shot-List für das Shooting."],["🖼️","Verschlüsselte Galerien","Kunden erhalten Passwort-Link. Automatisch nach 30 Tagen ablaufend. DSGVO-konform."],["📄","Vertragsvorlagen","Fotografen-Vertrag, Bildrechte, Model-Release — alle rechtssicher. Digitale Unterschrift."],["🧾","Rechnungen automatisch","Nach Shooting: Rechnung automatisch generiert und per E-Mail gesendet."],["📊","Umsatz-Dashboard","Monatsumsatz, offene Zahlungen, Buchungskalender auf einen Blick."]].map(([i,t,d])=>(
            <div key={t} style={{ background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.05)",borderRadius:16,padding:22 }}>
              <div style={{ fontSize:28,marginBottom:12 }}>{i}</div>
              <div style={{ fontWeight:800,fontSize:15,marginBottom:7 }}>{t}</div>
              <div style={{ color:"#64748b",fontSize:13,lineHeight:1.6 }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ borderTop:"1px solid rgba(255,255,255,.04)",padding:"20px 32px",display:"flex",justifyContent:"space-between" }}>
        <div style={{ fontSize:12,color:"#1e1530" }}>© 2026 FotografenBüro · by <span style={{ color:"#ec4899",fontWeight:700 }}>AIDLER</span></div>
        <div style={{ fontSize:12,color:"#1e2035" }}>€29-49/Mo · DSGVO · Server DE</div>
      </div>
    </div>
  );
}
