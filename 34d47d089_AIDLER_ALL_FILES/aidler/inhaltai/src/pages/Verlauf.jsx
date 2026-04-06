import { useState } from "react";
import { useToast } from "../App";

const HISTORY = [
  { id:1,date:"06.04.2026 14:32",input:"Handwerksbetriebe in Deutschland kämpfen mit Bürokratie...",formats:["linkedin_post","newsletter"],words:240,status:"Veröffentlicht" },
  { id:2,date:"05.04.2026 09:15",input:"KI verändert wie kleine Unternehmen arbeiten...",formats:["twitter_thread","instagram","linkedin_post"],words:180,status:"Entwurf" },
  { id:3,date:"04.04.2026 16:45",input:"DSGVO-Konformität für Therapeuten — was wirklich wichtig ist...",formats:["blog_teaser","newsletter"],words:320,status:"Veröffentlicht" },
  { id:4,date:"03.04.2026 11:00",input:"Warum Flensburger Gastronomen mehr Google-Sterne brauchen...",formats:["linkedin_post","xing"],words:200,status:"Archiviert" },
];

const FORMAT_ICONS = { linkedin_post:"💼",twitter_thread:"🐦",newsletter:"📧",instagram:"📸",blog_teaser:"📰",xing:"🔷" };
const STATUS_C = { "Veröffentlicht":"#22c55e","Entwurf":"#f59e0b","Archiviert":"#64748b" };

export default function Verlauf() {
  const toast = useToast();
  const [search,setSearch] = useState("");
  const filtered = HISTORY.filter(h=>h.input.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ padding:24,maxWidth:900,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20 }}>
        <div>
          <h1 style={{ fontSize:22,fontWeight:900,margin:0 }}>📂 Content-Verlauf</h1>
          <p style={{ color:"#64748b",margin:"4px 0 0",fontSize:13 }}>{HISTORY.length} generierte Inhalte</p>
        </div>
        <button onClick={()=>toast("CSV-Export wird erstellt","info")} style={{ background:"rgba(20,184,166,.12)",color:"#2dd4bf",border:"1px solid rgba(20,184,166,.2)",borderRadius:10,padding:"9px 16px",fontWeight:600,cursor:"pointer",fontSize:13 }}>
          📤 CSV Export
        </button>
      </div>

      <div style={{ position:"relative",marginBottom:16 }}>
        <span style={{ position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",color:"#475569" }}>🔍</span>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Inhalte durchsuchen…" style={{ width:"100%",background:"#061210",border:"1px solid #0e2820",borderRadius:10,padding:"10px 14px 10px 40px",color:"#fff",fontSize:14,outline:"none",boxSizing:"border-box" }}/>
      </div>

      {/* STATS */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20 }}>
        {[["12","Inhalte dieser Woche","#14b8a6"],["3","Kanäle bedient","#a78bfa"],["2.4h","Zeitersparnis","#22c55e"]].map(([v,l,c])=>(
          <div key={v} style={{ background:"#061210",border:"1px solid #0e2820",borderRadius:12,padding:"14px 18px",textAlign:"center" }}>
            <div style={{ fontSize:24,fontWeight:900,color:c }}>{v}</div>
            <div style={{ fontSize:12,color:"#64748b",marginTop:3 }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
        {filtered.map(h=>(
          <div key={h.id} style={{ background:"#061210",border:"1px solid #0e2820",borderRadius:14,padding:20 }}
            onMouseEnter={e=>e.currentTarget.style.borderColor="#1e3830"}
            onMouseLeave={e=>e.currentTarget.style.borderColor="#0e2820"}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10 }}>
              <div>
                <div style={{ fontWeight:700,fontSize:14,marginBottom:4 }}>"{h.input.substring(0,80)}…"</div>
                <div style={{ fontSize:12,color:"#475569" }}>{h.date} · {h.words} Wörter</div>
              </div>
              <div style={{ display:"flex",gap:8,alignItems:"center",flexShrink:0 }}>
                <span style={{ background:(STATUS_C[h.status])+"22",color:STATUS_C[h.status],borderRadius:6,padding:"3px 9px",fontSize:11,fontWeight:700 }}>{h.status}</span>
                <button onClick={()=>toast("Inhalt geladen","success")} style={{ background:"rgba(20,184,166,.12)",color:"#2dd4bf",border:"none",borderRadius:8,padding:"5px 12px",cursor:"pointer",fontSize:12,fontWeight:600 }}>↩ Laden</button>
              </div>
            </div>
            <div style={{ display:"flex",gap:6,flexWrap:"wrap" }}>
              {h.formats.map(f=>(
                <span key={f} style={{ background:"rgba(20,184,166,.08)",color:"#2dd4bf",border:"1px solid rgba(20,184,166,.15)",borderRadius:6,padding:"3px 9px",fontSize:11,fontWeight:600 }}>
                  {FORMAT_ICONS[f]} {f.replace("_"," ")}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
