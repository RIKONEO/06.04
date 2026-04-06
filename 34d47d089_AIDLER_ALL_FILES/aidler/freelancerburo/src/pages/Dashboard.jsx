import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../App";

const INVOICES = [
  { id:"RE-2026-012",client:"Müller Digital GmbH",amount:3200,status:"Bezahlt",date:"01.04.2026",due:"15.04.2026" },
  { id:"RE-2026-013",client:"Weber & Partner",amount:1800,status:"Offen",date:"03.04.2026",due:"17.04.2026" },
  { id:"RE-2026-014",client:"Schmidt IT Solutions",amount:4500,status:"Überfällig",date:"15.03.2026",due:"29.03.2026" },
  { id:"RE-2026-015",client:"Nordlicht Agency",amount:950,status:"Entwurf",date:"05.04.2026",due:"19.04.2026" },
];
const STATUS_C = { "Bezahlt":"#22c55e","Offen":"#f59e0b","Überfällig":"#ef4444","Entwurf":"#64748b" };

function Sk({ w="100%",h=14,r=6 }) {
  return <div style={{ width:w,height:h,borderRadius:r,background:"linear-gradient(90deg,#1e2035 25%,#2a2f4a 50%,#1e2035 75%)",backgroundSize:"200% 100%",animation:"sh 1.5s infinite" }}/>;
}

