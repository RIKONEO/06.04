import { useState } from "react";
import { useToast } from "../App";
const TYPES=["Hochzeit","Business","Familienshooting","Editorial","Event","Portrait","Produkt"];
const INIT=[
  {id:1,client:"Weber",email:"weber@mail.de",type:"Hochzeit",date:"12.04.2026",time:"14:00",location:"Flensburg",deposit:500,total:2800,status:"Bestätigt",notes:"Braut möchte golden hour Shots"},
  {id:2,client:"Müller GmbH",email:"office@mueller.de",type:"Business",date:"15.04.2026",time:"09:00",location:"Kiel",deposit:0,total:650,status:"Anfrage",notes:"Teamfotos für Website"},
];
export default function Buchungen() {
  const toast = useToast();
  const [bookings,setBookings] = useState(INIT);
  const [sel,setSel] = useState(null);
  const [showForm,setShowForm] = useState(false);
  const [form,setForm] = useState({client:"",email:"",type:"Hochzeit",date:"",time:"",location:"",deposit:"",total:"",notes:""});

  const add = () => {
    if(!form.client){toast("Kundenname erforderlich","error");return;}
    setBookings(b=>[...b,{...form,id:Date.now(),status:"Anfrage",deposit:parseFloat(form.deposit||0),total:parseFloat(form.total||0)}]);
    setForm({client:"",email:"",type:"Hochzeit",date:"",time:"",location:"",deposit:"",total:"",notes:""});
    setShowForm(false); toast("Buchung erstellt ✓","success");
  };

  return (
    <div style={{ padding:24,maxWidth:1100,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20 }}>
        <h1 style={{ fontSize:22,fontWeight:900,margin:0 }}>📅 Buchungen</h1>
        <button onClick={()=>setShowForm(true)} style={{ background:"#ec4899",color:"#fff",border:"none",borderRadius:10,padding:"9px 18px",fontWeight:700,cursor:"pointer" }}>+ Neue Buchung</button>
      </div>
      {showForm&&(
        <div style={{ background:"#0d0a14",border:"1px solid rgba(236,72,153,.3)",borderRadius:16,padding:22,marginBottom:16 }}>
          <div style={{ fontWeight:800,fontSize:14,color:"#f472b6",marginBottom:14 }}>Neue Buchung</div>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:12 }}>
            {[["Kundenname","client"],["E-Mail","email"],["Datum","date"],["Uhrzeit","time"],["Location","location"],["Deposit €","deposit"],["Gesamtpreis €","total"]].map(([l,k])=>(
              <div key={k}>
                <label style={{ fontSize:11,color:"#64748b",fontWeight:700,display:"block",marginBottom:4 }}>{l}</label>
                <input value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} style={{ width:"100%",background:"#1e1530",border:"1px solid #2e2545",borderRadius:8,padding:"9px 12px",color:"#fff",fontSize:13,outline:"none",boxSizing:"border-box" }}/>
              </div>
            ))}
            <div>
              <label style={{ fontSize:11,color:"#64748b",fontWeight:700,display:"block",marginBottom:4 }}>TYP</label>
              <select value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))} style={{ width:"100%",background:"#1e1530",border:"1px solid #2e2545",borderRadius:8,padding:"9px 12px",color:"#fff",fontSize:13 }}>
                {TYPES.map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div style={{ marginBottom:12 }}>
            <label style={{ fontSize:11,color:"#64748b",fontWeight:700,display:"block",marginBottom:4 }}>NOTIZEN / KUNDENWÜNSCHE</label>
            <textarea value={form.notes} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} rows={2} style={{ width:"100%",background:"#1e1530",border:"1px solid #2e2545",borderRadius:8,padding:"9px 12px",color:"#fff",fontSize:13,resize:"none",outline:"none",boxSizing:"border-box",fontFamily:"Inter,sans-serif" }}/>
          </div>
          <div style={{ display:"flex",gap:10 }}>
            <button onClick={add} style={{ background:"#ec4899",color:"#fff",border:"none",borderRadius:9,padding:"10px 22px",fontWeight:700,cursor:"pointer" }}>Speichern</button>
            <button onClick={()=>setShowForm(false)} style={{ background:"transparent",color:"#64748b",border:"1px solid #2e2545",borderRadius:9,padding:"10px 22px",cursor:"pointer" }}>Abbrechen</button>
          </div>
        </div>
      )}
      <div style={{ display:"grid",gridTemplateColumns:sel?"1fr 320px":"1fr",gap:16 }}>
        <div style={{ background:"#0d0a14",border:"1px solid #1e1530",borderRadius:18,overflow:"hidden" }}>
          {bookings.map((b,i)=>(
            <div key={b.id} onClick={()=>setSel(sel?.id===b.id?null:b)}
              style={{ display:"flex",gap:14,alignItems:"center",padding:"14px 20px",borderBottom:"1px solid rgba(255,255,255,.03)",cursor:"pointer",background:sel?.id===b.id?"rgba(236,72,153,.04)":"transparent" }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(236,72,153,.03)"}
              onMouseLeave={e=>e.currentTarget.style.background=sel?.id===b.id?"rgba(236,72,153,.04)":"transparent"}>
              <div style={{ width:44,height:44,borderRadius:12,background:"rgba(236,72,153,.12)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0 }}>📸</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700,fontSize:14 }}>{b.client}</div>
                <div style={{ fontSize:12,color:"#64748b" }}>{b.type} · {b.date} {b.time} · {b.location}</div>
              </div>
              <div style={{ textAlign:"right",marginRight:12 }}>
                <div style={{ fontWeight:900,color:"#22c55e" }}>€{b.total.toLocaleString("de")}</div>
                <div style={{ fontSize:11,color:"#64748b" }}>Deposit: €{b.deposit}</div>
              </div>
              <span style={{ background:b.status==="Bestätigt"?"rgba(34,197,94,.12)":"rgba(245,158,11,.12)",color:b.status==="Bestätigt"?"#22c55e":"#f59e0b",borderRadius:7,padding:"3px 10px",fontSize:11,fontWeight:700 }}>{b.status}</span>
            </div>
          ))}
        </div>
        {sel&&(
          <div style={{ background:"#0d0a14",border:"1px solid rgba(236,72,153,.2)",borderRadius:18,padding:22 }}>
            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:16 }}>
              <div style={{ fontWeight:800,color:"#f472b6" }}>Buchungs-Details</div>
              <button onClick={()=>setSel(null)} style={{ background:"none",border:"none",color:"#64748b",cursor:"pointer",fontSize:20 }}>×</button>
            </div>
            <div style={{ fontSize:20,fontWeight:900,marginBottom:4 }}>{sel.client}</div>
            <div style={{ fontSize:13,color:"#f472b6",marginBottom:16 }}>{sel.type}</div>
            {[["📅",`${sel.date} um ${sel.time}`],["📍",sel.location],["📧",sel.email],["💰",`€${sel.total} (Deposit: €${sel.deposit})`]].map(([i,v])=>(
              <div key={i} style={{ display:"flex",gap:10,marginBottom:10,padding:"8px 12px",background:"#1e1530",borderRadius:9 }}>
                <span>{i}</span><span style={{ fontSize:13,color:"#94a3b8" }}>{v}</span>
              </div>
            ))}
            {sel.notes&&<div style={{ background:"rgba(236,72,153,.05)",border:"1px solid rgba(236,72,153,.15)",borderRadius:10,padding:"10px 12px",fontSize:13,color:"#94a3b8",marginBottom:16 }}>💬 {sel.notes}</div>}
            <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
              <button onClick={()=>toast("AI Shot-List generiert","success")} style={{ background:"linear-gradient(135deg,#ec4899,#db2777)",color:"#fff",border:"none",borderRadius:9,padding:"10px",fontWeight:700,cursor:"pointer",fontSize:13 }}>🤖 AI Shot-List generieren</button>
              <button onClick={()=>toast("Vertrag PDF erstellt","info")} style={{ background:"rgba(167,139,250,.12)",color:"#c4b5fd",border:"1px solid rgba(167,139,250,.2)",borderRadius:9,padding:"10px",cursor:"pointer",fontSize:13,fontWeight:600 }}>📄 Vertrag erstellen</button>
              <button onClick={()=>toast("Rechnung erstellt","success")} style={{ background:"rgba(34,197,94,.1)",color:"#22c55e",border:"1px solid rgba(34,197,94,.2)",borderRadius:9,padding:"10px",cursor:"pointer",fontSize:13,fontWeight:600 }}>🧾 Rechnung erstellen</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
