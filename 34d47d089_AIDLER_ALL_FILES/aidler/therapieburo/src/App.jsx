import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { useState, useEffect, useCallback, createContext, useContext } from "react";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Termine from "./pages/Termine";
import Patienten from "./pages/Patienten";
import Abrechnung from "./pages/Abrechnung";

// ── Toast ──
const ToastCtx = createContext(null);
export const useToast = () => useContext(ToastCtx);
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const add = useCallback((msg, type = "success") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);
  const C = { success:"#22c55e", error:"#ef4444", info:"#14b8a6", warning:"#f59e0b" };
  const I = { success:"✓", error:"✕", info:"ℹ", warning:"⚠" };
  return (
    <ToastCtx.Provider value={add}>
      {children}
      <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999, display:"flex", flexDirection:"column", gap:8 }}>
        {toasts.map(t => (
          <div key={t.id} onClick={() => setToasts(ts => ts.filter(x => x.id !== t.id))}
            style={{ background:"#0f1a2e", border:`1px solid ${C[t.type]}44`, borderLeft:`3px solid ${C[t.type]}`, borderRadius:12, padding:"11px 15px", display:"flex", gap:10, cursor:"pointer", animation:"slideIn .2s ease", boxShadow:"0 8px 24px rgba(0,0,0,.4)", minWidth:260 }}>
            <span style={{ color:C[t.type], fontWeight:900 }}>{I[t.type]}</span>
            <span style={{ fontSize:13, color:"#e2e8f0", lineHeight:1.5 }}>{t.msg}</span>
          </div>
        ))}
      </div>
      <style>{`@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}`}</style>
    </ToastCtx.Provider>
  );
}

// ── Onboarding ──
const OB_STEPS = [
  { icon:"🧠", title:"Willkommen bei TherapieBüro!", desc:"Ihr DSGVO-konformes Praxismanagementsystem. Termine, Patienten, Abrechnung — alles in einer sicheren App.", highlight:"Alle Daten auf deutschen Servern. ISO 27001. Keine US-Cloud." },
  { icon:"📅", title:"Termine verwalten", desc:"Buchungskalender, automatische SMS-Erinnerungen und Ausfallschutz. Kein verpasster Termin mehr." },
  { icon:"🧾", title:"GKV & PKV automatisch", desc:"AI erkennt Behandlungscode und schlägt die richtige Abrechnungsziffer vor. DATEV-Export auf Knopfdruck.", highlight:"Spart Ihnen durchschnittlich 4h pro Woche Verwaltungsaufwand." },
];

function Onboarding({ onDone }) {
  const [step, setStep] = useState(0);
  const cur = OB_STEPS[step];
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.88)", zIndex:10000, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(8px)" }}>
      <div style={{ background:"#0a1628", border:"1px solid rgba(20,184,166,.35)", borderRadius:22, padding:44, maxWidth:460, width:"90%", textAlign:"center", boxShadow:"0 32px 80px rgba(0,0,0,.7)" }}>
        <div style={{ display:"flex", gap:6, justifyContent:"center", marginBottom:30 }}>
          {OB_STEPS.map((_,i) => <div key={i} style={{ height:4, flex:1, borderRadius:100, background:i<=step?"#14b8a6":"#1e3a5f", transition:"background .3s", maxWidth:40 }}/>)}
        </div>
        <div style={{ fontSize:54, marginBottom:20 }}>{cur.icon}</div>
        <h2 style={{ fontSize:22, fontWeight:900, margin:"0 0 12px", color:"#f1f5f9" }}>{cur.title}</h2>
        <p style={{ fontSize:15, color:"#64748b", lineHeight:1.7, margin:"0 0 24px" }}>{cur.desc}</p>
        {cur.highlight && <div style={{ background:"rgba(20,184,166,.08)", border:"1px solid rgba(20,184,166,.2)", borderRadius:10, padding:"10px 14px", marginBottom:24, fontSize:13, color:"#94a3b8" }}>🛡️ {cur.highlight}</div>}
        <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
          {step > 0 && <button onClick={() => setStep(s => s-1)} style={{ background:"transparent", color:"#64748b", border:"1px solid #1e3a5f", borderRadius:11, padding:"11px 22px", fontWeight:600, cursor:"pointer" }}>← Zurück</button>}
          <button onClick={() => step < OB_STEPS.length-1 ? setStep(s=>s+1) : onDone()}
            style={{ background:"linear-gradient(135deg,#14b8a6,#0d9488)", color:"#fff", border:"none", borderRadius:11, padding:"11px 30px", fontWeight:700, cursor:"pointer", fontSize:15 }}>
            {step === OB_STEPS.length-1 ? "🚀 Praxis einrichten!" : "Weiter →"}
          </button>
        </div>
        <button onClick={onDone} style={{ marginTop:14, background:"none", border:"none", color:"#334155", cursor:"pointer", fontSize:12 }}>Überspringen</button>
      </div>
    </div>
  );
}

