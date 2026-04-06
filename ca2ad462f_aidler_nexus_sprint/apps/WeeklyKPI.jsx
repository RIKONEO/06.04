import { useState, useEffect } from "react";
import { WeeklyKPI } from "@/api/entities";

function getWeekNumber(d = new Date()) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  date.setUTCDate(date.getUTCDate() + 4 - (date.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
}

const FRIDAY_TIPS = [
  "Co zrobiłeś dziś, czego wczoraj nie śmiałeś zrobić?",
  "Jedna rozmowa z klientem warta więcej niż 10 postów LinkedIn.",
  "Jeśli nie wyślesz oferty dziś — nie wyślesz jej w poniedziałek.",
  "Twój pipeline jest tak silny jak ostatni kontakt, który zainicjowałeś.",
  "Retainer > projekt jednorazowy. Zawsze pytaj o retainer.",
  "1 nowy klient/tydzień = 52 klientów/rok = €1M.",
  "Czy dziś rozmawiałeś z klientem, który mógłby zapłacić €5k?",
  "Bloker to tylko zadanie bez właściciela. Weź je.",
];

function formatEUR(v) {
  if (!v && v !== 0) return "—";
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v);
}

function exportCSV(data) {
  const headers = ["Tydzień","Rok","Nowe leady","Dema","Rozmowy","Oferty","Deale","Przychód EUR","MRR zmiana","Top win","Bloker","Focus"];
  const rows = data.map(r => [r.week_number,r.year,r.new_leads,r.demos_sent,r.calls_made,r.proposals_sent,r.deals_won,r.revenue_week_eur,r.mrr_change_eur,`"${r.top_win||""}"`,`"${r.top_blocker||""}"`,`"${r.next_week_focus||""}"`]);
  const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = "aidler_kpi.csv"; a.click();
}

