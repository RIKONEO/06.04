import { useState, useEffect } from "react";
import { useToast } from "../App";

const CALLS_INIT = [
  { id:1, time:"08:14", name:"Weber, Klaus",    topic:"Termin Dienstag 14:00",   duration:"1:23", result:"Termin gebucht",   status:"resolved", transcript:"Guten Morgen, ich würde gerne einen Termin für Dienstag Nachmittag vereinbaren. Um 14 Uhr wäre mir am liebsten." },
  { id:2, time:"09:02", name:"Unbekannt",       topic:"Öffnungszeiten",          duration:"0:45", result:"Info gegeben",     status:"resolved", transcript:"Hallo, wann haben Sie heute geöffnet und wie lange?" },
  { id:3, time:"09:47", name:"Schmidt, Petra",  topic:"Rezept verlängern",       duration:"2:10", result:"Rückruf geplant",  status:"pending",  transcript:"Ich brauche dringend mein Rezept verlängert, ich nehme die Tabletten schon seit Jahren." },
  { id:4, time:"10:33", name:"Müller, Hans",    topic:"Terminabsage",            duration:"0:52", result:"Termin storniert", status:"resolved", transcript:"Ich muss leider meinen Termin morgen früh absagen, ich bin krank geworden." },
  { id:5, time:"11:15", name:"Braun, Lena",     topic:"Notfall — starke Schmerzen",duration:"1:45",result:"Weitergeleitet", status:"escalated",transcript:"Ich habe seit heute Morgen sehr starke Schmerzen, es wird nicht besser." },
  { id:6, time:"12:08", name:"Petersen, Lars",  topic:"Kassenzettel Kopie",      duration:"0:38", result:"E-Mail zugesagt",  status:"resolved", transcript:"Guten Tag, könnten Sie mir eine Kopie der letzten Rechnung zuschicken?" },
];

const STATUS_C = { resolved:"#22c55e", pending:"#f59e0b", escalated:"#ef4444" };
const STATUS_L = { resolved:"✅ Gelöst", pending:"⏳ Rückruf nötig", escalated:"🚨 Eskaliert" };

function Sk({ w="100%",h=14,r=6 }) {
  return <div style={{ width:w,height:h,borderRadius:r,background:"linear-gradient(90deg,#1a2030 25%,#2a3040 50%,#1a2030 75%)",backgroundSize:"200% 100%",animation:"sh 1.5s infinite" }}/>;
}

