import { useState } from "react";

const ACC = "#2563EB";
const ACC2 = "#1D4ED8";
const DARK = "#060810";
const CARD = "#0D1117";
const BORDER = "#1E2535";

const SERVICES = [
  { icon:"🦴", name:"Krankengymnastik (KG)", price:"ab €35 / Einheit", desc:"Klassische Physiotherapie nach ärztlicher Verordnung. GKV, PKV und Selbstzahler." },
  { icon:"🙌", name:"Manuelle Therapie (MT)", price:"ab €45 / Einheit", desc:"Gezielte Behandlung von Gelenk- und Wirbelsäulenbeschwerden durch Mobilisation." },
  { icon:"💆", name:"Klassische Massage (KMT)", price:"ab €40 / Einheit", desc:"Entspannung der Muskulatur, Verbesserung der Durchblutung, Schmerzlinderung." },
  { icon:"⚡", name:"Elektro- & Ultraschalltherapie", price:"ab €25 / Einheit", desc:"TENS, Ultraschall, Reizstrom — begleitend zur physiotherapeutischen Behandlung." },
  { icon:"🌊", name:"Manuelle Lymphdrainage (ML)", price:"ab €45 / Einheit", desc:"Entstauung bei Ödemen, nach Operationen oder bei Lipödem / Lymphödem." },
  { icon:"🧘", name:"Faszientherapie & Schröpfen", price:"ab €50 / Einheit", desc:"Lösung von Faszienverklebungen, myofasziale Behandlung, Schröpfmassage." },
];

