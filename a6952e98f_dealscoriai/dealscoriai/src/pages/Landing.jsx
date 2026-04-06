import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { TrendingUp, Target, AlertTriangle, CheckCircle, ChevronRight, Zap, BarChart2 } from 'lucide-react'

export default function Landing() {
  const nav = useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">
            <TrendingUp size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl">DealScore AI</span>
        </div>
        <button onClick={() => nav('/dashboard')} className="text-slate-400 hover:text-white text-sm transition">Dashboard →</button>
      </nav>

      <div className="max-w-4xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-8">
            <Zap size={14} className="text-cyan-400" />
            <span className="text-cyan-400 text-sm">KI-Vorhersage für Ihren Sales-Funnel</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Welche Deals
            <span className="text-cyan-400"> schließt du</span>
            <br />diesen Monat?
          </h1>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            DealScore AI analysiert Ihr CRM und bewertet jeden Deal mit einer Abschlusswahrscheinlichkeit.
            Fokussieren Sie sich auf die Gewinner — und retten Sie die Sterbenden.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => nav('/dashboard')} className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 justify-center transition">
              CRM verbinden <ChevronRight size={18} />
            </button>
            <button className="border border-slate-600 hover:border-slate-400 text-slate-300 font-bold px-8 py-4 rounded-xl transition">
              Demo ansehen
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          {[
            { icon: Target, title: 'Deal-Scoring', desc: 'Jeder Deal bekommt einen Score 0–100 basierend auf Aktivität, Timing und historischen Daten' },
            { icon: AlertTriangle, title: 'Frühwarnsystem', desc: 'AI erkennt sterbende Deals bevor es zu spät ist — und schlägt konkrete Rettungsaktionen vor' },
            { icon: BarChart2, title: 'Umsatzprognose', desc: 'Realistische Monats- und Quartals-Prognose basierend auf echten Daten, nicht Bauchgefühl' },
          ].map(({ icon: Icon, title, desc }) => (
            <motion.div key={title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left">
              <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon size={20} className="text-cyan-400" />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-slate-400 text-sm">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Live Deal Preview */}
        <div className="mt-20 bg-slate-800/60 border border-slate-700 rounded-2xl p-8 text-left">
          <h3 className="text-white font-bold text-lg mb-6">Live Deal-Übersicht (Demo)</h3>
          <div className="space-y-4">
            {[
              { name: 'Müller GmbH — ERP-Lizenz', value: '18.000€', score: 87, status: 'hot', days: 8 },
              { name: 'Schmidt AG — Jahresvertrag', value: '34.000€', score: 62, status: 'warm', days: 22 },
              { name: 'Weber KG — Onboarding Paket', value: '5.400€', score: 91, status: 'hot', days: 3 },
              { name: 'Becker & Co — Testphase', value: '12.000€', score: 24, status: 'dead', days: 47 },
            ].map(d => (
              <div key={d.name} className="flex items-center justify-between bg-slate-900/50 rounded-xl p-4">
                <div>
                  <div className="text-white font-medium text-sm">{d.name}</div>
                  <div className="text-slate-400 text-xs mt-1">{d.value} · {d.days} Tage inaktiv</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`text-xs font-bold px-3 py-1 rounded-full ${
                    d.status === 'hot' ? 'bg-green-500/20 text-green-400' :
                    d.status === 'warm' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {d.status === 'hot' ? '🔥 HOT' : d.status === 'warm' ? '⚡ WARM' : '💀 DEAD'}
                  </div>
                  <div className="text-right">
                    <div className="text-white font-black text-lg">{d.score}</div>
                    <div className="text-slate-500 text-xs">score</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { name: 'Growth', price: '79€', period: '/Monat', features: ['Bis 200 Deals', 'CRM-Sync (HubSpot, Pipedrive)', 'Wöchentlicher Report', 'E-Mail Alerts'] },
            { name: 'Enterprise', price: '199€', period: '/Monat', features: ['Unbegrenzte Deals', 'Alle CRM-Integrationen', 'Team-Dashboard', 'Umsatzprognose', 'API-Zugang'], highlight: true },
          ].map(p => (
            <div key={p.name} className={`rounded-2xl p-8 text-left ${p.highlight ? 'bg-cyan-500 text-white' : 'bg-slate-800 border border-slate-700 text-white'}`}>
              <div className="text-sm font-semibold mb-2 opacity-70">{p.name}</div>
              <div className="text-4xl font-black mb-1">{p.price}<span className="text-lg font-normal opacity-70">{p.period}</span></div>
              <ul className="mt-6 space-y-2">
                {p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm"><CheckCircle size={14} />{f}</li>)}
              </ul>
              <button onClick={() => nav('/dashboard')}
                className={`w-full mt-8 py-3 rounded-xl font-bold transition ${p.highlight ? 'bg-white text-cyan-600 hover:bg-cyan-50' : 'bg-cyan-500 text-white hover:bg-cyan-600'}`}>
                Starten
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