export default function Dashboard() {
  const toast = useToast();
  const [loading,setLoading] = useState(true);
  const [calls,setCalls] = useState(CALLS_INIT);
  const [selected,setSelected] = useState(null);
  const [liveCall,setLiveCall] = useState(false);

  useEffect(()=>{ const t=setTimeout(()=>setLoading(false),800); return()=>clearTimeout(t); },[]);

  // Simulate incoming call
  useEffect(()=>{
    if(loading) return;
    const t = setTimeout(()=>{
      setLiveCall(true);
      toast("📞 Eingehender Anruf — AI übernimmt","warning");
      setTimeout(()=>{
        setLiveCall(false);
        setCalls(c=>[{ id:Date.now(),time:"13:41",name:"Neue Patientin",topic:"Erstanmeldung",duration:"2:15",result:"Termin gebucht",status:"resolved",transcript:"Hallo, ich würde mich gerne als neue Patientin anmelden und hätte gerne einen Ersttermin." },...c]);
        toast("✅ Anruf beendet — Termin gebucht","success");
      },8000);
    },5000);
    return()=>clearTimeout(t);
  },[loading]);

  const today_calls = calls.filter(c=>["08","09","10","11","12","13"].some(h=>c.time.startsWith(h)));
  const pending = calls.filter(c=>c.status==="pending").length;
  const escalated = calls.filter(c=>c.status==="escalated").length;

  if(loading) return (
    <div style={{ padding:24,maxWidth:1100,margin:"0 auto" }}>
      <style>{`@keyframes sh{0%{background-position:-200% 0}100%{background-position:200% 0}}`}</style>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:24 }}>
        {[1,2,3,4].map(i=><div key={i} style={{ background:"#0f1420",border:"1px solid #1a2030",borderRadius:16,padding:20 }}><Sk h={22} w={40}/><Sk h={28} w="60%"/><Sk h={12} w="50%"/></div>)}
      </div>
    </div>
  );

  return (
    <div style={{ padding:24,maxWidth:1100,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <style>{`@keyframes sh{0%{background-position:-200% 0}100%{background-position:200% 0}} @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}} @keyframes ring{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(10deg)}}`}</style>

      {/* LIVE CALL BANNER */}
      {liveCall && (
        <div style={{ background:"rgba(239,68,68,.12)",border:"2px solid rgba(239,68,68,.4)",borderRadius:14,padding:"14px 20px",marginBottom:20,display:"flex",alignItems:"center",gap:14,animation:"fadeIn .3s ease" }}>
          <span style={{ fontSize:28,animation:"ring .5s infinite" }}>📞</span>
          <div>
            <div style={{ fontWeight:800,fontSize:15,color:"#fca5a5" }}>Eingehender Anruf — AI übernimmt</div>
            <div style={{ fontSize:13,color:"#94a3b8" }}>SprachAgent nimmt gerade ab… Patient wird identifiziert</div>
          </div>
          <div style={{ marginLeft:"auto",display:"flex",gap:8 }}>
            <button onClick={()=>toast("Sie sind live zugeschaltet","warning")} style={{ background:"rgba(245,158,11,.15)",color:"#fbbf24",border:"1px solid rgba(245,158,11,.3)",borderRadius:9,padding:"8px 16px",cursor:"pointer",fontWeight:700,fontSize:13 }}>👂 Mithören</button>
            <button onClick={()=>{setLiveCall(false);toast("Anruf übernommen","success");}} style={{ background:"#22c55e",color:"#fff",border:"none",borderRadius:9,padding:"8px 16px",cursor:"pointer",fontWeight:700,fontSize:13 }}>📞 Übernehmen</button>
          </div>
        </div>
      )}

      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:22,fontWeight:900,margin:0 }}>📞 Anruf-Dashboard</h1>
          <p style={{ color:"#64748b",margin:"4px 0 0",fontSize:13 }}>Heute · Zahnarztpraxis Dr. Weber · Flensburg</p>
        </div>
        <div style={{ display:"flex",gap:10 }}>
          {pending>0 && <button onClick={()=>toast(`${pending} Rückrufe geplant`,"warning")} style={{ background:"rgba(245,158,11,.12)",color:"#fbbf24",border:"1px solid rgba(245,158,11,.2)",borderRadius:10,padding:"9px 16px",fontWeight:600,cursor:"pointer",fontSize:13 }}>⏳ {pending} Rückrufe</button>}
          <button onClick={()=>toast("Tagesbericht generiert","success")} style={{ background:"#f59e0b",color:"#000",border:"none",borderRadius:10,padding:"9px 18px",fontWeight:700,cursor:"pointer" }}>📊 Tagesbericht</button>
        </div>
      </div>

      {/* STATS */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14,marginBottom:24 }}>
        {[
          { label:"Anrufe heute",    value:today_calls.length.toString(), icon:"📞", color:"#fbbf24", sub:"vs 8 gestern" },
          { label:"Auto-beantwortet",value:`${Math.round((calls.filter(c=>c.status==="resolved").length/calls.length)*100)}%`, icon:"🤖", color:"#22c55e", sub:"keine Wartezeit" },
          { label:"Rückruf nötig",   value:pending.toString(), icon:"⏳", color:"#f59e0b", sub:"schnell reagieren" },
          { label:"Eskalationen",    value:escalated.toString(), icon:"🚨", color:"#ef4444", sub:"sofort handeln" },
        ].map((s,i)=>(
          <div key={s.label} style={{ background:"#0f1420",border:"1px solid #1a2030",borderRadius:16,padding:20,borderLeft:`3px solid ${s.color}`,animation:`fadeIn ${.3+i*.07}s ease`,transition:"transform .15s",cursor:"pointer" }}
            onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
            onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}
            onClick={()=>toast(`${s.label}: ${s.value}`)}>
            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:8 }}>
              <span style={{ fontSize:22 }}>{s.icon}</span>
              <span style={{ fontSize:10,color:s.color,background:s.color+"22",borderRadius:100,padding:"2px 8px",fontWeight:700 }}>{s.sub}</span>
            </div>
            <div style={{ fontSize:28,fontWeight:900,color:s.color }}>{s.value}</div>
            <div style={{ fontSize:12,color:"#64748b",marginTop:4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* CALLS LIST + TRANSCRIPT */}
      <div style={{ display:"grid",gridTemplateColumns:selected?"1fr 360px":"1fr",gap:18 }}>
        <div style={{ background:"#0f1420",border:"1px solid #1a2030",borderRadius:18,overflow:"hidden" }}>
          <div style={{ padding:"16px 20px",borderBottom:"1px solid #1a2030",fontWeight:800,fontSize:15 }}>Heutige Anrufe</div>
          {calls.map((c,i)=>(
            <div key={c.id} onClick={()=>setSelected(selected?.id===c.id?null:c)}
              style={{ display:"flex",alignItems:"center",gap:14,padding:"13px 20px",borderBottom:"1px solid rgba(255,255,255,.03)",cursor:"pointer",background:selected?.id===c.id?"rgba(245,158,11,.04)":"transparent",animation:`fadeIn ${.1+i*.04}s ease` }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(245,158,11,.03)"}
              onMouseLeave={e=>e.currentTarget.style.background=selected?.id===c.id?"rgba(245,158,11,.04)":"transparent"}>
              <div style={{ width:42,height:42,borderRadius:10,background:`${STATUS_C[c.status]}15`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                <span style={{ fontSize:10,fontWeight:800,color:STATUS_C[c.status] }}>{c.time}</span>
                <span style={{ fontSize:9,color:"#475569" }}>{c.duration}</span>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700,fontSize:14 }}>{c.name}</div>
                <div style={{ fontSize:12,color:"#64748b" }}>{c.topic}</div>
              </div>
              <div style={{ display:"flex",gap:8,alignItems:"center" }}>
                <span style={{ background:`${STATUS_C[c.status]}22`,color:STATUS_C[c.status],borderRadius:6,padding:"3px 10px",fontSize:11,fontWeight:700 }}>{STATUS_L[c.status]}</span>
                <span style={{ fontSize:12,color:"#475569" }}>{c.result}</span>
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div style={{ background:"#0f1420",border:"1px solid rgba(245,158,11,.2)",borderRadius:18,padding:22,animation:"fadeIn .2s ease" }}>
            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:16 }}>
              <div style={{ fontWeight:800,fontSize:14,color:"#fbbf24" }}>📋 Anruf-Details</div>
              <button onClick={()=>setSelected(null)} style={{ background:"none",border:"none",color:"#64748b",cursor:"pointer",fontSize:20 }}>×</button>
            </div>
            <div style={{ display:"flex",gap:10,alignItems:"center",marginBottom:16 }}>
              <div style={{ width:44,height:44,borderRadius:"50%",background:"rgba(245,158,11,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:700 }}>{selected.name[0]}</div>
              <div>
                <div style={{ fontWeight:900,fontSize:16 }}>{selected.name}</div>
                <div style={{ fontSize:12,color:"#64748b" }}>{selected.time} · {selected.duration} Min.</div>
              </div>
            </div>
            {[["🎯 Thema",selected.topic],["✅ Ergebnis",selected.result]].map(([l,v])=>(
              <div key={l} style={{ display:"flex",gap:10,marginBottom:10,padding:"8px 12px",background:"#1a2030",borderRadius:9 }}>
                <span style={{ fontSize:13,fontWeight:700,color:"#fbbf24",flexShrink:0 }}>{l}:</span>
                <span style={{ fontSize:13,color:"#94a3b8" }}>{v}</span>
              </div>
            ))}
            <div style={{ marginTop:14 }}>
              <div style={{ fontSize:11,color:"#f59e0b",fontWeight:700,marginBottom:8 }}>🤖 AI-TRANSKRIPT</div>
              <div style={{ background:"#1a2030",borderRadius:10,padding:"12px 14px",fontSize:12,color:"#94a3b8",lineHeight:1.7,fontStyle:"italic" }}>
                "{selected.transcript}"
              </div>
            </div>
            {selected.status==="pending" && (
              <button onClick={()=>{ setCalls(c=>c.map(x=>x.id===selected.id?{...x,status:"resolved"}:x)); setSelected(s=>({...s,status:"resolved"})); toast("Rückruf als erledigt markiert","success"); }} style={{ width:"100%",marginTop:14,background:"#22c55e",color:"#fff",border:"none",borderRadius:10,padding:"12px",fontWeight:700,cursor:"pointer",fontSize:14 }}>
                ✅ Als erledigt markieren
              </button>
            )}
            {selected.status==="escalated" && (
              <div style={{ marginTop:14,background:"rgba(239,68,68,.08)",border:"1px solid rgba(239,68,68,.2)",borderRadius:10,padding:12 }}>
                <div style={{ fontSize:12,color:"#fca5a5",fontWeight:700,marginBottom:6 }}>🚨 Sofortaktion erforderlich</div>
                <div style={{ fontSize:12,color:"#94a3b8" }}>Dieser Anruf wurde eskaliert. Bitte sofort zurückrufen.</div>
                <button onClick={()=>toast("Rückruf initiiert","success")} style={{ marginTop:10,width:"100%",background:"#ef4444",color:"#fff",border:"none",borderRadius:8,padding:"10px",fontWeight:700,cursor:"pointer",fontSize:13 }}>📞 Jetzt zurückrufen</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
