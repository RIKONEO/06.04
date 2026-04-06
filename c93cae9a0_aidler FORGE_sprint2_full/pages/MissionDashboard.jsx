import { useState, useEffect, useRef } from "react";
import { Agent, Mission, Deliverable, AgentLog } from "@/api/entities";

const PRIORITY_BADGE = {
  low: "text-zinc-500 bg-zinc-800",
  normal: "text-blue-400 bg-blue-500/10",
  high: "text-amber-400 bg-amber-500/10",
  critical: "text-red-400 bg-red-500/10",
};

const LEVEL_COLOR = {
  info: "text-zinc-400",
  success: "text-green-400",
  warning: "text-amber-400",
  error: "text-red-400",
};

const LEVEL_PREFIX = {
  info: "[INFO]",
  success: "[OK]",
  warning: "[WARN]",
  error: "[ERR]",
};

function PulseDot({ color = "#22c55e", active }) {
  return (
    <span className="relative inline-flex h-2.5 w-2.5">
      {active && <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: color }} />}
      <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ backgroundColor: active ? color : "#3f3f46" }} />
    </span>
  );
}

export default function MissionDashboard() {
  const [agents, setAgents] = useState([]);
  const [missions, setMissions] = useState([]);
  const [logs, setLogs] = useState([]);
  const [deliverables, setDeliverables] = useState([]);
  const [view, setView] = useState("kanban"); // kanban | agents | logs | report
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [showNewMission, setShowNewMission] = useState(false);
  const [newMission, setNewMission] = useState({ title: "", description: "", agent_id: "", priority: "normal" });
  const [saving, setSaving] = useState(false);
  const logRef = useRef(null);

  const load = async () => {
    const [a, m, l, d] = await Promise.all([
      Agent.list(), Mission.list(), AgentLog.list(), Deliverable.list()
    ]);
    setAgents(a);
    setMissions(m.sort((a, b) => new Date(b.created_date) - new Date(a.created_date)));
    setLogs(l.sort((a, b) => new Date(b.created_date) - new Date(a.created_date)));
    setDeliverables(d);
  };

  useEffect(() => { load(); }, []);
  useEffect(() => {
    const interval = setInterval(load, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleNewMission = async () => {
    if (!newMission.title || !newMission.agent_id) return;
    setSaving(true);
    const agent = agents.find(a => a.id === newMission.agent_id);
    await Mission.create({
      ...newMission,
      agent_name: agent?.name || "",
      status: "queued",
    });
    await AgentLog.create({
      agent_name: agent?.name || "",
      agent_id: newMission.agent_id,
      message: `Nowa misja w kolejce: "${newMission.title}"`,
      level: "info",
    });
    setSaving(false);
    setShowNewMission(false);
    setNewMission({ title: "", description: "", agent_id: "", priority: "normal" });
    load();
  };

  const updateMissionStatus = async (id, status) => {
    const updates = { status };
    if (status === "running") updates.started_at = new Date().toISOString();
    if (status === "done") updates.completed_at = new Date().toISOString();
    await Mission.update(id, updates);
    load();
  };

  const missionsByStatus = (status) => missions.filter(m => m.status === status);
  const agentMissions = selectedAgent ? missions.filter(m => m.agent_name === selectedAgent.name) : [];

  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 7);
  const weekMissions = missions.filter(m => new Date(m.created_date) > weekStart);
  const weekDone = weekMissions.filter(m => m.status === "done");

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-mono">
      {/* Header */}
      <div className="border-b border-zinc-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[#22c55e] font-bold text-sm">⬡ AIDLER</span>
              <span className="text-zinc-600">|</span>
              <span className="text-zinc-400 text-sm">MISSION CONTROL</span>
            </div>
            <div className="hidden md:flex items-center gap-1 bg-zinc-900 rounded-lg p-1">
              {["kanban", "agents", "logs", "report"].map(v => (
                <button key={v} onClick={() => setView(v)}
                  className={`px-3 py-1.5 rounded-md text-xs transition-all uppercase tracking-wider ${view === v ? "bg-zinc-700 text-white" : "text-zinc-500 hover:text-zinc-300"}`}>
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-xs text-zinc-600">auto-refresh 30s</div>
            <button onClick={() => setShowNewMission(true)}
              className="bg-[#22c55e] hover:bg-[#16a34a] text-black px-4 py-2 rounded-lg text-xs font-bold transition-colors">
              + NOWA MISJA
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="border-b border-zinc-800 px-4 py-3 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto flex gap-6 overflow-x-auto">
          {[
            { label: "AGENTY AKTYWNE", value: agents.filter(a => a.status === "active").length, color: "#22c55e" },
            { label: "MISJE W KOLEJCE", value: missionsByStatus("queued").length, color: "#f59e0b" },
            { label: "RUNNING", value: missionsByStatus("running").length, color: "#3b82f6" },
            { label: "UKOŃCZONE", value: missionsByStatus("done").length, color: "#22c55e" },
            { label: "TEN TYDZIEŃ", value: weekDone.length, color: "#a855f7" },
          ].map(kpi => (
            <div key={kpi.label} className="shrink-0 flex items-center gap-3">
              <div>
                <div className="text-xs text-zinc-500 tracking-widest">{kpi.label}</div>
                <div className="text-xl font-bold" style={{ color: kpi.color }}>{kpi.value}</div>
              </div>
              <div className="w-px h-8 bg-zinc-800 last:hidden" />
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* KANBAN VIEW */}
        {view === "kanban" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { status: "queued", label: "⏳ KOLEJKA", color: "#f59e0b" },
              { status: "running", label: "⚡ RUNNING", color: "#3b82f6" },
              { status: "done", label: "✅ DONE", color: "#22c55e" },
            ].map(col => (
              <div key={col.status} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest" style={{ color: col.color }}>{col.label}</span>
                  <span className="bg-zinc-800 text-zinc-400 text-xs px-2 py-0.5 rounded-full">{missionsByStatus(col.status).length}</span>
                </div>
                <div className="p-3 space-y-3 max-h-[600px] overflow-y-auto">
                  {missionsByStatus(col.status).length === 0 && (
                    <div className="text-center py-8 text-zinc-600 text-xs">Brak misji</div>
                  )}
                  {missionsByStatus(col.status).map(m => {
                    const agent = agents.find(a => a.name === m.agent_name);
                    return (
                      <div key={m.id} className="bg-zinc-800/50 border border-zinc-700/50 rounded-lg p-3 hover:border-zinc-600 transition-all">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <span className="text-sm font-semibold leading-tight">{m.title}</span>
                          <span className={`shrink-0 text-xs px-1.5 py-0.5 rounded ${PRIORITY_BADGE[m.priority]}`}>
                            {m.priority}
                          </span>
                        </div>
                        {m.description && <p className="text-xs text-zinc-500 mb-2 leading-relaxed">{m.description}</p>}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm">{agent?.emoji || "🤖"}</span>
                            <span className="text-xs text-zinc-400">{m.agent_name}</span>
                          </div>
                          <div className="flex gap-1">
                            {col.status === "queued" && (
                              <button onClick={() => updateMissionStatus(m.id, "running")}
                                className="text-xs bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 px-2 py-1 rounded transition-colors">
                                Start
                              </button>
                            )}
                            {col.status === "running" && (
                              <button onClick={() => updateMissionStatus(m.id, "done")}
                                className="text-xs bg-green-500/20 text-green-400 hover:bg-green-500/30 px-2 py-1 rounded transition-colors">
                                Done ✓
                              </button>
                            )}
                            {col.status === "done" && m.completed_at && (
                              <span className="text-xs text-zinc-600">
                                {new Date(m.completed_at).toLocaleDateString("pl")}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* AGENTS VIEW */}
        {view === "agents" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {agents.map(agent => {
              const agentMissions = missions.filter(m => m.agent_name === agent.name);
              const done = agentMissions.filter(m => m.status === "done").length;
              const running = agentMissions.filter(m => m.status === "running").length;
              return (
                <div key={agent.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-all cursor-pointer"
                  onClick={() => { setSelectedAgent(agent); }}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ backgroundColor: agent.color + "20" }}>
                        {agent.emoji}
                      </div>
                      <div>
                        <div className="font-bold" style={{ color: agent.color }}>{agent.name}</div>
                        <div className="text-xs text-zinc-500">{agent.role}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <PulseDot color={agent.color} active={agent.status === "active"} />
                      <span className="text-xs text-zinc-500">{agent.status}</span>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 mb-4">{agent.description}</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Ukończone", value: done, color: "#22c55e" },
                      { label: "Running", value: running, color: "#3b82f6" },
                      { label: "W kolejce", value: agentMissions.filter(m => m.status === "queued").length, color: "#f59e0b" },
                    ].map(stat => (
                      <div key={stat.label} className="bg-zinc-800 rounded-lg p-2 text-center">
                        <div className="font-bold text-lg" style={{ color: stat.color }}>{stat.value}</div>
                        <div className="text-xs text-zinc-500">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* LOGS VIEW */}
        {view === "logs" && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
              <span className="text-xs text-zinc-400 tracking-widest">ACTIVITY LOG — REAL TIME</span>
              <button onClick={load} className="text-xs text-zinc-500 hover:text-zinc-300">↻ Odśwież</button>
            </div>
            <div ref={logRef} className="p-4 font-mono text-xs space-y-1.5 max-h-[600px] overflow-y-auto bg-zinc-950">
              {logs.map(log => {
                const agent = agents.find(a => a.name === log.agent_name);
                return (
                  <div key={log.id} className="flex gap-3 items-start">
                    <span className="text-zinc-600 shrink-0">
                      {new Date(log.created_date).toLocaleTimeString("pl", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                    </span>
                    <span className="shrink-0" style={{ color: agent?.color || "#fff" }}>[{log.agent_name}]</span>
                    <span className={`shrink-0 ${LEVEL_COLOR[log.level]}`}>{LEVEL_PREFIX[log.level]}</span>
                    <span className="text-zinc-300">{log.message}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* REPORT VIEW */}
        {view === "report" && (
          <div className="space-y-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
              <div className="text-xs text-zinc-500 tracking-widest mb-4">RAPORT TYGODNIOWY — {new Date().toLocaleDateString("pl")}</div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Misje uruchomione", value: weekMissions.length },
                  { label: "Ukończone", value: weekDone.length },
                  { label: "W toku", value: missionsByStatus("running").length },
                  { label: "Deliverables", value: deliverables.length },
                ].map(s => (
                  <div key={s.label} className="bg-zinc-800 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-[#22c55e]">{s.value}</div>
                    <div className="text-xs text-zinc-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <div className="text-xs text-zinc-500 tracking-widest mb-2">AKTYWNOŚĆ PER AGENT</div>
                {agents.map(agent => {
                  const total = missions.filter(m => m.agent_name === agent.name).length;
                  const done = missions.filter(m => m.agent_name === agent.name && m.status === "done").length;
                  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                  return (
                    <div key={agent.id} className="flex items-center gap-4">
                      <span className="text-sm w-16" style={{ color: agent.color }}>{agent.name}</span>
                      <div className="flex-1 bg-zinc-800 rounded-full h-2">
                        <div className="h-2 rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: agent.color }} />
                      </div>
                      <span className="text-xs text-zinc-400 w-16 text-right">{done}/{total} ({pct}%)</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* New Mission Modal */}
      {showNewMission && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="text-sm font-bold tracking-widest text-[#22c55e]">+ NOWA MISJA</div>
              <button onClick={() => setShowNewMission(false)} className="text-zinc-500 hover:text-white text-xl">×</button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-zinc-500 mb-1.5 block tracking-wider">AGENT</label>
                <select value={newMission.agent_id} onChange={e => setNewMission({...newMission, agent_id: e.target.value})}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#22c55e]">
                  <option value="">Wybierz agenta...</option>
                  {agents.map(a => <option key={a.id} value={a.id}>{a.emoji} {a.name} — {a.role}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-zinc-500 mb-1.5 block tracking-wider">TYTUŁ MISJI</label>
                <input type="text" value={newMission.title} onChange={e => setNewMission({...newMission, title: e.target.value})}
                  placeholder="np. Zbuduj landing page dla Handwerk"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#22c55e]" />
              </div>
              <div>
                <label className="text-xs text-zinc-500 mb-1.5 block tracking-wider">OPIS (opcjonalny)</label>
                <textarea value={newMission.description} onChange={e => setNewMission({...newMission, description: e.target.value})}
                  placeholder="Szczegółowy opis zadania..."
                  rows={3}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#22c55e] resize-none" />
              </div>
              <div>
                <label className="text-xs text-zinc-500 mb-1.5 block tracking-wider">PRIORYTET</label>
                <div className="flex gap-2">
                  {["low", "normal", "high", "critical"].map(p => (
                    <button key={p} onClick={() => setNewMission({...newMission, priority: p})}
                      className={`flex-1 py-2 rounded-lg text-xs transition-all ${newMission.priority === p ? "bg-[#22c55e] text-black font-bold" : "bg-zinc-800 text-zinc-400 hover:text-white"}`}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={handleNewMission} disabled={!newMission.title || !newMission.agent_id || saving}
                className="w-full bg-[#22c55e] hover:bg-[#16a34a] disabled:opacity-40 text-black font-bold py-3 rounded-xl transition-colors">
                {saving ? "Zapisuję..." : "WYŚLIJ MISJĘ →"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
