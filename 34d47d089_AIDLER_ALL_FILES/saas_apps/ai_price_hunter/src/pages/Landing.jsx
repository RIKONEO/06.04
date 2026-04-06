import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { TrendingUp, Search, BarChart2, ChevronRight, Zap } from 'lucide-react'

export default function Landing() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-orange-950 to-slate-900">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <TrendingUp size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl">AI Price Hunter</span>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 rounded-full px-4 py-2 mb-8">
            <Zap size={14} className="text-orange-400" />
            <span className="text-orange-400 text-sm">Preisanalyse in 60 Sekunden</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Weißt du was deine
            <br /><span className="text-orange-400">Konkurrenz</span> verlangt?
          </h1>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            Liste deine Produkte/Services ein. AI vergleicht mit dem Markt und sagt dir 
            genau wo du zu günstig und wo zu teuer bist — mit Handlungsempfehlungen.
          </p>
          <button onClick={() => navigate('/analyze')}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 mx-auto transition">
            Analyse starten <ChevronRight size={18} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          {[
            { icon: Search, title: 'Marktdaten analysieren', desc: 'AI scannt typische Marktpreise deiner Branche in deiner Region' },
            { icon: BarChart2, title: 'Vergleich erstellen', desc: 'Deine Preise vs. Markt — übersichtlich als Ampel dargestellt' },
            { icon: TrendingUp, title: 'Empfehlungen erhalten', desc: 'Konkrete Vorschläge: Preis erhöhen, senken, Paketangebote erstellen' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left">
              <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon size={20} className="text-orange-400" />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-slate-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { name: 'Einzel-Report', price: '9€', period: '/Analyse', features: ['Bis 20 Produkte', 'PDF-Bericht', 'Marktvergleich', '48h Zugang'] },
            { name: 'Monatlich', price: '59€', period: '/Monat', features: ['Unbegrenzte Analysen', 'Automatische Updates', 'Trend-Erkennung', 'Wettbewerber-Tracking', 'API'], highlight: true },
          ].map(p => (
            <div key={p.name} className={`rounded-2xl p-8 text-left ${p.highlight ? 'bg-orange-500 text-white' : 'bg-slate-800 border border-slate-700'}`}>
              <div className="text-sm font-semibold mb-2 opacity-70">{p.name}</div>
              <div className="text-4xl font-black mb-1">{p.price}<span className="text-lg font-normal opacity-70">{p.period}</span></div>
              <ul className="mt-6 space-y-2">
                {p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm"><span>✓</span>{f}</li>)}
              </ul>
              <button onClick={() => navigate('/analyze')}
                className={`w-full mt-8 py-3 rounded-xl font-bold transition ${p.highlight ? 'bg-white text-orange-600 hover:bg-orange-50' : 'bg-orange-500 text-white hover:bg-orange-600'}`}>
                Starten
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
