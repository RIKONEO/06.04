import { useState } from "react";

const ACCOUNTS = [
  { id:1, company:"Acme Corp",        plan:"Pro",      mrr:299,  health:23, risk:"critical", dau:12,  peak:87,  last_login:"12 days ago", logins_30d:3,  features_used:2,  support_tickets:4, nps:3,  trend:"down",  notes:"Usage dropped 80% after team change" },
  { id:2, company:"BrightSoft",       plan:"Business", mrr:599,  health:31, risk:"high",     dau:34,  peak:210, last_login:"6 days ago",  logins_30d:8,  features_used:4,  support_tickets:2, nps:5,  trend:"down",  notes:"Opened 2 support tickets about billing" },
  { id:3, company:"NordTech GmbH",    plan:"Pro",      mrr:299,  health:44, risk:"high",     dau:51,  peak:180, last_login:"3 days ago",  logins_30d:11, features_used:3,  support_tickets:1, nps:6,  trend:"flat",  notes:"No activity on key feature for 3 weeks" },
  { id:4, company:"CloudPeak",        plan:"Starter",  mrr:99,   health:58, risk:"medium",   dau:22,  peak:60,  last_login:"2 days ago",  logins_30d:16, features_used:3,  support_tickets:0, nps:7,  trend:"flat",  notes:"On free plan, not converting to paid" },
  { id:5, company:"DataFlux Inc",     plan:"Enterprise",mrr:1299,health:61, risk:"medium",   dau:145, peak:300, last_login:"1 day ago",   logins_30d:22, features_used:7,  support_tickets:1, nps:7,  trend:"flat",  notes:"Champion left the company last month" },
  { id:6, company:"Stellar Agency",   plan:"Business", mrr:599,  health:74, risk:"low",      dau:89,  peak:120, last_login:"Today",       logins_30d:28, features_used:8,  support_tickets:0, nps:9,  trend:"up",    notes:"Recently onboarded 3 new team members" },
  { id:7, company:"PixelWorks",       plan:"Pro",      mrr:299,  health:82, risk:"low",      dau:67,  peak:90,  last_login:"Today",       logins_30d:26, features_used:9,  support_tickets:0, nps:9,  trend:"up",    notes:"Expansion candidate — at seat limit" },
  { id:8, company:"GreenBase",        plan:"Starter",  mrr:99,   health:91, risk:"healthy",  dau:18,  peak:22,  last_login:"Today",       logins_30d:30, features_used:5,  support_tickets:0, nps:10, trend:"up",    notes:"Perfect engagement for plan tier" },
];

const RISK_CONFIG = {
  critical: { color:"#EF4444", bg:"rgba(239,68,68,.12)", label:"Critical" },
  high:     { color:"#F97316", bg:"rgba(249,115,22,.12)", label:"High Risk" },
  medium:   { color:"#F59E0B", bg:"rgba(245,158,11,.12)", label:"Medium" },
  low:      { color:"#22C55E", bg:"rgba(34,197,94,.12)", label:"Low Risk" },
  healthy:  { color:"#10B981", bg:"rgba(16,185,129,.12)", label:"Healthy" },
};

const TREND_ICON = { up:"↑", down:"↓", flat:"→" };
const TREND_COLOR = { up:"#22C55E", down:"#EF4444", flat:"#94A3B8" };

function HealthBar({ score }) {
  const color = score < 35 ? "#EF4444" : score < 55 ? "#F97316" : score < 70 ? "#F59E0B" : "#22C55E";
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
      <div style={{ flex:1, height:6, background:"#1E293B", borderRadius:100, overflow:"hidden" }}>
        <div style={{ width:`${score}%`, height:"100%", background:color, borderRadius:100, transition:"width .6s" }}/>
      </div>
      <span style={{ fontSize:13, fontWeight:800, color, minWidth:28 }}>{score}</span>
    </div>
  );
}

