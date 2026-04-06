import { useState } from "react";

const LEADS = [
  { id:1,  name:"Familie Koch",      property:"3-Zi. Wohnung, 85m², Mitte",     budget:"€380k", stage:"Besichtigung",  temp:94, last_contact:"Today",    touches:12, days_in_pipe:8,  open_rate:100, response_time:"<1h",  notes:"Sehr interessiert, zweite Besichtigung angefragt", next_action:"Send floor plan + financing calc" },
  { id:2,  name:"Herr Dr. Meier",    property:"Villa, 220m², Nordstadt",         budget:"€890k", stage:"Angebot",       temp:88, last_contact:"Yesterday", touches:9,  days_in_pipe:14, open_rate:90,  response_time:"2h",   notes:"Bereit für Angebot, Rechtswalt involviert", next_action:"Prepare formal offer draft" },
  { id:3,  name:"Müller GbR",        property:"Bürofläche 300m², City",          budget:"€1.2M", stage:"Verhandlung",   temp:71, last_contact:"2d ago",    touches:7,  days_in_pipe:22, open_rate:75,  response_time:"1d",   notes:"Verhandeln hart am Preis, 3% Rabatt gefordert", next_action:"Counter-offer with staging photos" },
  { id:4,  name:"Frau Andersen",     property:"2-Zi. ETW, 62m², Weststadt",      budget:"€220k", stage:"Kontakt",       temp:52, last_contact:"4d ago",    touches:3,  days_in_pipe:6,  open_rate:50,  response_time:"1d",   notes:"Initial inquiry, unclear timeline", next_action:"Send market report + call" },
  { id:5,  name:"Familie Weber",     property:"Einfamilienhaus, 140m², Weiche",  budget:"€450k", stage:"Besichtigung",  temp:43, last_contact:"6d ago",    touches:4,  days_in_pipe:18, open_rate:40,  response_time:"3d",   notes:"Sah sich 4 andere Objekte an, still deciding", next_action:"Urgency touch — similar property sold" },
  { id:6,  name:"Lars Thomsen",      property:"Penthouse, 95m², Hafen",          budget:"€520k", stage:"Kontakt",       temp:28, last_contact:"10d ago",   touches:2,  days_in_pipe:12, open_rate:30,  response_time:"ignore",notes:"Opened emails but no reply for 10 days", next_action:"Try different channel — WhatsApp" },
  { id:7,  name:"Sven & Lisa Rask",  property:"DHH, 160m², Runde",               budget:"€390k", stage:"Verloren",      temp:8,  last_contact:"21d ago",   touches:6,  days_in_pipe:35, open_rate:10,  response_time:"never", notes:"Went with competitor", next_action:"Re-engage in 90 days" },
];

const TEMP_CONFIG = (t) => {
  if(t>=80) return { color:"#EF4444", bg:"rgba(239,68,68,.12)", label:"🔥 HOT", glow:"0 0 16px rgba(239,68,68,.3)" };
  if(t>=60) return { color:"#F97316", bg:"rgba(249,115,22,.12)", label:"🟠 WARM", glow:"none" };
  if(t>=35) return { color:"#F59E0B", bg:"rgba(245,158,11,.12)", label:"🟡 COOL", glow:"none" };
  return { color:"#64748B", bg:"rgba(100,116,139,.1)", label:"🧊 COLD", glow:"none" };
};

function TempGauge({temp}) {
  const c = TEMP_CONFIG(temp);
  return (
    <div style={{ position:"relative", width:64, height:64 }}>
      <svg width={64} height={64} viewBox="0 0 64 64">
        <circle cx={32} cy={32} r={26} fill="none" stroke="#1E293B" strokeWidth={6}/>
        <circle cx={32} cy={32} r={26} fill="none" stroke={c.color} strokeWidth={6}
          strokeDasharray={`${(temp/100)*163.4} 163.4`} strokeLinecap="round"
          transform="rotate(-90 32 32)" style={{ transition:"stroke-dasharray .6s" }}/>
      </svg>
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:14, color:c.color }}>{temp}</div>
    </div>
  );
}

