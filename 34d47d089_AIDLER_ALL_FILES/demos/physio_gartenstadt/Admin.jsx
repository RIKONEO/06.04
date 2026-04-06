import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "@/api/entities";

const STATUS_COLORS = { "Neu": "#3b82f6", "Bestätigt": "#22c55e", "In Arbeit": "#a855f7", "Abgeschlossen": "#6b7280", "Storniert": "#ef4444" };

export default function Admin() {
  const navigate = useNavigate();
  const [auth, setAuth] = useState(false);
  const [pw, setPw] = useState("");
  const [appointments, setAppointments] = useState([]);
  const [tab, setTab] = useState("today");

  useEffect(() => { if (auth) load(); }, [auth]);

  const load = async () => setAppointments(await Appointment.list());

  const updateStatus = async (id, status) => {
    await Appointment.update(id, { status });
    load();
  };

  if (!auth) return (
    <div style={{ background: "#0a0f1a", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Segoe UI', Arial, sans-serif" }}>
      <div style={{ background: "#111827", border: "1px solid #1e2535", borderRadius: 16, padding: 40, maxWidth: 360, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>🔐</div>
        <h2 style={{ color: "#fff", fontSize: 20, marginBottom: 4 }}>Admin-Bereich</h2>
        <p style={{ color: "#6b7280", fontSize: 13, marginBottom: 24 }}>Physiotherapie Gartenstadt</p>
        <input type="password" value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === "Enter" && pw === "demo2024" && setAuth(true)} placeholder="Passwort..." style={{ width: "100%", background: "#0a0f1a", border: "1px solid #1e2535", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 14, boxSizing: "border-box", marginBottom: 12 }} />
        <button onClick={() => pw === "demo2024" && setAuth(true)} style={{ width: "100%", background: "#2563EB", color: "#fff", border: "none", borderRadius: 8, padding: 12, fontWeight: 700, cursor: "pointer" }}>Einloggen</button>
        <p style={{ color: "#4b5563", fontSize: 12, marginTop: 12 }}>Passwort: demo2024</p>
      </div>
    </div>
  );

  const today = new Date().toISOString().split("T")[0];
  const todayList = appointments.filter(a => a.preferred_date === today);
  const newList = appointments.filter(a => a.status === "Neu");
  const shown = tab === "today" ? todayList : tab === "new" ? newList : appointments;

  return (
    <div style={{ background: "#0a0f1a", minHeight: "100vh", fontFamily: "'Segoe UI', Arial, sans-serif", color: "#fff" }}>
      <div style={{ background: "#111827", borderBottom: "1px solid #1e2535", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 58 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span>🌿</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Physiotherapie Gartenstadt — Admin</div>
            <div style={{ fontSize: 11, color: "#2563EB" }}>Behandlungs-Dashboard</div>
          </div>
        </div>
        <button onClick={() => navigate("/")} style={{ background: "#0a0f1a", border: "1px solid #1e2535", color: "#9ca3af", borderRadius: 8, padding: "6px 14px", fontSize: 12, cursor: "pointer" }}>← Website</button>
      </div>

      <div style={{ padding: 24, maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 14, marginBottom: 24 }}>
          {[["📅", todayList.length, "Heute", "#2563EB"], ["🔔", newList.length, "Neue Anfragen", "#F97316"], ["✅", appointments.filter(a => a.status === "Abgeschlossen").length, "Abgeschlossen", "#22c55e"], ["👥", appointments.length, "Termine gesamt", "#a855f7"]].map(([icon, val, label, color]) => (
            <div key={label} style={{ background: "#111827", border: "1px solid #1e2535", borderRadius: 12, padding: "18px 20px" }}>
              <div style={{ color: "#6b7280", fontSize: 12, marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: 26, fontWeight: 800, color }}>{val} <span style={{ fontSize: 20 }}>{icon}</span></div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          {[["today", `Heute (${todayList.length})`], ["new", `Neu (${newList.length})`], ["all", `Alle (${appointments.length})`]].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} style={{ background: tab === k ? "#2563EB" : "#111827", border: `1px solid ${tab === k ? "#2563EB" : "#1e2535"}`, borderRadius: 8, padding: "8px 14px", color: "#fff", fontSize: 13, fontWeight: tab === k ? 700 : 400, cursor: "pointer" }}>{l}</button>
          ))}
        </div>

        <div style={{ background: "#111827", border: "1px solid #1e2535", borderRadius: 12, overflow: "hidden" }}>
          {shown.length === 0 ? <div style={{ padding: 40, textAlign: "center", color: "#4b5563" }}>Keine Termine</div> : shown.map(a => (
            <div key={a.id} style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 0.8fr auto auto", gap: 14, padding: "14px 18px", borderBottom: "1px solid #1e2535", alignItems: "center" }}>
              <div><div style={{ fontWeight: 600, fontSize: 14 }}>{a.customer_name}</div><div style={{ color: "#6b7280", fontSize: 12 }}>{a.customer_phone}</div></div>
              <div><div style={{ fontSize: 13, color: "#60a5fa", fontWeight: 600 }}>{a.service}</div></div>
              <div><div style={{ fontSize: 13 }}>{a.preferred_date}</div><div style={{ color: "#6b7280", fontSize: 12 }}>{a.preferred_time} Uhr</div></div>
              <span style={{ background: `${STATUS_COLORS[a.status]}22`, color: STATUS_COLORS[a.status], border: `1px solid ${STATUS_COLORS[a.status]}44`, borderRadius: 6, padding: "4px 10px", fontSize: 12, fontWeight: 600 }}>{a.status}</span>
              <select value={a.status} onChange={e => updateStatus(a.id, e.target.value)} style={{ background: "#0a0f1a", border: "1px solid #1e2535", borderRadius: 6, padding: "6px 8px", color: "#fff", fontSize: 12, cursor: "pointer" }}>
                {["Neu","Bestätigt","In Arbeit","Abgeschlossen","Storniert"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
