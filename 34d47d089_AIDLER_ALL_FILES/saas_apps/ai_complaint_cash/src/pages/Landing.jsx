import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield, MessageSquare, Star, ChevronRight, Zap } from 'lucide-react'

export default function Landing() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
            <Shield size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl">Complaint to Cash</span>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 rounded-full px-4 py-2 mb-8">
            <Zap size={14} className="text-purple-400" />
            <span className="text-purple-400 text-sm">Jede Reklamation ist eine Chance</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Aus Reklamationen
            <br /><span className="text-purple-400">treue Kunden</span> machen
          </h1>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            Füge eine Reklamation oder negative Bewertung ein. AI analysiert die Situation 
            und generiert die perfekte Antwort — die den Kunden zurückgewinnt.
          </p>
          <button onClick={() => navigate('/solve')}
            className="bg-purple-500 hover:bg-purple-600 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 mx-auto transition">
            Reklamation lösen <ChevronRight size={18} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          {[
            { icon: MessageSquare, title: 'Situation analysieren', desc: 'AI versteht den Kontext — ob Google-Bewertung, E-Mail oder WhatsApp-Nachricht' },
            { icon: Shield, title: 'Strategie entwickeln', desc: 'Nicht nur antworten — sondern die Situation in einen Vorteil verwandeln' },
            { icon: Star, title: 'Kunden zurückgewinnen', desc: '67% der richtig behandelten Reklamanten werden zu loyalen Stammkunden' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon size={20} className="text-purple-400" />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-slate-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { name: 'Pay-per-use', price: '4,90€', period: '/Lösung', features: ['1 Reklamations-Analyse', 'Antwort-Entwurf', 'Strategie-Tipps', '24h Zugang'] },
            { name: 'Business', price: '49€', period: '/Monat', features: ['Unbegrenzte Analysen', 'Google-Bewertungs-Manager', 'Vorlagen-Bibliothek', 'Team-Zugang'], highlight: true },
          ].map(p => (
            <div key={p.name} className={`rounded-2xl p-8 text-left ${p.highlight ? 'bg-purple-500 text-white' : 'bg-slate-800 border border-slate-700'}`}>
              <div className="text-sm font-semibold mb-2 opacity-70">{p.name}</div>
              <div className="text-4xl font-black mb-1">{p.price}<span className="text-lg font-normal opacity-70">{p.period}</span></div>
              <ul className="mt-6 space-y-2">
                {p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm"><span>✓</span>{f}</li>)}
              </ul>
              <button onClick={() => navigate('/solve')}
                className={`w-full mt-8 py-3 rounded-xl font-bold transition ${p.highlight ? 'bg-white text-purple-600 hover:bg-purple-50' : 'bg-purple-500 text-white hover:bg-purple-600'}`}>
                Starten
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
