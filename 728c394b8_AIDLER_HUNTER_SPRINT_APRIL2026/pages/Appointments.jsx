import { useState, useEffect } from "react";
import { Appointment, Prospect } from "@/api/entities";
import { Link } from "react-router-dom";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [prospects, setProspects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    prospect_id: "", scheduled_at: "", type: "demo", status: "geplant", notes: "", meeting_link: ""
  });

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    const [a, p] = await Promise.all([Appointment.list(), Prospect.list()]);
    setAppointments(a.sort((x,y) => new Date(x.scheduled_at) - new Date(y.scheduled_at)));
    setProspects(p);
    setLoading(false);
  }

  async function createAppointment() {
    await Appointment.create(form);
    // Update prospect status
    if (form.prospect_id) {
      await Prospect.update(form.prospect_id, { status: "Demo geplant" });
    }
    setShowModal(false);
    setForm({ prospect_id: "", scheduled_at: "", type: "demo", status: "geplant", notes: "", meeting_link: "" });
    loadData();
  }

  async function updateStatus(id, status) {
    await Appointment.update(id, { status });
    if (status === "erledigt") {
      const appt = appointments.find(a => a.id === id);
      if (appt?.prospect_id) {
        await Prospect.update(appt.prospect_id, { status: "Demo gemacht" });
      }
    }
    loadData();
  }

  const now = new Date();
  const upcoming = appointments.filter(a => new Date(a.scheduled_at) >= now && a.status !== "abgesagt");
  const past = appointments.filter(a => new Date(a.scheduled_at) < now || a.status === "erledigt");

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-orange-400 animate-pulse">Lade Termine...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-gray-400 hover:text-white">←</Link>
          <h1 className="text-xl font-bold text-white">Demos & Termine</h1>
          <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full">{upcoming.length} geplant</span>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
          + Demo buchen
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-6">
        {/* Upcoming */}
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Kommende Termine</h2>
        {upcoming.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 text-center mb-6">
            <div className="text-4xl mb-3">📅</div>
            <p className="text-gray-400">Keine Termine geplant</p>
            <button onClick={() => setShowModal(true)} className="mt-3 text-orange-400 hover:text-orange-300 text-sm">
              Jetzt Demo buchen →
            </button>
          </div>
        ) : (
          <div className="space-y-3 mb-6">
            {upcoming.map(a => {
              const prospect = prospects.find(p => p.id === a.prospect_id);
              const dt = new Date(a.scheduled_at);
              return (
                <div key={a.id} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-white">{prospect?.company || "Unbekannt"}</h3>
                      <p className="text-gray-400 text-sm">{prospect?.contact_name}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-orange-300 font-semibold text-sm">
                          {dt.toLocaleDateString("de-DE", {weekday:"long", day:"2-digit", month:"long"})} · {dt.toLocaleTimeString("de-DE", {hour:"2-digit", minute:"2-digit"})}
                        </span>
                      </div>
                      <div className="flex gap-2 mt-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${a.type === "demo" ? "bg-purple-900 text-purple-300" : "bg-blue-900 text-blue-300"}`}>
                          {a.type}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${a.status === "bestätigt" ? "bg-green-900 text-green-300" : "bg-yellow-900 text-yellow-300"}`}>
                          {a.status}
                        </span>
                      </div>
                      {a.notes && <p className="text-gray-500 text-xs mt-2">{a.notes}</p>}
                      {a.meeting_link && (
                        <a href={a.meeting_link} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 text-xs mt-1 block">
                          🔗 Meeting-Link öffnen
                        </a>
                      )}
                    </div>
                    <div className="flex flex-col gap-2 ml-4">
                      <button onClick={() => updateStatus(a.id, "bestätigt")} className="text-xs bg-green-800 hover:bg-green-700 text-green-300 px-3 py-1.5 rounded-lg transition">
                        Bestätigen
                      </button>
                      <button onClick={() => updateStatus(a.id, "erledigt")} className="text-xs bg-blue-800 hover:bg-blue-700 text-blue-300 px-3 py-1.5 rounded-lg transition">
                        Erledigt ✓
                      </button>
                      <button onClick={() => updateStatus(a.id, "abgesagt")} className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-400 px-3 py-1.5 rounded-lg transition">
                        Absagen
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Past */}
        {past.length > 0 && (
          <>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Vergangene Termine</h2>
            <div className="space-y-2">
              {past.slice(0, 5).map(a => {
                const prospect = prospects.find(p => p.id === a.prospect_id);
                const dt = new Date(a.scheduled_at);
                return (
                  <div key={a.id} className="bg-gray-900 border border-gray-800 rounded-xl p-3 opacity-60">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-white font-medium text-sm">{prospect?.company}</span>
                        <span className="text-gray-500 text-xs ml-2">{dt.toLocaleDateString("de-DE")}</span>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${a.status === "erledigt" ? "bg-green-900 text-green-300" : "bg-red-900 text-red-300"}`}>
                        {a.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-lg font-bold text-white mb-4">Demo buchen</h3>
            <div className="space-y-3">
              <select
                value={form.prospect_id}
                onChange={e => setForm(f => ({ ...f, prospect_id: e.target.value }))}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm"
              >
                <option value="">Prospect auswählen...</option>
                {prospects.filter(p => p.status !== "Gewonnen" && p.status !== "Verloren").map(p => (
                  <option key={p.id} value={p.id}>{p.company} [{p.priority}]</option>
                ))}
              </select>
              <input
                type="datetime-local"
                value={form.scheduled_at}
                onChange={e => setForm(f => ({ ...f, scheduled_at: e.target.value }))}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm"
              />
              <div className="flex gap-2">
                {["call","demo","meeting"].map(t => (
                  <button key={t} onClick={() => setForm(f => ({ ...f, type: t }))}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${form.type === t ? "bg-orange-600 text-white" : "bg-gray-800 text-gray-400"}`}>
                    {t}
                  </button>
                ))}
              </div>
              <input
                type="url"
                placeholder="Meeting-Link (Zoom, Teams...)"
                value={form.meeting_link}
                onChange={e => setForm(f => ({ ...f, meeting_link: e.target.value }))}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-500"
              />
              <textarea
                placeholder="Notizen..."
                value={form.notes}
                onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-500 h-16 resize-none"
              />
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={() => setShowModal(false)} className="flex-1 bg-gray-800 text-gray-300 py-2 rounded-lg">Abbrechen</button>
              <button onClick={createAppointment} className="flex-1 bg-orange-600 hover:bg-orange-500 text-white py-2 rounded-lg font-semibold transition">
                Demo erstellen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
