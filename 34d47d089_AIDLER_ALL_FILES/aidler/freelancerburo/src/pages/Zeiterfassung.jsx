import { useState, useEffect } from "react";
import { useToast } from "../App";

const INIT_ENTRIES = [
  { id:1,client:"Müller Digital GmbH",task:"React Dashboard Komponenten",hours:4.5,date:"06.04.2026",rate:80,billable:true },
  { id:2,client:"Weber & Partner",task:"UX Research & Wireframes",hours:3,date:"05.04.2026",rate:90,billable:true },
  { id:3,client:"Schmidt IT Solutions",task:"API-Dokumentation",hours:2,date:"05.04.2026",rate:90,billable:true },
  { id:4,client:"Intern",task:"Buchhaltung & Admin",hours:1.5,date:"04.04.2026",rate:0,billable:false },
  { id:5,client:"Müller Digital GmbH",task:"Code Review & Testing",hours:2.5,date:"04.04.2026",rate:80,billable:true },
];

export default function Zeiterfassung() {
  const toast = useToast();
  const [entries,setEntries] = useState(INIT_ENTRIES);
  const [running,setRunning] = useState(false);
  const [secs,setSecs] = useState(0);
  const [timerClient,setTimerClient] = useState("Müller Digital GmbH");
  const [timerTask,setTimerTask] = useState("");
  const [showForm,setShowForm] = useState(false);
  const [form,setForm] = useState({ client:"",task:"",hours:"",date:"",rate:"80",billable:true });

  useEffect(()=>{ if(!running) return; const t=setInterval(()=>setSecs(s=>s+1),1000); return()=>clearInterval(t); },[running]);

  const fmt = s => `${String(Math.floor(s/3600)).padStart(2,"0")}:${String(Math.floor((s%3600)/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;

  const stopTimer = () => {
    const h = Math.round(secs/360)/10;
    setEntries(e=>[{ id:Date.now(),client:timerClient,task:timerTask||"Allgemeine Arbeit",hours:h,date:new Date().toLocaleDateString("de-DE"),rate:80,billable:true },...e]);
    setRunning(false); setSecs(0);
    toast(`${fmt(secs)} für ${timerClient} gespeichert`,"success");
  };

  const addManual = () => {
    if(!form.client||!form.hours){ toast("Kunde und Stunden erforderlich","error"); return; }
    setEntries(e=>[{ id:Date.now(),...form,hours:parseFloat(form.hours),rate:parseFloat(form.rate),billable:form.billable },...e]);
    setForm({ client:"",task:"",hours:"",date:"",rate:"80",billable:true });
    setShowForm(false);
    toast("Eintrag gespeichert","success");
  };

  const totalH = entries.reduce((s,e)=>s+(e.billable?e.hours:0),0);
  const totalEur = entries.reduce((s,e)=>s+(e.billable?e.hours*e.rate:0),0);
  const clients = [...new Set(entries.map(e=>e.client))];

  return (
    <div style={{ padding:24,maxWidth:1000,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20 }}>
        <div>
          <h1 style={{ fontSize:22,fontWeight:900,margin:0 }}>⏱️ Zeiterfassung</h1>
          <p style={{ color:"#64748b",margin:"4px 0 0",fontSize:13 }}>{totalH}h abrechnungsfähig · €{totalEur.toLocaleString("de")} Wert</p>
        </div>
        <div style={{ display:"flex",gap:10 }}>
          <button onClick={()=>toast("Stundennachweis PDF exportiert","info")} style={{ background:"rgba(167,139,250,.12)",color:"#a78bfa",border:"1px solid rgba(167,139,250,.2)",borderRadius:10,padding:"9px 16px",fontWeight:600,cursor:"pointer",fontSize:13 }}>
            📄 Stundennachweis
          </button>
          <button onClick={()=>setShowForm(true)} style={{ background:"#a78bfa",color:"#fff",border:"none",borderRadius:10,padding:"9px 16px",fontWeight:700,cursor:"pointer" }}>+ Manuell</button>
        </div>
      </div>

      {/* LIVE TIMER */}
      <div style={{ background:"linear-gradient(135deg,rgba(167,139,250,.1),rgba(124,58,237,.05))",border:`2px solid ${running?"rgba(167,139,250,.4)":"rgba(167,139,250,.15)"}`,borderRadius:18,padding:24,marginBottom:20 }}>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr auto",gap:14,alignItems:"flex-end" }}>
          <div>
            <label style={{ fontSize:11,color:"#64748b",fontWeight:700,display:"block",marginBottom:5 }}>KUNDE</label>
            <select value={timerClient} onChange={e=>setTimerClient(e.target.value)} disabled={running}
              style={{ width:"100%",background:"#1e2035",border:"1px solid #2a2f4a",borderRadius:9,padding:"10px 12px",color:"#fff",fontSize:14,outline:"none" }}>
              {clients.map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize:11,color:"#64748b",fontWeight:700,display:"block",marginBottom:5 }}>AUFGABE</label>
            <input value={timerTask} onChange={e=>setTimerTask(e.target.value)} disabled={running} placeholder="Was machen Sie gerade?" style={{ width:"100%",background:"#1e2035",border:"1px solid #2a2f4a",borderRadius:9,padding:"10px 12px",color:"#fff",fontSize:14,outline:"none",boxSizing:"border-box" }}/>
          </div>
          <div style={{ display:"flex",gap:10,alignItems:"center" }}>
            <div style={{ fontSize:28,fontWeight:900,fontFamily:"monospace",color:running?"#a78bfa":"#475569",minWidth:100 }}>{fmt(secs)}</div>
            {!running ? (
              <button onClick={()=>setRunning(true)} style={{ background:"#22c55e",color:"#fff",border:"none",borderRadius:11,padding:"12px 20px",fontWeight:700,cursor:"pointer",fontSize:15,whiteSpace:"nowrap" }}>▶ Start</button>
            ) : (
              <button onClick={stopTimer} style={{ background:"#ef4444",color:"#fff",border:"none",borderRadius:11,padding:"12px 20px",fontWeight:700,cursor:"pointer",fontSize:15,whiteSpace:"nowrap" }}>⏹ Stop & Speichern</button>
            )}
          </div>
        </div>
      </div>

      {showForm && (
        <div style={{ background:"#0d0f1a",border:"1px solid rgba(167,139,250,.3)",borderRadius:14,padding:22,marginBottom:16 }}>
          <div style={{ fontWeight:800,fontSize:14,color:"#a78bfa",marginBottom:14 }}>Manueller Eintrag</div>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:12 }}>
            {[["Kunde","client"],["Aufgabe","task"],["Datum","date"],["Stunden","hours"],["Stundensatz €","rate"]].map(([l,k])=>(
              <div key={k}>
                <label style={{ fontSize:11,color:"#64748b",fontWeight:700,display:"block",marginBottom:4 }}>{l}</label>
                <input value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} type={["hours","rate"].includes(k)?"number":"text"} style={{ width:"100%",background:"#1e2035",border:"1px solid #2a2f4a",borderRadius:9,padding:"9px 12px",color:"#fff",fontSize:14,outline:"none",boxSizing:"border-box" }}/>
              </div>
            ))}
            <div style={{ display:"flex",alignItems:"flex-end",paddingBottom:2 }}>
              <label style={{ display:"flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13 }}>
                <div onClick={()=>setForm(f=>({...f,billable:!f.billable}))} style={{ width:36,height:20,borderRadius:100,background:form.billable?"#a78bfa":"#2a2f4a",cursor:"pointer",position:"relative",transition:"background .2s",flexShrink:0 }}>
                  <div style={{ position:"absolute",top:2,left:form.billable?18:2,width:16,height:16,borderRadius:"50%",background:"#fff",transition:"left .2s" }}/>
                </div>
                <span style={{ color:form.billable?"#a78bfa":"#64748b" }}>Abrechnungsfähig</span>
              </label>
            </div>
          </div>
          <div style={{ display:"flex",gap:10 }}>
            <button onClick={addManual} style={{ background:"#a78bfa",color:"#fff",border:"none",borderRadius:9,padding:"10px 22px",fontWeight:700,cursor:"pointer" }}>Speichern</button>
            <button onClick={()=>setShowForm(false)} style={{ background:"transparent",color:"#64748b",border:"1px solid #2a2f4a",borderRadius:9,padding:"10px 22px",cursor:"pointer" }}>Abbrechen</button>
          </div>
        </div>
      )}

      {/* SUMMARY BY CLIENT */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:10,marginBottom:18 }}>
        {clients.filter(c=>c!=="Intern").map(c=>{
          const h=entries.filter(e=>e.client===c&&e.billable).reduce((s,e)=>s+e.hours,0);
          const eur=entries.filter(e=>e.client===c&&e.billable).reduce((s,e)=>s+e.hours*e.rate,0);
          return (
            <div key={c} style={{ background:"#0d0f1a",border:"1px solid #1e2035",borderRadius:12,padding:16 }}>
              <div style={{ fontSize:12,fontWeight:700,color:"#94a3b8",marginBottom:8,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{c}</div>
              <div style={{ fontSize:22,fontWeight:900,color:"#a78bfa" }}>{h}h</div>
              <div style={{ fontSize:13,color:"#22c55e",fontWeight:700 }}>€{eur.toLocaleString("de")}</div>
            </div>
          );
        })}
      </div>

      {/* ENTRIES */}
      <div style={{ background:"#0d0f1a",border:"1px solid #1e2035",borderRadius:18,overflow:"hidden" }}>
        <div style={{ padding:"14px 20px",borderBottom:"1px solid #1e2035",fontWeight:800,fontSize:14 }}>Einträge</div>
        {entries.map((e,i)=>(
          <div key={e.id} style={{ display:"flex",alignItems:"center",gap:14,padding:"12px 20px",borderBottom:"1px solid rgba(255,255,255,.03)" }}>
            <div style={{ width:42,height:42,borderRadius:10,background:e.billable?"rgba(167,139,250,.12)":"rgba(100,116,139,.12)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0 }}>
              {e.billable?"💰":"🔧"}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700,fontSize:14 }}>{e.client}</div>
              <div style={{ fontSize:12,color:"#64748b" }}>{e.task} · {e.date}</div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontWeight:900,fontSize:16,color:e.billable?"#a78bfa":"#64748b" }}>{e.hours}h</div>
              {e.billable&&<div style={{ fontSize:12,color:"#22c55e",fontWeight:700 }}>€{(e.hours*e.rate).toLocaleString("de")}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
