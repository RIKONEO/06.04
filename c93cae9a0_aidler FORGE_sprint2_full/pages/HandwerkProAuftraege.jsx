import { useState, useEffect } from "react";
import { Auftrag } from "@/api/entities";

const STATUS_COLOR = {
  Neu: "bg-blue-500/20 text-blue-400 border border-blue-500/20",
  "In Bearbeitung": "bg-amber-500/20 text-amber-400 border border-amber-500/20",
  Abgeschlossen: "bg-green-500/20 text-green-400 border border-green-500/20",
  Storniert: "bg-red-500/20 text-red-400 border border-red-500/20",
};

const PRIO_COLOR = {
  Normal: "text-zinc-400",
  Dringend: "text-amber-400",
  Notfall: "text-red-400",
};

const NAV = [
  { href: "/HandwerkProLanding", label: "🏠" },
  { href: "/HandwerkProDashboard", label: "📊 Dashboard" },
  { href: "/HandwerkProAuftraege", label: "📋 Aufträge" },
  { href: "/HandwerkProKunden", label: "👥 Kunden" },
  { href: "/HandwerkProRechnung", label: "🧾 Rechnungen" },
];

const EMPTY_FORM = {
  titel: "", beschreibung: "", kunde_name: "", kunde_telefon: "",
  adresse: "", status: "Neu", prioritaet: "Normal", betrag_eur: "",
  termin_datum: "", kategorie: "Elektro", notizen: ""
};

