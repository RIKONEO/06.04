import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { useState, useCallback, createContext, useContext, useEffect } from "react";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Reviews from "./pages/Reviews";
import Kampagnen from "./pages/Kampagnen";

const ToastCtx = createContext(null);
export const useToast = () => useContext(ToastCtx);
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const add = useCallback((msg, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3800);
  }, []);
  const C = { success:"#22c55e", error:"#ef4444", info:"#6366f1", warning:"#f59e0b" };
  const I = { success:"✓", error:"✕", info:"ℹ", warning:"⚠" };
  return (
    <ToastCtx.Provider value={add}>
      {children}
      <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999, display:"flex", flexDirection:"column", gap:8, maxWidth:320 }}>
        {toasts.map(t => (
          <div key={t.id} onClick={() => setToasts(ts => ts.filter(x => x.id !== t.id))}
            style={{ background:"#0a0f1a", border:`1px solid ${C[t.type]}44`, borderLeft:`3px solid ${C[t.type]}`, borderRadius:12, padding:"11px 16px", display:"flex", gap:10, cursor:"pointer", animation:"slideIn .2s ease", boxShadow:"0 8px 32px rgba(0,0,0,.5)" }}>
            <span style={{ color:C[t.type], fontWeight:900, fontSize:14 }}>{I[t.type]}</span>
            <span style={{ fontSize:13, color:"#e2e8f0", lineHeight:1.5 }}>{t.msg}</span>
          </div>
        ))}
      </div>
      <style>{`@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}`}</style>
    </ToastCtx.Provider>
  );
}

