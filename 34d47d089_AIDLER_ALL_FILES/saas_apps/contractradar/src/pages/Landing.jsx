import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FileSearch, Shield, AlertTriangle, Calendar, ChevronRight, Zap } from 'lucide-react'

export default function Landing() {
  const nav = useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
            <FileSearch size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl">ContractRadar</span>
        </div>
        <button onClick={() => nav('/scan')} className="text-slate-400 hover:text-white text-sm transition">Vertrag scannen →</button>
      </nav>

      <div className="max-w-4xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/30 rounded-full px-4 py-2 mb-8">
            <Zap size={14} className="text-teal-400" />
            <span className="text-teal-400 text-sm">Ihr KI-Jurist für Verträge</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Was steht wirklich
            <br />in Ihrem
            <span className="text-teal-400"> Vertrag?</span>
          </h1>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            PDF hochladen. AI liest alles — und markiert Risiken, versteckte Klauseln,
            Kündigungsfristen und automatische Verlängerungen. In 60 Sekunden.
          </p>
          <button onClick={() => nav('/scan')} className="bg-teal-500 hover:bg-teal-600 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 mx-auto transition">
            Vertrag hochladen <ChevronRight size={18} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          {[
            { icon: AlertTriangle, title: 'Risiko-Erkennung', desc: 'Versteckte Strafen, einseitige Klauseln, unübliche Haftungsregelungen — alles markiert' },
            { icon: Calendar, title: 'Fristen & Renewals', desc: 'Alle Kündigungsfristen und automatischen Verlängerungen auf einen Blick mit Kalender-Export' },
            { icon: Shield, title: 'Vertragsvergleich', desc: 'Vergleichen Sie zwei Verträge und sehen Sie sofort wo die Unterschiede liegen' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left">
              <div className="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon size={20} className="text-teal-400" />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-slate-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>

        {/* Risk example */}
        <div className="mt-16 bg-slate-800/60 border border-slate-700 rounded-2xl p-8 text-left">
          <div className="text-slate-400 text-sm mb-4">Beispiel-Scan: Softwarelizenz-Vertrag</div>
          <div className="space-y-3">
            {[
              { level: 'high', text: '§12.3 — Automatische Verlängerung um 24 Monate ohne Kündigung 90 Tage vorher' },
              { level: 'high', text: '§7.1 — Vertragsstrafe 15% des Jahreswerts bei vorzeitiger Kündigung' },
              { level: 'medium', text: '§9.2 — Preiserhöhung bis 8% p.a. ohne Zustimmung möglich' },
              { level: 'low', text: '§14 — Gerichtsstand München — für Sie ungünstig als Nordrhein-Westfalen-Firma' },
            ].map(r => (
              <div key={r.text} className={`flex items-start gap-3 rounded-xl p-3 ${r.level==='high' ? 'bg-red-500/10 border border-red-500/20' : r.level==='medium' ? 'bg-yellow-500/10 border border-yellow-500/20' : 'bg-slate-700/30 border border-slate-600/30'}`}>
                <span className={`text-xs font-black px-2 py-0.5 rounded-full shrink-0 mt-0.5 ${r.level==='high' ? 'bg-red-500/30 text-red-400' : r.level==='medium' ? 'bg-yellow-500/30 text-yellow-400' : 'bg-slate-600 text-slate-400'}`}>
                  {r.level.toUpperCase()}
                </span>
                <span className="text-sm text-slate-300">{r.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { name: 'Pay-per-Scan', price: '9€', period: '/Vertrag', features: ['1 Vertrags-Scan', 'Risiko-Report', 'Fristen-Übersicht', '48h Zugang'] },
            { name: 'Business', price: '69€', period: '/Monat', features: ['Unbegrenzte Scans', 'Vertragsvergleich', 'Kalender-Export', 'Team-Zugang', 'API'], highlight: true },
          ].map(p => (
            <div key={p.name} className={`rounded-2xl p-8 text-left ${p.highlight ? 'bg-teal-500 text-white' : 'bg-slate-800 border border-slate-700 text-white'}`}>
              <div className="text-sm font-semibold mb-2 opacity-70">{p.name}</div>
              <div className="text-4xl font-black mb-1">{p.price}<span className="text-lg font-normal opacity-70">{p.period}</span></div>
              <ul className="mt-6 space-y-2">{p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm"><span>✓</span>{f}</li>)}</ul>
              <button onClick={() => nav('/scan')} className={`w-full mt-8 py-3 rounded-xl font-bold transition ${p.highlight ? 'bg-white text-teal-600 hover:bg-teal-50' : 'bg-teal-500 text-white hover:bg-teal-600'}`}>Starten</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