export default function HandwerkProAuftraege() {
  const [auftraege, setAuftraege] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPrio, setFilterPrio] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    Auftrag.list().then(data => {
      setAuftraege(data.sort((a, b) => new Date(b.created_date) - new Date(a.created_date)));
      setLoading(false);
    });
  };

  useEffect(() => { load(); }, []);

  const filtered = auftraege.filter(a => {
    if (filterStatus !== "all" && a.status !== filterStatus) return false;
    if (filterPrio !== "all" && a.prioritaet !== filterPrio) return false;
    if (search && !a.titel?.toLowerCase().includes(search.toLowerCase()) &&
        !a.kunde_name?.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleSave = async () => {
    setSaving(true);
    const data = { ...form, betrag_eur: Number(form.betrag_eur) || 0 };
    if (selected) {
      await Auftrag.update(selected.id, data);
    } else {
      await Auftrag.create(data);
    }
    setSaving(false);
    setShowForm(false);
    setSelected(null);
    setForm(EMPTY_FORM);
    load();
  };

  const handleStatusChange = async (id, status) => {
    const updates = { status };
    if (status === "Abgeschlossen") updates.erledigt_datum = new Date().toISOString().split("T")[0];
    await Auftrag.update(id, updates);
    load();
  };

  const openEdit = (a) => {
    setSelected(a);
    setForm({ ...EMPTY_FORM, ...a });
    setShowForm(true);
  };

  const totalValue = filtered.reduce((s, a) => s + (a.betrag_eur || 0), 0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-[system-ui]">
      <nav className="border-b border-zinc-800 px-4 py-3 sticky top-0 bg-[#0a0a0a]/95 backdrop-blur z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#f97316] rounded-lg flex items-center justify-center font-bold text-xs">H</div>
            <span className="font-bold mr-4">HandwerkPro</span>
            <div className="hidden md:flex gap-1">
              {NAV.map(n => (
                <a key={n.href} href={n.href} className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${n.href.includes("Auftraege") ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"}`}>{n.label}</a>
              ))}
            </div>
          </div>
          <button onClick={() => { setSelected(null); setForm(EMPTY_FORM); setShowForm(true); }}
            className="bg-[#f97316] hover:bg-[#ea6c0a] text-white px-4 py-2 rounded-lg text-sm font-semibold">
            + Neuer Auftrag
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-2 mb-4 items-center">
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Suchen..."
            className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm w-48 focus:outline-none focus:border-[#f97316]" />
          {["all", "Neu", "In Bearbeitung", "Abgeschlossen", "Storniert"].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-full text-xs transition-all ${filterStatus === s ? "bg-[#f97316] text-white" : "bg-zinc-800 text-zinc-400 hover:text-white"}`}>
              {s === "all" ? "Alle" : s} {s !== "all" && `(${auftraege.filter(a => a.status === s).length})`}
            </button>
          ))}
          <div className="ml-auto text-sm text-zinc-400">
            {filtered.length} Aufträge · <span className="text-[#f97316] font-semibold font-mono">{totalValue.toLocaleString("de-DE")} € gesamt</span>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500 text-xs uppercase tracking-wider">
                <th className="text-left px-5 py-3">Auftrag</th>
                <th className="text-left px-5 py-3 hidden md:table-cell">Kunde</th>
                <th className="text-left px-5 py-3 hidden md:table-cell">Termin</th>
                <th className="text-left px-5 py-3">Status</th>
                <th className="text-right px-5 py-3">Betrag</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {loading ? (
                <tr><td colSpan={6} className="px-5 py-12 text-center text-zinc-500">Lädt...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-12 text-center text-zinc-500">Keine Aufträge gefunden</td></tr>
              ) : (
                filtered.map(a => (
                  <tr key={a.id} className="hover:bg-zinc-800/40 transition-colors cursor-pointer" onClick={() => openEdit(a)}>
                    <td className="px-5 py-3">
                      <div className="font-medium">{a.titel}</div>
                      <div className={`text-xs mt-0.5 ${PRIO_COLOR[a.prioritaet]}`}>{a.prioritaet !== "Normal" && `⚠️ ${a.prioritaet}`}</div>
                    </td>
                    <td className="px-5 py-3 text-zinc-400 hidden md:table-cell">{a.kunde_name}</td>
                    <td className="px-5 py-3 text-zinc-400 hidden md:table-cell">
                      {a.termin_datum ? new Date(a.termin_datum).toLocaleDateString("de-DE") : "—"}
                    </td>
                    <td className="px-5 py-3">
                      <select value={a.status}
                        onClick={e => e.stopPropagation()}
                        onChange={e => handleStatusChange(a.id, e.target.value)}
                        className={`text-xs px-2 py-1 rounded-full border-0 bg-transparent cursor-pointer ${STATUS_COLOR[a.status]}`}>
                        {["Neu", "In Bearbeitung", "Abgeschlossen", "Storniert"].map(s => (
                          <option key={s} value={s} className="bg-zinc-900 text-white">{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-3 text-right font-mono font-semibold text-[#f97316]">
                      {(a.betrag_eur || 0).toLocaleString("de-DE")} €
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button onClick={e => { e.stopPropagation(); openEdit(a); }} className="text-zinc-500 hover:text-white text-xs">✏️</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-lg">{selected ? "Auftrag bearbeiten" : "Neuer Auftrag"}</h3>
              <button onClick={() => setShowForm(false)} className="text-zinc-500 hover:text-white text-xl">×</button>
            </div>
            <div className="space-y-3">
              {[
                { key: "titel", label: "Titel *", placeholder: "z.B. Steckdosen erneuern" },
                { key: "beschreibung", label: "Beschreibung", placeholder: "Details zum Auftrag...", multiline: true },
                { key: "kunde_name", label: "Kundenname", placeholder: "Klaus Müller" },
                { key: "kunde_telefon", label: "Telefon", placeholder: "+49 461 12345" },
                { key: "adresse", label: "Adresse", placeholder: "Musterstr. 1, Flensburg" },
                { key: "betrag_eur", label: "Betrag (€)", placeholder: "250", type: "number" },
                { key: "termin_datum", label: "Termin", type: "date" },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-xs text-zinc-500 mb-1 block">{f.label}</label>
                  {f.multiline ? (
                    <textarea value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                      placeholder={f.placeholder} rows={2}
                      className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#f97316] resize-none" />
                  ) : (
                    <input type={f.type || "text"} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                      placeholder={f.placeholder}
                      className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#f97316]" />
                  )}
                </div>
              ))}
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-xs text-zinc-500 mb-1 block">Status</label>
                  <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#f97316]">
                    {["Neu", "In Bearbeitung", "Abgeschlossen", "Storniert"].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="flex-1">
                  <label className="text-xs text-zinc-500 mb-1 block">Priorität</label>
                  <select value={form.prioritaet} onChange={e => setForm({ ...form, prioritaet: e.target.value })}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#f97316]">
                    {["Normal", "Dringend", "Notfall"].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <button onClick={handleSave} disabled={!form.titel || saving}
                className="w-full bg-[#f97316] hover:bg-[#ea6c0a] disabled:opacity-40 text-white py-3 rounded-xl font-semibold transition-colors">
                {saving ? "Speichern..." : selected ? "Änderungen speichern" : "Auftrag erstellen"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
