import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Bell, Filter, Clock, ChevronRight, Zap, FileText } from 'lucide-react'

export default function Landing() {
  const nav = useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center">
            <Search size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl">TenderHunter</span>
        </div>
        <button onClick={() => nav('/dashboard')} className="text-slate-400 hover:text-white text-sm transition">Ausschreibungen →</button>
      </nav>

      <div className="max-w-4xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/30 rounded-full px-4 py-2 mb-8">
            <Zap size={14} className="text-sky-400" />
            <span className="text-sky-400 text-sm">TED · Bund · Land · Kommunen — alles in einem Feed</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Nie wieder eine
            <br /><span className="text-sky-400">Ausschreibung</span>
            <br />verpassen.
          </h1>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            AI durchsucht täglich alle öffentlichen Ausschreibungen (EU, Bund, Länder, Kommunen)
            und schickt Ihnen nur die, die wirklich zu Ihrem Unternehmen passen.
          </p>
          <button onClick={() => nav('/dashboard')} className="bg-sky-500 hover:bg-sky-600 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 mx-auto transition">
            Profil einrichten <ChevronRight size={18} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          {[
            { icon: Search, title: 'Alle Quellen', desc: 'TED (EU), DTVP, Vergabe24, Bund, alle 16 Bundesländer und tausende Kommunen' },
            { icon: Filter, title: 'KI-Filter', desc: 'Nur relevante Ausschreibungen — kein Rauschen. AI lernt was zu Ihnen passt' },
            { icon: Clock, title: 'Frühwarnung', desc: 'Benachrichtigung innerhalb 1 Stunde nach Veröffentlichung — vor der Konkurrenz' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left">
              <div className="w-10 h-10 bg-sky-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon size={20} className="text-sky-400" />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-slate-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>

        {/* Sample tenders */}
        <div className="mt-16 bg-slate-800/60 border border-slate-700 rounded-2xl p-8 text-left">
          <div className="text-slate-400 text-xs mb-4 font-bold uppercase tracking-wide">Aktuelle Ausschreibungen (Demo)</div>
          <div className="space-y-3">
            {[
              { title: 'Webentwicklung Stadtportal Kiel', budget: '120.000€', deadline: '25. Apr', source: 'DTVP', match: 94 },
              { title: 'IT-Sicherheitsberatung Kreis Schleswig', budget: '80.000€', deadline: '03. Mai', source: 'Vergabe24', match: 87 },
              { title: 'KI-Schulung Bundesbehörde Berlin', budget: '45.000€', deadline: '18. Apr', source: 'Bund', match: 91 },
            ].map(t => (
              <div key={t.title} className="flex items-center justify-between bg-slate-900/50 rounded-xl p-4">
                <div>
                  <div className="text-white font-medium text-sm">{t.title}</div>
                  <div className="text-slate-400 text-xs mt-1">{t.source} · Budget: {t.budget} · Frist: {t.deadline}</div>
                </div>
                <div className={`text-xs font-black px-3 py-1.5 rounded-full ${t.match >= 90 ? 'bg-green-500/20 text-green-400' : 'bg-sky-500/20 text-sky-400'}`}>
                  {t.match}% Match
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { name: 'Business', price: '89€', period: '/Monat', features: ['Alle deutschen Quellen', 'E-Mail Alerts', 'KI-Matching', '5 Suchprofile'] },
            { name: 'Enterprise', price: '199€', period: '/Monat', features: ['+ TED (EU-Ausschreibungen)', 'Sofort-Alerts (<1h)', 'Auto-Bewerbungscheck', 'API-Zugang', 'Teamzugang'], highlight: true },
          ].map(p => (
            <div key={p.name} className={`rounded-2xl p-8 text-left ${p.highlight ? 'bg-sky-500 text-white' : 'bg-slate-800 border border-slate-700 text-white'}`}>
              <div className="text-sm font-semibold mb-2 opacity-70">{p.name}</div>
              <div className="text-4xl font-black mb-1">{p.price}<span className="text-lg font-normal opacity-70">{p.period}</span></div>
              <ul className="mt-6 space-y-2">{p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm"><span>✓</span>{f}</li>)}</ul>
              <button onClick={() => nav('/dashboard')} className={`w-full mt-8 py-3 rounded-xl font-bold transition ${p.highlight ? 'bg-white text-sky-600 hover:bg-sky-50' : 'bg-sky-500 text-white hover:bg-sky-600'}`}>Starten</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
