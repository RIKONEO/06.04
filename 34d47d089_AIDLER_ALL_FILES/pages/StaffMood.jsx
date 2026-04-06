import { useState } from "react";

const WEEKLY_DATA = [
  { week:"KW 10", avg:6.2, responses:12, highlights:["Remote work appreciated","Sprint pressure noted"] },
  { week:"KW 11", avg:5.8, responses:11, highlights:["Budget cuts causing anxiety","Team dinner positive"] },
  { week:"KW 12", avg:7.1, responses:13, highlights:["New hire onboarded well","Process improvements praised"] },
  { week:"KW 13", avg:6.9, responses:12, highlights:["Tech issues resolved","Positive about Q2 goals"] },
  { week:"KW 14", avg:5.4, responses:10, highlights:["Overtime concerns","Unclear on roadmap direction"] },
  { week:"KW 15", avg:6.7, responses:13, highlights:["Appreciated 1-on-1s","Still worried about workload"] },
];

const CURRENT_PULSE = [
  { q:"How are you feeling this week overall?", avg:6.7, dist:[1,1,2,1,3,4,8,7,3,2], type:"scale" },
  { q:"How manageable is your workload?", avg:5.2, dist:[2,3,3,2,4,5,6,4,2,1], type:"scale" },
  { q:"Do you feel recognized for your work?", avg:7.1, dist:[0,1,1,0,2,3,7,9,5,4], type:"scale" },
  { q:"How clear are your goals for this week?", avg:7.8, dist:[0,0,1,0,1,2,4,8,9,7], type:"scale" },
];

const OPEN_RESPONSES = [
  { week:"KW 15", text:"The new async meeting policy is a game changer. Way less interruptions.", sentiment:"positive" },
  { week:"KW 15", text:"Still feeling the pressure from last sprint. Would love a buffer week.", sentiment:"neutral" },
  { week:"KW 15", text:"Communication between teams has gotten much better since the standup format changed.", sentiment:"positive" },
  { week:"KW 15", text:"Unclear who owns the client X deliverable — causing confusion.", sentiment:"negative" },
  { week:"KW 15", text:"Grateful for the flexibility around school pickups this week. Really helped.", sentiment:"positive" },
];

const SENT_C = { positive:"#22C55E", neutral:"#F59E0B", negative:"#EF4444" };

