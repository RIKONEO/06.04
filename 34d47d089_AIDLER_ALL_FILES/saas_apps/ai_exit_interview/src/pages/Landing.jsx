import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Brain, Lock, TrendingDown, ChevronRight, Zap } from 'lucide-react'

export default function Landing() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center">
            <Brain size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl">AI Exit Interview</span>
        </div>
        <button onClick={() => navigate('/insights')} className="text-slate-400 hover:text-white text-sm transition">
          Insights →
        </button>
      </nav>

      <div className="max-w-4xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-rose-500/10 border border-rose-500/30 rounded-full px-4 py-2 mb-8">
            <Zap size={14} className="text-rose-400" />
            <span className="text-rose-400 text-sm">Was Mitarbeiter wirklich denken</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Erfahre warum
            <br /><span className="text-rose-400">Mitarbeiter wirklich</span>
            <br />gehen
          </h1>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            Anonym. Ehrlich. Aufschlussreich. Mitarbeiter beantworten einen 5-Minuten-Fragebogen — 
            AI destilliert die Wahrheit und zeigt dir was du wirklich ändern musst.
          </p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => navigate('/survey')}
              className="bg-rose-500 hover:bg-rose-600 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 transition">
              Fragebogen starten <ChevronRight size={18} />
            </button>
            <button onClick={() => navigate('/insights')}
              className="border border-slate-600 hover:border-slate-400 text-slate-300 font-bold px-8 py-4 rounded-xl transition">
              Insights ansehen
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          {[
            { icon: Lock, title: '100% anonym', desc: 'Keine Namen, keine IPs — der Mitarbeiter antwortet frei und ehrlich ohne Konsequenzen' },
            { icon: Brain, title: 'AI analysiert Muster', desc: 'GPT-4 erkennt wiederkehrende Themen über mehrere Interviews hinweg' },
            { icon: TrendingDown, title: 'Fluktuation reduzieren', desc: 'Erkenne Probleme bevor der nächste Mitarbeiter kündigt — präventiv statt reaktiv' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left">
              <div className="w-10 h-10 bg-rose-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon size={20} className="text-rose-400" />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-slate-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { name: 'Starter', price: '39€', period: '/Monat', features: ['Bis 10 Interviews/Monat', 'AI-Analyse', 'Anonym-Garantie', 'PDF-Bericht'] },
            { name: 'HR Pro', price: '99€', period: '/Monat', features: ['Unbegrenzte Interviews', 'Trend-Analyse', 'Benchmark-Vergleich', 'Team-Dashboard', 'White-Label'], highlight: true },
          ].map(p => (
            <div key={p.name} className={`rounded-2xl p-8 text-left ${p.highlight ? 'bg-rose-500 text-white' : 'bg-slate-800 border border-slate-700'}`}>
              <div className="text-sm font-semibold mb-2 opacity-70">{p.name}</div>
              <div className="text-4xl font-black mb-1">{p.price}<span className="text-lg font-normal opacity-70">{p.period}</span></div>
              <ul className="mt-6 space-y-2">
                {p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm"><span>✓</span>{f}</li>)}
              </ul>
              <button onClick={() => navigate('/survey')}
                className={`w-full mt-8 py-3 rounded-xl font-bold transition ${p.highlight ? 'bg-white text-rose-600 hover:bg-rose-50' : 'bg-rose-500 text-white hover:bg-rose-600'}`}>
                Starten
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
