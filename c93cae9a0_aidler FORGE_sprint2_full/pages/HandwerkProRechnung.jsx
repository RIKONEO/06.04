import { useState, useEffect } from "react";
import { Rechnung, Auftrag, Kunde } from "@/api/entities";

const STATUS_COLOR = {
  Entwurf: "bg-zinc-700 text-zinc-300",
  Gesendet: "bg-blue-500/20 text-blue-400",
  Bezahlt: "bg-green-500/20 text-green-400",
  Überfällig: "bg-red-500/20 text-red-400",
};

const NAV = [
  { href: "/HandwerkProLanding", label: "🏠" },
  { href: "/HandwerkProDashboard", label: "📊 Dashboard" },
  { href: "/HandwerkProAuftraege", label: "📋 Aufträge" },
  { href: "/HandwerkProKunden", label: "👥 Kunden" },
  { href: "/HandwerkProRechnung", label: "🧾 Rechnungen" },
];

export default function HandwerkProRechnung() {
  const [rechnungen, setRechnungen] = useState([]);
  const [auftraege, setAuftraege] = useState([]);
  const [kunden, setKunden] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [form, setForm] = useState({
    kunde_name: "", auftrag_id: "", positionen: [{ beschreibung: "", menge: 1, einheit: "Std.", einzelpreis: 0 }],
    status: "Entwurf", faellig_datum: "", notizen: ""
  });
  const [saving, setSaving] = useState(false);

  const load = () => {
    Promise.all([Rechnung.list(), Auftrag.list(), Kunde.list()]).then(([r, a, k]) => {
      setRechnungen(r.sort((a, b) => new Date(b.created_date) - new Date(a.created_date)));
      setAuftraege(a);
      setKunden(k);
    });
  };

  useEffect(() => { load(); }, []);

  const addPosition = () => setForm({ ...form, positionen: [...form.positionen, { beschreibung: "", menge: 1, einheit: "Std.", einzelpreis: 0 }] });
  const updatePosition = (i, field, value) => {
    const pos = [...form.positionen];
    pos[i] = { ...pos[i], [field]: field === "menge" || field === "einzelpreis" ? Number(value) : value };
    setForm({ ...form, positionen: pos });
  };

  const netto = form.positionen.reduce((s, p) => s + (p.menge * p.einzelpreis), 0);
  const mwst = Math.round(netto * 0.19 * 100) / 100;
  const brutto = Math.round((netto + mwst) * 100) / 100;

  const handleSave = async () => {
    setSaving(true);
    const rNr = `R-${new Date().getFullYear()}-${String(rechnungen.length + 1).padStart(3, "0")}`;
    await Rechnung.create({ ...form, rechnungsnummer: rNr, netto_eur: netto, mwst_eur: mwst, brutto_eur: brutto });
    setSaving(false);
    setShowForm(false);
    load();
  };

  const updateStatus = async (id, status) => {
    const updates = { status };
    if (status === "Bezahlt") updates.bezahlt_datum = new Date().toISOString().split("T")[0];
    await Rechnung.update(id, updates);
    load();
  };

  const filtered = filterStatus === "all" ? rechnungen : rechnungen.filter(r => r.status === filterStatus);
  const totalOffen = rechnungen.filter(r => r.status === "Gesendet" || r.status === "Überfällig").reduce((s, r) => s + (r.brutto_eur || 0), 0);
  const totalBezahlt = rechnungen.filter(r => r.status === "Bezahlt").reduce((s, r) => s + (r.brutto_eur || 0), 0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-[system-ui]">
      <nav className="border-b border-zinc-800 px-4 py-3 sticky top-0 bg-[#0a0a0a]/95 backdrop-blur z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#f97316] rounded-lg flex items-center justify-center font-bold text-xs">H</div>
            <span className="font-bold mr-4">HandwerkPro</span>
            <div className="hidden md:flex gap-1">
              {NAV.map(n => (
                <a key={n.href} href={n.href} className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${n.href.includes("Rechnung") ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"}`}>{n.label}</a>
              ))}
            </div>
          </div>
          <button onClick={() => setShowForm(true)} className="bg-[#f97316] hover:bg-[#ea6c0a] text-white px-4 py-2 rounded-lg text-sm font-semibold">
            + Neue Rechnung
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Gesamt Rechnungen", value: rechnungen.length, color: "" },
            { label: "Offen / Überfällig", value: totalOffen.toLocaleString("de-DE") + " €", color: "text-amber-400" },
            { label: "Bezahlt", value: totalBezahlt.toLocaleString("de-DE") + " €", color: "text-green-400" },
            { label: "Entwürfe", value: rechnungen.filter(r => r.status === "Entwurf").length, color: "text-zinc-400" },
          ].map(k => (
            <div key={k.label} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <div className="text-xs text-zinc-500 mb-1">{k.label}</div>
              <div className={`text-2xl font-bold font-mono ${k.color}`}>{k.value}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mb-4 flex-wrap">
          {["all", "Entwurf", "Gesendet", "Bezahlt", "Überfällig"].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-full text-xs transition-all ${filterStatus === s ? "bg-[#f97316] text-white" : "bg-zinc-800 text-zinc-400 hover:text-white"}`}>
              {s === "all" ? "Alle" : s}
            </button>
          ))}
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500 text-xs uppercase tracking-wider">
                <th className="text-left px-5 py-3">Nr.</th>
                <th className="text-left px-5 py-3">Kunde</th>
                <th className="text-left px-5 py-3 hidden md:table-cell">Fällig</th>
                <th className="text-left px-5 py-3">Status</th>
                <th className="text-right px-5 py-3">Betrag (brutto)</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-12 text-center text-zinc-500">Keine Rechnungen vorhanden</td></tr>
              ) : filtered.map(r => (
                <tr key={r.id} className="hover:bg-zinc-800/40 transition-colors">
                  <td className="px-5 py-3 font-mono text-zinc-300">{r.rechnungsnummer}</td>
                  <td className="px-5 py-3 font-medium">{r.kunde_name}</td>
                  <td className="px-5 py-3 text-zinc-400 hidden md:table-cell">
                    {r.faellig_datum ? new Date(r.faellig_datum).toLocaleDateString("de-DE") : "—"}
                  </td>
                  <td className="px-5 py-3">
                    <select value={r.status} onChange={e => updateStatus(r.id, e.target.value)}
                      className={`text-xs px-2 py-1 rounded-full border-0 bg-transparent cursor-pointer ${STATUS_COLOR[r.status]}`}>
                      {["Entwurf", "Gesendet", "Bezahlt", "Überfällig"].map(s => (
                        <option key={s} value={s} className="bg-zinc-900 text-white">{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-3 text-right font-mono font-bold text-[#f97316]">
                    {(r.brutto_eur || 0).toLocaleString("de-DE")} €
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button onClick={() => setSelected(r)} className="text-xs text-zinc-500 hover:text-white">👁</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Neue Rechnung Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-lg">Neue Rechnung erstellen</h3>
              <button onClick={() => setShowForm(false)} className="text-zinc-500 text-xl">×</button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-zinc-500 mb-1 block">Kunde *</label>
                <select value={form.kunde_name} onChange={e => setForm({ ...form, kunde_name: e.target.value })}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#f97316]">
                  <option value="">Kunde auswählen...</option>
                  {kunden.map(k => <option key={k.id} value={k.name}>{k.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-zinc-500 mb-1 block">Fälligkeitsdatum</label>
                <input type="date" value={form.faellig_datum} onChange={e => setForm({ ...form, faellig_datum: e.target.value })}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#f97316]" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-zinc-500">Positionen</label>
                  <button onClick={addPosition} className="text-xs text-[#f97316] hover:underline">+ Position</button>
                </div>
                <div className="space-y-2">
                  {form.positionen.map((p, i) => (
                    <div key={i} className="grid grid-cols-12 gap-2">
                      <input placeholder="Beschreibung" value={p.beschreibung} onChange={e => updatePosition(i, "beschreibung", e.target.value)}
                        className="col-span-5 bg-zinc-800 border border-zinc-700 rounded-lg px-2 py-1.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#f97316]" />
                      <input placeholder="Menge" type="number" value={p.menge} onChange={e => updatePosition(i, "menge", e.target.value)}
                        className="col-span-2 bg-zinc-800 border border-zinc-700 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none focus:border-[#f97316]" />
                      <input placeholder="Einheit" value={p.einheit} onChange={e => updatePosition(i, "einheit", e.target.value)}
                        className="col-span-2 bg-zinc-800 border border-zinc-700 rounded-lg px-2 py-1.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#f97316]" />
                      <input placeholder="€/Einheit" type="number" value={p.einzelpreis} onChange={e => updatePosition(i, "einzelpreis", e.target.value)}
                        className="col-span-3 bg-zinc-800 border border-zinc-700 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none focus:border-[#f97316]" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-zinc-800 rounded-xl p-4 text-sm space-y-1">
                <div className="flex justify-between text-zinc-400"><span>Netto</span><span className="font-mono">{netto.toLocaleString("de-DE")} €</span></div>
                <div className="flex justify-between text-zinc-400"><span>MwSt. 19%</span><span className="font-mono">{mwst.toLocaleString("de-DE")} €</span></div>
                <div className="flex justify-between font-bold text-lg border-t border-zinc-700 pt-2 mt-2">
                  <span>Brutto</span>
                  <span className="font-mono text-[#f97316]">{brutto.toLocaleString("de-DE")} €</span>
                </div>
              </div>
              <button onClick={handleSave} disabled={!form.kunde_name || saving}
                className="w-full bg-[#f97316] hover:bg-[#ea6c0a] disabled:opacity-40 text-white py-3 rounded-xl font-semibold">
                {saving ? "Erstelle Rechnung..." : "Rechnung erstellen"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