function Nav() {
  const loc = useLocation();
  const [mob, setMob] = useState(false);
  if (loc.pathname === "/") return null;
  const links = [
    { to:"/dashboard", l:"📊 Dashboard" },
    { to:"/reviews",   l:"⭐ Bewertungen" },
    { to:"/kampagnen", l:"📱 Kampagnen" },
  ];
  return (
    <>
      <nav style={{ background:"#07090f", borderBottom:"1px solid #1a1f2e", padding:"0 20px", height:56, display:"flex", alignItems:"center", gap:6, position:"sticky", top:0, zIndex:100 }}>
        <Link to="/" style={{ textDecoration:"none", display:"flex", alignItems:"center", gap:8, marginRight:20 }}>
          <div style={{ width:32, height:32, borderRadius:9, background:"linear-gradient(135deg,#6366f1,#8b5cf6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:15 }}>⭐</div>
          <span style={{ fontWeight:900, color:"#f1f5f9", fontSize:15 }}>BewertungsKI</span>
          <span style={{ fontSize:10, color:"#6366f1", fontWeight:700, background:"rgba(99,102,241,.12)", borderRadius:4, padding:"2px 6px" }}>by AIDLER</span>
        </Link>
        <div style={{ display:"flex", gap:4, flex:1 }}>
          {links.map(({to,l}) => (
            <Link key={to} to={to} style={{ textDecoration:"none", padding:"6px 13px", borderRadius:8, background:loc.pathname===to?"rgba(99,102,241,.15)":"transparent", color:loc.pathname===to?"#818cf8":"#64748b", fontWeight:600, fontSize:13 }}>{l}</Link>
          ))}
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ background:"rgba(34,197,94,.08)", border:"1px solid rgba(34,197,94,.2)", borderRadius:8, padding:"5px 12px", fontSize:12, color:"#22c55e", fontWeight:600, display:"flex", alignItems:"center", gap:6 }}>
            <div style={{ width:6, height:6, borderRadius:"50%", background:"#22c55e" }}/>4,6★ aktuell
          </div>
          <div style={{ width:30, height:30, borderRadius:"50%", background:"linear-gradient(135deg,#6366f1,#8b5cf6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"#fff" }}>R</div>
        </div>
      </nav>
    </>
  );
}

// AI CHAT
function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ role:"bot", text:"Hallo! Ich bin Ihr BewertungsKI-Assistent ⭐ Wie kann ich helfen?" }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(1);

  const REPLIES = {
    preis:"BewertungsKI kostet ab €49/Monat. Business (€99) inkludiert AI-Antworten, Competitor-Monitoring und White-Label-QR-Codes.",
    sms:"SMS-Versand läuft über einen deutschen Provider (Sinch DE) — DSGVO-konform, mit Opt-out-Link. Ca. €0,07/SMS.",
    google:"Wir verbinden uns mit Ihrer Google Business Profile API. Neue Bewertungen erscheinen sofort in Ihrem Dashboard — mit AI-generierter Antwort.",
    ai:"Die AI analysiert den Ton jeder Bewertung und antwortet in Ihrem persönlichen Stil. Sie können Antworten in 1 Klick genehmigen oder anpassen.",
    default:"Ich helfe bei Fragen zu Bewertungsmanagement, SMS-Versand, Google-Integration und Preisen."
  };

  const send = (text) => {
    const m = text || input.trim(); if(!m) return;
    setInput("");
    setMsgs(ms => [...ms, {role:"user",text:m}]);
    setTyping(true);
    setTimeout(() => {
      const l = m.toLowerCase();
      const reply = l.includes("preis")||l.includes("kost") ? REPLIES.preis
        : l.includes("sms") ? REPLIES.sms
        : l.includes("google") ? REPLIES.google
        : l.includes("ai")||l.includes("antwort") ? REPLIES.ai
        : REPLIES.default;
      setMsgs(ms=>[...ms,{role:"bot",text:reply}]);
      setTyping(false);
      if(!open) setUnread(u=>u+1);
    }, 1000);
  };

  return (
    <>
      <div style={{ position:"fixed", bottom:24, right:24, zIndex:8000 }}>
        {!open ? (
          <button onClick={()=>{setOpen(true);setUnread(0);}} style={{ width:52,height:52,borderRadius:"50%",background:"linear-gradient(135deg,#6366f1,#8b5cf6)",border:"none",cursor:"pointer",fontSize:22,boxShadow:"0 4px 20px rgba(99,102,241,.5)",position:"relative" }}>
            ⭐
            {unread>0 && <div style={{ position:"absolute",top:-3,right:-3,width:18,height:18,borderRadius:"50%",background:"#ef4444",color:"#fff",fontSize:10,fontWeight:900,display:"flex",alignItems:"center",justifyContent:"center" }}>{unread}</div>}
          </button>
        ) : (
          <div style={{ width:320,background:"#07090f",border:"1px solid rgba(99,102,241,.25)",borderRadius:18,boxShadow:"0 20px 60px rgba(0,0,0,.7)",display:"flex",flexDirection:"column" }}>
            <div style={{ background:"rgba(99,102,241,.08)",borderBottom:"1px solid rgba(99,102,241,.15)",padding:"12px 16px",display:"flex",alignItems:"center",gap:10 }}>
              <div style={{ width:34,height:34,borderRadius:"50%",background:"linear-gradient(135deg,#6366f1,#8b5cf6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16 }}>⭐</div>
              <div>
                <div style={{ fontWeight:800,fontSize:13,color:"#f1f5f9" }}>BewertungsKI AI</div>
                <div style={{ fontSize:11,color:"#22c55e",display:"flex",alignItems:"center",gap:4 }}><span style={{ width:5,height:5,borderRadius:"50%",background:"#22c55e",display:"inline-block" }}/>Online</div>
              </div>
              <button onClick={()=>setOpen(false)} style={{ marginLeft:"auto",background:"none",border:"none",color:"#64748b",cursor:"pointer",fontSize:20 }}>×</button>
            </div>
            <div style={{ overflowY:"auto",padding:14,maxHeight:260,display:"flex",flexDirection:"column",gap:8 }}>
              {msgs.map((m,i)=>(
                <div key={i} style={{ display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start",gap:7 }}>
                  {m.role==="bot"&&<div style={{ width:26,height:26,borderRadius:"50%",background:"rgba(99,102,241,.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,flexShrink:0 }}>⭐</div>}
                  <div style={{ background:m.role==="bot"?"#1a1f2e":"#6366f1",borderRadius:m.role==="bot"?"4px 12px 12px 12px":"12px 4px 12px 12px",padding:"9px 13px",maxWidth:"80%",fontSize:13,color:"#e2e8f0",lineHeight:1.5 }}>{m.text}</div>
                </div>
              ))}
              {typing&&<div style={{ display:"flex",gap:5,padding:"10px 14px",background:"#1a1f2e",borderRadius:"4px 12px 12px 12px",width:"fit-content" }}>{[0,1,2].map(i=><div key={i} style={{ width:6,height:6,borderRadius:"50%",background:"#6366f1",animation:`bounce 1s ${i*.2}s infinite` }}/>)}</div>}
            </div>
            <div style={{ padding:"7px 10px",display:"flex",gap:5,flexWrap:"wrap",borderTop:"1px solid #1a1f2e" }}>
              {["Preise?","SMS-Versand?","Google-Integration?","AI-Antworten?"].map(q=><button key={q} onClick={()=>send(q)} style={{ background:"rgba(99,102,241,.12)",color:"#818cf8",border:"1px solid rgba(99,102,241,.25)",borderRadius:100,padding:"3px 9px",cursor:"pointer",fontSize:11,fontWeight:600 }}>{q}</button>)}
            </div>
            <div style={{ padding:"9px 10px",borderTop:"1px solid #1a1f2e",display:"flex",gap:7 }}>
              <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Frage stellen…" style={{ flex:1,background:"#1a1f2e",border:"1px solid #2a2f3e",borderRadius:9,padding:"8px 11px",color:"#fff",fontSize:13,outline:"none",fontFamily:"Inter,sans-serif" }}/>
              <button onClick={()=>send()} style={{ background:"#6366f1",color:"#fff",border:"none",borderRadius:9,padding:"8px 13px",cursor:"pointer",fontWeight:700 }}>→</button>
            </div>
          </div>
        )}
      </div>
      <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}`}</style>
    </>
  );
}

function AppInner() {
  const [showOB, setShowOB] = useState(()=>{ try{return !localStorage.getItem("aidler_ob_bki");}catch{return true;} });
  return (
    <div style={{ background:"#07090f",minHeight:"100vh",fontFamily:"Inter,-apple-system,sans-serif",color:"#f1f5f9" }}>
      {showOB && (
        <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,.88)",zIndex:10000,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(8px)" }}>
          <div style={{ background:"#0a0f1a",border:"1px solid rgba(99,102,241,.3)",borderRadius:22,padding:44,maxWidth:460,width:"90%",textAlign:"center" }}>
            <div style={{ fontSize:54,marginBottom:20 }}>⭐</div>
            <h2 style={{ fontSize:22,fontWeight:900,margin:"0 0 12px",color:"#f1f5f9" }}>Willkommen bei BewertungsKI!</h2>
            <p style={{ fontSize:15,color:"#64748b",lineHeight:1.7,margin:"0 0 24px" }}>Ihr automatisches Google-Bewertungsmanagement. SMS sammeln, AI antwortet, Konkurrenz monitoren.</p>
            <div style={{ background:"rgba(99,102,241,.08)",border:"1px solid rgba(99,102,241,.2)",borderRadius:10,padding:"10px 14px",marginBottom:24,fontSize:13,color:"#94a3b8" }}>💡 Durchschnittlich +28 neue Bewertungen im ersten Monat</div>
            <button onClick={()=>{try{localStorage.setItem("aidler_ob_bki","done");}catch{}setShowOB(false);}} style={{ background:"linear-gradient(135deg,#6366f1,#8b5cf6)",color:"#fff",border:"none",borderRadius:12,padding:"13px 36px",fontWeight:800,cursor:"pointer",fontSize:15 }}>🚀 Loslegen!</button>
          </div>
        </div>
      )}
      <Nav />
      <Routes>
        <Route path="/"          element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reviews"   element={<Reviews />} />
        <Route path="/kampagnen" element={<Kampagnen />} />
      </Routes>
      <AIChatWidget />
    </div>
  );
}

export default function App() {
  return <BrowserRouter><ToastProvider><AppInner /></ToastProvider></BrowserRouter>;
}