export default function StaffMood() {
  const [tab, setTab] = useState("pulse");
  const [showCheckin, setShowCheckin] = useState(false);
  const [checkin, setCheckin] = useState({ overall:0, workload:0, recognition:0, goals:0, comment:"" });
  const [submitted, setSubmitted] = useState(false);

  const latest = WEEKLY_DATA[WEEKLY_DATA.length-1];
  const trend = latest.avg - WEEKLY_DATA[WEEKLY_DATA.length-2].avg;
  const maxBar = Math.max(...WEEKLY_DATA.map(w=>w.avg));

  const MoodDot = ({score}) => {
    const c = score<5?"#EF4444":score<6.5?"#F59E0B":score<8?"#22C55E":"#10B981";
    return <div style={{ width:10, height:10, borderRadius:"50%", background:c, display:"inline-block", marginRight:6 }}/>;
  };

  return (
    <div style={{ background:"#08060F", color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} @keyframes fI{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} .fade{animation:fI .25s ease}`}</style>

      <header style={{ background:"#0C0A14", borderBottom:"1px solid #1A1535", padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"linear-gradient(135deg,#8B5CF6,#7C3AED)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>💜</div>
          <span style={{ fontWeight:900, fontSize:16 }}>StaffMood</span>
          <span style={{ fontSize:11, color:"#8B5CF6", background:"rgba(139,92,246,.12)", borderRadius:4, padding:"2px 7px", fontWeight:700 }}>ANONYMOUS</span>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <div style={{ background:trend>=0?"rgba(34,197,94,.08)":"rgba(239,68,68,.08)", border:`1px solid ${trend>=0?"rgba(34,197,94,.2)":"rgba(239,68,68,.2)"}`, borderRadius:8, padding:"6px 14px", fontSize:12, color:trend>=0?"#86EFAC":"#FCA5A5", fontWeight:700 }}>
            {trend>=0?"📈":"📉"} Team mood: {latest.avg}/10 ({trend>=0?"+":""}{trend.toFixed(1)} vs last week)
          </div>
          <button onClick={()=>setShowCheckin(true)} style={{ background:"linear-gradient(135deg,#8B5CF6,#7C3AED)", color:"#fff", border:"none", borderRadius:9, padding:"8px 18px", fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif", fontSize:13 }}>
            📝 Weekly Check-in
          </button>
        </div>
      </header>

      {showCheckin && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.7)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
          <div style={{ background:"#0C0A14", border:"1px solid #2D1F5E", borderRadius:20, padding:32, maxWidth:520, width:"100%" }}>
            {!submitted ? (
              <>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:20 }}>
                  <div>
                    <div style={{ fontWeight:900, fontSize:18 }}>Weekly Check-in 💜</div>
                    <div style={{ fontSize:12, color:"#64748B", marginTop:3 }}>100% anonymous · KW 15</div>
                  </div>
                  <button onClick={()=>setShowCheckin(false)} style={{ background:"none", border:"none", color:"#475569", cursor:"pointer", fontSize:22 }}>×</button>
                </div>
                {[["overall","How are you feeling this week? (1–10)"],["workload","How manageable is your workload? (1–10)"],["recognition","Do you feel recognized for your work? (1–10)"],["goals","How clear are your goals? (1–10)"]].map(([k,q])=>(
                  <div key={k} style={{ marginBottom:18 }}>
                    <div style={{ fontSize:13, fontWeight:600, marginBottom:8, color:"#CBD5E1" }}>{q}</div>
                    <div style={{ display:"flex", gap:6 }}>
                      {[1,2,3,4,5,6,7,8,9,10].map(n=>(
                        <button key={n} onClick={()=>setCheckin(c=>({...c,[k]:n}))}
                          style={{ width:36, height:36, borderRadius:8, background:checkin[k]===n?"#8B5CF6":"#1A1535", border:`1px solid ${checkin[k]===n?"#8B5CF6":"#2D1F5E"}`, color:checkin[k]===n?"#fff":"#64748B", fontWeight:700, cursor:"pointer", fontSize:13, fontFamily:"Inter,sans-serif" }}>{n}</button>
                      ))}
                    </div>
                  </div>
                ))}
                <div style={{ marginBottom:20 }}>
                  <div style={{ fontSize:13, fontWeight:600, marginBottom:8, color:"#CBD5E1" }}>Anything you want to share? (optional)</div>
                  <textarea value={checkin.comment} onChange={e=>setCheckin(c=>({...c,comment:e.target.value}))} rows={3} placeholder="What's on your mind this week? Your response is anonymous."
                    style={{ width:"100%", background:"#1A1535", border:"1px solid #2D1F5E", borderRadius:9, padding:"10px 12px", color:"#fff", fontSize:13, resize:"none", outline:"none", fontFamily:"Inter,sans-serif" }}/>
                </div>
                <button onClick={()=>setSubmitted(true)} style={{ width:"100%", background:"linear-gradient(135deg,#8B5CF6,#7C3AED)", color:"#fff", border:"none", borderRadius:10, padding:"14px", fontWeight:800, cursor:"pointer", fontSize:15, fontFamily:"Inter,sans-serif" }}>
                  ✓ Submit anonymously
                </button>
              </>
            ) : (
              <div style={{ textAlign:"center", padding:"20px 0" }}>
                <div style={{ fontSize:48, marginBottom:16 }}>💜</div>
                <div style={{ fontWeight:900, fontSize:22, marginBottom:8 }}>Thank you!</div>
                <div style={{ fontSize:14, color:"#94A3B8", marginBottom:20 }}>Your response has been recorded anonymously. Your manager sees only aggregated data.</div>
                <button onClick={()=>{setShowCheckin(false);setSubmitted(false);}} style={{ background:"#8B5CF6", color:"#fff", border:"none", borderRadius:9, padding:"11px 24px", fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>Close</button>
              </div>
            )}
          </div>
        </div>
      )}

      <div style={{ background:"#0C0A14", borderBottom:"1px solid #1A1535", padding:"0 24px", display:"flex", gap:4 }}>
        {[["pulse","📊 Team Pulse"],["trends","📈 Trends"],["feedback","💬 Feedback"],["actions","✅ Actions"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{ background:"none",border:"none",color:tab===k?"#8B5CF6":"#64748B",fontWeight:tab===k?800:500,fontSize:14,cursor:"pointer",padding:"13px 16px",borderBottom:`2px solid ${tab===k?"#8B5CF6":"transparent"}`,fontFamily:"Inter,sans-serif" }}>{l}</button>
        ))}
      </div>

      <div style={{ maxWidth:1000, margin:"0 auto", padding:"24px" }}>

        {tab==="pulse" && (
          <div className="fade">
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:12, marginBottom:22 }}>
              {[
                { label:"Overall Mood",    value:`${latest.avg}/10`,  icon:"❤️",  color:"#8B5CF6" },
                { label:"Response Rate",   value:`${Math.round(latest.responses/14*100)}%`, icon:"📊", color:"#22C55E" },
                { label:"Workload Score",  value:`${CURRENT_PULSE[1].avg}/10`, icon:"⚡", color:CURRENT_PULSE[1].avg<6?"#EF4444":"#F59E0B" },
                { label:"Recognition",     value:`${CURRENT_PULSE[2].avg}/10`, icon:"🏆", color:"#FBBF24" },
              ].map(k=>(
                <div key={k.label} style={{ background:"#0F0C1C", border:"1px solid #1A1535", borderRadius:12, padding:16, borderLeft:`3px solid ${k.color}` }}>
                  <div style={{ fontSize:20, marginBottom:8 }}>{k.icon}</div>
                  <div style={{ fontSize:24, fontWeight:900, color:k.color }}>{k.value}</div>
                  <div style={{ fontSize:11, color:"#475569", marginTop:3 }}>{k.label}</div>
                </div>
              ))}
            </div>
            {CURRENT_PULSE.map((q,i)=>(
              <div key={i} style={{ background:"#0F0C1C", border:"1px solid #1A1535", borderRadius:14, padding:20, marginBottom:12 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                  <div style={{ fontWeight:700, fontSize:14 }}>{q.q}</div>
                  <div style={{ fontWeight:900, fontSize:18, color:q.avg<6?"#EF4444":q.avg<7.5?"#F59E0B":"#22C55E" }}>{q.avg}</div>
                </div>
                <div style={{ display:"flex", gap:4, alignItems:"flex-end", height:40 }}>
                  {q.dist.map((v,j)=>{
                    const mx = Math.max(...q.dist);
                    return <div key={j} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                      <div style={{ width:"100%", background:j+1<=3?"rgba(239,68,68,.4)":j+1<=5?"rgba(245,158,11,.4)":j+1<=7?"rgba(34,197,94,.4)":"rgba(34,197,94,.6)", borderRadius:"3px 3px 0 0", height:`${(v/mx)*32}px`, minHeight:v>0?3:0 }}/>
                      <div style={{ fontSize:8, color:"#475569" }}>{j+1}</div>
                    </div>;
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab==="trends" && (
          <div className="fade">
            <div style={{ background:"#0F0C1C", border:"1px solid #1A1535", borderRadius:16, padding:22, marginBottom:18 }}>
              <div style={{ fontWeight:800, fontSize:14, marginBottom:18 }}>Team Mood Trend — Last 6 Weeks</div>
              <div style={{ display:"flex", alignItems:"flex-end", gap:12, height:120 }}>
                {WEEKLY_DATA.map(w=>(
                  <div key={w.week} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
                    <div style={{ fontSize:11, fontWeight:800, color:w.avg<6?"#EF4444":w.avg<7?"#F59E0B":"#8B5CF6" }}>{w.avg}</div>
                    <div style={{ width:"100%", background:`linear-gradient(180deg,#8B5CF6,#7C3AED)`, borderRadius:"6px 6px 0 0", height:`${(w.avg/10)*100}px`, opacity: w.week===latest.week?1:.6 }}/>
                    <div style={{ fontSize:10, color:"#475569" }}>{w.week}</div>
                    <div style={{ fontSize:9, color:"#475569" }}>{w.responses} resp.</div>
                  </div>
                ))}
              </div>
            </div>
            {WEEKLY_DATA.slice().reverse().map(w=>(
              <div key={w.week} style={{ background:"#0F0C1C", border:"1px solid #1A1535", borderRadius:12, padding:"14px 18px", marginBottom:8, display:"flex", gap:12, alignItems:"center" }}>
                <MoodDot score={w.avg}/>
                <div style={{ fontWeight:700, fontSize:13, minWidth:50 }}>{w.week}</div>
                <div style={{ fontWeight:900, fontSize:16, color:w.avg<6?"#EF4444":w.avg<7?"#F59E0B":"#22C55E", minWidth:40 }}>{w.avg}/10</div>
                <div style={{ flex:1, display:"flex", gap:6, flexWrap:"wrap" }}>
                  {w.highlights.map(h=><span key={h} style={{ background:"rgba(139,92,246,.08)", color:"#A78BFA", borderRadius:6, padding:"2px 8px", fontSize:11 }}>{h}</span>)}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab==="feedback" && (
          <div className="fade">
            <div style={{ marginBottom:14, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <h2 style={{ fontSize:16, fontWeight:900 }}>Anonymous Responses — KW 15</h2>
              <div style={{ fontSize:12, color:"#64748B" }}>5 responses · AI sentiment analyzed</div>
            </div>
            {OPEN_RESPONSES.map((r,i)=>(
              <div key={i} style={{ background:"#0F0C1C", border:`1px solid ${SENT_C[r.sentiment]}22`, borderRadius:12, padding:"14px 18px", marginBottom:10, borderLeft:`3px solid ${SENT_C[r.sentiment]}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                  <span style={{ fontSize:11, color:SENT_C[r.sentiment], fontWeight:700, textTransform:"uppercase" }}>{r.sentiment}</span>
                  <span style={{ fontSize:11, color:"#475569" }}>Anonymous · {r.week}</span>
                </div>
                <p style={{ fontSize:14, color:"#CBD5E1", lineHeight:1.6 }}>"{r.text}"</p>
              </div>
            ))}
          </div>
        )}

        {tab==="actions" && (
          <div className="fade">
            <div style={{ fontWeight:800, fontSize:16, marginBottom:16 }}>🤖 AI-Suggested Actions — Based on this week's pulse</div>
            {[
              { priority:"🔴", title:"Address workload concerns (5.2/10)", action:"Schedule a team retro to review sprint capacity. Consider pushing 2 items from next sprint.", due:"This week" },
              { priority:"🟡", title:"Improve goal clarity communication", action:"Send a written summary of Q2 goals + each person's role. Use async Loom video.", due:"By Thursday" },
              { priority:"🟢", title:"Keep up 1-on-1 check-ins", action:"Team appreciates direct manager time. Maintain weekly 15-min 1-on-1s.", due:"Ongoing" },
              { priority:"🟡", title:"Address the unclear ownership issue", action:"Someone raised confusion about who owns Client X deliverable. Assign a DRI publicly.", due:"Tomorrow" },
            ].map((a,i)=>(
              <div key={i} style={{ background:"#0F0C1C", border:"1px solid #1A1535", borderRadius:13, padding:20, marginBottom:12 }}>
                <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                  <span style={{ fontSize:18 }}>{a.priority}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:800, fontSize:14, marginBottom:6 }}>{a.title}</div>
                    <div style={{ fontSize:13, color:"#94A3B8", lineHeight:1.6, marginBottom:8 }}>{a.action}</div>
                    <div style={{ fontSize:11, color:"#8B5CF6", fontWeight:700 }}>📅 {a.due}</div>
                  </div>
                  <button style={{ background:"rgba(139,92,246,.1)", color:"#A78BFA", border:"1px solid rgba(139,92,246,.2)", borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"Inter,sans-serif", flexShrink:0 }}>Done ✓</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
