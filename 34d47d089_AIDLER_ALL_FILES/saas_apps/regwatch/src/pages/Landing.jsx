import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield, Bell, FileText, AlertTriangle, ChevronRight, Zap } from 'lucide-react'

export default function Landing() {
  const nav = useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-950 to-slate-900">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
            <Shield size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl">RegWatch</span>
        </div>
        <button onClick={() => nav('/dashboard')} className="text-slate-400 hover:text-white text-sm transition">Dashboard →</button>
      </nav>

      <div className="max-w-4xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-4 py-2 mb-8">
            <Zap size={14} className="text-green-400" />
            <span className="text-green-400 text-sm">EU · Bundesrecht · Landesrecht — in Echtzeit</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Neue Vorschrift.
            <br /><span className="text-green-400">Was müssen Sie</span>
            <br />ändern?
          </h1>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            RegWatch überwacht Gesetzesänderungen in Ihrer Branche und erklärt in einfachem Deutsch
            was Sie konkret tun müssen — bevor Sie eine Strafe riskieren.
          </p>
          <button onClick={() => nav('/dashboard')} className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 mx-auto transition">
            Branche einrichten <ChevronRight size={18} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          {[
            { icon: Bell, title: 'Sofort-Alerts', desc: 'Neue Regulierung in Ihrer Branche? Sie erfahren es innerhalb von Stunden — nicht Wochen' },
            { icon: FileText, title: 'Klar erklärt', desc: 'Kein Juristendeutsch. AI übersetzt: "Das bedeutet konkret für Sie: Sie müssen bis März..."' },
            { icon: AlertTriangle, title: 'Handlungsliste', desc: 'Jede Gesetzesänderung = konkrete To-Do-Liste was Sie ändern/einführen/dokumentieren müssen' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon size={20} className="text-green-400" />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-slate-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>

        {/* Sample alert */}
        <div className="mt-16 bg-slate-800/60 border border-slate-700 rounded-2xl p-8 text-left">
          <div className="text-slate-400 text-xs mb-4 font-bold uppercase tracking-wide">Beispiel Alert — Medizinbranche</div>
          <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-4">
            <AlertTriangle size={18} className="text-red-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-red-400 font-bold text-sm">MDR Annex IX Update — in Kraft ab 01. Mai 2026</div>
              <p className="text-slate-300 text-sm mt-1">EU-Medizinprodukteverordnung Anhang IX wurde aktualisiert. Neue Anforderungen an klinische Bewertung für Klasse IIb-Produkte.</p>
            </div>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4">
            <div className="text-green-400 font-bold text-sm mb-2">✅ Was Sie konkret tun müssen:</div>
            <ul className="space-y-1 text-sm text-slate-300">
              <li>1. Klinische Bewertungsdokumentation für alle IIb-Produkte aktualisieren</li>
              <li>2. Benannte Stelle informieren und Rezertifizierung einplanen (Frist: 30 Apr)</li>
              <li>3. Technische Dokumentation: neues Abschnitt 6.3 hinzufügen</li>
            </ul>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { name: 'Starter', price: '59€', period: '/Monat', features: ['1 Branche', 'E-Mail Alerts', 'Handlungslisten', 'Archiv 12 Monate'] },
            { name: 'Compliance Pro', price: '149€', period: '/Monat', features: ['5 Branchen', 'Slack & Teams Alerts', 'Aufgaben-Tracking', 'Rechtsberater-Notizen', 'API-Zugang'], highlight: true },
          ].map(p => (
            <div key={p.name} className={`rounded-2xl p-8 text-left ${p.highlight ? 'bg-green-500 text-white' : 'bg-slate-800 border border-slate-700 text-white'}`}>
              <div className="text-sm font-semibold mb-2 opacity-70">{p.name}</div>
              <div className="text-4xl font-black mb-1">{p.price}<span className="text-lg font-normal opacity-70">{p.period}</span></div>
              <ul className="mt-6 space-y-2">{p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm"><span>✓</span>{f}</li>)}</ul>
              <button onClick={() => nav('/dashboard')} className={`w-full mt-8 py-3 rounded-xl font-bold transition ${p.highlight ? 'bg-white text-green-600 hover:bg-green-50' : 'bg-green-500 text-white hover:bg-green-600'}`}>Starten</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
