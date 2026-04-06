import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../App";

// ── Skeleton component (inline) ──
function Sk({ w="100%", h=16, r=8 }) {
  return <div style={{ width:w, height:h, borderRadius:r, background:"linear-gradient(90deg,#1e293b 25%,#334155 50%,#1e293b 75%)", backgroundSize:"200% 100%", animation:"shimmer 1.5s infinite" }}/>;
}

const STATS_DATA = [
  { label:"Offene Aufträge",    value:"12",      icon:"🔧", color:"#f97316", change:"+3 diese Woche", trend:"up" },
  { label:"Offene Rechnungen",  value:"€8.450",  icon:"🧾", color:"#22c55e", change:"4 Rechnungen",    trend:"up" },
  { label:"Heute Termine",      value:"3",       icon:"📅", color:"#6366f1", change:"Nächster: 11:30", trend:"neutral" },
  { label:"Umsatz April",       value:"€23.200", icon:"📈", color:"#a78bfa", change:"+18% vs. März",   trend:"up" },
];

const AUFTRAEGE = [
  { id:"A-042", kunde:"Weber, Hans",    service:"Steckdosen tauschen",    datum:"Heute 09:00", status:"Abgeschlossen", avatar:"W", statusC:"#22c55e" },
  { id:"A-043", kunde:"Müller GmbH",   service:"Sicherungskasten prüfen", datum:"Heute 11:30", status:"Unterwegs",     avatar:"M", statusC:"#f59e0b" },
  { id:"A-044", kunde:"Schmidt, Anna", service:"Deckenlampe montieren",   datum:"Heute 14:00", status:"Geplant",       avatar:"S", statusC:"#6366f1" },
  { id:"A-045", kunde:"Bäckerei Kruse",service:"Notbeleuchtung warten",   datum:"Mo 08:00",    status:"Geplant",       avatar:"B", statusC:"#6366f1" },
  { id:"A-046", kunde:"Petersen, Karl",service:"Zählerwechsel",           datum:"Di 10:00",    status:"Angebot",       avatar:"P", statusC:"#64748b" },
];

const CHART = [["Nov","12.4"],["Dez","18.2"],["Jan","15.8"],["Feb","19.6"],["Mär","21.1"],["Apr","23.2"]];

