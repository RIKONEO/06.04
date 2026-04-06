import { useState } from "react";

const CLIENTS = [
  { id:1, name:"Müller Digital GmbH",    pm:"Sara K.", project:"Website Relaunch",  budget:18500, spent:14200, health:88, nps:9,  last_contact:1,  silent_days:1,  stage:"Active", status:"healthy",  deliverables:8, done:7,  feedback:"Sehr zufrieden mit dem neuen Design!", risk:"low" },
  { id:2, name:"NordTech Flensburg",     pm:"Tom R.",  project:"App Development",   budget:45000, spent:28000, health:51, nps:5,  last_contact:8,  silent_days:8,  stage:"Active", status:"warning",  deliverables:12,done:6,  feedback:"", risk:"high" },
  { id:3, name:"Café Central Brand",     pm:"Lisa M.", project:"Brand Identity",    budget:8900,  spent:7100,  health:74, nps:8,  last_contact:3,  silent_days:3,  stage:"Active", status:"ok",       deliverables:6, done:5,  feedback:"Toll! Nur das Logo braucht noch eine Runde.", risk:"medium" },
  { id:4, name:"Hotel Meierhof SEO",     pm:"Sara K.", project:"SEO & Content",     budget:24000, spent:9600,  health:91, nps:10, last_contact:0,  silent_days:0,  stage:"Active", status:"healthy",  deliverables:20,done:8,  feedback:"Phantastisch — organischer Traffic +40%!", risk:"low" },
  { id:5, name:"Autohaus Thomsen ADs",   pm:"Tom R.",  project:"Google Ads Mgmt",   budget:6000,  spent:5800,  health:32, nps:3,  last_contact:14, silent_days:14, stage:"At Risk", status:"critical", deliverables:4, done:4,  feedback:"", risk:"critical" },
  { id:6, name:"Praxis Larsen Social",   pm:"Lisa M.", project:"Social Media",      budget:9600,  spent:2400,  health:79, nps:8,  last_contact:2,  silent_days:2,  stage:"Active", status:"ok",       deliverables:16,done:4,  feedback:"Gute Posts, bitte mehr Reels!", risk:"low" },
];

const STATUS_C = {
  healthy:  { color:"#22C55E", bg:"rgba(34,197,94,.1)",   label:"✅ Healthy" },
  ok:       { color:"#60A5FA", bg:"rgba(96,165,250,.1)",  label:"👍 On Track" },
  warning:  { color:"#F59E0B", bg:"rgba(245,158,11,.12)", label:"⚠️ Needs Attention" },
  critical: { color:"#EF4444", bg:"rgba(239,68,68,.12)",  label:"🚨 At Risk" },
};

