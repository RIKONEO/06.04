import { useState, useEffect } from "react";
import { useToast } from "../App";

function Sk({ w="100%",h=14,r=6 }) {
  return <div style={{ width:w,height:h,borderRadius:r,background:"linear-gradient(90deg,#1a1f2e 25%,#2a2f3e 50%,#1a1f2e 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.5s infinite" }}/>;
}

const REVIEWS_INIT = [
  { id:1,name:"Thomas Weber",stars:5,text:"Wirklich top Service! Immer freundlich und kompetent.",ai:"Vielen Dank, Thomas! Solche Worte motivieren uns sehr. Wir freuen uns auf Ihren nächsten Besuch!",status:"answered",time:"vor 2h",source:"google" },
  { id:2,name:"Maria Schmidt",stars:2,text:"Wartezeit war viel zu lang und niemand hat sich entschuldigt.",ai:"Liebe Maria, es tut uns leid für die Unannehmlichkeiten. Das entspricht nicht unserem Standard. Bitte kontaktieren Sie uns direkt — wir möchten das wiedergutmachen.",status:"pending",time:"vor 5h",source:"google" },
  { id:3,name:"Klaus Müller",stars:4,text:"Gut, aber die Parksituation ist schwierig.",ai:"Vielen Dank, Klaus! Für das Parken empfehlen wir das Parkhaus 200m entfernt. Wir freuen uns auf Ihren nächsten Besuch!",status:"pending",time:"vor 1d",source:"google" },
  { id:4,name:"Anna Petersen",stars:5,text:"Seit Jahren mein Lieblingsort. Immer wieder gerne!",ai:"Liebe Anna, vielen herzlichen Dank — treue Kunden wie Sie sind unser größtes Geschenk! Bis bald 🙏",status:"sent",time:"vor 2d",source:"google" },
  { id:5,name:"Frank Braun",stars:1,text:"Absolut enttäuschend. Werde nie wieder kommen.",ai:"Sehr geehrter Herr Braun, wir nehmen Ihr Feedback sehr ernst. Bitte kontaktieren Sie uns unter info@betrieb.de — wir möchten verstehen was schiefgelaufen ist.",status:"pending",time:"vor 3d",source:"google" },
];

const STAR_C = { 5:"#22c55e",4:"#86efac",3:"#f59e0b",2:"#fb923c",1:"#ef4444" };

