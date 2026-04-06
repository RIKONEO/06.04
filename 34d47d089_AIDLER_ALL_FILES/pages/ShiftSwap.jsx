import { useState } from "react";

const STAFF = [
  { id:1, name:"Sophie Müller",   role:"Kellnerin",    avatar:"👩‍🍳", color:"#F97316" },
  { id:2, name:"Max Petersen",    role:"Koch",          avatar:"👨‍🍳", color:"#22C55E" },
  { id:3, name:"Jana Weber",      role:"Kellnerin",    avatar:"👩‍💼", color:"#8B5CF6" },
  { id:4, name:"Tom Andresen",    role:"Barkeeper",    avatar:"🧑‍🍳", color:"#0EA5E9" },
  { id:5, name:"Lisa Koch",       role:"Kellnerin",    avatar:"👩‍🍳", color:"#EC4899" },
  { id:6, name:"Erik Hansen",     role:"Koch",          avatar:"👨‍💼", color:"#F59E0B" },
];

const SHIFTS = [
  { id:1,  date:"Mo 07.04", time:"10:00–16:00", role:"Kellnerin",  staff_id:1, status:"swap_requested", swap_with:3, reason:"Arzttermin", approved:false },
  { id:2,  date:"Mo 07.04", time:"16:00–22:00", role:"Koch",        staff_id:2, status:"confirmed",    swap_with:null, reason:"", approved:true },
  { id:3,  date:"Di 08.04", time:"10:00–16:00", role:"Barkeeper",  staff_id:4, status:"confirmed",    swap_with:null, reason:"", approved:true },
  { id:4,  date:"Di 08.04", time:"16:00–22:00", role:"Kellnerin",  staff_id:3, status:"swap_requested", swap_with:5, reason:"Schule", approved:false },
  { id:5,  date:"Mi 09.04", time:"10:00–16:00", role:"Koch",        staff_id:6, status:"confirmed",    swap_with:null, reason:"", approved:true },
  { id:6,  date:"Mi 09.04", time:"16:00–22:00", role:"Kellnerin",  staff_id:5, status:"confirmed",    swap_with:null, reason:"", approved:true },
  { id:7,  date:"Do 10.04", time:"10:00–16:00", role:"Kellnerin",  staff_id:1, status:"open",         swap_with:null, reason:"Krank", approved:false },
  { id:8,  date:"Fr 11.04", time:"16:00–22:00", role:"Barkeeper",  staff_id:4, status:"confirmed",    swap_with:null, reason:"", approved:true },
  { id:9,  date:"Sa 12.04", time:"10:00–22:00", role:"Koch",        staff_id:2, status:"confirmed",    swap_with:null, reason:"", approved:true },
  { id:10, date:"Sa 12.04", time:"10:00–22:00", role:"Kellnerin",  staff_id:3, status:"confirmed",    swap_with:null, reason:"", approved:true },
];

const ST_C = { confirmed:"#22C55E", swap_requested:"#F59E0B", open:"#EF4444" };
const ST_L = { confirmed:"✅ Confirmed", swap_requested:"🔄 Swap Request", open:"🚨 Open Shift" };

