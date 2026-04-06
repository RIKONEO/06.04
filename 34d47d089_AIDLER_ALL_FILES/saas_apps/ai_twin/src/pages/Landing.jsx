import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Bot, Mic, MessageSquare, Zap, ChevronRight } from 'lucide-react'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Bot size={18} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl">AI Twin</span>
        </div>
        <button
          onClick={() => navigate('/dashboard')}
          className="text-slate-400 hover:text-white text-sm transition"
        >
          Dashboard →
        </button>
      </nav>

      {/* Hero */}
      <div className="max-w-4xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 mb-8">
            <Zap size={14} className="text-blue-400" />
            <span className="text-blue-400 text-sm">KI antwortet wie Du – 24/7</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Dein digitaler
            <span className="text-blue-400"> Klon</span>
            <br />antwortet für dich
          </h1>

          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            Nimm 10 Minuten auf. Trainiere dein AI Twin. 
            Ab sofort beantwortet es Kundenanfragen in deiner Stimme – während du schläfst.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/setup')}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 justify-center transition"
            >
              Twin erstellen <ChevronRight size={18} />
            </button>
            <button
              onClick={() => navigate('/chat/demo')}
              className="border border-slate-600 hover:border-slate-400 text-slate-300 font-bold px-8 py-4 rounded-xl transition"
            >
              Demo ansehen
            </button>
          </div>
        </motion.div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          {[
            { icon: Mic, title: 'Stimme aufnehmen', desc: 'Nur 10 Minuten Aufnahme reichen aus um deine Sprache zu klonen' },
            { icon: Bot, title: 'AI lernt dich', desc: 'GPT-4 analysiert deine Persönlichkeit, Tonalität und Antwort-Stil' },
            { icon: MessageSquare, title: 'Kunden chatten', desc: 'Embed den Chat auf deiner Website – dein Twin antwortet sofort' },
          ].map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left"
            >
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon size={20} className="text-blue-400" />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-slate-400 text-sm">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Pricing */}
        <div className="mt-24">
          <h2 className="text-3xl font-black text-white mb-12">Einfache Preise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {[
              { name: 'Starter', price: '49€', period: '/Monat', features: ['1 AI Twin', '500 Nachrichten/Monat', 'Website-Embed', 'E-Mail Support'] },
              { name: 'Pro', price: '99€', period: '/Monat', features: ['3 AI Twins', 'Unbegrenzte Nachrichten', 'Custom Branding', 'WhatsApp Integration', 'Prioritäts-Support'], highlight: true },
            ].map(p => (
              <div key={p.name} className={`rounded-2xl p-8 text-left ${p.highlight ? 'bg-blue-500 text-white' : 'bg-slate-800 border border-slate-700'}`}>
                <div className="text-sm font-semibold mb-2 opacity-70">{p.name}</div>
                <div className="text-4xl font-black mb-1">{p.price}<span className="text-lg font-normal opacity-70">{p.period}</span></div>
                <ul className="mt-6 space-y-2">
                  {p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm"><span>✓</span>{f}</li>)}
                </ul>
                <button
                  onClick={() => navigate('/setup')}
                  className={`w-full mt-8 py-3 rounded-xl font-bold transition ${p.highlight ? 'bg-white text-blue-600 hover:bg-blue-50' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
                >
                  Jetzt starten
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
