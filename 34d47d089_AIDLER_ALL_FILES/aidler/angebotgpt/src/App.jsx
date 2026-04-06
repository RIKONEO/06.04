import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { useState, useCallback, createContext, useContext } from "react";
import Landing from "./pages/Landing";
import Generator from "./pages/Generator";
import Vorlagen from "./pages/Vorlagen";

const ToastCtx = createContext(null);
export const useToast = () => useContext(ToastCtx);
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const add = useCallback((msg, type="success") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);
  const C = { success:"#22c55e", error:"#ef4444", info:"#6366f1", warning:"#f59e0b" };
  return (
    <ToastCtx.Provider value={add}>
      {children}
      <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999, display:"flex", flexDirection:"column", gap:8 }}>
        {toasts.map(t => (
          <div key={t.id} onClick={() => setToasts(ts => ts.filter(x => x.id !== t.id))}
            style={{ background:"#0a1a0f", border:`1px solid ${C[t.type]}44`, borderLeft:`3px solid ${C[t.type]}`, borderRadius:12, padding:"11px 15px", display:"flex", gap:10, cursor:"pointer", boxShadow:"0 8px 24px rgba(0,0,0,.4)" }}>
            <span style={{ color:C[t.type], fontWeight:900 }}>{t.type==="success"?"✓":t.type==="error"?"✕":"ℹ"}</span>
            <span style={{ fontSize:13, color:"#e2e8f0" }}>{t.msg}</span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

function Nav() {
  const loc = useLocation();
  if (loc.pathname === "/") return null;
  return (
    <nav style={{ background:"#0a1a0f", borderBottom:"1px solid #1a3a20", padding:"0 20px", height:56, display:"flex", alignItems:"center", gap:4, position:"sticky", top:0, zIndex:100 }}>
      <Link to="/" style={{ textDecoration:"none", display:"flex", alignItems:"center", gap:8, marginRight:20 }}>
        <div style={{ width:30, height:30, borderRadius:8, background:"linear-gradient(135deg,#22c55e,#16a34a)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>✍️</div>
        <span style={{ fontWeight:900, color:"#f1f5f9", fontSize:15 }}>AngebotGPT</span>
        <span style={{ fontSize:10, color:"#22c55e", fontWeight:700, background:"rgba(34,197,94,.1)", borderRadius:4, padding:"2px 6px" }}>by AIDLER</span>
      </Link>
      {[{to:"/generator",l:"✍️ Angebot erstellen"},{to:"/vorlagen",l:"📋 Vorlagen"}].map(({to,l}) => (
        <Link key={to} to={to} style={{ textDecoration:"none", padding:"6px 12px", borderRadius:8, background:loc.pathname===to?"rgba(34,197,94,.15)":"transparent", color:loc.pathname===to?"#22c55e":"#64748b", fontWeight:600, fontSize:13 }}>{l}</Link>
      ))}
      <div style={{ marginLeft:"auto", display:"flex", gap:8, alignItems:"center" }}>
        <div style={{ width:28, height:28, borderRadius:"50%", background:"linear-gradient(135deg,#22c55e,#16a34a)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"#fff" }}>R</div>
        <span style={{ fontSize:13, color:"#64748b" }}>Mustermann GmbH</span>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <div style={{ background:"#060e08", minHeight:"100vh", fontFamily:"Inter,-apple-system,sans-serif", color:"#f1f5f9" }}>
          <Nav />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/generator" element={<Generator />} />
            <Route path="/vorlagen" element={<Vorlagen />} />
          </Routes>
        </div>
      </ToastProvider>
    </BrowserRouter>
  );
}
