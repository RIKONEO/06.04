import { useState } from "react";

const WARRANTIES = [
  { id:1, customer:"Familie Koch",     product:"Bosch Wärmepumpe 12kW",  serial:"BSH-2024-XA991", installed:"15.03.2024", expires:"15.03.2026", service_due:"15.09.2025", tech:"Müller, K.", status:"expiring_soon", days_left:68,  value:12400, service_interval:12, notes:"Jährliche Wartung inkl. Filter und Kältemittelprüfung" },
  { id:2, customer:"Müller GmbH",      product:"Viessmann Heizung 24kW",  serial:"VIT-2023-449KL", installed:"03.08.2023", expires:"03.08.2025", service_due:"03.02.2025", tech:"Schmidt, T.", status:"overdue",       days_left:-48, value:8900,  service_interval:6,  notes:"Wartung überfällig! Kunde hat 2x nicht geantwortet" },
  { id:3, customer:"Praxis Larsen",    product:"Klimaanlage Daikin 3-Split",serial:"DAI-2024-BB210",installed:"20.06.2024", expires:"20.06.2026", service_due:"20.12.2025", tech:"Weber, P.", status:"active",        days_left:420, value:5600,  service_interval:6,  notes:"Reinigung Wärmetauscher, F-Gas Protokoll" },
  { id:4, customer:"Hotel Meierhof",   product:"Photovoltaik 18kWp",       serial:"SUN-2023-PLX44", installed:"10.04.2023", expires:"10.04.2028", service_due:"10.04.2026", tech:"Rommel, E.", status:"active",        days_left:374, value:24800, service_interval:12, notes:"Jahresinspektion Wechselrichter + Modulprüfung" },
  { id:5, customer:"Familie Weber",    product:"Wärmepumpe Stiebel 8kW",   serial:"STI-2022-GH773", installed:"12.12.2022", expires:"12.12.2024", service_due:"12.06.2024", tech:"Müller, K.", status:"expired",       days_left:-120,value:9200,  service_interval:6,  notes:"GARANTIE ABGELAUFEN — Servicevertrag anbieten!" },
  { id:6, customer:"Schule Nordstadt", product:"Lüftungsanlage Zentral",   serial:"LUE-2024-VX339", installed:"01.09.2024", expires:"01.09.2026", service_due:"01.03.2026", tech:"Schmidt, T.", status:"active",       days_left:330, value:18700, service_interval:6,  notes:"Filterwechsel + CO2-Sensor Kalibrierung" },
  { id:7, customer:"Café Central",     product:"Gastro-Kühlsystem 4-fach", serial:"KHL-2023-ZZ012", installed:"15.05.2023", expires:"15.05.2025", service_due:"15.11.2024", tech:"Weber, P.",  status:"expiring_soon", days_left:39,  value:6800,  service_interval:6,  notes:"Kühlmittelcheck + Dichtheitsprüfung F-Gas" },
];

const STATUS_C = {
  active:        { color:"#22C55E", bg:"rgba(34,197,94,.1)",   label:"✅ Active" },
  expiring_soon: { color:"#F59E0B", bg:"rgba(245,158,11,.1)",  label:"⚠️ Expiring" },
  overdue:       { color:"#EF4444", bg:"rgba(239,68,68,.12)",  label:"🚨 Service Due!" },
  expired:       { color:"#64748B", bg:"rgba(100,116,139,.1)", label:"💀 Expired" },
};

