// ============================================================
// AIDLER SHARED — Toast Notification System
// Użycie: import { useToast, ToastContainer } from './toast'
// ============================================================
import { useState, useCallback, createContext, useContext, useEffect } from "react";

const ToastCtx = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const add = useCallback((msg, type = "success", duration = 3500) => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), duration);
  }, []);

  const remove = useCallback((id) => setToasts(t => t.filter(x => x.id !== id)), []);

  const ICONS = { success: "✓", error: "✕", info: "ℹ", warning: "⚠" };
  const COLORS = { success: "#22c55e", error: "#ef4444", info: "#6366f1", warning: "#f59e0b" };

  return (
    <ToastCtx.Provider value={add}>
      {children}
      <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8, maxWidth: 340 }}>
        {toasts.map(t => (
          <div key={t.id} onClick={() => remove(t.id)}
            style={{ background: "#0f172a", border: `1px solid ${COLORS[t.type]}44`, borderLeft: `3px solid ${COLORS[t.type]}`, borderRadius: 12, padding: "12px 16px", display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer", animation: "slideIn 0.2s ease", boxShadow: "0 8px 24px rgba(0,0,0,0.4)" }}>
            <span style={{ color: COLORS[t.type], fontWeight: 900, fontSize: 14, flexShrink: 0 }}>{ICONS[t.type]}</span>
            <span style={{ fontSize: 13, color: "#e2e8f0", lineHeight: 1.5 }}>{t.msg}</span>
          </div>
        ))}
      </div>
      <style>{`@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>
    </ToastCtx.Provider>
  );
}

export const useToast = () => useContext(ToastCtx);