export default function ShiftSwap() {
  const [shifts, setShifts] = useState(SHIFTS);
  const [view, setView] = useState("manager");
  const [myId, setMyId] = useState(1);
  const [sel, setSel] = useState(null);

  const approve = (id) => setShifts(s=>s.map(sh=>sh.id===id?{...sh,status:"confirmed",approved:true}:sh));
  const reject  = (id) => setShifts(s=>s.map(sh=>sh.id===id?{...sh,status:"confirmed",swap_with:null}:sh));

  const pending = shifts.filter(s=>s.status==="swap_requested").length;
  const open    = shifts.filter(s=>s.status==="open").length;
  const myShifts = shifts.filter(s=>s.staff_id===myId);

  const staff = (id) => STAFF.find(s=>s.id===id);

  return (
    <div style={{ background:"#08060F", color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} @keyframes fI{from{opacity:0}to{opacity:1}} .fade{animation:fI .25s ease}`}</style>

      <header style={{ background:"#0C0914", borderBottom:"1px solid #1A1330", padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"linear-gradient(135deg,#F97316,#EA580C)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>🔄</div>
          <span style={{ fontWeight:900, fontSize:16 }}>ShiftSwap</span>
          <span style={{ fontSize:11, color:"#F97316", background:"rgba(249,115,22,.1)", borderRadius:4, padding:"2px 7px", fontWeight:700 }}>GASTRO</span>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {pending>0&&<div style={{ background:"rgba(245,158,11,.08)", border:"1px solid rgba(245,158,11,.2)", borderRadius:8, padding:"6px 14px", fontSize:12, color:"#FDE68A", fontWeight:700 }}>🔄 {pending} swaps pending</div>}
          {open>0&&<div style={{ background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.2)", borderRadius:8, padding:"6px 14px", fontSize:12, color:"#FCA5A5", fontWeight:700 }}>🚨 {open} open shifts</div>}
        </div>
      </header>

      {/* VIEW TOGGLE */}
      <div style={{ background:"#0C0914", borderBottom:"1px solid #1A1330", padding:"10px 24px", display:"flex", gap:10, alignItems:"center" }}>
        <button onClick={()=>setView("manager")} style={{ background:view==="manager"?"rgba(249,115,22,.1)":"transparent", color:view==="manager"?"#F97316":"#64748B", border:`1px solid ${view==="manager"?"rgba(249,115,22,.3)":"#1E293B"}`, borderRadius:8, padding:"7px 16px", cursor:"pointer", fontWeight:700, fontSize:13, fontFamily:"Inter,sans-serif" }}>👔 Manager View</button>
        <button onClick={()=>setView("employee")} style={{ background:view==="employee"?"rgba(249,115,22,.1)":"transparent", color:view==="employee"?"#F97316":"#64748B", border:`1px solid ${view==="employee"?"rgba(249,115,22,.3)":"#1E293B"}`, borderRadius:8, padding:"7px 16px", cursor:"pointer", fontWeight:700, fontSize:13, fontFamily:"Inter,sans-serif" }}>👤 Employee View</button>
        {view==="employee" && (
          <select value={myId} onChange={e=>setMyId(parseInt(e.target.value))} style={{ background:"#1A1330", border:"1px solid #2D1F5E", borderRadius:8, padding:"7px 12px", color:"#fff", fontSize:13, outline:"none", marginLeft:8 }}>
            {STAFF.map(s=><option key={s.id} value={s.id}>{s.avatar} {s.name}</option>)}
          </select>
        )}
      </div>

      <div style={{ maxWidth:1000, margin:"0 auto", padding:"24px" }}>

        {view==="manager" && (
          <div className="fade">
            {/* PENDING SWAPS */}
            {pending>0&&(
              <div style={{ marginBottom:22 }}>
                <div style={{ fontWeight:800, fontSize:14, marginBottom:12, color:"#FDE68A" }}>🔄 Pending Swap Requests</div>
                {shifts.filter(s=>s.status==="swap_requested").map(sh=>{
                  const from=staff(sh.staff_id), to=staff(sh.swap_with);
                  return (
                    <div key={sh.id} style={{ background:"#0F0C1A", border:"1px solid rgba(245,158,11,.25)", borderRadius:14, padding:"16px 20px", marginBottom:10 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                        <div>
                          <div style={{ fontWeight:800, fontSize:14 }}>{sh.date} · {sh.time} · {sh.role}</div>
                          <div style={{ fontSize:12, color:"#64748B", marginTop:3 }}>Reason: {sh.reason}</div>
                        </div>
                        <div style={{ display:"flex", gap:8 }}>
                          <button onClick={()=>approve(sh.id)} style={{ background:"rgba(34,197,94,.1)", color:"#22C55E", border:"1px solid rgba(34,197,94,.2)", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontWeight:700, fontSize:13, fontFamily:"Inter,sans-serif" }}>✓ Approve</button>
                          <button onClick={()=>reject(sh.id)} style={{ background:"rgba(239,68,68,.08)", color:"#EF4444", border:"1px solid rgba(239,68,68,.2)", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:13, fontFamily:"Inter,sans-serif" }}>✕ Reject</button>
                        </div>
                      </div>
                      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:8, background:"#1A1330", borderRadius:9, padding:"8px 14px" }}>
                          <span style={{ fontSize:18 }}>{from?.avatar}</span>
                          <div><div style={{ fontWeight:700, fontSize:13 }}>{from?.name}</div><div style={{ fontSize:11, color:"#64748B" }}>{from?.role}</div></div>
                        </div>
                        <span style={{ color:"#F59E0B", fontWeight:900, fontSize:20 }}>⇄</span>
                        <div style={{ display:"flex", alignItems:"center", gap:8, background:"#1A1330", borderRadius:9, padding:"8px 14px" }}>
                          <span style={{ fontSize:18 }}>{to?.avatar}</span>
                          <div><div style={{ fontWeight:700, fontSize:13 }}>{to?.name}</div><div style={{ fontSize:11, color:"#64748B" }}>{to?.role}</div></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* WEEK SCHEDULE */}
            <div style={{ fontWeight:800, fontSize:14, marginBottom:12 }}>📅 Week Schedule</div>
            <div style={{ background:"#0F0C1A", border:"1px solid #1A1330", borderRadius:16, overflow:"hidden" }}>
              {shifts.map(sh=>{
                const emp=staff(sh.staff_id), sc_c=ST_C[sh.status];
                return (
                  <div key={sh.id} style={{ display:"grid", gridTemplateColumns:"1.5fr 1.5fr 1.2fr 1.2fr 1fr", padding:"11px 18px", borderBottom:"1px solid rgba(255,255,255,.03)", alignItems:"center" }}>
                    <div style={{ fontWeight:700, fontSize:13 }}>{sh.date}</div>
                    <div style={{ fontSize:13, color:"#94A3B8" }}>{sh.time}</div>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <span style={{ fontSize:16 }}>{emp?.avatar}</span>
                      <div><div style={{ fontSize:12, fontWeight:600 }}>{emp?.name}</div><div style={{ fontSize:10, color:"#475569" }}>{sh.role}</div></div>
                    </div>
                    <span style={{ background:sc_c+"22", color:sc_c, borderRadius:6, padding:"3px 8px", fontSize:11, fontWeight:700, width:"fit-content" }}>{ST_L[sh.status]}</span>
                    <div>{sh.status==="open"&&<button style={{ background:"rgba(249,115,22,.1)", color:"#F97316", border:"1px solid rgba(249,115,22,.2)", borderRadius:7, padding:"4px 10px", cursor:"pointer", fontSize:11, fontWeight:700, fontFamily:"Inter,sans-serif" }}>Assign</button>}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {view==="employee" && (
          <div className="fade">
            <div style={{ background:"#0F0C1A", border:"1px solid #1A1330", borderRadius:16, padding:22, marginBottom:18 }}>
              <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
                <span style={{ fontSize:32 }}>{staff(myId)?.avatar}</span>
                <div>
                  <div style={{ fontWeight:900, fontSize:18 }}>{staff(myId)?.name}</div>
                  <div style={{ fontSize:13, color:"#64748B" }}>{staff(myId)?.role}</div>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
                {[["Schichten diese Woche",myShifts.length],["Bestätigt",myShifts.filter(s=>s.status==="confirmed").length],["Ausstehend",myShifts.filter(s=>s.status==="swap_requested").length]].map(([l,v])=>(
                  <div key={l} style={{ background:"#1A1330", borderRadius:10, padding:"12px", textAlign:"center" }}>
                    <div style={{ fontSize:22, fontWeight:900 }}>{v}</div>
                    <div style={{ fontSize:11, color:"#64748B", marginTop:2 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ fontWeight:800, fontSize:14, marginBottom:12 }}>Meine Schichten</div>
            {myShifts.map(sh=>(
              <div key={sh.id} style={{ background:"#0F0C1A", border:`1px solid ${sh.status==="swap_requested"?"rgba(245,158,11,.25)":"#1A1330"}`, borderRadius:13, padding:"16px 18px", marginBottom:10 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div>
                    <div style={{ fontWeight:800, fontSize:14 }}>{sh.date} · {sh.time}</div>
                    <div style={{ fontSize:12, color:"#64748B", marginTop:3 }}>{sh.role}</div>
                  </div>
                  <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                    <span style={{ background:ST_C[sh.status]+"22", color:ST_C[sh.status], borderRadius:6, padding:"4px 10px", fontSize:11, fontWeight:700 }}>{ST_L[sh.status]}</span>
                    {sh.status==="confirmed"&&<button style={{ background:"rgba(245,158,11,.08)", color:"#FDE68A", border:"1px solid rgba(245,158,11,.2)", borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"Inter,sans-serif" }}>🔄 Tausch anfragen</button>}
                  </div>
                </div>
              </div>
            ))}

            {/* OPEN SHIFTS */}
            {shifts.filter(s=>s.status==="open").length>0&&(
              <div>
                <div style={{ fontWeight:800, fontSize:14, marginBottom:12, marginTop:6, color:"#EF4444" }}>🚨 Offene Schichten — Wer kann?</div>
                {shifts.filter(s=>s.status==="open").map(sh=>(
                  <div key={sh.id} style={{ background:"rgba(239,68,68,.05)", border:"1px solid rgba(239,68,68,.2)", borderRadius:13, padding:"16px 18px", marginBottom:10 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <div>
                        <div style={{ fontWeight:800 }}>{sh.date} · {sh.time} · {sh.role}</div>
                        <div style={{ fontSize:12, color:"#EF4444" }}>Dringend — noch niemand</div>
                      </div>
                      <button style={{ background:"#EF4444", color:"#fff", border:"none", borderRadius:8, padding:"9px 18px", cursor:"pointer", fontWeight:700, fontSize:13, fontFamily:"Inter,sans-serif" }}>Übernehmen ✓</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