export default function Dashboard() {
  const nav = useNavigate();
  const toast = useToast();
  const [loading,setLoading] = useState(true);
  const [activeTimer,setActiveTimer] = useState(false);
  const [timerSec,setTimerSec] = useState(0);

  useEffect(()=>{ const t=setTimeout(()=>setLoading(false),800); return()=>clearTimeout(t); },[]);
  useEffect(()=>{
    if(!activeTimer) return;
    const t=setInterval(()=>setTimerSec(s=>s+1),1000);
    return()=>clearInterval(t);
  },[activeTimer]);

  const fmt = s => `${String(Math.floor(s/3600)).padStart(2,"0")}:${String(Math.floor((s%3600)/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  const totalOpen = INVOICES.filter(i=>i.status==="Offen"||i.status==="Überfällig").reduce((s,i)=>s+i.amount,0);
  const totalMonth = INVOICES.reduce((s,i)=>s+i.amount,0);

  if(loading) return (
    <div style={{ padding:24,maxWidth:1100,margin:"0 auto" }}>
      <style>{`@keyframes sh{0%{background-position:-200% 0}100%{background-position:200% 0}}`}</style>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:24 }}>
        {[1,2,3,4].map(i=><div key={i} style={{ background:"#0d0f1a",border:"1px solid #1e2035",borderRadius:16,padding:20 }}><Sk h={22} w={40}/><Sk h={28} w="60%"/><Sk h={12} w="50%"/></div>)}
      </div>
    </div>
  );

  return (
    <div style={{ padding:24,maxWidth:1100,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <style>{`@keyframes sh{0%{background-position:-200% 0}100%{background-position:200% 0}} @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>

      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:22,fontWeight:900,margin:0 }}>Guten Tag, Max! 💼</h1>
          <p style={{ color:"#64748b",margin:"4px 0 0",fontSize:13 }}>April 2026 · Freelancer · USt-ID: DE123456789</p>
        </div>
        <div style={{ display:"flex",gap:10 }}>
          <button onClick={()=>nav("/rechnungen")} style={{ background:"rgba(167,139,250,.12)",color:"#a78bfa",border:"1px solid rgba(167,139,250,.2)",borderRadius:10,padding:"9px 16px",fontWeight:600,cursor:"pointer",fontSize:13 }}>
            🧾 Neue Rechnung
          </button>
          <button onClick={()=>toast("DATEV-Export wird vorbereitet","info")} style={{ background:"#a78bfa",color:"#fff",border:"none",borderRadius:10,padding:"9px 18px",fontWeight:700,cursor:"pointer" }}>
            📤 DATEV-Export
          </button>
        </div>
      </div>

      {/* LIVE TIMER */}
      <div style={{ background:"linear-gradient(135deg,rgba(167,139,250,.1),rgba(124,58,237,.05))",border:"1px solid rgba(167,139,250,.2)",borderRadius:16,padding:"18px 24px",marginBottom:24,display:"flex",justifyContent:"space-between",alignItems:"center" }}>
        <div>
          <div style={{ fontSize:11,color:"#a78bfa",fontWeight:700,marginBottom:4 }}>⏱️ STOPPUHR</div>
          <div style={{ fontSize:34,fontWeight:900,color:"#f1f5f9",fontVariantNumeric:"tabular-nums",fontFamily:"monospace" }}>{fmt(timerSec)}</div>
          <div style={{ fontSize:12,color:"#64748b",marginTop:2 }}>Müller Digital GmbH — Frontend-Entwicklung</div>
        </div>
        <div style={{ display:"flex",gap:10 }}>
          <button onClick={()=>{setActiveTimer(t=>!t);}} style={{ background:activeTimer?"rgba(239,68,68,.12)":"rgba(34,197,94,.12)",color:activeTimer?"#ef4444":"#22c55e",border:`1px solid ${activeTimer?"rgba(239,68,68,.3)":"rgba(34,197,94,.3)"}`,borderRadius:12,padding:"12px 24px",fontWeight:700,cursor:"pointer",fontSize:16 }}>
            {activeTimer?"⏸ Pause":"▶ Start"}
          </button>
          {timerSec>0 && <button onClick={()=>{setTimerSec(0);setActiveTimer(false);toast(`${fmt(timerSec)} erfasst ✓`,"success");}} style={{ background:"rgba(167,139,250,.12)",color:"#a78bfa",border:"1px solid rgba(167,139,250,.2)",borderRadius:12,padding:"12px 16px",cursor:"pointer",fontWeight:600 }}>💾 Speichern</button>}
        </div>
      </div>

      {/* STATS */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14,marginBottom:24 }}>
        {[
          { label:"Offen",value:`€${totalOpen.toLocaleString("de")}`,icon:"💰",color:"#f59e0b",sub:"2 Rechnungen" },
          { label:"April gesamt",value:`€${totalMonth.toLocaleString("de")}`,icon:"📈",color:"#22c55e",sub:"Umsatz" },
          { label:"Erfasste Stunden",value:"47h",icon:"⏱️",color:"#a78bfa",sub:"Diese Woche: 12h" },
          { label:"Ausstehend Steuer",value:"€1.920",icon:"🏦",color:"#ef4444",sub:"Rücklage 19% MwSt." },
        ].map((s,i)=>(
          <div key={s.label} style={{ background:"#0d0f1a",border:"1px solid #1e2035",borderRadius:16,padding:20,borderLeft:`3px solid ${s.color}`,animation:`fadeIn ${.3+i*.07}s ease`,transition:"transform .15s",cursor:"pointer" }}
            onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
            onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:8 }}>
              <span style={{ fontSize:22 }}>{s.icon}</span>
              <span style={{ fontSize:10,color:s.color,background:s.color+"22",borderRadius:100,padding:"2px 8px",fontWeight:700 }}>{s.sub}</span>
            </div>
            <div style={{ fontSize:24,fontWeight:900,color:s.color }}>{s.value}</div>
            <div style={{ fontSize:12,color:"#64748b",marginTop:4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* INVOICES */}
      <div style={{ background:"#0d0f1a",border:"1px solid #1e2035",borderRadius:18,overflow:"hidden" }}>
        <div style={{ padding:"16px 20px",borderBottom:"1px solid #1e2035",display:"flex",justifyContent:"space-between",alignItems:"center" }}>
          <div style={{ fontWeight:800,fontSize:15 }}>Aktuelle Rechnungen</div>
          <button onClick={()=>nav("/rechnungen")} style={{ background:"transparent",color:"#a78bfa",border:"none",cursor:"pointer",fontSize:13,fontWeight:600 }}>Alle anzeigen →</button>
        </div>
        <table style={{ width:"100%",borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ borderBottom:"1px solid #1e2035",background:"rgba(255,255,255,.02)" }}>
              {["Nummer","Kunde","Betrag","Datum","Fälligkeit","Status"].map(h=><th key={h} style={{ padding:"10px 16px",textAlign:"left",fontSize:11,color:"#475569",fontWeight:700 }}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {INVOICES.map((inv,i)=>(
              <tr key={inv.id} style={{ borderBottom:"1px solid rgba(255,255,255,.03)",cursor:"pointer",animation:`fadeIn ${.1+i*.05}s ease` }}
                onClick={()=>toast(`Rechnung ${inv.id} geöffnet`,"info")}
                onMouseEnter={e=>e.currentTarget.style.background="rgba(167,139,250,.03)"}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <td style={{ padding:"12px 16px",fontSize:12,color:"#a78bfa",fontWeight:700 }}>{inv.id}</td>
                <td style={{ padding:"12px 16px",fontWeight:700,fontSize:13 }}>{inv.client}</td>
                <td style={{ padding:"12px 16px",fontSize:14,fontWeight:900,color:inv.status==="Bezahlt"?"#22c55e":inv.status==="Überfällig"?"#ef4444":"#f1f5f9" }}>€{inv.amount.toLocaleString("de")}</td>
                <td style={{ padding:"12px 16px",fontSize:12,color:"#64748b" }}>{inv.date}</td>
                <td style={{ padding:"12px 16px",fontSize:12,color:inv.status==="Überfällig"?"#ef4444":"#64748b",fontWeight:inv.status==="Überfällig"?700:400 }}>{inv.due}</td>
                <td style={{ padding:"12px 16px" }}>
                  <span style={{ background:(STATUS_C[inv.status]||"#64748b")+"22",color:STATUS_C[inv.status]||"#64748b",borderRadius:6,padding:"3px 10px",fontSize:11,fontWeight:700 }}>{inv.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