export default function WarrantyVault() {
  const [tab, setTab] = useState("dashboard");
  const [sel, setSel] = useState(null);
  const [search, setSearch] = useState("");
  const [showNew, setShowNew] = useState(false);

  const urgent = WARRANTIES.filter(w=>w.status==="overdue"||w.status==="expiring_soon").length;
  const filtered = WARRANTIES.filter(w=>
    w.customer.toLowerCase().includes(search.toLowerCase()) ||
    w.product.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ background:"#060A10", color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} @keyframes fI{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} .fade{animation:fI .25s ease}`}</style>

      <header style={{ background:"#080C14", borderBottom:"1px solid #0F1825", padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"linear-gradient(135deg,#0EA5E9,#0284C7)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>🛡️</div>
          <span style={{ fontWeight:900, fontSize:16 }}>WarrantyVault</span>
          <span style={{ fontSize:11, color:"#0EA5E9", background:"rgba(14,165,233,.12)", borderRadius:4, padding:"2px 7px", fontWeight:700 }}>INSTALLER</span>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          {urgent>0&&<div style={{ background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.2)", borderRadius:8, padding:"6px 14px", fontSize:12, color:"#FCA5A5", fontWeight:700 }}>🚨 {urgent} need attention</div>}
          <button onClick={()=>setShowNew(true)} style={{ background:"#0EA5E9", color:"#fff", border:"none", borderRadius:9, padding:"8px 18px", fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif", fontSize:13 }}>+ New Warranty</button>
        </div>
      </header>

      <div style={{ background:"#080C14", borderBottom:"1px solid #0F1825", padding:"0 24px", display:"flex", gap:4 }}>
        {[["dashboard","🛡️ Dashboard"],["alerts","🔔 Alerts"],["all","📋 All Warranties"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{ background:"none",border:"none",color:tab===k?"#0EA5E9":"#64748B",fontWeight:tab===k?800:500,fontSize:14,cursor:"pointer",padding:"13px 16px",borderBottom:`2px solid ${tab===k?"#0EA5E9":"transparent"}`,fontFamily:"Inter,sans-serif" }}>{l}</button>
        ))}
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px" }}>

        {tab==="dashboard" && (
          <div className="fade">
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))", gap:12, marginBottom:22 }}>
              {[
                { label:"Total Warranties",   value:WARRANTIES.length, icon:"🛡️", color:"#0EA5E9" },
                { label:"Expiring (30d)",      value:WARRANTIES.filter(w=>w.days_left>0&&w.days_left<=90).length, icon:"⚠️", color:"#F59E0B" },
                { label:"Overdue Service",     value:WARRANTIES.filter(w=>w.status==="overdue").length, icon:"🚨", color:"#EF4444" },
                { label:"Total Asset Value",   value:"€86.4k", icon:"💰", color:"#22C55E" },
                { label:"Expired (no contract)",value:WARRANTIES.filter(w=>w.status==="expired").length, icon:"💀", color:"#64748B" },
              ].map(k=>(
                <div key={k.label} style={{ background:"#0D1420", border:"1px solid #0F1825", borderRadius:12, padding:16, borderLeft:`3px solid ${k.color}` }}>
                  <div style={{ fontSize:18, marginBottom:8 }}>{k.icon}</div>
                  <div style={{ fontSize:22, fontWeight:900, color:k.color }}>{k.value}</div>
                  <div style={{ fontSize:11, color:"#475569", marginTop:3 }}>{k.label}</div>
                </div>
              ))}
            </div>

            {/* URGENT ITEMS */}
            <div style={{ marginBottom:16, fontWeight:800, fontSize:14 }}>🚨 Urgent — Act Today</div>
            {WARRANTIES.filter(w=>w.status==="overdue"||w.status==="expiring_soon").map(w=>{
              const sc=STATUS_C[w.status];
              return (
                <div key={w.id} onClick={()=>{setSel(w);setTab("all");}} style={{ background:"#0D1420", border:`1px solid ${sc.color}33`, borderRadius:14, padding:"16px 20px", marginBottom:10, cursor:"pointer", borderLeft:`4px solid ${sc.color}` }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <div>
                      <div style={{ fontWeight:800, fontSize:14 }}>{w.customer} — {w.product}</div>
                      <div style={{ fontSize:12, color:"#475569", marginTop:3 }}>Tech: {w.tech} · S/N: {w.serial}</div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <span style={{ background:sc.bg, color:sc.color, borderRadius:7, padding:"4px 12px", fontSize:12, fontWeight:700 }}>{sc.label}</span>
                      <div style={{ fontSize:12, color:sc.color, fontWeight:700, marginTop:4 }}>
                        {w.days_left<0 ? `${Math.abs(w.days_left)} days overdue` : `${w.days_left} days remaining`}
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop:8, fontSize:12, color:"#64748B" }}>{w.notes}</div>
                  <div style={{ display:"flex", gap:8, marginTop:10 }}>
                    <button style={{ background:sc.color+"22", color:sc.color, border:`1px solid ${sc.color}44`, borderRadius:7, padding:"5px 12px", cursor:"pointer", fontSize:12, fontWeight:700, fontFamily:"Inter,sans-serif" }}>📞 Contact Customer</button>
                    <button style={{ background:"rgba(14,165,233,.08)", color:"#7DD3FC", border:"1px solid rgba(14,165,233,.2)", borderRadius:7, padding:"5px 12px", cursor:"pointer", fontSize:12, fontFamily:"Inter,sans-serif" }}>📅 Schedule Service</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab==="alerts" && (
          <div className="fade">
            <div style={{ marginBottom:14, fontWeight:800, fontSize:15 }}>Upcoming Service Schedule</div>
            {WARRANTIES.filter(w=>w.status!=="expired").sort((a,b)=>a.days_left-b.days_left).map(w=>{
              const sc=STATUS_C[w.status];
              const serviceDate = new Date(w.service_due.split(".").reverse().join("-"));
              return (
                <div key={w.id} style={{ background:"#0D1420", border:"1px solid #0F1825", borderRadius:12, padding:"14px 18px", marginBottom:8, display:"flex", gap:14, alignItems:"center" }}>
                  <div style={{ width:52, height:52, borderRadius:10, background:sc.bg, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <div style={{ fontSize:11, fontWeight:900, color:sc.color }}>{w.days_left<0?"LATE":w.days_left+"d"}</div>
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700, fontSize:13 }}>{w.customer}</div>
                    <div style={{ fontSize:12, color:"#475569" }}>{w.product} · Fällig: {w.service_due}</div>
                  </div>
                  <span style={{ background:sc.bg, color:sc.color, borderRadius:6, padding:"3px 9px", fontSize:11, fontWeight:700 }}>{sc.label}</span>
                  <button style={{ background:"rgba(14,165,233,.1)", color:"#7DD3FC", border:"1px solid rgba(14,165,233,.2)", borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"Inter,sans-serif" }}>📅 Plan</button>
                </div>
              );
            })}
          </div>
        )}

        {tab==="all" && (
          <div className="fade">
            <div style={{ display:"flex", gap:10, marginBottom:16 }}>
              <div style={{ position:"relative", flex:1 }}>
                <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#475569" }}>🔍</span>
                <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search customer or product..."
                  style={{ width:"100%", background:"#0D1420", border:"1px solid #0F1825", borderRadius:9, padding:"9px 12px 9px 34px", color:"#fff", fontSize:13, outline:"none" }}/>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:sel?"1fr 340px":"1fr", gap:16 }}>
              <div style={{ background:"#0D1420", border:"1px solid #0F1825", borderRadius:16, overflow:"hidden" }}>
                {filtered.map(w=>{
                  const sc=STATUS_C[w.status];
                  return (
                    <div key={w.id} onClick={()=>setSel(sel?.id===w.id?null:w)}
                      style={{ display:"grid", gridTemplateColumns:"2fr 2fr 1fr 1fr", padding:"13px 18px", borderBottom:"1px solid rgba(255,255,255,.03)", cursor:"pointer", background:sel?.id===w.id?"rgba(14,165,233,.04)":"transparent", alignItems:"center" }}
                      onMouseEnter={e=>e.currentTarget.style.background="rgba(14,165,233,.02)"}
                      onMouseLeave={e=>e.currentTarget.style.background=sel?.id===w.id?"rgba(14,165,233,.04)":"transparent"}>
                      <div><div style={{ fontWeight:700,fontSize:13 }}>{w.customer}</div><div style={{ fontSize:11,color:"#475569" }}>{w.product}</div></div>
                      <div style={{ fontSize:12,color:"#64748B" }}>Expires: {w.expires}<br/>Service: {w.service_due}</div>
                      <div><span style={{ background:sc.bg,color:sc.color,borderRadius:6,padding:"3px 8px",fontSize:11,fontWeight:700 }}>{sc.label}</span></div>
                      <div style={{ fontWeight:800,fontSize:13,color:"#22C55E" }}>€{w.value.toLocaleString()}</div>
                    </div>
                  );
                })}
              </div>
              {sel && (
                <div className="fade" style={{ background:"#0D1420", border:"1px solid rgba(14,165,233,.2)", borderRadius:16, padding:22 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
                    <div><div style={{ fontWeight:900,fontSize:16 }}>{sel.customer}</div><div style={{ fontSize:12,color:"#475569" }}>{sel.tech}</div></div>
                    <button onClick={()=>setSel(null)} style={{ background:"none",border:"none",color:"#475569",cursor:"pointer",fontSize:22 }}>×</button>
                  </div>
                  {[["🔧","Product",sel.product],["🔢","Serial",sel.serial],["📅","Installed",sel.installed],["⏳","Warranty Exp.",sel.expires],["🔁","Service Due",sel.service_due],["💰","Asset Value","€"+sel.value.toLocaleString()],["⏱️","Service Every",sel.service_interval+"m"]].map(([ic,l,v])=>(
                    <div key={l} style={{ display:"flex",gap:10,padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,.04)",fontSize:13 }}>
                      <span>{ic}</span><span style={{ color:"#64748B",flex:1 }}>{l}</span><span style={{ fontWeight:700 }}>{v}</span>
                    </div>
                  ))}
                  <div style={{ background:"rgba(245,158,11,.05)",border:"1px solid rgba(245,158,11,.15)",borderRadius:10,padding:"10px 12px",margin:"14px 0" }}>
                    <div style={{ fontSize:10,color:"#F59E0B",fontWeight:700,marginBottom:3 }}>NOTES</div>
                    <div style={{ fontSize:12,color:"#94A3B8" }}>{sel.notes}</div>
                  </div>
                  <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
                    <button style={{ background:"linear-gradient(135deg,#0EA5E9,#0284C7)",color:"#fff",border:"none",borderRadius:9,padding:"11px",fontWeight:700,cursor:"pointer",fontSize:13,fontFamily:"Inter,sans-serif" }}>📅 Schedule Service</button>
                    <button style={{ background:"rgba(34,197,94,.08)",color:"#86EFAC",border:"1px solid rgba(34,197,94,.2)",borderRadius:9,padding:"11px",cursor:"pointer",fontSize:13,fontFamily:"Inter,sans-serif" }}>📄 Service Report</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