export default function Dashboard() {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState(REVIEWS_INIT);
  const [filter, setFilter] = useState("Alle");
  const [liveScore, setLiveScore] = useState(4.6);

  useEffect(()=>{ const t=setTimeout(()=>setLoading(false),900); return()=>clearTimeout(t); },[]);
  useEffect(()=>{
    if(loading) return;
    const t=setInterval(()=>setLiveScore(s=>Math.round((s+((Math.random()-.48)*.05))*10)/10),5000);
    return()=>clearInterval(t);
  },[loading]);

  const sendReply = (id) => {
    setReviews(r=>r.map(x=>x.id===id?{...x,status:"sent"}:x));
    toast("Antwort an Google gesendet ✓","success");
  };
  const sendSMS = () => toast("SMS-Kampagne gestartet — 47 Kunden werden kontaktiert","success");

  const filtered = reviews.filter(r=>{
    if(filter==="Offen") return r.status==="pending";
    if(filter==="Negativ") return r.stars<=2;
    if(filter==="Positiv") return r.stars>=4;
    return true;
  });

  const pending = reviews.filter(r=>r.status==="pending").length;
  const avgStars = (reviews.reduce((s,r)=>s+r.stars,0)/reviews.length).toFixed(1);

  if(loading) return (
    <div style={{ padding:24,maxWidth:1100,margin:"0 auto" }}>
      <style>{`@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}`}</style>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:24 }}>
        {[1,2,3,4].map(i=><div key={i} style={{ background:"#0f111a",border:"1px solid #1a1f2e",borderRadius:16,padding:20 }}><Sk h={22} w={40}/><Sk h={28} w="65%"/><Sk h={12} w="50%"/></div>)}
      </div>
    </div>
  );

  return (
    <div style={{ padding:24,maxWidth:1100,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <style>{`@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}} @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>

      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:22,fontWeight:900,margin:0 }}>Bewertungs-Dashboard ⭐</h1>
          <p style={{ color:"#64748b",margin:"4px 0 0",fontSize:13 }}>Montag, 6. April 2026 · Restaurant Zum Wikinger</p>
        </div>
        <div style={{ display:"flex",gap:10 }}>
          <button onClick={sendSMS} style={{ background:"rgba(99,102,241,.12)",color:"#818cf8",border:"1px solid rgba(99,102,241,.25)",borderRadius:10,padding:"9px 16px",fontWeight:600,cursor:"pointer",fontSize:13 }}>
            📱 SMS-Kampagne starten
          </button>
          <button onClick={()=>toast("Wochenbericht wird generiert…","info")} style={{ background:"#6366f1",color:"#fff",border:"none",borderRadius:10,padding:"9px 18px",fontWeight:700,cursor:"pointer",fontSize:13 }}>
            📊 Wochenbericht
          </button>
        </div>
      </div>

      {/* STATS */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14,marginBottom:24 }}>
        {[
          { label:"Google Note",value:`${liveScore}★`,icon:"⭐",color:"#f59e0b",sub:"Live-Update" },
          { label:"Bewertungen gesamt",value:"287",icon:"📝",color:"#22c55e",sub:"+28 dieser Monat" },
          { label:"Unbeantwortete",value:pending.toString(),icon:"🔔",color:"#ef4444",sub:"KI bereit" },
          { label:"Antwortquote",value:"94%",icon:"✅",color:"#818cf8",sub:"+67% vs. vorher" },
        ].map((s,i)=>(
          <div key={s.label} style={{ background:"#0f111a",border:"1px solid #1a1f2e",borderRadius:16,padding:20,borderLeft:`3px solid ${s.color}`,cursor:"pointer",animation:`fadeIn ${.3+i*.07}s ease`,transition:"transform .15s" }}
            onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
            onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}
            onClick={()=>toast(`${s.label}: ${s.value}`,"info")}>
            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:8 }}>
              <span style={{ fontSize:22 }}>{s.icon}</span>
              <span style={{ fontSize:10,color:s.color,background:s.color+"22",borderRadius:100,padding:"2px 8px",fontWeight:700 }}>{s.sub}</span>
            </div>
            <div style={{ fontSize:26,fontWeight:900,color:s.color }}>{s.value}</div>
            <div style={{ fontSize:12,color:"#64748b",marginTop:4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* FILTER */}
      <div style={{ display:"flex",gap:8,marginBottom:16,flexWrap:"wrap" }}>
        {["Alle","Offen","Positiv","Negativ"].map(f=>(
          <button key={f} onClick={()=>setFilter(f)} style={{ background:filter===f?"rgba(99,102,241,.15)":"rgba(255,255,255,.03)",color:filter===f?"#818cf8":"#64748b",border:filter===f?"1px solid rgba(99,102,241,.3)":"1px solid rgba(255,255,255,.06)",borderRadius:100,padding:"6px 16px",cursor:"pointer",fontWeight:600,fontSize:13 }}>
            {f}
          </button>
        ))}
        <div style={{ marginLeft:"auto",display:"flex",alignItems:"center",gap:8,background:"rgba(34,197,94,.06)",border:"1px solid rgba(34,197,94,.15)",borderRadius:10,padding:"6px 14px" }}>
          <div style={{ width:8,height:8,borderRadius:"50%",background:"#22c55e",animation:"pulse 2s infinite" }}/>
          <span style={{ fontSize:12,color:"#22c55e",fontWeight:600 }}>Google API · Verbunden</span>
        </div>
      </div>

      {/* REVIEWS */}
      <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
        {filtered.map((r,i)=>(
          <div key={r.id} style={{ background:"#0f111a",border:`1px solid ${r.stars<=2?"rgba(239,68,68,.2)":"#1a1f2e"}`,borderRadius:16,padding:20,animation:`fadeIn ${.1+i*.06}s ease` }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12 }}>
              <div style={{ display:"flex",gap:10,alignItems:"center" }}>
                <div style={{ width:38,height:38,borderRadius:"50%",background:`${STAR_C[r.stars]}22`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:700 }}>{r.name[0]}</div>
                <div>
                  <div style={{ fontWeight:700,fontSize:14 }}>{r.name}</div>
                  <div style={{ display:"flex",alignItems:"center",gap:6 }}>
                    <span style={{ color:STAR_C[r.stars],fontSize:13 }}>{"★".repeat(r.stars)}{"☆".repeat(5-r.stars)}</span>
                    <span style={{ fontSize:11,color:"#475569" }}>· {r.time} · {r.source}</span>
                  </div>
                </div>
              </div>
              <span style={{ background:r.status==="sent"?"rgba(34,197,94,.12)":r.status==="pending"?"rgba(245,158,11,.12)":"rgba(99,102,241,.12)",color:r.status==="sent"?"#22c55e":r.status==="pending"?"#f59e0b":"#818cf8",borderRadius:7,padding:"3px 10px",fontSize:11,fontWeight:700 }}>
                {r.status==="sent"?"✅ Beantwortet":r.status==="pending"?"⏳ Ausstehend":"📝 Entwurf"}
              </span>
            </div>
            <p style={{ fontSize:14,color:"#94a3b8",margin:"0 0 12px",fontStyle:"italic" }}>"{r.text}"</p>
            <div style={{ background:r.stars<=2?"rgba(239,68,68,.05)":"rgba(99,102,241,.04)",border:`1px solid ${r.stars<=2?"rgba(239,68,68,.12)":"rgba(99,102,241,.1)"}`,borderRadius:10,padding:"12px 14px" }}>
              <div style={{ fontSize:10,color:"#6366f1",fontWeight:700,marginBottom:6 }}>🤖 AI-ANTWORT</div>
              <p style={{ fontSize:13,color:"#94a3b8",margin:"0 0 10px",lineHeight:1.6 }}>{r.ai}</p>
              {r.status==="pending" && (
                <div style={{ display:"flex",gap:8 }}>
                  <button onClick={()=>sendReply(r.id)} style={{ background:"#6366f1",color:"#fff",border:"none",borderRadius:8,padding:"7px 16px",cursor:"pointer",fontWeight:700,fontSize:13 }}>✓ Senden</button>
                  <button onClick={()=>toast("Antwort-Editor geöffnet","info")} style={{ background:"transparent",color:"#64748b",border:"1px solid #2a2f3e",borderRadius:8,padding:"7px 14px",cursor:"pointer",fontSize:13 }}>✏️ Anpassen</button>
                  <button onClick={()=>toast("Neue AI-Antwort wird generiert…","info")} style={{ background:"transparent",color:"#818cf8",border:"1px solid rgba(99,102,241,.2)",borderRadius:8,padding:"7px 14px",cursor:"pointer",fontSize:13 }}>↺ Neu</button>
                </div>
              )}
              {r.status==="sent" && <div style={{ fontSize:12,color:"#22c55e" }}>✅ An Google gesendet</div>}
            </div>
          </div>
        ))}
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}`}</style>
    </div>
  );
}
