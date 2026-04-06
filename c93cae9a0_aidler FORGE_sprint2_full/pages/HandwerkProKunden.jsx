import { useState, useEffect } from "react";
import { Kunde, Auftrag } from "@/api/entities";

const NAV = [
  { href: "/HandwerkProLanding", label: "🏠" },
  { href: "/HandwerkProDashboard", label: "📊 Dashboard" },
  { href: "/HandwerkProAuftraege", label: "📋 Aufträge" },
  { href: "/HandwerkProKunden", label: "👥 Kunden" },
  { href: "/HandwerkProRechnung", label: "🧾 Rechnungen" },
];

export default function HandwerkProKunden() {
  const [kunden, setKunden] = useState([]);
  const [auftraege, setAuftraege] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", telefon: "", email: "", adresse: "", stadt: "Flensburg", notizen: "" });
  const [saving, setSaving] = useState(false);

  const load = () => {
    Promise.all([Kunde.list(), Auftrag.list()]).then(([k, a]) => {
      setKunden(k);
      setAuftraege(a);
    });
  };

  useEffect(() => { load(); }, []);

  const filtered = kunden.filter(k =>
    !search || k.name?.toLowerCase().includes(search.toLowerCase()) ||
    k.stadt?.toLowerCase().includes(search.toLowerCase())
  );

  const kundeAuftraege = selected
    ? auftraege.filter(a => a.kunde_name === selected.name)
    : [];

  const handleSave = async () => {
    setSaving(true);
    await Kunde.create(form);
    setSaving(false);
    setShowForm(false);
    setForm({ name: "", telefon: "", email: "", adresse: "", stadt: "Flensburg", notizen: "" });
    load();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-[system-ui]">
      <nav className="border-b border-zinc-800 px-4 py-3 sticky top-0 bg-[#0a0a0a]/95 backdrop-blur z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#f97316] rounded-lg flex items-center justify-center font-bold text-xs">H</div>
            <span className="font-bold mr-4">HandwerkPro</span>
            <div className="hidden md:flex gap-1">
              {NAV.map(n => (
                <a key={n.href} href={n.href} className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${n.href.includes("Kunden") ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"}`}>{n.label}</a>
              ))}
            </div>
          </div>
          <button onClick={() => setShowForm(true)} className="bg-[#f97316] hover:bg-[#ea6c0a] text-white px-4 py-2 rounded-lg text-sm font-semibold">
            + Neuer Kunde
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex gap-2 mb-4">
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Kunden suchen..."
            className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm flex-1 max-w-xs focus:outline-none focus:border-[#f97316]" />
          <div className="text-sm text-zinc-400 flex items-center">{filtered.length} Kunden</div>
        </div>

        <div className="flex gap-6">
          {/* Kundenliste */}
          <div className={`${selected ? "hidden md:block md:w-1/2" : "w-full"} space-y-3`}>
            {filtered.map(k => {
              const ka = auftraege.filter(a => a.kunde_name === k.name);
              const total = ka.reduce((s, a) => s + (a.betrag_eur || 0), 0);
              return (
                <div key={k.id} onClick={() => setSelected(k)}
                  className={`bg-zinc-900 border rounded-xl p-4 cursor-pointer hover:border-[#f97316]/40 transition-all ${selected?.id === k.id ? "border-[#f97316]" : "border-zinc-800"}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#f97316]/20 rounded-full flex items-center justify-center text-[#f97316] font-bold">
                        {k.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-semibold">{k.name}</div>
                        <div className="text-sm text-zinc-400">{k.stadt} · {k.telefon}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-semibold text-[#f97316]">{total.toLocaleString("de-DE")} €</div>
                      <div className="text-xs text-zinc-500">{ka.length} Aufträge</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Kunden Detail */}
          {selected && (
            <div className="w-full md:w-1/2 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden sticky top-[61px] self-start max-h-[calc(100vh-80px)] overflow-y-auto">
              <div className="p-5 border-b border-zinc-800 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#f97316]/20 rounded-full flex items-center justify-center text-[#f97316] font-bold text-lg">
                    {selected.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{selected.name}</h3>
                    <div className="text-sm text-zinc-400">{selected.stadt}</div>
                  </div>
                </div>
                <button onClick={() => setSelected(null)} className="text-zinc-400 text-xl">×</button>
              </div>
              <div className="p-5 border-b border-zinc-800">
                <div className="flex gap-3 mb-4">
                  <a href={`tel:${selected.telefon}`} className="flex-1 bg-[#f97316] text-white text-center py-2 rounded-lg text-sm font-semibold">📞 Anrufen</a>
                  <a href={`mailto:${selected.email}`} className="flex-1 bg-zinc-800 text-white text-center py-2 rounded-lg text-sm hover:bg-zinc-700 transition-colors">✉️ E-Mail</a>
                  <a href={`https://wa.me/${selected.telefon?.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener" className="flex-1 bg-[#25d366] text-white text-center py-2 rounded-lg text-sm">💬 WA</a>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    { l: "Telefon", v: selected.telefon },
                    { l: "E-Mail", v: selected.email },
                    { l: "Adresse", v: selected.adresse },
                    { l: "Stadt", v: selected.stadt },
                  ].map(i => i.v && (
                    <div key={i.l}>
                      <div className="text-xs text-zinc-500">{i.l}</div>
                      <div className="font-medium mt-0.5 text-zinc-200">{i.v}</div>
                    </div>
                  ))}
                </div>
                {selected.notizen && (
                  <div className="mt-3">
                    <div className="text-xs text-zinc-500 mb-1">Notizen</div>
                    <div className="text-sm text-zinc-300 bg-zinc-800 rounded-lg p-2">{selected.notizen}</div>
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Auftragshistorie ({kundeAuftraege.length})</div>
                {kundeAuftraege.length === 0 ? (
                  <div className="text-center py-4 text-zinc-600 text-sm">Keine Aufträge vorhanden</div>
                ) : (
                  <div className="space-y-2">
                    {kundeAuftraege.map(a => (
                      <div key={a.id} className="bg-zinc-800 rounded-lg p-3 flex items-center justify-between">
                        <div>
                          <div className="font-medium text-sm">{a.titel}</div>
                          <div className="text-xs text-zinc-500">{a.termin_datum ? new Date(a.termin_datum).toLocaleDateString("de-DE") : "Kein Datum"}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono font-semibold text-sm text-[#f97316]">{(a.betrag_eur || 0).toLocaleString("de-DE")} €</div>
                          <div className={`text-xs ${a.status === "Abgeschlossen" ? "text-green-400" : "text-amber-400"}`}>{a.status}</div>
                        </div>
                      </div>
                    ))}
                    <div className="pt-2 border-t border-zinc-700 flex justify-between text-sm font-semibold">
                      <span className="text-zinc-400">Gesamt</span>
                      <span className="text-[#f97316] font-mono">{kundeAuftraege.reduce((s, a) => s + (a.betrag_eur || 0), 0).toLocaleString("de-DE")} €</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-lg">Neuer Kunde</h3>
              <button onClick={() => setShowForm(false)} className="text-zinc-500 text-xl">×</button>
            </div>
            <div className="space-y-3">
              {[
                { key: "name", label: "Name *", placeholder: "Klaus Müller" },
                { key: "telefon", label: "Telefon", placeholder: "+49 461 12345" },
                { key: "email", label: "E-Mail", placeholder: "kunde@email.de" },
                { key: "adresse", label: "Adresse", placeholder: "Musterstr. 1" },
                { key: "stadt", label: "Stadt", placeholder: "Flensburg" },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-xs text-zinc-500 mb-1 block">{f.label}</label>
                  <input type="text" value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    placeholder={f.placeholder}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#f97316]" />
                </div>
              ))}
              <button onClick={handleSave} disabled={!form.name || saving}
                className="w-full bg-[#f97316] hover:bg-[#ea6c0a] disabled:opacity-40 text-white py-3 rounded-xl font-semibold">
                {saving ? "Speichern..." : "Kunde anlegen"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