export default function LeadTemp() {
  const [sel, setSel] = useState(null);
  const [filter, setFilter] = useState("all");
  const [view, setView] = useState("grid");

  const filtered = LEADS.filter(l => {
    if(filter==="hot") return l.temp>=80;
    if(filter==="warm") return l.temp>=60&&l.temp<80;
    if(filter==="cool") return l.temp>=35&&l.temp<60;
    if(filter==="cold") return l.temp<35;
    return true;
  }).sort((a,b)=>b.temp-a.temp);

  const hot = LEADS.filter(l=>l.temp>=80).length;
  const warmMRR = LEADS.filter(l=>l.temp>=60).reduce((s,l)=>s+parseInt(l.budget.replace(/[^0-9]/g,"")),0);

  return (
    <div style={{ background:"#09070E", color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} @keyframes fI{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} .fade{animation:fI .25s ease} .lcard:hover{border-color:rgba(239,68,68,.3)!important;} .lcard{transition:border-color .15s}`}</style>

      <header style={{ background:"#0C0A12", borderBottom:"1px solid #180E30", padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"linear-gradient(135deg,#EF4444,#F97316)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>🌡️</div>
          <span style={{ fontWeight:900, fontSize:16 }}>LeadTemp</span>
          <span style={{ fontSize:11, color:"#F97316", background:"rgba(249,115,22,.1)", borderRadius:4, padding:"2px 7px", fontWeight:700 }}>REALESTATE</span>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <div style={{ background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.2)", borderRadius:8, padding:"6px 14px", fontSize:12, color:"#FCA5A5", fontWeight:700 }}>
            🔥 {hot} hot leads — act now
          </div>
        </div>
      </header>

      <div style={{ background:"#0C0A12", borderBottom:"1px solid #180E30", padding:"14px 24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:12, maxWidth:900 }}>
          {[
            { label:"Hot Leads (80+)",  value:LEADS.filter(l=>l.temp>=80).length, color:"#EF4444" },
            { label:"Warm Leads (60+)", value:LEADS.filter(l=>l.temp>=60&&l.temp<80).length, color:"#F97316" },
            { label:"Pipeline Value",   value:"€3.6M", color:"#22C55E" },
            { label:"Avg Temp",         value:Math.round(LEADS.reduce((s,l)=>s+l.temp,0)/LEADS.length), color:"#F59E0B" },
          ].map(k=>(
            <div key={k.label} style={{ background:"#13101E", border:"1px solid #180E30", borderRadius:10, padding:"12px 14px" }}>
              <div style={{ fontSize:20, fontWeight:900, color:k.color }}>{k.value}</div>
              <div style={{ fontSize:11, color:"#475569", marginTop:2 }}>{k.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"22px 24px" }}>
        {/* FILTERS */}
        <div style={{ display:"flex", gap:8, marginBottom:18, flexWrap:"wrap" }}>
          {[["all","All Leads"],["hot","🔥 Hot"],["warm","🟠 Warm"],["cool","🟡 Cool"],["cold","🧊 Cold"]].map(([v,l])=>(
            <button key={v} onClick={()=>setFilter(v)}
              style={{ background:filter===v?"rgba(239,68,68,.1)":"transparent", color:filter===v?"#FCA5A5":"#64748B", border:`1px solid ${filter===v?"rgba(239,68,68,.3)":"#1E293B"}`, borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"Inter,sans-serif" }}>{l}</button>
          ))}
          <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
            <button onClick={()=>setView("grid")} style={{ background:view==="grid"?"rgba(139,92,246,.1)":"transparent", color:view==="grid"?"#A78BFA":"#64748B", border:`1px solid ${view==="grid"?"rgba(139,92,246,.2)":"#1E293B"}`, borderRadius:8, padding:"7px 12px", cursor:"pointer", fontFamily:"Inter,sans-serif" }}>⊞</button>
            <button onClick={()=>setView("list")} style={{ background:view==="list"?"rgba(139,92,246,.1)":"transparent", color:view==="list"?"#A78BFA":"#64748B", border:`1px solid ${view==="list"?"rgba(139,92,246,.2)":"#1E293B"}`, borderRadius:8, padding:"7px 12px", cursor:"pointer", fontFamily:"Inter,sans-serif" }}>≡</button>
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:sel?"1fr 340px":"1fr", gap:18 }}>
          {view==="grid" ? (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:14 }}>
              {filtered.map(l=>{
                const tc = TEMP_CONFIG(l.temp);
                return (
                  <div key={l.id} className="lcard" onClick={()=>setSel(sel?.id===l.id?null:l)}
                    style={{ background:"#0F0C1A", border:`1px solid ${sel?.id===l.id?"rgba(239,68,68,.35)":"#1A1230"}`, borderRadius:14, padding:18, cursor:"pointer", boxShadow:sel?.id===l.id?tc.glow:"none" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
                      <div>
                        <div style={{ fontWeight:800, fontSize:14 }}>{l.name}</div>
                        <div style={{ fontSize:11, color:"#475569", marginTop:2 }}>{l.stage}</div>
                      </div>
                      <TempGauge temp={l.temp}/>
                    </div>
                    <div style={{ fontSize:12, color:"#94A3B8", marginBottom:10, lineHeight:1.5 }}>{l.property}</div>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <span style={{ fontWeight:900, fontSize:15, color:"#22C55E" }}>{l.budget}</span>
                      <span style={{ background:tc.bg, color:tc.color, borderRadius:6, padding:"3px 9px", fontSize:11, fontWeight:700 }}>{tc.label}</span>
                    </div>
                    <div style={{ marginTop:10, fontSize:11, color:"#64748B" }}>Last contact: {l.last_contact} · {l.touches} touches</div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{ background:"#0F0C1A", border:"1px solid #1A1230", borderRadius:16, overflow:"hidden" }}>
              {filtered.map(l=>{
                const tc=TEMP_CONFIG(l.temp);
                return (
                  <div key={l.id} onClick={()=>setSel(sel?.id===l.id?null:l)}
                    style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr", padding:"12px 18px", borderBottom:"1px solid rgba(255,255,255,.04)", cursor:"pointer", alignItems:"center" }}
                    onMouseEnter={e=>e.currentTarget.style.background="rgba(239,68,68,.02)"}
                    onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                    <div><div style={{ fontWeight:700,fontSize:13 }}>{l.name}</div><div style={{ fontSize:11,color:"#475569" }}>{l.property.substring(0,40)}...</div></div>
                    <div style={{ fontWeight:900,color:"#22C55E",fontSize:13 }}>{l.budget}</div>
                    <div><span style={{ background:tc.bg,color:tc.color,borderRadius:6,padding:"3px 8px",fontSize:11,fontWeight:700 }}>{tc.label}</span></div>
                    <div style={{ fontSize:12,color:"#64748B" }}>{l.last_contact}</div>
                    <div style={{ fontWeight:800,fontSize:16,color:tc.color }}>{l.temp}</div>
                  </div>
                );
              })}
            </div>
          )}

          {sel && (
            <div className="fade" style={{ background:"#0F0C1A", border:"1px solid rgba(239,68,68,.2)", borderRadius:16, padding:22 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
                <div>
                  <div style={{ fontWeight:900, fontSize:17 }}>{sel.name}</div>
                  <div style={{ fontSize:12, color:"#475569" }}>{sel.stage}</div>
                </div>
                <button onClick={()=>setSel(null)} style={{ background:"none",border:"none",color:"#475569",cursor:"pointer",fontSize:22 }}>×</button>
              </div>
              <div style={{ display:"flex", justifyContent:"center", marginBottom:16 }}>
                <TempGauge temp={sel.temp}/>
              </div>
              <div style={{ background:"rgba(239,68,68,.05)", border:"1px solid rgba(239,68,68,.15)", borderRadius:10, padding:"10px 14px", marginBottom:14, textAlign:"center" }}>
                <div style={{ fontSize:11, color:"#EF4444", fontWeight:700, marginBottom:3 }}>TEMPERATURE</div>
                <div style={{ fontSize:16, fontWeight:800 }}>{TEMP_CONFIG(sel.temp).label}</div>
              </div>
              {[["💰","Budget",sel.budget],["🏠","Property",sel.property],["📞","Last Contact",sel.last_contact],["🔁","Touches",sel.touches+"x"],["📖","Open Rate",sel.open_rate+"%"],["⚡","Response",sel.response_time]].map(([ic,l,v])=>(
                <div key={l} style={{ display:"flex", gap:10, padding:"8px 0", borderBottom:"1px solid rgba(255,255,255,.04)", fontSize:13 }}>
                  <span>{ic}</span><span style={{ color:"#64748B",flex:1 }}>{l}</span><span style={{ fontWeight:700 }}>{v}</span>
                </div>
              ))}
              <div style={{ background:"rgba(245,158,11,.05)", border:"1px solid rgba(245,158,11,.15)", borderRadius:10, padding:"10px 12px", margin:"14px 0" }}>
                <div style={{ fontSize:10, color:"#F59E0B", fontWeight:700, marginBottom:3 }}>NOTES</div>
                <div style={{ fontSize:12, color:"#94A3B8" }}>{sel.notes}</div>
              </div>
              <div style={{ background:"rgba(34,197,94,.05)", border:"1px solid rgba(34,197,94,.15)", borderRadius:10, padding:"10px 12px", marginBottom:14 }}>
                <div style={{ fontSize:10, color:"#22C55E", fontWeight:700, marginBottom:3 }}>NEXT ACTION</div>
                <div style={{ fontSize:13, color:"#86EFAC", fontWeight:600 }}>→ {sel.next_action}</div>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <button style={{ flex:1, background:"linear-gradient(135deg,#EF4444,#DC2626)", color:"#fff", border:"none", borderRadius:9, padding:"10px", fontWeight:700, cursor:"pointer", fontSize:13, fontFamily:"Inter,sans-serif" }}>📞 Call Now</button>
                <button style={{ flex:1, background:"rgba(255,255,255,.04)", color:"#94A3B8", border:"1px solid #1E293B", borderRadius:9, padding:"10px", cursor:"pointer", fontSize:13, fontFamily:"Inter,sans-serif" }}>📧 Email</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
