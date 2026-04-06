import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback, createContext, useContext } from "react";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Auftraege from "./pages/Auftraege";
import Kunden from "./pages/Kunden";
import Rechnung from "./pages/Rechnung";

// ═══════════════════════════════════════════════
// 1. TOAST SYSTEM
// ═══════════════════════════════════════════════
const ToastCtx = createContext(null);
export const useToast = () => useContext(ToastCtx);

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const add = useCallback((msg, type = "success", duration = 3500) => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), duration);
  }, []);
  const COLORS = { success: "#22c55e", error: "#ef4444", info: "#6366f1", warning: "#f59e0b" };
  const ICONS  = { success: "✓", error: "✕", info: "ℹ", warning: "⚠" };
  return (
    <ToastCtx.Provider value={add}>
      {children}
      <div style={{ position:"fixed", bottom:80, right:24, zIndex:9999, display:"flex", flexDirection:"column", gap:8, maxWidth:320 }}>
        {toasts.map(t => (
          <div key={t.id} onClick={() => setToasts(ts => ts.filter(x => x.id !== t.id))}
            style={{ background:"#0f172a", border:`1px solid ${COLORS[t.type]}44`, borderLeft:`3px solid ${COLORS[t.type]}`, borderRadius:12, padding:"11px 15px", display:"flex", gap:10, cursor:"pointer", animation:"slideIn .2s ease", boxShadow:"0 8px 24px rgba(0,0,0,.4)" }}>
            <span style={{ color:COLORS[t.type], fontWeight:900, fontSize:14 }}>{ICONS[t.type]}</span>
            <span style={{ fontSize:13, color:"#e2e8f0", lineHeight:1.5 }}>{t.msg}</span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

// ═══════════════════════════════════════════════
// 2. THEME CONTEXT (Dark / Light)
// ═══════════════════════════════════════════════
const ThemeCtx = createContext(null);
export const useTheme = () => useContext(ThemeCtx);

function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("aidler_theme") !== "light"; } catch { return true; }
  });
  const toggle = () => setDark(d => {
    try { localStorage.setItem("aidler_theme", d ? "light" : "dark"); } catch {}
    return !d;
  });
  const theme = {
    dark,
    bg: dark ? "#080f1a" : "#f1f5f9",
    surface: dark ? "#0f172a" : "#ffffff",
    border: dark ? "#1e293b" : "#e2e8f0",
    text: dark ? "#f1f5f9" : "#0f172a",
    muted: dark ? "#64748b" : "#94a3b8",
    accent: "#f97316",
  };
  return <ThemeCtx.Provider value={{ ...theme, toggle }}>{children}</ThemeCtx.Provider>;
}

// ═══════════════════════════════════════════════
// 3. GLOBAL SEARCH (Cmd+K)
// ═══════════════════════════════════════════════
const SEARCH_ITEMS = [
  { icon:"📊", label:"Dashboard", sub:"Übersicht & Statistiken", path:"/dashboard", tag:"Seite" },
  { icon:"🔧", label:"Aufträge", sub:"Alle Aufträge verwalten", path:"/auftraege", tag:"Seite" },
  { icon:"👤", label:"Kunden", sub:"Kundenkartei durchsuchen", path:"/kunden", tag:"Seite" },
  { icon:"🧾", label:"Rechnung erstellen", sub:"Neue Rechnung schreiben", path:"/rechnung", tag:"Seite" },
  { icon:"➕", label:"Neuer Auftrag", sub:"Schnell einen Auftrag anlegen", path:"/auftraege", tag:"Aktion" },
  { icon:"📥", label:"PDF exportieren", sub:"Aktuelle Rechnung als PDF", path:"/rechnung", tag:"Aktion" },
  { icon:"📊", label:"Umsatzbericht", sub:"April 2026 Auswertung", path:"/dashboard", tag:"Bericht" },
  { icon:"⚙️", label:"Einstellungen", sub:"Firmendaten & Präferenzen", path:"/dashboard", tag:"Seite" },
];