export default function WeeklyKPI() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [view, setView] = useState("form"); // form | history

  const now = new Date();
  const currentWeek = getWeekNumber(now);
  const currentYear = now.getFullYear();
  const tipIndex = currentWeek % FRIDAY_TIPS.length;

  const emptyForm = { week_number: currentWeek, year: currentYear, new_leads: "", demos_sent: "", calls_made: "", proposals_sent: "", deals_won: "", revenue_week_eur: "", mrr_change_eur: "", top_win: "", top_blocker: "", next_week_focus: "" };
  const [form, setForm] = useState(emptyForm);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const r = await WeeklyKPI.list();
    const sorted = r.sort((a, b) => b.year * 53 + b.week_number - (a.year * 53 + a.week_number));
    setRecords(sorted);
    // prefill if current week exists
    const existing = sorted.find(r => r.week_number === currentWeek && r.year === currentYear);
    if (existing) setForm({ ...existing, week_number: existing.week_number, year: existing.year });
    setLoading(false);
  }

  async function handleSave() {
    if (!form.new_leads && !form.revenue_week_eur) return;
    setSaving(true);
    const existing = records.find(r => r.week_number === currentWeek && r.year === currentYear);
    const data = { ...form, new_leads: +form.new_leads||0, demos_sent: +form.demos_sent||0, calls_made: +form.calls_made||0, proposals_sent: +form.proposals_sent||0, deals_won: +form.deals_won||0, revenue_week_eur: +form.revenue_week_eur||0, mrr_change_eur: +form.mrr_change_eur||0 };
    if (existing) { await WeeklyKPI.update(existing.id, data); }
    else { await WeeklyKPI.create(data); }
    await load();
    setSaving(false);
    setView("history");
  }

  // Funnel data from last 12 weeks
  const last12 = records.slice(0, 12);
  const avgLeads = last12.length ? Math.round(last12.reduce((s,r)=>s+(r.new_leads||0),0)/last12.length) : 0;
  const avgDemos = last12.length ? Math.round(last12.reduce((s,r)=>s+(r.demos_sent||0),0)/last12.length) : 0;
  const avgDeals = last12.length ? Math.round(last12.reduce((s,r)=>s+(r.deals_won||0),0)/last12.length*10)/10 : 0;
  const totalRevLast12 = last12.reduce((s,r)=>s+(r.revenue_week_eur||0),0);
  const totalMrrChange = last12.reduce((s,r)=>s+(r.mrr_change_eur||0),0);

  const funnelMax = Math.max(avgLeads, 1);

  if (loading) return (
    <div style={{ background: "#fff", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ color: "#16a34a", fontSize: 16 }}>Ładowanie...</div>
    </div>
  );

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", fontFamily: "'Inter',-apple-system,sans-serif", color: "#1e293b" }}>
      {/* Header */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, background: "linear-gradient(135deg,#16a34a,#15803d)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#fff", fontSize: 15 }}>A</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Freitagscheck — KW {currentWeek}</div>
            <div style={{ fontSize: 11, color: "#94a3b8" }}>AiDLER Weekly KPI · {now.toLocaleDateString("pl-PL", { weekday: "long", day: "numeric", month: "long" })}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => exportCSV(records)} style={{ background: "#f1f5f9", color: "#475569", border: "none", borderRadius: 8, padding: "7px 14px", fontSize: 12, cursor: "pointer" }}>⬇ CSV</button>
          <button onClick={() => setView(view === "form" ? "history" : "form")} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 8, padding: "7px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{view === "form" ? "Historia" : "Formularz"}</button>
        </div>
      </div>

      <div style={{ padding: "20px 16px", maxWidth: 680, margin: "0 auto" }}>

        {/* Friday tip */}
        <div style={{ background: "linear-gradient(135deg,#052e16,#14532d)", borderRadius: 12, padding: "16px 20px", marginBottom: 20, border: "1px solid #16a34a33" }}>
          <div style={{ fontSize: 10, color: "#4ade80", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>💡 MYŚL NA TEN TYDZIEŃ</div>
          <div style={{ fontSize: 14, color: "#dcfce7", fontStyle: "italic", lineHeight: 1.5 }}>"{FRIDAY_TIPS[tipIndex]}"</div>
        </div>

        {/* FORM VIEW */}
        {view === "form" && (
          <div>
            <div style={{ background: "#fff", borderRadius: 14, padding: "22px 20px", border: "1px solid #e2e8f0", marginBottom: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 18, color: "#0f172a" }}>📊 KW {currentWeek} / {currentYear} — Check-in</div>

              {/* Numbers grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
                {[
                  { label: "🎯 Nowe leady", field: "new_leads", placeholder: "np. 8" },
                  { label: "📨 Dema wysłane", field: "demos_sent", placeholder: "np. 3" },
                  { label: "📞 Rozmowy", field: "calls_made", placeholder: "np. 5" },
                  { label: "📋 Oferty wysłane", field: "proposals_sent", placeholder: "np. 2" },
                  { label: "🏆 Deale won", field: "deals_won", placeholder: "np. 1" },
                  { label: "💶 Przychód tygodnia", field: "revenue_week_eur", placeholder: "np. 3500" },
                  { label: "📈 MRR zmiana (+/-)", field: "mrr_change_eur", placeholder: "np. 500" },
                ].map(f => (
                  <div key={f.field}>
                    <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 5 }}>{f.label}</label>
                    <input
                      type="number"
                      value={form[f.field]}
                      onChange={e => setForm({ ...form, [f.field]: e.target.value })}
                      placeholder={f.placeholder}
                      style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: 8, padding: "10px 12px", fontSize: 15, fontWeight: 600, boxSizing: "border-box", background: "#f8fafc" }}
                    />
                  </div>
                ))}
              </div>

              {/* Text fields */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { label: "🏆 Top Win tego tygodnia", field: "top_win", placeholder: "np. Podpisałem kontrakt z firmą XYZ" },
                  { label: "🚧 Największy bloker", field: "top_blocker", placeholder: "np. Brak odpowiedzi od 3 leadów" },
                  { label: "🎯 Focus na następny tydzień", field: "next_week_focus", placeholder: "np. 5 nowych outreach + 2 oferty" },
                ].map(f => (
                  <div key={f.field}>
                    <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 5 }}>{f.label}</label>
                    <textarea
                      value={form[f.field]}
                      onChange={e => setForm({ ...form, [f.field]: e.target.value })}
                      placeholder={f.placeholder}
                      rows={2}
                      style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: 8, padding: "10px 12px", fontSize: 13, boxSizing: "border-box", resize: "none", background: "#f8fafc", lineHeight: 1.5 }}
                    />
                  </div>
                ))}
              </div>

              <button onClick={handleSave} disabled={saving} style={{ marginTop: 22, width: "100%", background: "#16a34a", color: "#fff", border: "none", borderRadius: 10, padding: "14px", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
                {saving ? "Zapisywanie..." : "✅ Zapisz check-in"}
              </button>
            </div>
          </div>
        )}

        {/* HISTORY VIEW */}
        {view === "history" && (
          <div>
            {/* Summary stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
              {[
                { label: "Ø Leady/tydzień", value: avgLeads, color: "#3b82f6" },
                { label: "Ø Dema/tydzień", value: avgDemos, color: "#8b5cf6" },
                { label: "Ø Deale/tydzień", value: avgDeals, color: "#22c55e" },
              ].map((k,i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 10, padding: 14, border: "1px solid #e2e8f0", textAlign: "center" }}>
                  <div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 4 }}>{k.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: k.color }}>{k.value}</div>
                </div>
              ))}
            </div>

            {/* Conversion funnel */}
            {avgLeads > 0 && (
              <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #e2e8f0", marginBottom: 20 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: "#0f172a", marginBottom: 14 }}>Lejek konwersji (12 tygodni, avg/tydzień)</div>
                {[
                  { label: "Leads", val: avgLeads, color: "#3b82f6" },
                  { label: "Demos", val: avgDemos, color: "#8b5cf6" },
                  { label: "Deals", val: avgDeals, color: "#22c55e" },
                ].map((s, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 12, color: "#475569" }}>{s.label}</span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.val}</span>
                    </div>
                    <div style={{ background: "#f1f5f9", borderRadius: 6, height: 10, overflow: "hidden" }}>
                      <div style={{ width: `${Math.min(100, (s.val / funnelMax) * 100)}%`, height: "100%", background: s.color, borderRadius: 6 }} />
                    </div>
                    {i < 2 && <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 2 }}>
                      Konwersja: {avgLeads > 0 ? Math.round(s.val / avgLeads * 100) : 0}%
                    </div>}
                  </div>
                ))}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 14, paddingTop: 14, borderTop: "1px solid #f1f5f9" }}>
                  <div><div style={{ fontSize: 10, color: "#94a3b8" }}>Przychód łącznie (12 tyg.)</div><div style={{ fontSize: 16, fontWeight: 700, color: "#22c55e" }}>{formatEUR(totalRevLast12)}</div></div>
                  <div><div style={{ fontSize: 10, color: "#94a3b8" }}>MRR zmiana łącznie</div><div style={{ fontSize: 16, fontWeight: 700, color: totalMrrChange >= 0 ? "#22c55e" : "#ef4444" }}>{totalMrrChange >= 0 ? "+" : ""}{formatEUR(totalMrrChange)}</div></div>
                </div>
              </div>
            )}

            {/* History table */}
            <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e2e8f0", overflow: "hidden" }}>
              <div style={{ padding: "14px 20px", borderBottom: "1px solid #f1f5f9", fontWeight: 600, fontSize: 13, color: "#0f172a" }}>Historia (ostatnie 12 tygodni)</div>
              {records.length === 0 ? (
                <div style={{ padding: "40px", textAlign: "center", color: "#94a3b8", fontSize: 14 }}>Brak danych. Wypełnij pierwszy check-in!</div>
              ) : records.slice(0, 12).map((r, i) => (
                <div key={r.id} style={{ padding: "14px 20px", borderBottom: i < records.length - 1 ? "1px solid #f8fafc" : "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>KW {r.week_number} / {r.year}</div>
                    <div style={{ fontWeight: 700, color: "#22c55e", fontSize: 14 }}>{formatEUR(r.revenue_week_eur)}</div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8, marginBottom: 8 }}>
                    {[
                      { l: "Leady", v: r.new_leads || 0, c: "#3b82f6" },
                      { l: "Dema", v: r.demos_sent || 0, c: "#8b5cf6" },
                      { l: "Calls", v: r.calls_made || 0, c: "#f59e0b" },
                      { l: "Oferty", v: r.proposals_sent || 0, c: "#06b6d4" },
                      { l: "Deale", v: r.deals_won || 0, c: "#22c55e" },
                    ].map((s, j) => (
                      <div key={j} style={{ textAlign: "center", background: "#f8fafc", borderRadius: 6, padding: "6px 4px" }}>
                        <div style={{ fontSize: 16, fontWeight: 700, color: s.c }}>{s.v}</div>
                        <div style={{ fontSize: 9, color: "#94a3b8" }}>{s.l}</div>
                      </div>
                    ))}
                  </div>
                  {r.top_win && <div style={{ fontSize: 12, color: "#059669", marginBottom: 3 }}>🏆 {r.top_win}</div>}
                  {r.top_blocker && <div style={{ fontSize: 12, color: "#dc2626" }}>🚧 {r.top_blocker}</div>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
