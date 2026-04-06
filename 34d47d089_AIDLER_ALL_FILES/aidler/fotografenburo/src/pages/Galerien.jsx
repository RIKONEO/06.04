import { useState } from "react";
import { useToast } from "../App";

const GALLERIES = [
  { id:1,client:"Weber Hochzeit",date:"12.04.2026",photos:347,delivered:true,link:"weber-hochzeit-2026",password:"Hochzeit2026",expires:"12.05.2026" },
  { id:2,client:"Schmidt Familie",date:"01.04.2026",photos:124,delivered:true,link:"schmidt-familie-apr",password:"Schmidt123",expires:"01.05.2026" },
  { id:3,client:"Nordlicht Magazine",date:"28.03.2026",photos:89,delivered:false,link:"",password:"",expires:"" },
];

export default function Galerien() {
  const toast = useToast();
  const [galleries,setGalleries] = useState(GALLERIES);

  const deliver = (id) => {
    setGalleries(g=>g.map(x=>x.id===id?{...x,delivered:true,link:`galerie-${id}`,password:"Foto2026",expires:new Date(Date.now()+30*864e5).toLocaleDateString("de-DE")}:x));
    toast("Galerie freigegeben — Link an Kunden gesendet ✓","success");
  };

  return (
    <div style={{ padding:24,maxWidth:900,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:22,fontWeight:900,margin:0 }}>🖼️ Galerien</h1>
          <p style={{ color:"#64748b",margin:"4px 0 0",fontSize:13 }}>Verschlüsselte Kunden-Galerien · Automatisch ablaufend</p>
        </div>
        <button onClick={()=>toast("Neue Galerie wird hochgeladen","info")} style={{ background:"#ec4899",color:"#fff",border:"none",borderRadius:10,padding:"9px 18px",fontWeight:700,cursor:"pointer" }}>+ Galerie hochladen</button>
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:16 }}>
        {galleries.map(g=>(
          <div key={g.id} style={{ background:"#0d0a14",border:`1px solid ${g.delivered?"rgba(34,197,94,.2)":"rgba(236,72,153,.2)"}`,borderRadius:18,overflow:"hidden" }}>
            {/* PHOTO GRID MOCKUP */}
            <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:2,height:120,background:"#1e1530" }}>
              {[...Array(9)].map((_,i)=>(
                <div key={i} style={{ background:`hsl(${300+i*10},30%,${15+i*3}%)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"#ffffff30" }}>
                  {i===4?"📸":""}
                </div>
              ))}
            </div>
            <div style={{ padding:18 }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10 }}>
                <div style={{ fontWeight:800,fontSize:15 }}>{g.client}</div>
                <span style={{ background:g.delivered?"rgba(34,197,94,.12)":"rgba(245,158,11,.12)",color:g.delivered?"#22c55e":"#f59e0b",borderRadius:6,padding:"3px 9px",fontSize:11,fontWeight:700 }}>
                  {g.delivered?"✅ Geliefert":"⏳ In Bearbeitung"}
                </span>
              </div>
              <div style={{ display:"flex",gap:16,marginBottom:14 }}>
                <div><div style={{ fontSize:20,fontWeight:900,color:"#f472b6" }}>{g.photos}</div><div style={{ fontSize:11,color:"#64748b" }}>Fotos</div></div>
                <div><div style={{ fontSize:13,fontWeight:700,color:"#94a3b8" }}>{g.date}</div><div style={{ fontSize:11,color:"#64748b" }}>Shooting</div></div>
                {g.expires&&<div><div style={{ fontSize:13,fontWeight:700,color:"#f59e0b" }}>{g.expires}</div><div style={{ fontSize:11,color:"#64748b" }}>Ablauf</div></div>}
              </div>
              {g.delivered ? (
                <>
                  <div style={{ background:"rgba(34,197,94,.05)",border:"1px solid rgba(34,197,94,.15)",borderRadius:10,padding:"10px 12px",marginBottom:12 }}>
                    <div style={{ fontSize:11,color:"#22c55e",fontWeight:700,marginBottom:4 }}>🔗 GALERIE-LINK</div>
                    <div style={{ fontSize:12,color:"#94a3b8",marginBottom:3 }}>galerie.fotografenburo.de/{g.link}</div>
                    <div style={{ fontSize:11,color:"#64748b" }}>Passwort: {g.password}</div>
                  </div>
                  <div style={{ display:"flex",gap:8 }}>
                    <button onClick={()=>toast("Link kopiert","success")} style={{ flex:1,background:"rgba(236,72,153,.12)",color:"#f472b6",border:"none",borderRadius:8,padding:"8px",cursor:"pointer",fontSize:12,fontWeight:600 }}>📋 Link kopieren</button>
                    <button onClick={()=>toast("Download-ZIP wird erstellt","info")} style={{ flex:1,background:"rgba(167,139,250,.12)",color:"#c4b5fd",border:"none",borderRadius:8,padding:"8px",cursor:"pointer",fontSize:12,fontWeight:600 }}>📥 Download</button>
                  </div>
                </>
              ) : (
                <button onClick={()=>deliver(g.id)} style={{ width:"100%",background:"linear-gradient(135deg,#ec4899,#db2777)",color:"#fff",border:"none",borderRadius:10,padding:"11px",fontWeight:700,cursor:"pointer",fontSize:14 }}>
                  🚀 Galerie freigeben & Link senden
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop:20,background:"rgba(236,72,153,.05)",border:"1px solid rgba(236,72,153,.15)",borderRadius:12,padding:16 }}>
        <div style={{ fontWeight:700,fontSize:13,color:"#f472b6",marginBottom:6 }}>🛡️ Datensicherheit</div>
        <div style={{ fontSize:12,color:"#64748b",lineHeight:1.6 }}>Alle Galerien sind AES-256 verschlüsselt und passwortgeschützt. Automatisch ablaufend nach 30 Tagen. DSGVO-konform — keine Weitergabe an Dritte. Server: Hetzner DE.</div>
      </div>
    </div>
  );
}