function GlobalSearch({ open, setOpen }) {
  const [q, setQ] = useState("");
  const nav = useNavigate();
  const [sel, setSel] = useState(0);

  const filtered = q.trim() ? SEARCH_ITEMS.filter(i =>
    i.label.toLowerCase().includes(q.toLowerCase()) ||
    (i.sub||"").toLowerCase().includes(q.toLowerCase())
  ) : SEARCH_ITEMS;

  useEffect(() => { setSel(0); }, [q]);

  useEffect(() => {
    const h = (e) => {
      if (!open) return;
      if (e.key === "ArrowDown") { e.preventDefault(); setSel(s => Math.min(s+1, filtered.length-1)); }
      if (e.key === "ArrowUp")   { e.preventDefault(); setSel(s => Math.max(s-1, 0)); }
      if (e.key === "Enter")     { e.preventDefault(); go(filtered[sel]); }
      if (e.key === "Escape")    { setOpen(false); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, filtered, sel]);

  const go = (item) => {
    if (!item) return;
    nav(item.path);
    setOpen(false);
    setQ("");
  };

  if (!open) return null;
  return (
    <div onClick={() => setOpen(false)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.75)", zIndex:9000, display:"flex", alignItems:"flex-start", justifyContent:"center", paddingTop:100, backdropFilter:"blur(6px)" }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:"#0f172a", border:"1px solid rgba(249,115,22,.3)", borderRadius:18, width:"100%", maxWidth:520, boxShadow:"0 24px 64px rgba(0,0,0,.7)", overflow:"hidden" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, padding:"16px 20px", borderBottom:"1px solid #1e293b" }}>
          <span style={{ color:"#475569", fontSize:18 }}>🔍</span>
          <input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Suchen…" style={{ flex:1, background:"transparent", border:"none", outline:"none", color:"#fff", fontSize:16, fontFamily:"Inter,sans-serif" }} />
          <kbd style={{ background:"#1e293b", border:"1px solid #334155", borderRadius:6, padding:"2px 8px", fontSize:11, color:"#64748b" }}>ESC</kbd>
        </div>
        <div style={{ maxHeight:340, overflowY:"auto" }}>
          {filtered.length === 0 && <div style={{ padding:32, textAlign:"center", color:"#475569", fontSize:14 }}>Keine Ergebnisse für „{q}"</div>}
          {filtered.map((item, i) => (
            <div key={i} onClick={()=>go(item)}
              style={{ display:"flex", gap:12, alignItems:"center", padding:"12px 20px", cursor:"pointer", background: i===sel ? "rgba(249,115,22,.1)" : "transparent", borderBottom:"1px solid rgba(255,255,255,.03)" }}
              onMouseEnter={()=>setSel(i)}>
              <span style={{ fontSize:20 }}>{item.icon}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:14, color:"#f1f5f9" }}>{item.label}</div>
                <div style={{ fontSize:12, color:"#64748b" }}>{item.sub}</div>
              </div>
              <span style={{ background:"rgba(249,115,22,.15)", color:"#f97316", borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:700 }}>{item.tag}</span>
            </div>
          ))}
        </div>
        <div style={{ padding:"8px 20px", borderTop:"1px solid #1e293b", display:"flex", gap:16 }}>
          {["↑↓ navigieren","↵ öffnen","ESC schließen","⌘K öffnen"].map(t=><span key={t} style={{ fontSize:11, color:"#334155" }}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// 4. AI CHAT WIDGET
// ═══════════════════════════════════════════════
const BOT = {
  default: "Wie kann ich Ihnen helfen?",
  preis: "HandwerkPro kostet ab 79€/Monat. 30 Tage kostenlos — keine Kreditkarte nötig!",
  rechnung: "Unter 'Rechnung' können Sie in unter 30 Sekunden eine druckfertige Rechnung erstellen und direkt per E-Mail senden.",
  auftrag: "Neue Aufträge anlegen Sie unter 'Aufträge' → '+ Neuer Auftrag'. Einfach Kundename und Leistung eingeben.",
  datev: "Ja! Alle Rechnungen können als DATEV-kompatible Datei exportiert werden.",
  support: "Unser Support ist Mo–Fr 8–18 Uhr erreichbar. Business-Kunden haben zusätzlich Telefonischen Support.",
};
function getReply(msg) {
  const l = msg.toLowerCase();
  if (l.includes("preis")||l.includes("kostet")||l.includes("euro")) return BOT.preis;
  if (l.includes("rechnung")||l.includes("invoice")) return BOT.rechnung;
  if (l.includes("auftrag")) return BOT.auftrag;
  if (l.includes("datev")||l.includes("steuer")) return BOT.datev;
  if (l.includes("support")||l.includes("hilfe")||l.includes("problem")) return BOT.support;
  return BOT.default;
}

function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ role:"bot", text:"Hallo! Ich bin HandwerkPro-Assistent 🔨 Wie kann ich helfen?" }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(0);

  const send = (text) => {
    const m = text || input.trim(); if (!m) return;
    setInput("");
    setMsgs(ms => [...ms, { role:"user", text:m }]);
    setTyping(true);
    setTimeout(() => {
      setMsgs(ms => [...ms, { role:"bot", text:getReply(m) }]);
      setTyping(false);
      if (!open) setUnread(u=>u+1);
    }, 900);
  };

  return (
    <>
      <div style={{ position:"fixed", bottom:24, right:24, zIndex:8000 }}>
        {!open ? (
          <button onClick={()=>{setOpen(true);setUnread(0);}} style={{ width:52, height:52, borderRadius:"50%", background:"linear-gradient(135deg,#f97316,#ea580c)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, boxShadow:"0 4px 20px rgba(249,115,22,.5)", position:"relative" }}>
            🤖
            {unread>0 && <div style={{ position:"absolute", top:-3, right:-3, width:18, height:18, borderRadius:"50%", background:"#ef4444", color:"#fff", fontSize:10, fontWeight:900, display:"flex", alignItems:"center", justifyContent:"center" }}>{unread}</div>}
          </button>
        ) : (
          <div style={{ width:320, background:"#0a0f1a", border:"1px solid rgba(249,115,22,.25)", borderRadius:18, boxShadow:"0 20px 60px rgba(0,0,0,.6)", display:"flex", flexDirection:"column" }}>
            <div style={{ background:"rgba(249,115,22,.08)", borderBottom:"1px solid rgba(249,115,22,.15)", padding:"12px 16px", display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:34, height:34, borderRadius:"50%", background:"linear-gradient(135deg,#f97316,#ea580c)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>🤖</div>
              <div>
                <div style={{ fontWeight:800, fontSize:13, color:"#f1f5f9" }}>HandwerkPro AI</div>
                <div style={{ display:"flex", alignItems:"center", gap:5 }}><div style={{ width:6, height:6, borderRadius:"50%", background:"#22c55e" }}/><span style={{ fontSize:11, color:"#22c55e" }}>Online</span></div>
              </div>
              <button onClick={()=>setOpen(false)} style={{ marginLeft:"auto", background:"none", border:"none", color:"#64748b", cursor:"pointer", fontSize:20 }}>×</button>
            </div>
            <div style={{ flex:1, overflowY:"auto", padding:14, maxHeight:260, display:"flex", flexDirection:"column", gap:8 }}>
              {msgs.map((m,i) => (
                <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start", gap:7 }}>
                  {m.role==="bot" && <div style={{ width:26, height:26, borderRadius:"50%", background:"rgba(249,115,22,.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, flexShrink:0 }}>🔨</div>}
                  <div style={{ background:m.role==="bot"?"#1e293b":"#f97316", borderRadius:m.role==="bot"?"4px 12px 12px 12px":"12px 4px 12px 12px", padding:"9px 13px", maxWidth:"80%", fontSize:13, color:"#e2e8f0", lineHeight:1.5 }}>{m.text}</div>
                </div>
              ))}
              {typing && <div style={{ display:"flex", gap:7 }}><div style={{ width:26, height:26, borderRadius:"50%", background:"rgba(249,115,22,.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13 }}>🔨</div><div style={{ background:"#1e293b", borderRadius:"4px 12px 12px 12px", padding:"10px 14px", display:"flex", gap:4 }}>{[0,1,2].map(i=><div key={i} style={{ width:6, height:6, borderRadius:"50%", background:"#f97316", animation:`bounce 1s ${i*.2}s infinite` }}/>)}</div></div>}
            </div>
            <div style={{ padding:"8px 10px", display:"flex", gap:5, flexWrap:"wrap", borderTop:"1px solid #1e293b" }}>
              {["Preise?","Rechnung erstellen?","DATEV?"].map(q=><button key={q} onClick={()=>send(q)} style={{ background:"rgba(249,115,22,.12)", color:"#f97316", border:"1px solid rgba(249,115,22,.25)", borderRadius:100, padding:"3px 9px", cursor:"pointer", fontSize:11, fontWeight:600 }}>{q}</button>)}
            </div>
            <div style={{ padding:"9px 10px", borderTop:"1px solid #1e293b", display:"flex", gap:7 }}>
              <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Frage stellen…" style={{ flex:1, background:"#1e293b", border:"1px solid #334155", borderRadius:9, padding:"8px 11px", color:"#fff", fontSize:13, outline:"none", fontFamily:"Inter,sans-serif" }}/>
              <button onClick={()=>send()} style={{ background:"#f97316", color:"#fff", border:"none", borderRadius:9, padding:"8px 13px", cursor:"pointer", fontWeight:700 }}>→</button>
            </div>
          </div>
        )}
      </div>
      <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}} @keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}`}</style>
    </>
  );
}

// ═══════════════════════════════════════════════
// 5. ONBOARDING
// ═══════════════════════════════════════════════
const ONBOARDING_STEPS = [
  { icon:"🔨", title:"Willkommen bei HandwerkPro!", desc:"Ihr digitales Büro — Aufträge, Kunden, Rechnungen, alles an einem Ort. Setup dauert 5 Minuten.", highlight:"Keine IT-Kenntnisse nötig. Einfach einschalten und loslegen." },
  { icon:"👤", title:"Erstellen Sie Ihren ersten Kunden", desc:"Gehen Sie zu 'Kunden' und legen Sie Ihren ersten Kunden an. Alle Kontaktdaten und Auftragshistorie werden automatisch gespeichert." },
  { icon:"🔧", title:"Ersten Auftrag anlegen", desc:"Unter 'Aufträge' können Sie mit einem Klick einen neuen Auftrag erstellen. Datum, Leistung, Status — alles sauber dokumentiert." },
  { icon:"🧾", title:"Rechnung in 30 Sekunden", desc:"Aus einem Auftrag wird mit einem Klick eine druckfertige Rechnung. DATEV-Export und E-Mail-Versand inklusive.", highlight:"⌘K drücken für Schnellsuche · 🤖 AI-Chat unten rechts für Hilfe" },
];

function OnboardingModal({ onDone }) {
  const [step, setStep] = useState(0);
  const cur = ONBOARDING_STEPS[step];
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.85)", zIndex:10000, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(8px)" }}>
      <div style={{ background:"#0a0f1a", border:"1px solid rgba(249,115,22,.35)", borderRadius:22, padding:40, maxWidth:460, width:"90%", textAlign:"center" }}>
        <div style={{ display:"flex", gap:6, justifyContent:"center", marginBottom:28 }}>
          {ONBOARDING_STEPS.map((_,i)=><div key={i} style={{ height:4, flex:1, borderRadius:100, background:i<=step?"#f97316":"#1e293b", transition:"background .3s", maxWidth:36 }}/>)}
        </div>
        <div style={{ fontSize:52, marginBottom:18 }}>{cur.icon}</div>
        <h2 style={{ fontSize:21, fontWeight:900, margin:"0 0 12px", color:"#f1f5f9" }}>{cur.title}</h2>
        <p style={{ fontSize:15, color:"#64748b", lineHeight:1.7, margin:"0 0 24px" }}>{cur.desc}</p>
        {cur.highlight && <div style={{ background:"rgba(249,115,22,.08)", border:"1px solid rgba(249,115,22,.2)", borderRadius:10, padding:"10px 14px", marginBottom:22, fontSize:13, color:"#94a3b8" }}>💡 {cur.highlight}</div>}
        <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
          {step>0 && <button onClick={()=>setStep(s=>s-1)} style={{ background:"transparent", color:"#64748b", border:"1px solid #334155", borderRadius:11, padding:"11px 22px", fontWeight:600, cursor:"pointer" }}>← Zurück</button>}
          <button onClick={()=>{ if(step<ONBOARDING_STEPS.length-1) setStep(s=>s+1); else onDone(); }} style={{ background:"linear-gradient(135deg,#f97316,#ea580c)", color:"#fff", border:"none", borderRadius:11, padding:"11px 28px", fontWeight:700, cursor:"pointer", fontSize:15 }}>
            {step===ONBOARDING_STEPS.length-1?"🚀 Loslegen!":"Weiter →"}
          </button>
        </div>
        <button onClick={onDone} style={{ marginTop:14, background:"none", border:"none", color:"#334155", cursor:"pointer", fontSize:12 }}>Überspringen</button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// NAV + MAIN
// ═══════════════════════════════════════════════
function Nav({ onSearch }) {
  const loc = useLocation();
  const { dark, toggle, surface, border, text, muted } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  if (loc.pathname === "/") return null;

  const links = [
    { to:"/dashboard", label:"📊 Dashboard" },
    { to:"/auftraege", label:"🔧 Aufträge" },
    { to:"/kunden",    label:"👤 Kunden" },
    { to:"/rechnung",  label:"🧾 Rechnung" },
  ];

  return (
    <nav style={{ background:surface, borderBottom:`1px solid ${border}`, padding:"0 20px", display:"flex", alignItems:"center", height:56, gap:4, position:"sticky", top:0, zIndex:100, transition:"background .2s" }}>
      <Link to="/" style={{ display:"flex", alignItems:"center", gap:8, textDecoration:"none", marginRight:20 }}>
        <div style={{ width:30, height:30, borderRadius:8, background:"linear-gradient(135deg,#f97316,#fb923c)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>🔨</div>
        <span style={{ fontWeight:900, color:text, fontSize:15 }}>HandwerkPro</span>
      </Link>

      {/* DESKTOP LINKS */}
      <div style={{ display:"flex", gap:4, flex:1 }} className="desktop-nav">
        {links.map(l=>(
          <Link key={l.to} to={l.to} style={{ textDecoration:"none", padding:"6px 12px", borderRadius:8, background:loc.pathname===l.to?"rgba(249,115,22,.15)":"transparent", color:loc.pathname===l.to?"#fb923c":muted, fontWeight:600, fontSize:13 }}>{l.label}</Link>
        ))}
      </div>

      <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:8 }}>
        {/* SEARCH BUTTON */}
        <button onClick={onSearch} style={{ display:"flex", alignItems:"center", gap:8, background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.08)", borderRadius:9, padding:"6px 12px", color:muted, cursor:"pointer", fontSize:13 }}>
          🔍 <span style={{ fontSize:11 }}>Suchen</span>
          <kbd style={{ background:"rgba(255,255,255,.06)", borderRadius:4, padding:"1px 6px", fontSize:10, color:"#475569" }}>⌘K</kbd>
        </button>
        {/* THEME TOGGLE */}
        <button onClick={toggle} title="Theme umschalten" style={{ background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.08)", borderRadius:9, padding:"6px 10px", color:muted, cursor:"pointer", fontSize:15 }}>
          {dark ? "☀️" : "🌙"}
        </button>
        {/* AVATAR */}
        <div style={{ width:30, height:30, borderRadius:"50%", background:"linear-gradient(135deg,#f97316,#fb923c)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"#fff", cursor:"pointer" }}>M</div>
      </div>
    </nav>
  );
}

// ═══════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════
function AppInner() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(() => {
    try { return !localStorage.getItem("aidler_onboarding_hwp"); } catch { return true; }
  });
  const { bg } = useTheme();

  // Cmd+K global shortcut
  useEffect(() => {
    const h = (e) => {
      if ((e.metaKey||e.ctrlKey) && e.key==="k") { e.preventDefault(); setSearchOpen(o=>!o); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  const doneOnboarding = () => {
    try { localStorage.setItem("aidler_onboarding_hwp","done"); } catch {}
    setShowOnboarding(false);
  };

  return (
    <div style={{ background:bg, minHeight:"100vh", transition:"background .2s", fontFamily:"Inter,-apple-system,sans-serif", color:"#f1f5f9" }}>
      {showOnboarding && <OnboardingModal onDone={doneOnboarding} />}
      <Nav onSearch={()=>setSearchOpen(true)} />
      <GlobalSearch open={searchOpen} setOpen={setSearchOpen} />
      <Routes>
        <Route path="/"           element={<Landing />} />
        <Route path="/dashboard"  element={<Dashboard />} />
        <Route path="/auftraege"  element={<Auftraege />} />
        <Route path="/kunden"     element={<Kunden />} />
        <Route path="/rechnung"   element={<Rechnung />} />
      </Routes>
      <AIChatWidget />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          <AppInner />
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
