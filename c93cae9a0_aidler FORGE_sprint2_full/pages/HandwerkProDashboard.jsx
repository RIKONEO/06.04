import { useState, useEffect } from "react";
import { Auftrag, Rechnung, Kunde } from "@/api/entities";

const NAV = [
  { href: "/HandwerkProLanding", label: "🏠 Start" },
  { href: "/HandwerkProDashboard", label: "📊 Dashboard" },
  { href: "/HandwerkProAuftraege", label: "📋 Aufträge" },
  { href: "/HandwerkProKunden", label: "👥 Kunden" },
  { href: "/HandwerkProRechnung", label: "🧾 Rechnungen" },
];

export default function HandwerkProDashboard() {
  const [auftraege, setAuftraege] = useState([]);
  const [kunden, setKunden] = useState([]);
  const [rechnungen, setRechnungen] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([Auftrag.list(), Kunde.list(), Rechnung.list()]).then(([a, k, r]) => {
      setAuftraege(a);
      setKunden(k);
      setRechnungen(r);
      setLoading(false);
    });
  }, []);

  const today = new Date().toISOString().split("T")[0];
  const todayAuftraege = auftraege.filter(a => a.termin_datum === today);
  const offeneAuftraege = auftraege.filter(a => a.status !== "Abgeschlossen" && a.status !== "Storniert");
  const monatsumsatz = auftraege
    .filter(a => a.status === "Abgeschlossen" && a.erledigt_datum?.startsWith("2026-04"))
    .reduce((sum, a) => sum + (a.betrag_eur || 0), 0);
  const gesamtPipeline = offeneAuftraege.reduce((sum, a) => sum + (a.betrag_eur || 0), 0);
  const dringendeAuftraege = auftraege.filter(a => a.prioritaet === "Dringend" || a.prioritaet === "Notfall");

  const STATUS_COLOR = {
    Neu: "bg-blue-500/20 text-blue-400",
    "In Bearbeitung": "bg-amber-500/20 text-amber-400",
    Abgeschlossen: "bg-green-500/20 text-green-400",
    Storniert: "bg-red-500/20 text-red-400",
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-[system-ui]">
      {/* Nav */}
      <nav className="border-b border-zinc-800 px-4 py-3 sticky top-0 bg-[#0a0a0a]/95 backdrop-blur z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#f97316] rounded-lg flex items-center justify-center font-bold text-xs">H</div>
              <span className="font-bold">HandwerkPro</span>
            </div>
            <div className="hidden md:flex gap-1">
              {NAV.map(n => (
                <a key={n.href} href={n.href}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${n.href.includes("Dashboard") ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"}`}>
                  {n.label}
                </a>
              ))}
            </div>
          </div>
          <div className="text-xs text-zinc-500">{new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })}</div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-1">Guten Abend, Meister! 👋</h1>
          <p className="text-zinc-400">Hier ist Ihr Überblick für heute.</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Heute fällig", value: todayAuftraege.length, sub: "Aufträge", color: todayAuftraege.length > 0 ? "text-[#f97316]" : "text-white", icon: "📅" },
            { label: "Offen", value: offeneAuftraege.length, sub: "Aufträge gesamt", color: "text-white", icon: "🔄" },
            { label: "April Umsatz", value: monatsumsatz.toLocaleString("de-DE") + " €", sub: "Abgeschlossen", color: "text-green-400", icon: "💶" },
            { label: "Pipeline", value: gesamtPipeline.toLocaleString("de-DE") + " €", sub: "Offene Aufträge", color: "text-[#f97316]", icon: "📈" },
          ].map(k => (
            <div key={k.label} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-zinc-500">{k.label}</span>
                <span className="text-xl">{k.icon}</span>
              </div>
              <div className={`text-2xl font-bold ${k.color}`}>{loading ? "—" : k.value}</div>
              <div className="text-xs text-zinc-600 mt-1">{k.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Heute */}
          <div className="md:col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-zinc-800 flex items-center justify-between">
              <span className="font-semibold">Heutige Aufträge</span>
              <a href="/HandwerkProAuftraege" className="text-xs text-[#f97316] hover:underline">Alle →</a>
            </div>
            <div className="divide-y divide-zinc-800">
              {loading ? (
                <div className="p-8 text-center text-zinc-500">Lädt...</div>
              ) : todayAuftraege.length === 0 ? (
                <div className="p-8 text-center text-zinc-500">
                  <div className="text-2xl mb-2">✅</div>
                  <div>Keine Aufträge für heute</div>
                </div>
              ) : (
                todayAuftraege.map(a => (
                  <div key={a.id} className="px-5 py-4 flex items-center justify-between hover:bg-zinc-800/50 transition-colors">
                    <div>
                      <div className="font-medium">{a.titel}</div>
                      <div className="text-sm text-zinc-400">{a.kunde_name} · {a.adresse}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLOR[a.status]}`}>{a.status}</span>
                      <span className="font-mono font-semibold text-[#f97316]">{(a.betrag_eur || 0).toLocaleString("de-DE")} €</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Dringend */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-800">
                <span className="font-semibold text-sm text-amber-400">⚠️ Dringend</span>
              </div>
              <div className="divide-y divide-zinc-800">
                {dringendeAuftraege.slice(0, 3).map(a => (
                  <div key={a.id} className="px-4 py-3">
                    <div className="text-sm font-medium">{a.titel}</div>
                    <div className="text-xs text-zinc-500">{a.kunde_name}</div>
                    <div className="text-xs text-amber-400 mt-0.5">{a.prioritaet}</div>
                  </div>
                ))}
                {dringendeAuftraege.length === 0 && (
                  <div className="px-4 py-4 text-xs text-zinc-500 text-center">Keine dringenden Aufträge</div>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-3">
              <div className="text-xs text-zinc-500 uppercase tracking-wider">Kunden</div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Gesamt</span>
                <span className="font-semibold">{kunden.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Rechnungen offen</span>
                <span className="font-semibold text-amber-400">{rechnungen.filter(r => r.status === "Gesendet").length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Bezahlt</span>
                <span className="font-semibold text-green-400">{rechnungen.filter(r => r.status === "Bezahlt").length}</span>
              </div>
              <a href="/HandwerkProRechnung" className="block mt-2 text-center text-xs text-[#f97316] hover:underline">Rechnungen verwalten →</a>
            </div>
          </div>
        </div>

        {/* Letzte Aufträge */}
        <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-zinc-800 flex items-center justify-between">
            <span className="font-semibold">Alle laufenden Aufträge</span>
            <a href="/HandwerkProAuftraege" className="text-xs text-[#f97316] hover:underline">Verwalten →</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-500 text-xs uppercase tracking-wider">
                  <th className="text-left px-5 py-3">Auftrag</th>
                  <th className="text-left px-5 py-3">Kunde</th>
                  <th className="text-left px-5 py-3">Termin</th>
                  <th className="text-left px-5 py-3">Status</th>
                  <th className="text-right px-5 py-3">Betrag</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {loading ? (
                  <tr><td colSpan={5} className="px-5 py-8 text-center text-zinc-500">Lädt...</td></tr>
                ) : (
                  auftraege.filter(a => a.status !== "Abgeschlossen").slice(0, 8).map(a => (
                    <tr key={a.id} className="hover:bg-zinc-800/50 transition-colors">
                      <td className="px-5 py-3 font-medium">{a.titel}</td>
                      <td className="px-5 py-3 text-zinc-400">{a.kunde_name}</td>
                      <td className="px-5 py-3 text-zinc-400">
                        {a.termin_datum ? new Date(a.termin_datum).toLocaleDateString("de-DE") : "—"}
                      </td>
                      <td className="px-5 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLOR[a.status]}`}>{a.status}</span>
                      </td>
                      <td className="px-5 py-3 text-right font-mono font-semibold text-[#f97316]">
                        {(a.betrag_eur || 0).toLocaleString("de-DE")} €
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
