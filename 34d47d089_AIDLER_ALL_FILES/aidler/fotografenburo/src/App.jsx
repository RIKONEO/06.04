import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { useState, useCallback, createContext, useContext } from "react";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Buchungen from "./pages/Buchungen";
import Galerien from "./pages/Galerien";

const ToastCtx = createContext(null);
export const useToast = () => useContext(ToastCtx);
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const add = useCallback((msg, type="success") => {
    const id = Date.now()+Math.random();
    setToasts(t=>[...t,{id,msg,type}]);
    setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),3500);
  },[]);
  const C={success:"#22c55e",error:"#ef4444",info:"#ec4899",warning:"#f59e0b"};
  return (
    <ToastCtx.Provider value={add}>
      {children}
      <div style={{ position:"fixed",bottom:24,right:24,zIndex:9999,display:"flex",flexDirection:"column",gap:8 }}>
        {toasts.map(t=>(
          <div key={t.id} onClick={()=>setToasts(ts=>ts.filter(x=>x.id!==t.id))}
            style={{ background:"#0d0a14",border:`1px solid ${C[t.type]}44`,borderLeft:`3px solid ${C[t.type]}`,borderRadius:12,padding:"11px 16px",display:"flex",gap:10,cursor:"pointer",animation:"sI .2s ease",minWidth:260 }}>
            <span style={{ color:C[t.type],fontWeight:900 }}>✓</span>
            <span style={{ fontSize:13,color:"#e2e8f0" }}>{t.msg}</span>
          </div>
        ))}
      </div>
      <style>{`@keyframes sI{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}`}</style>
    </ToastCtx.Provider>
  );
}

function Nav() {
  const loc = useLocation();
  if(loc.pathname==="/") return null;
  return (
    <nav style={{ background:"#0d0a14",borderBottom:"1px solid #1e1530",padding:"0 20px",height:56,display:"flex",alignItems:"center",gap:6,position:"sticky",top:0,zIndex:100 }}>
      <Link to="/" style={{ textDecoration:"none",display:"flex",alignItems:"center",gap:8,marginRight:20 }}>
        <div style={{ width:32,height:32,borderRadius:9,background:"linear-gradient(135deg,#ec4899,#db2777)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15 }}>📸</div>
        <span style={{ fontWeight:900,color:"#f1f5f9",fontSize:15 }}>FotografenBüro</span>
        <span style={{ fontSize:10,color:"#ec4899",fontWeight:700,background:"rgba(236,72,153,.12)",borderRadius:4,padding:"2px 6px" }}>by AIDLER</span>
      </Link>
      <div style={{ display:"flex",gap:4,flex:1 }}>
        {[{to:"/dashboard",l:"📊 Dashboard"},{to:"/buchungen",l:"📅 Buchungen"},{to:"/galerien",l:"🖼️ Galerien"}].map(({to,l})=>(
          <Link key={to} to={to} style={{ textDecoration:"none",padding:"6px 13px",borderRadius:8,background:loc.pathname===to?"rgba(236,72,153,.15)":"transparent",color:loc.pathname===to?"#f472b6":"#64748b",fontWeight:600,fontSize:13 }}>{l}</Link>
        ))}
      </div>
    </nav>
  );
}
export default function App() {
  return (
    <BrowserRouter><ToastProvider>
      <div style={{ background:"#0a0812",minHeight:"100vh",fontFamily:"Inter,-apple-system,sans-serif",color:"#f1f5f9" }}>
        <Nav />
        <Routes>
          <Route path="/"          element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/buchungen" element={<Buchungen />} />
          <Route path="/galerien"  element={<Galerien />} />
        </Routes>
      </div>
    </ToastProvider></BrowserRouter>
  );
}