export default function ChurnRadar() {
  const [sel, setSel] = useState(null);
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("health_asc");
  const [search, setSearch] = useState("");

  const filtered = ACCOUNTS
    .filter(a => filter === "all" || a.risk === filter)
    .filter(a => a.company.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "health_asc") return a.health - b.health;
      if (sort === "health_desc") return b.health - a.health;
      if (sort === "mrr_desc") return b.mrr - a.mrr;
      return 0;
    });

  const critical = ACCOUNTS.filter(a => a.risk === "critical" || a.risk === "high").length;
  const mrrAtRisk = ACCOUNTS.filter(a => a.risk === "critical" || a.risk === "high").reduce((s,a) => s+a.mrr, 0);
  const avgHealth = Math.round(ACCOUNTS.reduce((s,a) => s+a.health, 0) / ACCOUNTS.length);

  return (
    <div style={{ background:"#060B14", color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`
        * { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width:6px; } ::-webkit-scrollbar-track { background:#0D1321; } ::-webkit-scrollbar-thumb { background:#1E3A5F; border-radius:3px; }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)} }
        .fade { animation:fadeIn .25s ease; }
        .row:hover { background:rgba(239,68,68,.03) !important; }
        .filter-btn:hover { border-color:#334155 !important; }
      `}</style>

      {/* HEADER */}
      <header style={{ background:"#080D18", borderBottom:"1px solid #0F1E35", padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"linear-gradient(135deg,#EF4444,#DC2626)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>📡</div>
          <div>
            <span style={{ fontWeight:900, fontSize:16 }}>ChurnRadar</span>
            <span style={{ fontSize:11, color:"#EF4444", background:"rgba(239,68,68,.1)", borderRadius:4, padding:"2px 7px", marginLeft:8, fontWeight:700 }}>LIVE</span>
          </div>
        </div>
        <div style={{ display:"flex", gap:10, alignItems:"center" }}>
          <div style={{ fontSize:12, color:"#475569" }}>Last sync: 2 min ago</div>
          <div style={{ background:"rgba(239,68,68,.1)", border:"1px solid rgba(239,68,68,.2)", borderRadius:8, padding:"6px 14px", fontSize:12, color:"#FCA5A5", fontWeight:700 }}>
            🔴 {critical} accounts need attention
          </div>
        </div>
      </header>

      {/* KPI ROW */}
      <div style={{ background:"#080D18", borderBottom:"1px solid #0F1E35", padding:"16px 24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:14, maxWidth:1100, margin:"0 auto" }}>
          {[
            { label:"MRR at Risk",    value:`$${mrrAtRisk.toLocaleString()}`, icon:"💸", color:"#EF4444", sub:`${critical} accounts` },
            { label:"Avg Health Score",value:avgHealth.toString(),            icon:"❤️",  color:"#F59E0B", sub:"portfolio avg" },
            { label:"Critical Accounts",value:"2",                            icon:"🚨",  color:"#EF4444", sub:"act today" },
            { label:"Expansion Ready", value:"2",                             icon:"📈",  color:"#22C55E", sub:"upsell candidates" },
            { label:"Total MRR",       value:`$${ACCOUNTS.reduce((s,a)=>s+a.mrr,0).toLocaleString()}`, icon:"💰", color:"#22C55E", sub:"8 accounts" },
          ].map(k => (
            <div key={k.label} style={{ background:"#0D1420", border:"1px solid #0F1E35", borderRadius:12, padding:"14px 16px", borderLeft:`3px solid ${k.color}` }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                <span style={{ fontSize:18 }}>{k.icon}</span>
                <span style={{ fontSize:10, color:k.color, background:k.color+"22", borderRadius:100, padding:"2px 8px", fontWeight:700 }}>{k.sub}</span>
              </div>
              <div style={{ fontSize:22, fontWeight:900, color:k.color }}>{k.value}</div>
              <div style={{ fontSize:11, color:"#475569", marginTop:3 }}>{k.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px" }}>
        {/* FILTERS */}
        <div style={{ display:"flex", gap:10, marginBottom:18, flexWrap:"wrap", alignItems:"center" }}>
          <div style={{ position:"relative", flex:1, minWidth:200 }}>
            <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#475569", fontSize:14 }}>🔍</span>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search accounts..."
              style={{ width:"100%", background:"#0D1420", border:"1px solid #1E293B", borderRadius:9, padding:"9px 12px 9px 34px", color:"#fff", fontSize:13, outline:"none" }}/>
          </div>
          <div style={{ display:"flex", gap:6 }}>
            {[["all","All"],["critical","Critical"],["high","High"],["medium","Medium"],["healthy","Healthy"]].map(([v,l])=>(
              <button key={v} className="filter-btn" onClick={()=>setFilter(v)}
                style={{ background:filter===v?"rgba(239,68,68,.1)":"transparent", color:filter===v?"#FCA5A5":"#64748B", border:`1px solid ${filter===v?"rgba(239,68,68,.3)":"#1E293B"}`, borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"Inter,sans-serif" }}>{l}</button>
            ))}
          </div>
          <select value={sort} onChange={e=>setSort(e.target.value)}
            style={{ background:"#0D1420", border:"1px solid #1E293B", borderRadius:9, padding:"9px 12px", color:"#94A3B8", fontSize:13, outline:"none" }}>
            <option value="health_asc">Sort: Health ↑</option>
            <option value="health_desc">Sort: Health ↓</option>
            <option value="mrr_desc">Sort: MRR ↓</option>
          </select>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:sel ? "1fr 360px" : "1fr", gap:18 }}>
          {/* TABLE */}
          <div style={{ background:"#0D1420", border:"1px solid #0F1E35", borderRadius:16, overflow:"hidden" }}>
            <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1.5fr 1fr 1fr", padding:"10px 18px", borderBottom:"1px solid #0F1E35", fontSize:10, color:"#475569", fontWeight:700 }}>
              <span>COMPANY</span><span>HEALTH</span><span>RISK</span><span>LAST LOGIN</span><span>MRR</span><span>TREND</span>
            </div>
            {filtered.map(a => {
              const rc = RISK_CONFIG[a.risk];
              return (
                <div key={a.id} className="row" onClick={() => setSel(sel?.id===a.id ? null : a)}
                  style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1.5fr 1fr 1fr", padding:"13px 18px", borderBottom:"1px solid rgba(255,255,255,.03)", cursor:"pointer", background:sel?.id===a.id?"rgba(239,68,68,.04)":"transparent", alignItems:"center" }}>
                  <div>
                    <div style={{ fontWeight:700, fontSize:14 }}>{a.company}</div>
                    <div style={{ fontSize:11, color:"#475569", marginTop:1 }}>{a.plan} · {a.logins_30d} logins/30d</div>
                  </div>
                  <div style={{ paddingRight:12 }}><HealthBar score={a.health}/></div>
                  <div>
                    <span style={{ background:rc.bg, color:rc.color, borderRadius:6, padding:"3px 9px", fontSize:11, fontWeight:700 }}>{rc.label}</span>
                  </div>
                  <div style={{ fontSize:13, color: a.last_login.includes("Today") ? "#22C55E" : a.last_login.includes("days") && parseInt(a.last_login)>7 ? "#EF4444" : "#94A3B8" }}>
                    {a.last_login.includes("Today") ? "🟢 " : a.last_login.includes("12") || a.last_login.includes("6") ? "🔴 " : "🟡 "}{a.last_login}
                  </div>
                  <div style={{ fontWeight:800, fontSize:14, color:"#22C55E" }}>${a.mrr}</div>
                  <div style={{ fontWeight:900, fontSize:16, color:TREND_COLOR[a.trend] }}>{TREND_ICON[a.trend]}</div>
                </div>
              );
            })}
          </div>

          {/* DETAIL PANEL */}
          {sel && (
            <div className="fade" style={{ background:"#0D1420", border:"1px solid rgba(239,68,68,.2)", borderRadius:16, padding:22 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
                <div>
                  <div style={{ fontWeight:900, fontSize:17 }}>{sel.company}</div>
                  <div style={{ fontSize:12, color:"#475569" }}>{sel.plan} · ${sel.mrr}/mo</div>
                </div>
                <button onClick={()=>setSel(null)} style={{ background:"none", border:"none", color:"#475569", cursor:"pointer", fontSize:22 }}>×</button>
              </div>

              {/* HEALTH SCORE BIG */}
              <div style={{ background:"#060B14", borderRadius:14, padding:18, marginBottom:16, textAlign:"center" }}>
                <div style={{ fontSize:11, color:"#475569", fontWeight:700, marginBottom:8 }}>HEALTH SCORE</div>
                <div style={{ fontSize:52, fontWeight:900, color:sel.health<35?"#EF4444":sel.health<55?"#F97316":sel.health<70?"#F59E0B":"#22C55E" }}>{sel.health}</div>
                <div style={{ fontSize:12, color:"#475569" }}>/ 100</div>
                <div style={{ height:8, background:"#1E293B", borderRadius:100, overflow:"hidden", marginTop:12 }}>
                  <div style={{ width:`${sel.health}%`, height:"100%", background:sel.health<35?"#EF4444":sel.health<55?"#F97316":sel.health<70?"#F59E0B":"#22C55E", borderRadius:100 }}/>
                </div>
              </div>

              {/* SIGNALS */}
              <div style={{ marginBottom:16 }}>
                <div style={{ fontSize:11, color:"#475569", fontWeight:700, marginBottom:8 }}>CHURN SIGNALS</div>
                {[
                  [sel.logins_30d < 10, `Only ${sel.logins_30d} logins in last 30 days`, "Login drop"],
                  [sel.features_used < 4, `Using only ${sel.features_used}/10 features`, "Low adoption"],
                  [sel.support_tickets > 2, `${sel.support_tickets} support tickets open`, "Support friction"],
                  [sel.nps < 6, `NPS score: ${sel.nps}/10`, "Low NPS"],
                  [sel.last_login.includes("12") || sel.last_login.includes("6 days"), `Last login: ${sel.last_login}`, "Inactive"],
                ].filter(([cond]) => cond).map(([,msg,label]) => (
                  <div key={label} style={{ display:"flex", gap:10, padding:"8px 10px", background:"rgba(239,68,68,.06)", border:"1px solid rgba(239,68,68,.15)", borderRadius:8, marginBottom:6 }}>
                    <span style={{ color:"#EF4444", fontWeight:900 }}>⚠</span>
                    <div><div style={{ fontSize:12, fontWeight:700, color:"#FCA5A5" }}>{label}</div><div style={{ fontSize:11, color:"#64748B" }}>{msg}</div></div>
                  </div>
                ))}
                {sel.health > 70 && (
                  <div style={{ padding:"8px 10px", background:"rgba(34,197,94,.06)", border:"1px solid rgba(34,197,94,.15)", borderRadius:8, fontSize:12, color:"#86EFAC" }}>
                    ✅ Account is healthy — consider upsell
                  </div>
                )}
              </div>

              {/* METRICS */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:16 }}>
                {[["DAU",sel.dau],["Peak DAU",sel.peak],["Features",`${sel.features_used}/10`],["NPS",`${sel.nps}/10`]].map(([l,v])=>(
                  <div key={l} style={{ background:"#060B14", borderRadius:9, padding:"10px 12px" }}>
                    <div style={{ fontSize:10, color:"#475569", fontWeight:700 }}>{l}</div>
                    <div style={{ fontSize:18, fontWeight:900, marginTop:2 }}>{v}</div>
                  </div>
                ))}
              </div>

              {/* NOTE */}
              <div style={{ background:"rgba(245,158,11,.05)", border:"1px solid rgba(245,158,11,.15)", borderRadius:10, padding:"10px 12px", marginBottom:16 }}>
                <div style={{ fontSize:10, color:"#F59E0B", fontWeight:700, marginBottom:4 }}>CONTEXT NOTE</div>
                <div style={{ fontSize:12, color:"#94A3B8", lineHeight:1.6 }}>{sel.notes}</div>
              </div>

              {/* ACTIONS */}
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                <button style={{ background:"linear-gradient(135deg,#EF4444,#DC2626)", color:"#fff", border:"none", borderRadius:9, padding:"11px", fontWeight:700, cursor:"pointer", fontSize:13, fontFamily:"Inter,sans-serif" }}>
                  📧 Send Save Sequence
                </button>
                <button style={{ background:"rgba(37,99,235,.1)", color:"#93C5FD", border:"1px solid rgba(37,99,235,.2)", borderRadius:9, padding:"11px", cursor:"pointer", fontSize:13, fontWeight:600, fontFamily:"Inter,sans-serif" }}>
                  📅 Schedule Check-in Call
                </button>
                <button style={{ background:"rgba(255,255,255,.04)", color:"#64748B", border:"1px solid #1E293B", borderRadius:9, padding:"11px", cursor:"pointer", fontSize:13, fontFamily:"Inter,sans-serif" }}>
                  📝 Add Note
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