export default function LarsenHome() {
  return (
    <div style={{ background: DARK, color: "#F1F5F9", fontFamily: "Inter,-apple-system,sans-serif", minHeight: "100vh" }}>
      <style>{`
        * { box-sizing: border-box; margin:0; padding:0; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)} }
        .fadeUp { animation: fadeUp .5s ease forwards; }
        .btn-main { background: ${ACC}; color:#fff; border:none; border-radius:10px; padding:14px 28px; font-weight:800; font-size:15px; cursor:pointer; transition:all .15s; font-family:Inter,sans-serif; }
        .btn-main:hover { background:${ACC2}; transform:translateY(-2px); box-shadow:0 8px 24px rgba(37,99,235,.4); }
        .btn-ghost { background:transparent; color:${ACC}; border:2px solid ${ACC}; border-radius:10px; padding:12px 22px; font-weight:700; font-size:14px; cursor:pointer; transition:all .15s; font-family:Inter,sans-serif; }
        .btn-ghost:hover { background:rgba(37,99,235,.1); }
        .svc-card:hover { border-color:${ACC}44!important; transform:translateY(-2px); }
        .svc-card { transition:all .15s; }
        @media(max-width:768px){ .hero-grid{grid-template-columns:1fr!important;text-align:center} .svc-grid{grid-template-columns:1fr!important} }
      `}</style>

      <nav style={{ background: "#080C14", borderBottom:`1px solid ${BORDER}`, padding:"0 24px", height:60, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:36, height:36, borderRadius:9, background:`linear-gradient(135deg,${ACC},${ACC2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🦴</div>
          <div>
            <div style={{ fontWeight:900, fontSize:15, color:"#fff" }}>Physiotherapie Larsen</div>
            <div style={{ fontSize:10, color:"#64748B" }}>Flensburg · seit 32 Jahren</div>
          </div>
        </div>
        <a href="/LarsenBooking"><button className="btn-main" style={{ padding:"10px 20px", fontSize:13 }}>Termin buchen →</button></a>
      </nav>

      {/* HERO */}
      <div style={{ maxWidth:1060, margin:"0 auto", padding:"60px 24px 48px" }}>
        <div className="hero-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:44, alignItems:"center" }}>
          <div className="fadeUp">
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:`rgba(37,99,235,.1)`, border:`1px solid rgba(37,99,235,.25)`, borderRadius:100, padding:"6px 16px", fontSize:12, color:ACC, fontWeight:700, marginBottom:20 }}>
              ✓ GKV & PKV · Selbstzahler · Hausbesuche · Tondernweg 3
            </div>
            <h1 style={{ fontSize:"clamp(30px,4.5vw,50px)", fontWeight:900, lineHeight:1.1, letterSpacing:-1.5, marginBottom:16 }}>
              32 Jahre Erfahrung.<br />
              <span style={{ color:ACC }}>Physiotherapie</span><br />
              die wirklich hilft.
            </h1>
            <p style={{ fontSize:16, color:"#94A3B8", lineHeight:1.7, marginBottom:28, maxWidth:420 }}>
              Praxis Gorm Larsen — Physiotherapie, Krankengymnastik, Massagen und Lymphdrainage in Flensburg. Jetzt Termin online vereinbaren.
            </p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <a href="/LarsenBooking"><button className="btn-main">📅 Termin online buchen</button></a>
              <a href="tel:046144100"><button className="btn-ghost">📞 0461 – 44 100</button></a>
            </div>
            <div style={{ display:"flex", gap:16, marginTop:20, flexWrap:"wrap" }}>
              {["✓ Barrierefrei","✓ Parkplätze vor Ort","✓ GKV & PKV","✓ Hausbesuche möglich"].map(t=>(
                <span key={t} style={{ fontSize:12, color:"#64748B" }}>{t}</span>
              ))}
            </div>
          </div>
          <div className="fadeUp" style={{ animationDelay:".15s" }}>
            <div style={{ background:CARD, border:`1px solid ${BORDER}`, borderRadius:20, padding:26, boxShadow:`0 20px 60px rgba(37,99,235,.07)` }}>
              <div style={{ fontSize:13, color:ACC, fontWeight:800, marginBottom:14 }}>🟢 NÄCHSTE FREIE TERMINE</div>
              {[
                ["Di, 08. Apr", "09:00 Uhr", "Krankengymnastik"],
                ["Di, 08. Apr", "10:45 Uhr", "Massage"],
                ["Mi, 09. Apr", "08:00 Uhr", "Manuelle Therapie"],
              ].map(([d,t,s]) => (
                <div key={t} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 14px", background:"#131B28", borderRadius:10, marginBottom:8 }}>
                  <div>
                    <div style={{ fontWeight:700, fontSize:14 }}>{d} · {t}</div>
                    <div style={{ fontSize:12, color:"#64748B" }}>{s}</div>
                  </div>
                  <a href="/LarsenBooking"><button style={{ background:`rgba(37,99,235,.12)`, color:ACC, border:`1px solid rgba(37,99,235,.25)`, borderRadius:8, padding:"6px 14px", cursor:"pointer", fontSize:12, fontWeight:700, fontFamily:"Inter,sans-serif" }}>Buchen</button></a>
                </div>
              ))}
              <a href="/LarsenBooking"><button className="btn-main" style={{ width:"100%", marginTop:10 }}>Alle Termine anzeigen →</button></a>
            </div>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div style={{ background:"#080C14", borderTop:`1px solid ${BORDER}`, borderBottom:`1px solid ${BORDER}`, padding:"28px 24px" }}>
        <div style={{ maxWidth:860, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, textAlign:"center" }}>
          {[["32","Jahre Erfahrung"],["4,8★","Google-Bewertung"],["190 m²","moderne Praxisfläche"],["Kassenzulassung","GKV & PKV"]].map(([v,l])=>(
            <div key={l}><div style={{ fontSize:24, fontWeight:900, color:ACC }}>{v}</div><div style={{ fontSize:12, color:"#64748B", marginTop:4 }}>{l}</div></div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <div style={{ maxWidth:1060, margin:"0 auto", padding:"60px 24px" }}>
        <h2 style={{ textAlign:"center", fontSize:28, fontWeight:900, marginBottom:10 }}>Unsere Leistungen</h2>
        <p style={{ textAlign:"center", color:"#64748B", marginBottom:36 }}>Alle kassenzugelassenen Therapien — und mehr.</p>
        <div className="svc-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
          {SERVICES.map(s => (
            <div key={s.name} className="svc-card" style={{ background:CARD, border:`1px solid ${BORDER}`, borderRadius:16, padding:22 }}>
              <div style={{ fontSize:30, marginBottom:12 }}>{s.icon}</div>
              <div style={{ fontWeight:800, fontSize:15, marginBottom:7 }}>{s.name}</div>
              <div style={{ color:"#64748B", fontSize:13, lineHeight:1.6, marginBottom:10 }}>{s.desc}</div>
              <div style={{ color:ACC, fontWeight:900, fontSize:15 }}>{s.price}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:28 }}>
          <a href="/LarsenBooking"><button className="btn-main" style={{ fontSize:16, padding:"14px 32px" }}>Jetzt Termin buchen →</button></a>
        </div>
      </div>

      {/* PATIENT QUOTES */}
      <div style={{ background:"#080C14", borderTop:`1px solid ${BORDER}`, padding:"48px 24px" }}>
        <div style={{ maxWidth:860, margin:"0 auto" }}>
          <h2 style={{ textAlign:"center", fontSize:24, fontWeight:900, marginBottom:28 }}>Das sagen unsere Patienten</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))", gap:16 }}>
            {[
              ["Ingeborg H.", "Seit über 2 Jahren in Behandlung — fühle mich immer gut betreut und schätze die ruhige, professionelle Atmosphäre. ⭐⭐⭐⭐⭐"],
              ["Georg C.", "Nettes Team und gute, zügige Arbeit, praktisch keine Wartezeiten und Parkplatz vor der Tür. ⭐⭐⭐⭐⭐"],
              ["Hennie O.", "Seit über 20 Jahren immer wieder Patientin — bei Herrn Larsen und seinem Team fühle ich mich sehr gut aufgehoben. ⭐⭐⭐⭐⭐"],
            ].map(([name,text])=>(
              <div key={name} style={{ background:CARD, border:`1px solid ${BORDER}`, borderRadius:14, padding:20 }}>
                <p style={{ fontSize:13, color:"#94A3B8", lineHeight:1.7, marginBottom:12, fontStyle:"italic" }}>"{text}"</p>
                <div style={{ fontWeight:700, fontSize:13, color:ACC }}>— {name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background:`linear-gradient(135deg,rgba(37,99,235,.1),rgba(37,99,235,.04))`, borderTop:`1px solid rgba(37,99,235,.2)`, padding:"44px 24px", textAlign:"center" }}>
        <h2 style={{ fontSize:26, fontWeight:900, marginBottom:12 }}>Termin vereinbaren</h2>
        <p style={{ color:"#94A3B8", marginBottom:22 }}>Tondernweg 3, Flensburg · Mo–Fr 08:00–17:00</p>
        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
          <a href="/LarsenBooking"><button className="btn-main" style={{ fontSize:15, padding:"14px 30px" }}>📅 Online buchen</button></a>
          <a href="tel:046144100"><button className="btn-ghost">📞 0461 – 44 100</button></a>
        </div>
      </div>

      <div style={{ borderTop:`1px solid ${BORDER}`, padding:"16px 24px", display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
        <div style={{ fontSize:12, color:"#1E2535" }}>© 2026 Physiotherapie Gorm Larsen · Flensburg</div>
        <div style={{ fontSize:12, color:"#1E2535" }}>Demo powered by <span style={{ color:ACC, fontWeight:700 }}>AiDLER</span></div>
      </div>
    </div>
  );
}
