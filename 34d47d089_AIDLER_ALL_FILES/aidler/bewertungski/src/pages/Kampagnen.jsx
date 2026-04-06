import { useState } from "react";
import { useToast } from "../App";

const TEMPLATES = [
  { id:1,name:"Nach dem Besuch",trigger:"2h nach Kassenbon",text:"Vielen Dank für Ihren Besuch! Wie war Ihre Erfahrung bei uns? 30 Sek. Feedback: {LINK} 🙏",active:true,sends:847,conv:34 },
  { id:2,name:"Treue-Kunden",trigger:"Nach 5. Besuch",text:"Sie sind ein Stammgast! Wir würden uns sehr über eine Google-Bewertung freuen: {LINK} Als Dankeschön: 10% bei Ihrem nächsten Besuch 🎁",active:true,sends:203,conv:48 },
  { id:3,name:"Re-Engagement",trigger:"Kein Besuch 60 Tage",text:"Wir vermissen Sie! Kommen Sie vorbei und hinterlassen Sie uns Ihre Meinung: {LINK}",active:false,sends:89,conv:21 },
];

export default function Kampagnen() {
  const toast = useToast();
  const [templates,setTemplates] = useState(TEMPLATES);
  const [showNew,setShowNew] = useState(false);
  const [form,setForm] = useState({ name:"",trigger:"",text:"" });

  const toggle = (id) => {
    setTemplates(t=>t.map(x=>x.id===id?{...x,active:!x.active}:x));
    const tpl = templates.find(x=>x.id===id);
    toast(`Kampagne "${tpl.name}" ${tpl.active?"pausiert":"aktiviert"}`,"success");
  };

  const send_test = () => toast("Test-SMS an Ihre Nummer gesendet ✓","success");

  return (
    <div style={{ padding:24,maxWidth:1000,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:22,fontWeight:900,margin:0 }}>📱 SMS-Kampagnen</h1>
          <p style={{ color:"#64748b",margin:"4px 0 0",fontSize:13 }}>Automatische Bewertungsanfragen · DSGVO-konform</p>
        </div>
        <div style={{ display:"flex",gap:10 }}>
          <button onClick={send_test} style={{ background:"rgba(99,102,241,.12)",color:"#818cf8",border:"1px solid rgba(99,102,241,.2)",borderRadius:10,padding:"9px 16px",fontWeight:600,cursor:"pointer",fontSize:13 }}>
            📱 Test-SMS senden
          </button>
          <button onClick={()=>setShowNew(true)} style={{ background:"#6366f1",color:"#fff",border:"none",borderRadius:10,padding:"9px 18px",fontWeight:700,cursor:"pointer" }}>
            + Neue Kampagne
          </button>
        </div>
      </div>

      {/* STATS */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:24 }}>
        {[["1.139","SMS gesamt gesendet","#818cf8"],["34%","Ø Konversionsrate","#22c55e"],["€0,07","Kosten pro SMS (Sinch DE)","#f59e0b"]].map(([v,l,c])=>(
          <div key={v} style={{ background:"#0f111a",border:"1px solid #1a1f2e",borderRadius:14,padding:18,textAlign:"center" }}>
            <div style={{ fontSize:26,fontWeight:900,color:c }}>{v}</div>
            <div style={{ fontSize:12,color:"#64748b",marginTop:4 }}>{l}</div>
          </div>
        ))}
      </div>

      {showNew && (
        <div style={{ background:"#0f111a",border:"1px solid rgba(99,102,241,.3)",borderRadius:16,padding:24,marginBottom:18 }}>
          <div style={{ fontWeight:800,fontSize:14,color:"#818cf8",marginBottom:14 }}>Neue Kampagne</div>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14 }}>
            {[["Kampagnenname","name"],["Trigger (wann senden?)","trigger"]].map(([l,k])=>(
              <div key={k}>
                <label style={{ fontSize:11,color:"#64748b",fontWeight:700,display:"block",marginBottom:4 }}>{l.toUpperCase()}</label>
                <input value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} style={{ width:"100%",background:"#1a1f2e",border:"1px solid #2a2f3e",borderRadius:9,padding:"10px 12px",color:"#fff",fontSize:14,outline:"none",boxSizing:"border-box" }}/>
              </div>
            ))}
          </div>
          <div style={{ marginBottom:14 }}>
            <label style={{ fontSize:11,color:"#64748b",fontWeight:700,display:"block",marginBottom:4 }}>SMS-TEXT (nutzen Sie {"{LINK}"} für den Bewertungslink)</label>
            <textarea value={form.text} onChange={e=>setForm(f=>({...f,text:e.target.value}))} rows={3} style={{ width:"100%",background:"#1a1f2e",border:"1px solid #2a2f3e",borderRadius:9,padding:"10px 12px",color:"#fff",fontSize:13,outline:"none",resize:"none",boxSizing:"border-box",fontFamily:"Inter,sans-serif" }}/>
            <div style={{ fontSize:11,color:"#64748b",marginTop:4 }}>SMS-Länge: {form.text.length}/160 Zeichen</div>
          </div>
          <div style={{ display:"flex",gap:10 }}>
            <button onClick={()=>{
              if(!form.name){toast("Name erforderlich","error");return;}
              setTemplates(t=>[...t,{...form,id:Date.now(),active:true,sends:0,conv:0}]);
              setForm({name:"",trigger:"",text:""});
              setShowNew(false);
              toast(`Kampagne "${form.name}" erstellt ✓`,"success");
            }} style={{ background:"#6366f1",color:"#fff",border:"none",borderRadius:9,padding:"11px 24px",fontWeight:700,cursor:"pointer" }}>Speichern</button>
            <button onClick={()=>setShowNew(false)} style={{ background:"transparent",color:"#64748b",border:"1px solid #2a2f3e",borderRadius:9,padding:"11px 24px",cursor:"pointer" }}>Abbrechen</button>
          </div>
        </div>
      )}

      <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
        {templates.map(t=>(
          <div key={t.id} style={{ background:"#0f111a",border:`1px solid ${t.active?"rgba(99,102,241,.2)":"#1a1f2e"}`,borderRadius:16,padding:22 }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12 }}>
              <div>
                <div style={{ fontWeight:800,fontSize:15 }}>{t.name}</div>
                <div style={{ fontSize:12,color:"#64748b",marginTop:2 }}>⏱️ Trigger: {t.trigger}</div>
              </div>
              <div style={{ display:"flex",gap:10,alignItems:"center" }}>
                <div style={{ display:"flex",gap:16 }}>
                  <div style={{ textAlign:"center" }}><div style={{ fontSize:18,fontWeight:900,color:"#818cf8" }}>{t.sends}</div><div style={{ fontSize:10,color:"#475569" }}>SMS gesamt</div></div>
                  <div style={{ textAlign:"center" }}><div style={{ fontSize:18,fontWeight:900,color:"#22c55e" }}>{t.conv}%</div><div style={{ fontSize:10,color:"#475569" }}>Konversion</div></div>
                </div>
                <button onClick={()=>toggle(t.id)} style={{ background:t.active?"rgba(239,68,68,.12)":"rgba(34,197,94,.12)",color:t.active?"#ef4444":"#22c55e",border:`1px solid ${t.active?"rgba(239,68,68,.2)":"rgba(34,197,94,.2)"}`,borderRadius:9,padding:"7px 16px",cursor:"pointer",fontWeight:700,fontSize:13 }}>
                  {t.active?"⏸ Pausieren":"▶ Aktivieren"}
                </button>
              </div>
            </div>
            <div style={{ background:"rgba(99,102,241,.05)",border:"1px solid rgba(99,102,241,.1)",borderRadius:10,padding:"10px 14px" }}>
              <div style={{ fontSize:11,color:"#6366f1",fontWeight:700,marginBottom:5 }}>📱 SMS-TEXT</div>
              <div style={{ fontSize:13,color:"#94a3b8",lineHeight:1.5 }}>{t.text}</div>
            </div>
          </div>
        ))}
      </div>

      {/* DSGVO NOTE */}
      <div style={{ marginTop:20,background:"rgba(99,102,241,.05)",border:"1px solid rgba(99,102,241,.15)",borderRadius:12,padding:16,display:"flex",gap:12 }}>
        <span style={{ fontSize:22 }}>🛡️</span>
        <div>
          <div style={{ fontWeight:700,fontSize:13,color:"#818cf8" }}>DSGVO-konform</div>
          <div style={{ fontSize:12,color:"#64748b",lineHeight:1.5,marginTop:3 }}>Alle SMS enthalten Opt-out-Link. Abgemeldete Nummern werden automatisch gesperrt. Versand über Sinch DE (deutschen Provider). Einwilligungs-Nachweis exportierbar.</div>
        </div>
      </div>
    </div>
  );
}
