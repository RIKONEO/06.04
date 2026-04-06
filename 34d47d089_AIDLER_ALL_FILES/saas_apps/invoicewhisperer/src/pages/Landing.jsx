import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { TrendingUp, AlertTriangle, Clock, Euro, ChevronRight, Zap } from 'lucide-react'

export default function Landing() {
  const nav = useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-amber-950 to-slate-900">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
            <Euro size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl">InvoiceWhisperer</span>
        </div>
        <button onClick={() => nav('/forecast')} className="text-slate-400 hover:text-white text-sm transition">Cashflow prüfen →</button>
      </nav>

      <div className="max-w-4xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 mb-8">
            <Zap size={14} className="text-amber-400" />
            <span className="text-amber-400 text-sm">90-Tage Cashflow-Prognose in Echtzeit</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Wann wird Ihnen
            <br /><span className="text-amber-400">das Geld</span> knapp?
          </h1>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            Laden Sie Ihre Rechnungen hoch. AI analysiert Zahlungsmuster, offene Posten
            und prognostiziert Ihren Cashflow für die nächsten 90 Tage — mit Frühwarnung.
          </p>
          <button onClick={() => nav('/forecast')} className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 mx-auto transition">
            Cashflow analysieren <ChevronRight size={18} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          {[
            { icon: TrendingUp, title: '90-Tage Prognose', desc: 'Realistische Cashflow-Kurve basierend auf historischen Zahlungsmustern Ihrer Kunden' },
            { icon: AlertTriangle, title: 'Frühwarnung', desc: 'AI warnt Sie 3–4 Wochen bevor ein Liquiditätsengpass droht — Zeit um zu handeln' },
            { icon: Clock, title: 'Zahlungsverzug-Analyse', desc: 'Welche Kunden zahlen immer zu spät? AI zeigt Muster und schlägt Mahnstrategien vor' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left">
              <div className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon size={20} className="text-amber-400" />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-slate-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>

        {/* Visual cashflow preview */}
        <div className="mt-16 bg-slate-800/60 border border-slate-700 rounded-2xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-bold">Cashflow-Vorschau (Demo)</h3>
            <span className="text-xs bg-red-500/20 text-red-400 px-3 py-1 rounded-full font-bold">⚠ Engpass in Woche 7</span>
          </div>
          <div className="flex items-end gap-1 h-32">
            {[65,72,80,75,60,45,28,38,55,68,72,80].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm transition-all"
                style={{ height: `${h}%`, background: h < 35 ? '#ef4444' : h < 50 ? '#f59e0b' : '#22c55e', opacity: 0.7 }} />
            ))}
          </div>
          <div className="flex justify-between text-slate-500 text-xs mt-2">
            <span>Heute</span><span>+30 Tage</span><span>+60 Tage</span><span>+90 Tage</span>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { name: 'Starter', price: '39€', period: '/Monat', features: ['Bis 200 Rechnungen/Monat', '90-Tage Prognose', 'Frühwarnsystem', 'PDF-Export'] },
            { name: 'Pro', price: '89€', period: '/Monat', features: ['Unbegrenzte Rechnungen', 'DATEV/Lexware Import', 'Multi-Währung', 'Steuerberater-Zugang', 'API'], highlight: true },
          ].map(p => (
            <div key={p.name} className={`rounded-2xl p-8 text-left ${p.highlight ? 'bg-amber-500 text-white' : 'bg-slate-800 border border-slate-700 text-white'}`}>
              <div className="text-sm font-semibold mb-2 opacity-70">{p.name}</div>
              <div className="text-4xl font-black mb-1">{p.price}<span className="text-lg font-normal opacity-70">{p.period}</span></div>
              <ul className="mt-6 space-y-2">{p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm"><span>✓</span>{f}</li>)}</ul>
              <button onClick={() => nav('/forecast')} className={`w-full mt-8 py-3 rounded-xl font-bold transition ${p.highlight ? 'bg-white text-amber-600 hover:bg-amber-50' : 'bg-amber-500 text-white hover:bg-amber-600'}`}>Starten</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
