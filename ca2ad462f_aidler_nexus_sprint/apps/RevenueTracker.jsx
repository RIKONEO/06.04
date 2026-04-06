import { useState, useEffect } from "react";
import { RevenueEntry, MonthlyTarget, MrrSnapshot, Expense } from "@/api/entities";

const MILESTONES = [
  { label: "Start", value: 0 },
  { label: "€1k MRR", value: 1000, target_date: "2026-05-06" },
  { label: "€10k MRR", value: 10000, target_date: "2026-07-01" },
  { label: "€50k MRR", value: 50000, target_date: "2026-10-01" },
  { label: "€83k MRR\n= €1M/rok", value: 83000, target_date: "2027-04-06" },
];

const MONTHS_PL = ["Sty","Lut","Mar","Kwi","Maj","Cze","Lip","Sie","Wrz","Paź","Lis","Gru"];

function formatEUR(v) {
  if (!v && v !== 0) return "—";
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v);
}

function daysUntil(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  const now = new Date();
  return Math.ceil((d - now) / (1000 * 60 * 60 * 24));
}

export default function RevenueTracker() {
  const [entries, setEntries] = useState([]);
  const [targets, setTargets] = useState([]);
  const [snapshots, setSnapshots] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [filterType, setFilterType] = useState("all");
  const [filterMonth, setFilterMonth] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [form, setForm] = useState({ client_name: "", service_type: "Software/App", amount_eur: "", type: "einmalig", date: new Date().toISOString().split("T")[0], status: "invoiced", notes: "" });
  const [expForm, setExpForm] = useState({ category: "Marketing", amount_eur: "", date: new Date().toISOString().split("T")[0], description: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    setLoading(true);
    const [e, t, s, ex] = await Promise.all([
      RevenueEntry.list(),
      MonthlyTarget.list(),
      MrrSnapshot.list(),
      Expense.list(),
    ]);
    setEntries(e);
    setTargets(t.sort((a, b) => a.year * 12 + a.month - (b.year * 12 + b.month)));
    setSnapshots(s.sort((a, b) => new Date(a.date) - new Date(b.date)));
    setExpenses(ex);
    setLoading(false);
  }

  // Computed metrics
  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  const retainerEntries = entries.filter(e => e.type === "retainer" && e.status !== "overdue");
  const mrr = retainerEntries.reduce((s, e) => s + (e.amount_eur || 0), 0);

  const currentMonthEntries = entries.filter(e => {
    if (!e.date) return false;
    const d = new Date(e.date);
    return d.getMonth() + 1 === currentMonth && d.getFullYear() === currentYear;
  });
  const currentMonthRevenue = currentMonthEntries.reduce((s, e) => s + (e.amount_eur || 0), 0);

  const currentTarget = targets.find(t => t.month === currentMonth && t.year === currentYear);
  const targetEur = currentTarget?.target_eur || 0;
  const pctOfTarget = targetEur > 0 ? Math.min(100, Math.round(currentMonthRevenue / targetEur * 100)) : 0;

  const totalPaid = entries.filter(e => e.status === "paid").reduce((s, e) => s + (e.amount_eur || 0), 0);
  const totalInvoiced = entries.filter(e => e.status === "invoiced").reduce((s, e) => s + (e.amount_eur || 0), 0);
  const totalOverdue = entries.filter(e => e.status === "overdue").reduce((s, e) => s + (e.amount_eur || 0), 0);

  const GOAL = 1000000;
  const runwayMonths = mrr > 0 ? Math.ceil((GOAL - totalPaid) / mrr) : null;

  // Monthly chart data from targets + actual
  const chartData = targets.slice(0, 9).map(t => {
    const monthEntries = entries.filter(e => {
      if (!e.date) return false;
      const d = new Date(e.date);
      return d.getMonth() + 1 === t.month && d.getFullYear() === t.year;
    });
    const actual = monthEntries.reduce((s, e) => s + (e.amount_eur || 0), 0);
    return { label: MONTHS_PL[t.month - 1] + " " + t.year, target: t.target_eur, actual };
  });

  const maxChart = Math.max(...chartData.map(d => Math.max(d.target, d.actual)), 1000);

  // Filtered entries
  const filteredEntries = entries.filter(e => {
    if (filterType !== "all" && e.type !== filterType) return false;
    if (filterMonth !== "all") {
      if (!e.date) return false;
      const d = new Date(e.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      if (key !== filterMonth) return false;
    }
    return true;
  }).sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

  // Monthly forecast
  const remainingDaysInMonth = new Date(currentYear, currentMonth, 0).getDate() - now.getDate();
  const forecastAdditional = mrr > 0 ? Math.round((mrr / 30) * remainingDaysInMonth) : 0;
  const forecast = currentMonthRevenue + forecastAdditional;

  // Milestone
  const activeMilestone = MILESTONES.find(m => m.value > mrr) || MILESTONES[MILESTONES.length - 1];
  const prevMilestone = MILESTONES[MILESTONES.indexOf(activeMilestone) - 1] || MILESTONES[0];
  const milestoneProgress = activeMilestone.value > 0
    ? Math.min(100, Math.round((mrr - prevMilestone.value) / (activeMilestone.value - prevMilestone.value) * 100))
    : 100;

  async function handleSave() {
    if (!form.client_name || !form.amount_eur) return;
    setSaving(true);
    await RevenueEntry.create({ ...form, amount_eur: parseFloat(form.amount_eur) });
    setForm({ client_name: "", service_type: "Software/App", amount_eur: "", type: "einmalig", date: new Date().toISOString().split("T")[0], status: "invoiced", notes: "" });
    setShowForm(false);
    await loadAll();
    setSaving(false);
  }

  async function handleExpSave() {
    if (!expForm.description || !expForm.amount_eur) return;
    setSaving(true);
    await Expense.create({ ...expForm, amount_eur: parseFloat(expForm.amount_eur) });
    setExpForm({ category: "Marketing", amount_eur: "", date: new Date().toISOString().split("T")[0], description: "" });
    setShowExpenseForm(false);
    await loadAll();
    setSaving(false);
  }

  const statusColor = { paid: "#22c55e", invoiced: "#3b82f6", overdue: "#ef4444" };
  const statusLabel = { paid: "Zapłacone", invoiced: "Faktura", overdue: "Zaległe" };

  if (loading) return (
    <div style={{ background: "#0f172a", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ color: "#22c55e", fontSize: 18, fontFamily: "monospace" }}>Ładowanie NEXUS Revenue Dashboard...</div>
    </div>
  );

  return (
    <div style={{ background: "#0f172a", minHeight: "100vh", fontFamily: "'Inter', -apple-system, sans-serif", color: "#e2e8f0" }}>
      {/* Header */}
      <div style={{ background: "#0f172a", borderBottom: "1px solid #1e3a5f", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #22c55e, #16a34a)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, color: "#fff" }}>A</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: "#f1f5f9" }}>AiDLER Revenue Tracker</div>
            <div style={{ fontSize: 11, color: "#64748b" }}>NEXUS · Cel: €1.000.000 · Flensburg</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setShowForm(true)} style={{ background: "#22c55e", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>+ Przychód</button>
          <button onClick={() => setShowExpenseForm(true)} style={{ background: "#1e3a5f", color: "#94a3b8", border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 13, cursor: "pointer" }}>+ Koszt</button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ padding: "0 24px", borderBottom: "1px solid #1e293b", display: "flex", gap: 4 }}>
        {[["dashboard", "Dashboard"], ["entries", "Przychody"], ["chart", "Wykres MRR"], ["expenses", "Koszty"]].map(([k, l]) => (
          <button key={k} onClick={() => setActiveTab(k)} style={{ background: "none", border: "none", color: activeTab === k ? "#22c55e" : "#64748b", fontSize: 13, fontWeight: activeTab === k ? 600 : 400, padding: "12px 16px", cursor: "pointer", borderBottom: activeTab === k ? "2px solid #22c55e" : "2px solid transparent", transition: "all 0.15s" }}>{l}</button>
        ))}
      </div>

      <div style={{ padding: "24px", maxWidth: 1200, margin: "0 auto" }}>

        {/* DASHBOARD TAB */}
        {activeTab === "dashboard" && (
          <div>
            {/* KPI Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
              {[
                { label: "Aktualny MRR", value: formatEUR(mrr), sub: "Przychód miesięczny", accent: mrr > 0 ? "#22c55e" : "#64748b" },
                { label: "Ten miesiąc", value: formatEUR(currentMonthRevenue), sub: `Cel: ${formatEUR(targetEur)}`, accent: pctOfTarget >= 80 ? "#22c55e" : pctOfTarget >= 40 ? "#f59e0b" : "#ef4444" },
                { label: "% celu miesiąca", value: `${pctOfTarget}%`, sub: `${formatEUR(targetEur - currentMonthRevenue)} do celu`, accent: pctOfTarget >= 80 ? "#22c55e" : "#f59e0b" },
                { label: "Runway do €1M", value: runwayMonths ? `${runwayMonths} mies.` : "∞", sub: mrr > 0 ? `przy MRR ${formatEUR(mrr)}` : "Brak retainerów", accent: "#3b82f6" },
              ].map((k, i) => (
                <div key={i} style={{ background: "#1e293b", borderRadius: 12, padding: 20, border: `1px solid ${k.accent}22` }}>
                  <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>{k.label}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: k.accent, marginBottom: 4 }}>{k.value}</div>
                  <div style={{ fontSize: 12, color: "#475569" }}>{k.sub}</div>
                </div>
              ))}
            </div>

            {/* Second row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 }}>
              {[
                { label: "Zapłacone (total)", value: formatEUR(totalPaid), color: "#22c55e" },
                { label: "Oczekujące faktury", value: formatEUR(totalInvoiced), color: "#3b82f6" },
                { label: "Zaległe płatności", value: formatEUR(totalOverdue), color: "#ef4444" },
                { label: "Prognoza ten mies.", value: formatEUR(forecast), color: "#a78bfa" },
              ].map((k, i) => (
                <div key={i} style={{ background: "#1e293b", borderRadius: 10, padding: 16, border: "1px solid #1e3a5f" }}>
                  <div style={{ fontSize: 11, color: "#64748b", marginBottom: 6 }}>{k.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: k.color }}>{k.value}</div>
                </div>
              ))}
            </div>

            {/* Progress to €1M */}
            <div style={{ background: "#1e293b", borderRadius: 12, padding: 20, marginBottom: 24, border: "1px solid #1e3a5f" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ fontWeight: 600, color: "#f1f5f9", fontSize: 14 }}>Droga do €1.000.000</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>{formatEUR(totalPaid)} z {formatEUR(GOAL)}</div>
              </div>
              <div style={{ background: "#0f172a", borderRadius: 8, height: 12, overflow: "hidden", marginBottom: 8 }}>
                <div style={{ width: `${Math.min(100, totalPaid / GOAL * 100)}%`, height: "100%", background: "linear-gradient(90deg, #22c55e, #16a34a)", borderRadius: 8, transition: "width 0.6s ease" }} />
              </div>
              <div style={{ fontSize: 12, color: "#64748b" }}>{(totalPaid / GOAL * 100).toFixed(2)}% celu rocznego</div>
            </div>

            {/* Milestone Tracker */}
            <div style={{ background: "#1e293b", borderRadius: 12, padding: 20, marginBottom: 24, border: "1px solid #1e3a5f" }}>
              <div style={{ fontWeight: 600, color: "#f1f5f9", fontSize: 14, marginBottom: 16 }}>Milestone Tracker — MRR</div>
              <div style={{ display: "flex", gap: 0, position: "relative", alignItems: "center", marginBottom: 20 }}>
                <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 2, background: "#0f172a", zIndex: 0, transform: "translateY(-50%)" }} />
                {MILESTONES.map((m, i) => {
                  const done = mrr >= m.value;
                  const active = activeMilestone.value === m.value;
                  return (
                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", zIndex: 1 }}>
                      <div style={{ width: active ? 20 : 14, height: active ? 20 : 14, borderRadius: "50%", background: done ? "#22c55e" : active ? "#f59e0b" : "#1e3a5f", border: `2px solid ${done ? "#22c55e" : active ? "#f59e0b" : "#334155"}`, transition: "all 0.3s", marginBottom: 8 }} />
                      <div style={{ fontSize: 10, color: done ? "#22c55e" : active ? "#f59e0b" : "#475569", fontWeight: done || active ? 600 : 400, textAlign: "center", whiteSpace: "pre-line" }}>{m.label}</div>
                      {m.target_date && <div style={{ fontSize: 9, color: "#334155", marginTop: 2 }}>{new Date(m.target_date).toLocaleDateString("pl-PL", { month: "short", year: "2-digit" })}</div>}
                    </div>
                  );
                })}
              </div>
              {activeMilestone.value > 0 && (
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <div style={{ fontSize: 12, color: "#94a3b8" }}>Następny: <span style={{ color: "#f59e0b", fontWeight: 600 }}>{activeMilestone.label}</span></div>
                    <div style={{ fontSize: 12, color: "#64748b" }}>{formatEUR(mrr)} / {formatEUR(activeMilestone.value)}</div>
                  </div>
                  <div style={{ background: "#0f172a", borderRadius: 6, height: 8 }}>
                    <div style={{ width: `${milestoneProgress}%`, height: "100%", background: "linear-gradient(90deg, #f59e0b, #d97706)", borderRadius: 6 }} />
                  </div>
                  {activeMilestone.target_date && <div style={{ fontSize: 11, color: "#475569", marginTop: 4 }}>Cel: {new Date(activeMilestone.target_date).toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" })} ({daysUntil(activeMilestone.target_date)} dni)</div>}
                </div>
              )}
            </div>

            {/* Monthly Forecast */}
            <div style={{ background: "#1e293b", borderRadius: 12, padding: 20, border: "1px solid #1e3a5f" }}>
              <div style={{ fontWeight: 600, color: "#f1f5f9", fontSize: 14, marginBottom: 12 }}>Prognoza miesięczna</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                <div><div style={{ fontSize: 11, color: "#64748b", marginBottom: 4 }}>Już zarobione (mies.)</div><div style={{ fontSize: 20, fontWeight: 700, color: "#22c55e" }}>{formatEUR(currentMonthRevenue)}</div></div>
                <div><div style={{ fontSize: 11, color: "#64748b", marginBottom: 4 }}>Oczekiwane z retainerów</div><div style={{ fontSize: 20, fontWeight: 700, color: "#a78bfa" }}>{formatEUR(forecastAdditional)}</div></div>
                <div><div style={{ fontSize: 11, color: "#64748b", marginBottom: 4 }}>Prognoza razem</div><div style={{ fontSize: 20, fontWeight: 700, color: forecast >= targetEur ? "#22c55e" : "#f59e0b" }}>{formatEUR(forecast)}</div></div>
              </div>
            </div>
          </div>
        )}

        {/* ENTRIES TAB */}
        {activeTab === "entries" && (
          <div>
            <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
              <select value={filterType} onChange={e => setFilterType(e.target.value)} style={{ background: "#1e293b", border: "1px solid #334155", color: "#e2e8f0", borderRadius: 8, padding: "8px 12px", fontSize: 13 }}>
                <option value="all">Wszystkie typy</option>
                <option value="retainer">Retainer</option>
                <option value="einmalig">Jednorazowe</option>
              </select>
              <select value={filterMonth} onChange={e => setFilterMonth(e.target.value)} style={{ background: "#1e293b", border: "1px solid #334155", color: "#e2e8f0", borderRadius: 8, padding: "8px 12px", fontSize: 13 }}>
                <option value="all">Wszystkie miesiące</option>
                {["2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12"].map(m => (
                  <option key={m} value={m}>{MONTHS_PL[parseInt(m.split("-")[1])-1]} {m.split("-")[0]}</option>
                ))}
              </select>
              <div style={{ marginLeft: "auto", fontSize: 13, color: "#64748b", padding: "8px 0" }}>{filteredEntries.length} wpisów · {formatEUR(filteredEntries.reduce((s,e) => s + (e.amount_eur||0), 0))}</div>
            </div>
            {filteredEntries.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 0", color: "#475569" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>💰</div>
                <div style={{ fontSize: 16, marginBottom: 8 }}>Brak przychodów</div>
                <div style={{ fontSize: 13 }}>Dodaj pierwszy przychód klikając "+ Przychód"</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {filteredEntries.map(e => (
                  <div key={e.id} style={{ background: "#1e293b", borderRadius: 10, padding: "14px 18px", border: "1px solid #1e3a5f", display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: statusColor[e.status] || "#64748b", flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: "#f1f5f9" }}>{e.client_name}</div>
                      <div style={{ fontSize: 12, color: "#64748b" }}>{e.service_type} · {e.date}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 700, fontSize: 16, color: "#22c55e" }}>{formatEUR(e.amount_eur)}</div>
                      <div style={{ fontSize: 11, color: "#64748b" }}>{e.type === "retainer" ? "🔁 Retainer" : "⚡ Jednorazowy"}</div>
                    </div>
                    <div style={{ background: statusColor[e.status] + "22", color: statusColor[e.status], fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 20 }}>{statusLabel[e.status]}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CHART TAB */}
        {activeTab === "chart" && (
          <div>
            <div style={{ background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #1e3a5f", marginBottom: 20 }}>
              <div style={{ fontWeight: 600, color: "#f1f5f9", fontSize: 15, marginBottom: 20 }}>MRR Month-over-Month vs Cel</div>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 200 }}>
                {chartData.map((d, i) => (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <div style={{ width: "100%", display: "flex", gap: 2, alignItems: "flex-end", height: 160 }}>
                      <div title={`Cel: ${formatEUR(d.target)}`} style={{ flex: 1, background: "#1e3a5f", borderRadius: "3px 3px 0 0", height: `${(d.target / maxChart) * 100}%`, minHeight: 2, transition: "height 0.4s" }} />
                      <div title={`Faktyczne: ${formatEUR(d.actual)}`} style={{ flex: 1, background: d.actual >= d.target ? "#22c55e" : d.actual > 0 ? "#f59e0b" : "#334155", borderRadius: "3px 3px 0 0", height: `${(d.actual / maxChart) * 100}%`, minHeight: d.actual > 0 ? 4 : 0, transition: "height 0.4s" }} />
                    </div>
                    <div style={{ fontSize: 10, color: "#475569", textAlign: "center" }}>{d.label.split(" ")[0]}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}><div style={{ width: 12, height: 12, background: "#1e3a5f", borderRadius: 2 }} /><span style={{ fontSize: 11, color: "#64748b" }}>Cel</span></div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}><div style={{ width: 12, height: 12, background: "#22c55e", borderRadius: 2 }} /><span style={{ fontSize: 11, color: "#64748b" }}>Faktyczne (osiągnięty cel)</span></div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}><div style={{ width: 12, height: 12, background: "#f59e0b", borderRadius: 2 }} /><span style={{ fontSize: 11, color: "#64748b" }}>Faktyczne (poniżej celu)</span></div>
              </div>
            </div>

            {/* Targets table */}
            <div style={{ background: "#1e293b", borderRadius: 12, padding: 20, border: "1px solid #1e3a5f" }}>
              <div style={{ fontWeight: 600, color: "#f1f5f9", fontSize: 14, marginBottom: 16 }}>Cele miesięczne (Realistic Scenario)</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {targets.map(t => {
                  const monthEntries = entries.filter(e => {
                    if (!e.date) return false;
                    const d = new Date(e.date);
                    return d.getMonth() + 1 === t.month && d.getFullYear() === t.year;
                  });
                  const actual = monthEntries.reduce((s, e) => s + (e.amount_eur || 0), 0);
                  const pct = t.target_eur > 0 ? Math.min(100, actual / t.target_eur * 100) : 0;
                  const isCurrent = t.month === currentMonth && t.year === currentYear;
                  return (
                    <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderBottom: "1px solid #0f172a" }}>
                      <div style={{ width: 70, fontSize: 12, color: isCurrent ? "#22c55e" : "#94a3b8", fontWeight: isCurrent ? 700 : 400 }}>{MONTHS_PL[t.month-1]} {t.year}</div>
                      <div style={{ flex: 1, background: "#0f172a", borderRadius: 4, height: 6, overflow: "hidden" }}>
                        <div style={{ width: `${pct}%`, height: "100%", background: pct >= 80 ? "#22c55e" : pct >= 40 ? "#f59e0b" : "#ef4444", borderRadius: 4 }} />
                      </div>
                      <div style={{ width: 90, fontSize: 12, color: "#64748b", textAlign: "right" }}>{formatEUR(actual)} / {formatEUR(t.target_eur)}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* EXPENSES TAB */}
        {activeTab === "expenses" && (
          <div>
            <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 14, color: "#94a3b8" }}>Łącznie kosztów: <span style={{ color: "#ef4444", fontWeight: 700 }}>{formatEUR(expenses.reduce((s,e) => s+(e.amount_eur||0), 0))}</span></div>
              <div style={{ fontSize: 14, color: "#94a3b8" }}>Marża netto: <span style={{ color: totalPaid - expenses.reduce((s,e)=>s+(e.amount_eur||0),0) >= 0 ? "#22c55e" : "#ef4444", fontWeight: 700 }}>{formatEUR(totalPaid - expenses.reduce((s,e)=>s+(e.amount_eur||0),0))}</span></div>
            </div>
            {expenses.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 0", color: "#475569" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>📊</div>
                <div>Brak kosztów. Kliknij "+ Koszt" żeby dodać.</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {expenses.sort((a,b) => new Date(b.date||0) - new Date(a.date||0)).map(e => (
                  <div key={e.id} style={{ background: "#1e293b", borderRadius: 10, padding: "14px 18px", display: "flex", alignItems: "center", gap: 16, border: "1px solid #1e3a5f" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: "#f1f5f9" }}>{e.description}</div>
                      <div style={{ fontSize: 12, color: "#64748b" }}>{e.category} · {e.date}</div>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 16, color: "#ef4444" }}>-{formatEUR(e.amount_eur)}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Revenue Modal */}
      {showForm && (
        <div style={{ position: "fixed", inset: 0, background: "#000000aa", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ background: "#1e293b", borderRadius: 16, padding: 28, width: "100%", maxWidth: 480, border: "1px solid #334155" }}>
            <div style={{ fontWeight: 700, fontSize: 16, color: "#f1f5f9", marginBottom: 20 }}>+ Nowy Przychód</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { label: "Klient *", field: "client_name", type: "text", placeholder: "Nazwa klienta" },
                { label: "Kwota EUR *", field: "amount_eur", type: "number", placeholder: "np. 3500" },
                { label: "Data", field: "date", type: "date" },
              ].map(f => (
                <div key={f.field}>
                  <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>{f.label}</label>
                  <input type={f.type} value={form[f.field]} onChange={e => setForm({...form, [f.field]: e.target.value})} placeholder={f.placeholder} style={{ width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 14, boxSizing: "border-box" }} />
                </div>
              ))}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>Typ</label>
                  <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} style={{ width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 14 }}>
                    <option value="einmalig">Jednorazowy</option>
                    <option value="retainer">Retainer</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>Status</label>
                  <select value={form.status} onChange={e => setForm({...form, status: e.target.value})} style={{ width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 14 }}>
                    <option value="invoiced">Faktura</option>
                    <option value="paid">Zapłacone</option>
                    <option value="overdue">Zaległe</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>Usługa</label>
                <select value={form.service_type} onChange={e => setForm({...form, service_type: e.target.value})} style={{ width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 14 }}>
                  {["Software/App","Cloud/DevOps","IT Beratung","IT Schulung","Digitales Marketing","Sonstiges"].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>Notatki</label>
                <input value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} placeholder="Opcjonalnie..." style={{ width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 14, boxSizing: "border-box" }} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button onClick={handleSave} disabled={saving} style={{ flex: 1, background: "#22c55e", color: "#fff", border: "none", borderRadius: 8, padding: "12px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>{saving ? "Zapisywanie..." : "Zapisz"}</button>
              <button onClick={() => setShowForm(false)} style={{ flex: 1, background: "#0f172a", color: "#94a3b8", border: "1px solid #334155", borderRadius: 8, padding: "12px", fontSize: 14, cursor: "pointer" }}>Anuluj</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Expense Modal */}
      {showExpenseForm && (
        <div style={{ position: "fixed", inset: 0, background: "#000000aa", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ background: "#1e293b", borderRadius: 16, padding: 28, width: "100%", maxWidth: 440, border: "1px solid #334155" }}>
            <div style={{ fontWeight: 700, fontSize: 16, color: "#f1f5f9", marginBottom: 20 }}>+ Nowy Koszt</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { label: "Opis *", field: "description", placeholder: "np. Google Ads" },
                { label: "Kwota EUR *", field: "amount_eur", type: "number", placeholder: "np. 500" },
                { label: "Data", field: "date", type: "date" },
              ].map(f => (
                <div key={f.field}>
                  <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>{f.label}</label>
                  <input type={f.type || "text"} value={expForm[f.field]} onChange={e => setExpForm({...expForm, [f.field]: e.target.value})} placeholder={f.placeholder} style={{ width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 14, boxSizing: "border-box" }} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>Kategoria</label>
                <select value={expForm.category} onChange={e => setExpForm({...expForm, category: e.target.value})} style={{ width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 14 }}>
                  {["Marketing","Software/Tools","Subcontractor","Büro","Reise","Sonstiges"].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button onClick={handleExpSave} disabled={saving} style={{ flex: 1, background: "#ef4444", color: "#fff", border: "none", borderRadius: 8, padding: "12px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>{saving ? "..." : "Zapisz koszt"}</button>
              <button onClick={() => setShowExpenseForm(false)} style={{ flex: 1, background: "#0f172a", color: "#94a3b8", border: "1px solid #334155", borderRadius: 8, padding: "12px", fontSize: 14, cursor: "pointer" }}>Anuluj</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
