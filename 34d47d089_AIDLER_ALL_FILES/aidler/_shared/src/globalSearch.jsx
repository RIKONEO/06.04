// ============================================================
// AIDLER SHARED — Global Search (Cmd+K / Ctrl+K)
// ============================================================
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

export function useGlobalSearch(items) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(o => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return { open, setOpen };
}

export function GlobalSearch({ open, setOpen, items = [], accentColor = "#6366f1" }) {
  const [q, setQ] = useState("");
  const nav = useNavigate();

  const filtered = q.trim()
    ? items.filter(i =>
        i.label.toLowerCase().includes(q.toLowerCase()) ||
        (i.sub || "").toLowerCase().includes(q.toLowerCase())
      )
    : items;

  const go = (item) => {
    if (item.path) nav(item.path);
    if (item.action) item.action();
    setOpen(false);
    setQ("");
  };

  useEffect(() => { if (!open) setQ(""); }, [open]);

  if (!open) return null;

  return (
    <div onClick={() => setOpen(false)}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 9000, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 120, backdropFilter: "blur(4px)" }}>
      <div onClick={e => e.stopPropagation()}
        style={{ background: "#0f172a", border: `1px solid ${accentColor}44`, borderRadius: 18, width: "100%", maxWidth: 540, boxShadow: "0 24px 64px rgba(0,0,0,0.6)", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", borderBottom: "1px solid #1e293b" }}>
          <span style={{ color: "#475569", fontSize: 18 }}>🔍</span>
          <input autoFocus value={q} onChange={e => setQ(e.target.value)}
            placeholder="Suchen... (ESC zum Schließen)"
            style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "#fff", fontSize: 16, fontFamily: "Inter, sans-serif" }} />
          <kbd style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 6, padding: "2px 8px", fontSize: 11, color: "#64748b" }}>ESC</kbd>
        </div>
        <div style={{ maxHeight: 380, overflowY: "auto" }}>
          {filtered.length === 0 && (
            <div style={{ padding: "32px", textAlign: "center", color: "#475569", fontSize: 14 }}>Keine Ergebnisse für "{q}"</div>
          )}
          {filtered.map((item, i) => (
            <div key={i} onClick={() => go(item)}
              style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 20px", cursor: "pointer", borderBottom: "1px solid rgba(255,255,255,0.03)" }}
              onMouseEnter={e => e.currentTarget.style.background = `${accentColor}11`}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <span style={{ fontSize: 20, flexShrink: 0 }}>{item.icon || "📄"}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#f1f5f9" }}>{item.label}</div>
                {item.sub && <div style={{ fontSize: 12, color: "#64748b" }}>{item.sub}</div>}
              </div>
              {item.tag && <span style={{ marginLeft: "auto", background: accentColor + "22", color: accentColor, borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 700 }}>{item.tag}</span>}
            </div>
          ))}
        </div>
        <div style={{ padding: "10px 20px", borderTop: "1px solid #1e293b", display: "flex", gap: 16 }}>
          <span style={{ fontSize: 11, color: "#334155" }}>↑↓ navigieren</span>
          <span style={{ fontSize: 11, color: "#334155" }}>↵ öffnen</span>
          <span style={{ fontSize: 11, color: "#334155" }}>ESC schließen</span>
          <span style={{ fontSize: 11, color: "#334155", marginLeft: "auto" }}>⌘K öffnen</span>
        </div>
      </div>
    </div>
  );
}
