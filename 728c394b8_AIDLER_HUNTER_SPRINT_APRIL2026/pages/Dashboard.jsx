import { useState, useEffect } from "react";
import { Prospect, OutreachSequence, Appointment } from "@/api/entities";
import { Link } from "react-router-dom";

const statusColors = {
  "Neu": "bg-gray-600 text-gray-200",
  "Kontaktiert": "bg-blue-900 text-blue-300",
  "Demo gesendet": "bg-indigo-900 text-indigo-300",
  "Antwort erhalten": "bg-yellow-900 text-yellow-300",
  "Demo geplant": "bg-purple-900 text-purple-300",
  "Demo gemacht": "bg-indigo-900 text-indigo-300",
  "Angebot gesendet": "bg-orange-900 text-orange-300",
  "Verhandlung": "bg-amber-900 text-amber-300",
  "Gewonnen": "bg-green-900 text-green-300",
  "Verloren": "bg-red-900 text-red-300",
  "Pause": "bg-gray-700 text-gray-400",
};

export default function Dashboard() {
  const [prospects, setProspects] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, contacted: 0, demosSent: 0, demos: 0, won: 0, mrr: 0 });

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    try {
      const [p, a] = await Promise.all([Prospect.list(), Appointment.list()]);
      setProspects(p);
      setAppointments(a);
      const won = p.filter(x => x.status === "Gewonnen");
      setStats({
        total: p.length,
        contacted: p.filter(x => x.status !== "Neu").length,
        demosSent: p.filter(x => x.status === "Demo gesendet").length,
        demos: p.filter(x => ["Demo geplant","Demo gemacht"].includes(x.status)).length,
        won: won.length,
        mrr: won.reduce((s, x) => s + (x.annual_value ? x.annual_value / 12 : 99), 0),
      });
    } catch(e) { console.error(e); }
    setLoading(false);
  }

  const todayProspects = prospects.filter(p => {
    if (!p.next_contact_date) return p.status === "Neu";
    return p.next_contact_date <= today && !["Gewonnen","Verloren"].includes(p.status);
  }).sort((a, b) => (b.annual_value||0) - (a.annual_value||0));

  const upcomingAppts = appointments
    .filter(a => a.status === "geplant" || a.status === "bestätigt")
    .sort((a, b) => new Date(a.scheduled_at) - new Date(b.scheduled_at))
    .slice(0, 4);

  const NAV = [
    { to: "/prospects", icon: "👥", label: "Prospects", color: "bg-gray-800 hover:bg-gray-700" },
    { to: "/demo-sender", icon: "🚀", label: "Demo Sender", color: "bg-indigo-900 hover:bg-indigo-800" },
    { to: "/call-sheet", icon: "📞", label: "Call Sheet", color: "bg-green-900 hover:bg-green-800" },
    { to: "/templates", icon: "📋", label: "Templates", color: "bg-gray-800 hover:bg-gray-700" },
    { to: "/appointments", icon: "🎬", label: "Demos", color: "bg-purple-900 hover:bg-purple-800" },
    { to: "/weekly-report", icon: "📊", label: "Bericht", color: "bg-orange-900 hover:bg-orange-800" },
  ];

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-orange-400 text-xl animate-pulse">Lade Pipeline...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🎯</span>
          <div>
            <h1 className="text-xl font-bold text-white">HUNTER Outreach Tracker</h1>
            <p className="text-xs text-gray-400">AiDLER · Flensburg · Ziel: 1.000.000 EUR/Jahr</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-green-400">{Math.round(stats.mrr)} EUR MRR</div>
          <div className="text-xs text-gray-500">{stats.won} Kunden aktiv</div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Nav tiles */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
          {NAV.map(n => (
            <Link key={n.to} to={n.to} className={`${n.color} text-white rounded-xl p-3 text-center transition`}>
              <div className="text-2xl mb-1">{n.icon}</div>
              <div className="text-xs font-semibold">{n.label}</div>
            </Link>
          ))}
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
          {[
            { label: "Prospects", value: stats.total, icon: "👥", color: "text-white" },
            { label: "Kontaktiert", value: stats.contacted, icon: "📨", color: "text-blue-400" },
            { label: "Demo gesendet", value: stats.demosSent, icon: "🚀", color: "text-indigo-400" },
            { label: "Demos geplant", value: stats.demos, icon: "🎬", color: "text-purple-400" },
            { label: "Gewonnen 🏆", value: stats.won, icon: "✅", color: "text-green-400" },
          ].map((kpi, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
              <div className="text-xl mb-1">{kpi.icon}</div>
              <div className={`text-3xl font-bold ${kpi.color}`}>{kpi.value}</div>
              <div className="text-xs text-gray-400 mt-1">{kpi.label}</div>
            </div>
          ))}
        </div>

        {/* Progress to 1M */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-gray-400">Weg zum 1.000.000 EUR Ziel</span>
            <span className="text-green-400 font-bold">{Math.round(stats.mrr * 12).toLocaleString("de-DE")} EUR/Jahr</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-3">
            <div className="bg-gradient-to-r from-orange-500 to-green-500 h-3 rounded-full transition-all"
              style={{width: `${Math.min((stats.mrr * 12 / 1000000) * 100, 100)}%`}}></div>
          </div>
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>{Math.round(stats.mrr)} EUR MRR</span>
            <span>{((stats.mrr * 12 / 1000000) * 100).toFixed(2)}% des Jahresziels</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Heute kontaktieren */}
          <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl">
            <div className="p-4 border-b border-gray-800 flex items-center gap-2">
              <span className="text-orange-400 text-lg">🔥</span>
              <h2 className="font-bold text-white">Heute kontaktieren</h2>
              <span className="ml-auto bg-orange-600 text-white text-xs px-2 py-1 rounded-full">{todayProspects.length}</span>
            </div>
            <div className="divide-y divide-gray-800">
              {todayProspects.length === 0 ? (
                <div className="p-6 text-center text-gray-500">
                  <div className="text-3xl mb-2">✅</div>
                  <p>Alle für heute erledigt!</p>
                </div>
              ) : (
                todayProspects.slice(0, 8).map(p => (
                  <div key={p.id} className="p-4 hover:bg-gray-800 transition flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white truncate">{p.company}</span>
                        {p.annual_value && (
                          <span className="text-xs bg-green-900 text-green-300 px-1.5 py-0.5 rounded whitespace-nowrap">
                            {p.annual_value.toLocaleString("de-DE")}€/J
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-gray-400">{p.industry}</span>
                        <span className="text-xs text-orange-300">{p.product_match?.split("+")[0].trim()}</span>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${statusColors[p.status] || "bg-gray-700 text-gray-300"}`}>{p.status}</span>
                    {p.demo_url && (
                      <Link to="/demo-sender" className="text-indigo-400 hover:text-indigo-300 text-sm" title="Demo senden">🚀</Link>
                    )}
                    {p.phone && p.phone !== "(Website)" && (
                      <a href={`tel:${p.phone}`} className="text-green-400 hover:text-green-300 text-sm" title="Anrufen">📞</a>
                    )}
                  </div>
                ))
              )}
            </div>
            {todayProspects.length > 8 && (
              <div className="p-3 text-center">
                <Link to="/prospects" className="text-orange-400 text-sm">+{todayProspects.length - 8} mehr →</Link>
              </div>
            )}
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {/* Top Value Leads */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl">
              <div className="p-3 border-b border-gray-800 flex items-center gap-2">
                <span className="text-yellow-400">💰</span>
                <h2 className="font-bold text-white text-sm">Top Leads nach Wert</h2>
              </div>
              <div className="divide-y divide-gray-800">
                {prospects
                  .filter(p => p.annual_value && !["Gewonnen","Verloren"].includes(p.status))
                  .sort((a,b) => (b.annual_value||0) - (a.annual_value||0))
                  .slice(0, 5)
                  .map((p, i) => (
                    <div key={p.id} className="px-3 py-2 flex items-center gap-2">
                      <span className={`text-xs font-bold w-4 ${i === 0 ? "text-yellow-400" : i === 1 ? "text-gray-400" : "text-orange-700"}`}>
                        {i+1}
                      </span>
                      <span className="text-sm text-white flex-1 truncate">{p.company}</span>
                      <span className="text-xs text-green-400 font-semibold whitespace-nowrap">
                        {p.annual_value.toLocaleString("de-DE")}€
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Upcoming demos */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl">
              <div className="p-3 border-b border-gray-800 flex items-center gap-2">
                <span className="text-purple-400">🎬</span>
                <h2 className="font-bold text-white text-sm">Nächste Demos</h2>
              </div>
              {upcomingAppts.length === 0 ? (
                <div className="p-4 text-center text-gray-500 text-sm">
                  <Link to="/appointments" className="text-orange-400">Demo buchen →</Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-800">
                  {upcomingAppts.map(a => {
                    const prospect = prospects.find(p => p.id === a.prospect_id);
                    return (
                      <div key={a.id} className="px-3 py-2">
                        <p className="text-sm text-white font-medium">{prospect?.company}</p>
                        <p className="text-xs text-orange-300">
                          {new Date(a.scheduled_at).toLocaleDateString("de-DE", {weekday:"short",day:"2-digit",month:"short"})} · {new Date(a.scheduled_at).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Pipeline overview */}
        <div className="mt-4 bg-gray-900 border border-gray-800 rounded-xl p-4">
          <h2 className="font-bold text-white mb-3 text-sm">Pipeline Übersicht</h2>
          <div className="flex flex-wrap gap-2">
            {Object.entries(statusColors).map(([status, color]) => {
              const count = prospects.filter(p => p.status === status).length;
              if (!count) return null;
              return (
                <div key={status} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${color}`}>
                  <span className="font-bold">{count}</span>
                  <span className="text-xs">{status}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