export default function Dashboard() {
  const nav = useNavigate();
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("Alle");
  const [hovRow, setHovRow] = useState(null);
  const [liveVal, setLiveVal] = useState(23200);

  // 6. LOADING STATE — simulated data fetch
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  // 7. LIVE UPDATE simulation — umsatz ticker
  useEffect(() => {
    if (loading) return;
    const t = setInterval(() => {
      setLiveVal(v => v + Math.floor(Math.random() * 50 - 10));
    }, 4000);
    return () => clearInterval(t);
  }, [loading]);

  // 8. LocalStorage — filter persistence
  useEffect(() => {
    try { const saved = localStorage.getItem("aidler_hwp_filter"); if (saved) setFilter(saved); } catch {}
  }, []);
  const setFilterPersist = (f) => {
    setFilter(f);
    try { localStorage.setItem("aidler_hwp_filter", f); } catch {}
  };

  const filtered = AUFTRAEGE.filter(a => {
    if (filter === "Heute") return a.datum.startsWith("Heute");
    if (filter === "Offen") return a.status !== "Abgeschlossen";
    return true;
  });

  if (loading) return (
    <div style={{ padding:24, maxWidth:1100, margin:"0 auto" }}>
      <style>{`@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}`}</style>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:14, marginBottom:28 }}>
        {[1,2,3,4].map(i=><div key={i} style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:16, padding:20 }}><Sk h={22} w={40} r={6}/><Sk h={30} w="70%" r={6} /><Sk h={12} w="60%"/></div>)}
      </div>
      <div style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:18, padding:24 }}>
        {[1,2,3,4,5].map(i=><div key={i} style={{ display:"flex", gap:16, padding:"13px 0", borderBottom:"1px solid rgba(255,255,255,.03)" }}><Sk h={14} w="8%"/><Sk h={14} w="20%"/><Sk h={14} w="25%"/><Sk h={14} w="15%"/><Sk h={20} w="12%" r={6}/></div>)}
      </div>
    </div>
  );

  return (
    <div style={{ padding:24, maxWidth:1100, margin:"0 auto", fontFamily:"Inter,sans-serif", color:"#f1f5f9" }}>
      <style>{`@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}} @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>

      {/* HEADER */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24, animation:"fadeIn .3s ease" }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:900, margin:0 }}>Guten Morgen, Max! 👋</h1>
          <p style={{ color:"#64748b", margin:"4px 0 0", fontSize:13 }}>Montag, 6. April 2026 · Mustermann GmbH</p>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button onClick={()=>{ toast("Bericht wird erstellt…","info"); setTimeout(()=>toast("Monatsbericht April bereit! 📊","success"),2000); }} style={{ background:"rgba(255,255,255,.05)", color:"#94a3b8", border:"1px solid rgba(255,255,255,.08)", borderRadius:10, padding:"9px 16px", fontWeight:600, cursor:"pointer", fontSize:13 }}>
            📊 Bericht
          </button>
          <button onClick={()=>nav("/auftraege")} style={{ background:"#f97316", color:"#fff", border:"none", borderRadius:10, padding:"9px 18px", fontWeight:700, cursor:"pointer", fontSize:13 }}>
            + Neuer Auftrag
          </button>
        </div>
      </div>

      {/* STAT CARDS */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:14, marginBottom:24, animation:"fadeIn .35s ease" }}>
        {STATS_DATA.map((s,i) => (
          <div key={s.label} style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:16, padding:20, borderLeft:`3px solid ${s.color}`, cursor:"pointer", transition:"transform .15s", animation:`fadeIn ${.3+i*.08}s ease` }}
            onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
            onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}
            onClick={()=>toast(`${s.label}: ${s.label==="Umsatz April"?`€${liveVal.toLocaleString("de")}`:s.value}`,"info")}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
              <span style={{ fontSize:22 }}>{s.icon}</span>
              <span style={{ fontSize:10, color:s.color, background:s.color+"22", borderRadius:100, padding:"2px 8px", fontWeight:700 }}>{s.change}</span>
            </div>
            <div style={{ fontSize:s.label==="Umsatz April"?24:26, fontWeight:900, color:s.color, fontVariantNumeric:"tabular-nums" }}>
              {s.label==="Umsatz April" ? `€${liveVal.toLocaleString("de")}` : s.value}
            </div>
            <div style={{ fontSize:12, color:"#64748b", marginTop:4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:18 }}>

        {/* AUFTRAEGE TABLE */}
        <div style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:18, overflow:"hidden", animation:"fadeIn .4s ease" }}>
          <div style={{ padding:"16px 20px", borderBottom:"1px solid #1e293b", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ fontWeight:800, fontSize:15 }}>Aktuelle Aufträge</div>
            <div style={{ display:"flex", gap:5 }}>
              {["Alle","Heute","Offen"].map(f=>(
                <button key={f} onClick={()=>setFilterPersist(f)} style={{ background:filter===f?"rgba(249,115,22,.15)":"transparent", color:filter===f?"#fb923c":"#64748b", border:filter===f?"1px solid rgba(249,115,22,.3)":"1px solid transparent", borderRadius:8, padding:"4px 12px", cursor:"pointer", fontSize:12, fontWeight:600 }}>{f}</button>
              ))}
            </div>
          </div>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr style={{ borderBottom:"1px solid #1e293b" }}>
                {["Nr.","Kunde","Leistung","Termin","Status"].map(h=>(
                  <th key={h} style={{ padding:"10px 16px", textAlign:"left", fontSize:11, color:"#475569", fontWeight:700 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((a,i)=>(
                <tr key={a.id}
                  style={{ borderBottom:"1px solid rgba(255,255,255,.03)", background:hovRow===i?"rgba(249,115,22,.04)":"transparent", cursor:"pointer", transition:"background .1s" }}
                  onMouseEnter={()=>setHovRow(i)} onMouseLeave={()=>setHovRow(null)}
                  onClick={()=>{ nav("/auftraege"); toast(`Auftrag ${a.id} geöffnet`,"info"); }}>
                  <td style={{ padding:"12px 16px", fontSize:12, color:"#f97316", fontWeight:700 }}>{a.id}</td>
                  <td style={{ padding:"12px 16px" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <div style={{ width:28, height:28, borderRadius:"50%", background:"linear-gradient(135deg,#f97316,#fb923c)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"#fff", flexShrink:0 }}>{a.avatar}</div>
                      <span style={{ fontWeight:700, fontSize:13 }}>{a.kunde}</span>
                    </div>
                  </td>
                  <td style={{ padding:"12px 16px", fontSize:13, color:"#94a3b8" }}>{a.service}</td>
                  <td style={{ padding:"12px 16px", fontSize:12, color:"#64748b" }}>{a.datum}</td>
                  <td style={{ padding:"12px 16px" }}>
                    <span style={{ background:a.statusC+"22", color:a.statusC, borderRadius:6, padding:"3px 10px", fontSize:11, fontWeight:700 }}>{a.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length===0 && <div style={{ padding:32, textAlign:"center", color:"#475569", fontSize:14 }}>Keine Aufträge für diesen Filter.</div>}
        </div>

        {/* SIDEBAR */}
        <div style={{ display:"flex", flexDirection:"column", gap:14, animation:"fadeIn .45s ease" }}>

          {/* QUICK ACTIONS */}
          <div style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:16, padding:18 }}>
            <div style={{ fontWeight:800, fontSize:13, marginBottom:14 }}>Schnellaktionen</div>
            {[
              { icon:"🔧", label:"Neuer Auftrag",     path:"/auftraege", color:"#f97316" },
              { icon:"👤", label:"Neuer Kunde",       path:"/kunden",    color:"#6366f1" },
              { icon:"🧾", label:"Rechnung erstellen",path:"/rechnung",  color:"#22c55e" },
            ].map(a=>(
              <button key={a.label} onClick={()=>{nav(a.path);toast(`${a.label} geöffnet`,"success");}}
                style={{ width:"100%", background:"rgba(255,255,255,.03)", border:"1px solid rgba(255,255,255,.06)", borderRadius:10, padding:"10px 12px", color:"#e2e8f0", fontWeight:600, cursor:"pointer", fontSize:13, textAlign:"left", marginBottom:7, display:"flex", alignItems:"center", gap:10, transition:"background .15s" }}
                onMouseEnter={e=>e.currentTarget.style.background=a.color+"18"}
                onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,.03)"}>
                <span style={{ fontSize:17 }}>{a.icon}</span>{a.label}
              </button>
            ))}
          </div>

          {/* UMSATZ CHART */}
          <div style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:16, padding:18 }}>
            <div style={{ fontWeight:800, fontSize:13, marginBottom:3 }}>Umsatz 2025/26</div>
            <div style={{ fontSize:11, color:"#64748b", marginBottom:14 }}>Tausend €</div>
            {CHART.map(([m,v],i)=>(
              <div key={m} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:9 }}>
                <div style={{ width:26, fontSize:11, color:"#64748b", textAlign:"right" }}>{m}</div>
                <div style={{ flex:1, background:"#1e293b", borderRadius:4, height:9, overflow:"hidden" }}>
                  <div style={{ height:"100%", background:"linear-gradient(90deg,#f97316,#fb923c)", width:`${parseFloat(v)/0.25}%`, borderRadius:4, transition:"width .6s ease", animationDelay:`${i*.1}s` }}/>
                </div>
                <div style={{ fontSize:11, color:"#94a3b8", width:44, textAlign:"right" }}>€{v}k</div>
              </div>
            ))}
          </div>

          {/* NOTIFICATION CENTER */}
          <div style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:16, padding:18 }}>
            <div style={{ fontWeight:800, fontSize:13, marginBottom:14, display:"flex", justifyContent:"space-between" }}>
              Benachrichtigungen
              <span style={{ background:"#ef4444", color:"#fff", borderRadius:100, padding:"1px 8px", fontSize:10, fontWeight:900 }}>3</span>
            </div>
            {[
              { icon:"⚠️", text:"2 Rechnungen überfällig", color:"#ef4444" },
              { icon:"📅", text:"Termin Müller GmbH in 45 Min.", color:"#f59e0b" },
              { icon:"✅", text:"Auftrag A-042 abgeschlossen", color:"#22c55e" },
            ].map(n=>(
              <div key={n.text} onClick={()=>toast(n.text, n.color==="#ef4444"?"error":n.color==="#f59e0b"?"warning":"success")}
                style={{ display:"flex", gap:8, alignItems:"flex-start", padding:"8px 0", borderBottom:"1px solid rgba(255,255,255,.04)", cursor:"pointer" }}>
                <span style={{ fontSize:15 }}>{n.icon}</span>
                <span style={{ fontSize:12, color:"#94a3b8", lineHeight:1.5 }}>{n.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
