import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../App";

const BOOKINGS = [
  { id:1,client:"Weber Hochzeit",type:"Hochzeit",date:"12.04.2026",status:"Bestätigt",deposit:500,total:2800,location:"Flensburg" },
  { id:2,client:"Müller GmbH",type:"Business",date:"15.04.2026",status:"Anfrage",deposit:0,total:650,location:"Kiel" },
  { id:3,client:"Schmidt Familie",type:"Familienshooting",date:"20.04.2026",status:"Bestätigt",deposit:150,total:380,location:"Flensburg" },
  { id:4,client:"Nordlicht Magazine",type:"Editoral",date:"25.04.2026",status:"Angebot",deposit:0,total:1200,location:"Hamburg" },
];
const TYPE_C = { "Hochzeit":"#ec4899","Business":"#6366f1","Familienshooting":"#22c55e","Editoral":"#f59e0b" };

export default function Dashboard() {
  const nav = useNavigate();
  const toast = useToast();
  const [loading,setLoading] = useState(true);
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false),800); return()=>clearTimeout(t); },[]);

  if(loading) return <div style={{ padding:40,textAlign:"center",color:"#64748b" }}>Lädt…</div>;

  const totalOpen = BOOKINGS.reduce((s,b)=>s+b.total-b.deposit,0);
  const month = BOOKINGS.reduce((s,b)=>s+b.total,0);

  return (
    <div style={{ padding:24,maxWidth:1100,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:22,fontWeight:900,margin:0 }}>Guten Tag, Lisa! 📸</h1>
          <p style={{ color:"#64748b",margin:"4px 0 0",fontSize:13 }}>April 2026 · 4 Shootings geplant</p>
        </div>
        <div style={{ display:"flex",gap:10 }}>
          <button onClick={()=>toast("Shot-List AI generiert","success")} style={{ background:"rgba(236,72,153,.12)",color:"#f472b6",border:"1px solid rgba(236,72,153,.2)",borderRadius:10,padding:"9px 16px",fontWeight:600,cursor:"pointer",fontSize:13 }}>🤖 AI Shot-List</button>
          <button onClick={()=>nav("/buchungen")} style={{ background:"#ec4899",color:"#fff",border:"none",borderRadius:10,padding:"9px 18px",fontWeight:700,cursor:"pointer" }}>+ Neue Buchung</button>
        </div>
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14,marginBottom:24 }}>
        {[
          {label:"Buchungen April",value:"4",icon:"📅",color:"#f472b6",sub:"1 Anfrage offen"},
          {label:"Umsatz April",value:`€${month.toLocaleString("de")}`,icon:"💰",color:"#22c55e",sub:"Brutto"},
          {label:"Offen (nach Deposit)",value:`€${totalOpen.toLocaleString("de")}`,icon:"⏳",color:"#f59e0b",sub:"Ausstehend"},
          {label:"Galerien bereit",value:"3",icon:"🖼️",color:"#a78bfa",sub:"Zur Lieferung"},
        ].map((s,i)=>(
          <div key={s.label} style={{ background:"#0d0a14",border:"1px solid #1e1530",borderRadius:16,padding:20,borderLeft:`3px solid ${s.color}`,transition:"transform .15s",cursor:"pointer" }}
            onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
            onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:8 }}><span style={{ fontSize:22 }}>{s.icon}</span><span style={{ fontSize:10,color:s.color,background:s.color+"22",borderRadius:100,padding:"2px 8px",fontWeight:700 }}>{s.sub}</span></div>
            <div style={{ fontSize:24,fontWeight:900,color:s.color }}>{s.value}</div>
            <div style={{ fontSize:12,color:"#64748b",marginTop:4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ background:"#0d0a14",border:"1px solid #1e1530",borderRadius:18,overflow:"hidden" }}>
        <div style={{ padding:"16px 20px",borderBottom:"1px solid #1e1530",fontWeight:800,fontSize:15 }}>Kommende Shootings</div>
        {BOOKINGS.map((b,i)=>(
          <div key={b.id} style={{ display:"flex",alignItems:"center",gap:14,padding:"14px 20px",borderBottom:"1px solid rgba(255,255,255,.03)",cursor:"pointer" }}
            onClick={()=>toast(`${b.client} — ${b.type} am ${b.date}`,"info")}
            onMouseEnter={e=>e.currentTarget.style.background="rgba(236,72,153,.03)"}
            onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
            <div style={{ width:44,height:44,borderRadius:12,background:`${TYPE_C[b.type]||"#ec4899"}22`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0 }}>
              {b.type==="Hochzeit"?"💍":b.type==="Business"?"🏢":b.type==="Familienshooting"?"👨‍👩‍👧":"📰"}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700,fontSize:14 }}>{b.client}</div>
              <div style={{ fontSize:12,color:"#64748b" }}>{b.type} · {b.location} · {b.date}</div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontWeight:900,fontSize:16,color:"#22c55e" }}>€{b.total.toLocaleString("de")}</div>
              {b.deposit>0&&<div style={{ fontSize:11,color:"#64748b" }}>Deposit: €{b.deposit}</div>}
            </div>
            <span style={{ background:b.status==="Bestätigt"?"rgba(34,197,94,.12)":b.status==="Anfrage"?"rgba(245,158,11,.12)":"rgba(99,102,241,.12)",color:b.status==="Bestätigt"?"#22c55e":b.status==="Anfrage"?"#f59e0b":"#818cf8",borderRadius:7,padding:"3px 10px",fontSize:11,fontWeight:700 }}>{b.status}</span>
            <div style={{ display:"flex",gap:6 }}>
              <button onClick={e=>{e.stopPropagation();toast("Vertrag PDF generiert","success");}} style={{ background:"rgba(236,72,153,.12)",color:"#f472b6",border:"none",borderRadius:7,padding:"5px 10px",cursor:"pointer",fontSize:11,fontWeight:600 }}>📄 Vertrag</button>
              <button onClick={e=>{e.stopPropagation();toast("Rechnung erstellt","success");}} style={{ background:"rgba(34,197,94,.12)",color:"#22c55e",border:"none",borderRadius:7,padding:"5px 10px",cursor:"pointer",fontSize:11,fontWeight:600 }}>🧾 Rechnung</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