export default function ClientPulse() {
  const [sel, setSel] = useState(null);
  const [tab, setTab] = useState("overview");
  const [showNPS, setShowNPS] = useState(false);

  const critical = CLIENTS.filter(c=>c.status==="critical"||c.status==="warning").length;
  const totalBudget = CLIENTS.reduce((s,c)=>s+c.budget,0);
  const avgNPS = (CLIENTS.reduce((s,c)=>s+c.nps,0)/CLIENTS.length).toFixed(1);

  return (
    <div style={{ background:"#070911", color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} @keyframes fI{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} .fade{animation:fI .25s ease}`}</style>

      <header style={{ background:"#090B16", borderBottom:"1px solid #111827", padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"linear-gradient(135deg,#6366F1,#4F46E5)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>📡</div>
          <span style={{ fontWeight:900, fontSize:16 }}>ClientPulse</span>
          <span style={{ fontSize:11, color:"#6366F1", background:"rgba(99,102,241,.12)", borderRadius:4, padding:"2px 7px", fontWeight:700 }}>AGENCY</span>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          {critical>0&&<div style={{ background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.2)", borderRadius:8, padding:"6px 14px", fontSize:12, color:"#FCA5A5", fontWeight:700 }}>🚨 {critical} clients need attention</div>}
          <button onClick={()=>setShowNPS(true)} style={{ background:"linear-gradient(135deg,#6366F1,#4F46E5)", color:"#fff", border:"none", borderRadius:9, padding:"8px 18px", fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif", fontSize:13 }}>📊 Send NPS Survey</button>
        </div>
      </header>

      {showNPS && (
        <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,.7)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:24 }}>
          <div style={{ background:"#0C0E1C",border:"1px solid #1E293B",borderRadius:20,padding:32,maxWidth:440,width:"100%",textAlign:"center" }}>
            <div style={{ fontSize:40,marginBottom:14 }}>📊</div>
            <div style={{ fontWeight:900,fontSize:20,marginBottom:6 }}>Send NPS Survey</div>
            <div style={{ fontSize:13,color:"#64748B",marginBottom:20 }}>Select clients to survey this week</div>
            {CLIENTS.filter(c=>c.nps<8).map(c=>(
              <div key={c.id} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 14px",background:"#131525",borderRadius:9,marginBottom:8 }}>
                <span style={{ fontSize:13,fontWeight:600 }}>{c.name}</span>
                <span style={{ fontSize:12,color:"#64748B" }}>Last NPS: {c.nps}/10</span>
              </div>
            ))}
            <div style={{ display:"flex",gap:10,marginTop:20 }}>
              <button onClick={()=>setShowNPS(false)} style={{ flex:1,background:"#6366F1",color:"#fff",border:"none",borderRadius:9,padding:"12px",fontWeight:700,cursor:"pointer",fontFamily:"Inter,sans-serif" }}>Send to All</button>
              <button onClick={()=>setShowNPS(false)} style={{ flex:1,background:"transparent",color:"#64748B",border:"1px solid #1E293B",borderRadius:9,padding:"12px",cursor:"pointer",fontFamily:"Inter,sans-serif" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ background:"#090B16", borderBottom:"1px solid #111827", padding:"0 24px", display:"flex", gap:4 }}>
        {[["overview","📊 Overview"],["silent","🔇 Silent Clients"],["nps","⭐ NPS Scores"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{ background:"none",border:"none",color:tab===k?"#6366F1":"#64748B",fontWeight:tab===k?800:500,fontSize:14,cursor:"pointer",padding:"13px 16px",borderBottom:`2px solid ${tab===k?"#6366F1":"transparent"}`,fontFamily:"Inter,sans-serif" }}>{l}</button>
        ))}
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:12, marginBottom:22 }}>
          {[
            { label:"Active Clients", value:CLIENTS.length, icon:"👥", color:"#6366F1" },
            { label:"Avg NPS",        value:`${avgNPS}/10`, icon:"⭐", color:"#FBBF24" },
            { label:"Total Budget",   value:`€${(totalBudget/1000).toFixed(0)}k`, icon:"💰", color:"#22C55E" },
            { label:"Silent 7d+",     value:CLIENTS.filter(c=>c.silent_days>=7).length, icon:"🔇", color:"#EF4444" },
          ].map(k=>(
            <div key={k.label} style={{ background:"#0C0E1C", border:"1px solid #111827", borderRadius:12, padding:16, borderLeft:`3px solid ${k.color}` }}>
              <div style={{ fontSize:20, marginBottom:8 }}>{k.icon}</div>
              <div style={{ fontSize:22, fontWeight:900, color:k.color }}>{k.value}</div>
              <div style={{ fontSize:11, color:"#475569", marginTop:3 }}>{k.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:sel?"1fr 340px":"1fr", gap:18 }}>
          <div>
            {(tab==="overview"?CLIENTS:tab==="silent"?CLIENTS.filter(c=>c.silent_days>=5).sort((a,b)=>b.silent_days-a.silent_days):CLIENTS.sort((a,b)=>a.nps-b.nps)).map(c=>{
              const sc=STATUS_C[c.status];
              const pct=Math.round(c.done/c.deliverables*100);
              return (
                <div key={c.id} onClick={()=>setSel(sel?.id===c.id?null:c)}
                  style={{ background:"#0C0E1C", border:`1px solid ${sel?.id===c.id?"rgba(99,102,241,.35)":"#111827"}`, borderRadius:14, padding:"16px 20px", marginBottom:10, cursor:"pointer" }}
                  onMouseEnter={e=>e.currentTarget.style.borderColor="rgba(99,102,241,.25)"}
                  onMouseLeave={e=>e.currentTarget.style.borderColor=sel?.id===c.id?"rgba(99,102,241,.35)":"#111827"}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                    <div>
                      <div style={{ fontWeight:800, fontSize:15 }}>{c.name}</div>
                      <div style={{ fontSize:12, color:"#475569" }}>{c.project} · PM: {c.pm}</div>
                    </div>
                    <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                      {c.silent_days>=7&&<span style={{ background:"rgba(239,68,68,.1)", color:"#FCA5A5", borderRadius:6, padding:"3px 9px", fontSize:11, fontWeight:700 }}>🔇 {c.silent_days}d silent</span>}
                      <span style={{ background:sc.bg, color:sc.color, borderRadius:7, padding:"4px 12px", fontSize:12, fontWeight:700 }}>{sc.label}</span>
                    </div>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:10, marginBottom:10 }}>
                    {[["Budget",`€${(c.budget/1000).toFixed(0)}k`],["Spent",`${Math.round(c.spent/c.budget*100)}%`],["NPS",`${c.nps}/10`],["Tasks",`${c.done}/${c.deliverables}`]].map(([l,v])=>(
                      <div key={l} style={{ background:"#131525", borderRadius:8, padding:"8px 10px", textAlign:"center" }}>
                        <div style={{ fontSize:10, color:"#475569" }}>{l}</div>
                        <div style={{ fontSize:15, fontWeight:800 }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"#475569", marginBottom:4 }}>
                      <span>Project progress</span><span style={{ color:"#6366F1",fontWeight:700 }}>{pct}%</span>
                    </div>
                    <div style={{ height:5, background:"#1E293B", borderRadius:100, overflow:"hidden" }}>
                      <div style={{ width:`${pct}%`, height:"100%", background:`linear-gradient(90deg,#6366F1,#818CF8)`, borderRadius:100 }}/>
                    </div>
                  </div>
                  {c.feedback&&<div style={{ marginTop:10, fontSize:12, color:"#64748B", fontStyle:"italic" }}>💬 "{c.feedback}"</div>}
                </div>
              );
            })}
          </div>

          {sel && (
            <div className="fade" style={{ background:"#0C0E1C", border:"1px solid rgba(99,102,241,.25)", borderRadius:16, padding:22 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
                <div><div style={{ fontWeight:900,fontSize:16 }}>{sel.name}</div><div style={{ fontSize:12,color:"#475569" }}>{sel.project}</div></div>
                <button onClick={()=>setSel(null)} style={{ background:"none",border:"none",color:"#475569",cursor:"pointer",fontSize:22 }}>×</button>
              </div>
              <div style={{ background:"#070911", borderRadius:12, padding:16, marginBottom:14, textAlign:"center" }}>
                <div style={{ fontSize:11, color:"#475569", fontWeight:700 }}>CLIENT HEALTH</div>
                <div style={{ fontSize:48, fontWeight:900, color:sel.health>=80?"#22C55E":sel.health>=60?"#60A5FA":sel.health>=40?"#F59E0B":"#EF4444" }}>{sel.health}</div>
                <div style={{ height:6, background:"#1E293B", borderRadius:100, overflow:"hidden", marginTop:8 }}>
                  <div style={{ width:`${sel.health}%`, height:"100%", background:"#6366F1", borderRadius:100 }}/>
                </div>
              </div>
              {[["👤","PM",sel.pm],["💰","Budget","€"+sel.budget.toLocaleString()],["📊","Spent","€"+sel.spent.toLocaleString()+" ("+Math.round(sel.spent/sel.budget*100)+"%)"],["⭐","NPS",sel.nps+"/10"],["🔇","Last Contact",sel.last_contact===0?"Today":sel.last_contact+"d ago"],["✅","Tasks",sel.done+"/"+sel.deliverables+" done"]].map(([ic,l,v])=>(
                <div key={l} style={{ display:"flex",gap:10,padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,.04)",fontSize:13 }}>
                  <span>{ic}</span><span style={{ color:"#64748B",flex:1 }}>{l}</span><span style={{ fontWeight:700 }}>{v}</span>
                </div>
              ))}
              {sel.silent_days>=7&&(
                <div style={{ background:"rgba(239,68,68,.06)",border:"1px solid rgba(239,68,68,.2)",borderRadius:10,padding:"10px 12px",margin:"12px 0" }}>
                  <div style={{ fontSize:11,color:"#EF4444",fontWeight:700,marginBottom:3 }}>⚠️ SILENT ALERT</div>
                  <div style={{ fontSize:12,color:"#FCA5A5" }}>No contact for {sel.silent_days} days. Churn risk elevated!</div>
                </div>
              )}
              <div style={{ display:"flex",flexDirection:"column",gap:8,marginTop:14 }}>
                <button style={{ background:"linear-gradient(135deg,#6366F1,#4F46E5)",color:"#fff",border:"none",borderRadius:9,padding:"11px",fontWeight:700,cursor:"pointer",fontSize:13,fontFamily:"Inter,sans-serif" }}>📧 Send Check-in Email</button>
                <button style={{ background:"rgba(34,197,94,.08)",color:"#86EFAC",border:"1px solid rgba(34,197,94,.2)",borderRadius:9,padding:"11px",cursor:"pointer",fontSize:13,fontFamily:"Inter,sans-serif" }}>📊 Send NPS Survey</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