// ── Nav ──
function Nav() {
  const loc = useLocation();
  const [mob, setMob] = useState(false);
  if (loc.pathname === "/") return null;
  const links = [
    { to:"/dashboard", label:"📊 Übersicht" },
    { to:"/termine",   label:"📅 Termine" },
    { to:"/patienten", label:"👤 Patienten" },
    { to:"/abrechnung",label:"🧾 Abrechnung" },
  ];
  return (
    <nav style={{ background:"#0a1628", borderBottom:"1px solid #1e3a5f", padding:"0 20px", height:56, display:"flex", alignItems:"center", position:"sticky", top:0, zIndex:100, gap:4 }}>
      <Link to="/" style={{ textDecoration:"none", display:"flex", alignItems:"center", gap:8, marginRight:20 }}>
        <div style={{ width:30, height:30, borderRadius:8, background:"linear-gradient(135deg,#14b8a6,#0d9488)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>🧠</div>
        <span style={{ fontWeight:900, color:"#f1f5f9", fontSize:15 }}>TherapieBüro</span>
        <span style={{ fontSize:10, color:"#14b8a6", fontWeight:700, background:"rgba(20,184,166,.1)", borderRadius:4, padding:"2px 6px" }}>by AIDLER</span>
      </Link>
      <div style={{ display:"flex", gap:4, flex:1 }}>
        {links.map(l => (
          <Link key={l.to} to={l.to} style={{ textDecoration:"none", padding:"6px 12px", borderRadius:8, background:loc.pathname===l.to?"rgba(20,184,166,.15)":"transparent", color:loc.pathname===l.to?"#14b8a6":"#64748b", fontWeight:600, fontSize:13 }}>{l.label}</Link>
        ))}
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <div style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(20,184,166,.08)", border:"1px solid rgba(20,184,166,.2)", borderRadius:8, padding:"5px 12px" }}>
          <div style={{ width:7, height:7, borderRadius:"50%", background:"#22c55e" }}/>
          <span style={{ fontSize:12, color:"#14b8a6", fontWeight:600 }}>DSGVO-konform</span>
        </div>
        <div style={{ width:30, height:30, borderRadius:"50%", background:"linear-gradient(135deg,#14b8a6,#0d9488)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"#fff" }}>M</div>
      </div>
    </nav>
  );
}

// ── AI Chat ──
function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ role:"bot", text:"Hallo! Ich bin Ihr DSGVO-konformer Praxis-Assistent 🧠 Wie kann ich helfen?" }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const REPLIES = {
    abrechnung:"GKV-Abrechnung: Ich erkenne den Behandlungscode automatisch (GOP 870, 871, 872). Für PKV generiere ich eine Rechnung nach GOÄ. DATEV-Export auf Knopfdruck.",
    termin:"Terminbuchung funktioniert vollautomatisch: Patient bucht online → SMS-Bestätigung → Erinnerung 24h vorher. Ausfälle werden automatisch erkannt.",
    dsgvo:"Alle Patientendaten sind AES-256 verschlüsselt, auf deutschen Servern (Hetzner, Frankfurt). Löschfristen nach §10 HGB automatisch verwaltet.",
    preis:"TherapieBüro kostet ab €49/Monat. Das spart Ihnen ~4h Verwaltungsaufwand pro Woche — das sind bei €80/h etwa €1.280/Monat gespart.",
    default:"Ich helfe Ihnen gerne! Fragen Sie mich zu Abrechnung, Terminen, DSGVO oder Preisen.",
  };

  const send = (text) => {
    const m = text || input.trim(); if (!m) return;
    setInput("");
    setMsgs(ms => [...ms, { role:"user", text:m }]);
    setTyping(true);
    setTimeout(() => {
      const l = m.toLowerCase();
      const reply = l.includes("abrechnung")||l.includes("gkv")||l.includes("pkv") ? REPLIES.abrechnung
        : l.includes("termin") ? REPLIES.termin
        : l.includes("dsgvo")||l.includes("datenschutz") ? REPLIES.dsgvo
        : l.includes("preis")||l.includes("kostet") ? REPLIES.preis
        : REPLIES.default;
      setMsgs(ms => [...ms, { role:"bot", text:reply }]);
      setTyping(false);
    }, 1000);
  };

  return (
    <>
      <div style={{ position:"fixed", bottom:24, right:24, zIndex:8000 }}>
        {!open ? (
          <button onClick={() => setOpen(true)} style={{ width:52, height:52, borderRadius:"50%", background:"linear-gradient(135deg,#14b8a6,#0d9488)", border:"none", cursor:"pointer", fontSize:22, boxShadow:"0 4px 20px rgba(20,184,166,.5)" }}>🧠</button>
        ) : (
          <div style={{ width:320, background:"#0a1628", border:"1px solid rgba(20,184,166,.25)", borderRadius:18, boxShadow:"0 20px 60px rgba(0,0,0,.6)", display:"flex", flexDirection:"column" }}>
            <div style={{ background:"rgba(20,184,166,.08)", borderBottom:"1px solid rgba(20,184,166,.15)", padding:"12px 16px", display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:34, height:34, borderRadius:"50%", background:"linear-gradient(135deg,#14b8a6,#0d9488)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>🧠</div>
              <div>
                <div style={{ fontWeight:800, fontSize:13, color:"#f1f5f9" }}>Praxis-Assistent</div>
                <div style={{ fontSize:11, color:"#22c55e", display:"flex", alignItems:"center", gap:4 }}><span style={{ width:5, height:5, borderRadius:"50%", background:"#22c55e", display:"inline-block" }}/> DSGVO-konform</div>
              </div>
              <button onClick={() => setOpen(false)} style={{ marginLeft:"auto", background:"none", border:"none", color:"#64748b", cursor:"pointer", fontSize:20 }}>×</button>
            </div>
            <div style={{ flex:1, overflowY:"auto", padding:14, maxHeight:260, display:"flex", flexDirection:"column", gap:8 }}>
              {msgs.map((m,i) => (
                <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start", gap:7 }}>
                  {m.role==="bot" && <div style={{ width:26, height:26, borderRadius:"50%", background:"rgba(20,184,166,.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, flexShrink:0 }}>🧠</div>}
                  <div style={{ background:m.role==="bot"?"#1e3a5f":"#14b8a6", borderRadius:m.role==="bot"?"4px 12px 12px 12px":"12px 4px 12px 12px", padding:"9px 13px", maxWidth:"80%", fontSize:13, color:"#e2e8f0", lineHeight:1.5 }}>{m.text}</div>
                </div>
              ))}
              {typing && <div style={{ display:"flex", gap:5, padding:"10px 14px", background:"#1e3a5f", borderRadius:"4px 12px 12px 12px", width:"fit-content" }}>{[0,1,2].map(i=><div key={i} style={{ width:6, height:6, borderRadius:"50%", background:"#14b8a6", animation:`bounce 1s ${i*.2}s infinite` }}/>)}</div>}
            </div>
            <div style={{ padding:"7px 10px", display:"flex", gap:5, flexWrap:"wrap", borderTop:"1px solid #1e3a5f" }}>
              {["Abrechnung GKV?","Termin buchen?","DSGVO?","Preise?"].map(q => <button key={q} onClick={() => send(q)} style={{ background:"rgba(20,184,166,.12)", color:"#14b8a6", border:"1px solid rgba(20,184,166,.25)", borderRadius:100, padding:"3px 9px", cursor:"pointer", fontSize:11, fontWeight:600 }}>{q}</button>)}
            </div>
            <div style={{ padding:"9px 10px", borderTop:"1px solid #1e3a5f", display:"flex", gap:7 }}>
              <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Frage stellen…" style={{ flex:1, background:"#1e3a5f", border:"1px solid #2a4a7f", borderRadius:9, padding:"8px 11px", color:"#fff", fontSize:13, outline:"none", fontFamily:"Inter,sans-serif" }}/>
              <button onClick={() => send()} style={{ background:"#14b8a6", color:"#fff", border:"none", borderRadius:9, padding:"8px 13px", cursor:"pointer", fontWeight:700 }}>→</button>
            </div>
          </div>
        )}
      </div>
      <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}`}</style>
    </>
  );
}

function AppInner() {
  const [showOB, setShowOB] = useState(() => {
    try { return !localStorage.getItem("aidler_ob_therapie"); } catch { return true; }
  });
  return (
    <div style={{ background:"#060e1a", minHeight:"100vh", fontFamily:"Inter,-apple-system,sans-serif", color:"#f1f5f9" }}>
      {showOB && <Onboarding onDone={() => { try { localStorage.setItem("aidler_ob_therapie","done"); } catch {} setShowOB(false); }} />}
      <Nav />
      <Routes>
        <Route path="/"           element={<Landing />} />
        <Route path="/dashboard"  element={<Dashboard />} />
        <Route path="/termine"    element={<Termine />} />
        <Route path="/patienten"  element={<Patienten />} />
        <Route path="/abrechnung" element={<Abrechnung />} />
      </Routes>
      <AIChatWidget />
    </div>
  );
}

export default function App() {
  return <BrowserRouter><ToastProvider><AppInner /></ToastProvider></BrowserRouter>;
}
