import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, FileSearch, AlertTriangle, Calendar, CheckCircle } from 'lucide-react'

export default function Scan() {
  const [stage, setStage] = useState('upload') // upload | scanning | result

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="flex items-center gap-3 px-8 py-5 border-b border-slate-800">
        <div className="w-7 h-7 bg-teal-500 rounded-lg flex items-center justify-center">
          <FileSearch size={14} className="text-white" />
        </div>
        <span className="font-bold">ContractRadar</span>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-12">
        {stage === 'upload' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-2xl font-black mb-2">Vertrag hochladen</h2>
            <p className="text-slate-400 mb-8">PDF, Word oder Text — AI analysiert alles.</p>
            <div className="border-2 border-dashed border-slate-700 rounded-2xl p-16 text-center hover:border-teal-500 transition cursor-pointer mb-6">
              <Upload size={48} className="text-slate-500 mx-auto mb-4" />
              <div className="text-white font-bold mb-1">Vertrag hier ablegen</div>
              <div className="text-slate-400 text-sm">.pdf, .docx, .txt — max 50MB</div>
            </div>
            <button onClick={() => { setStage('scanning'); setTimeout(() => setStage('result'), 2000) }}
              className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-4 rounded-xl transition">
              Demo-Scan starten →
            </button>
          </motion.div>
        )}

        {stage === 'scanning' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
            <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-6" />
            <div className="text-white font-bold text-lg mb-2">AI liest Ihren Vertrag...</div>
            <div className="text-slate-400 text-sm">Analysiere Klauseln, Fristen, Risiken...</div>
          </motion.div>
        )}

        {stage === 'result' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black">Scan-Ergebnis</h2>
              <div className="flex items-center gap-2 bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm font-bold">
                <AlertTriangle size={14} /> 2 kritische Risiken
              </div>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-center">
                <div className="text-2xl font-black text-red-400">2</div>
                <div className="text-slate-400 text-xs">Kritisch</div>
              </div>
              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 text-center">
                <div className="text-2xl font-black text-yellow-400">1</div>
                <div className="text-slate-400 text-xs">Mittel</div>
              </div>
              <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 text-center">
                <div className="text-2xl font-black text-green-400">4</div>
                <div className="text-slate-400 text-xs">OK</div>
              </div>
            </div>

            {/* Issues */}
            <div className="space-y-3 mb-6">
              {[
                { level: 'high', title: 'Automatische Verlängerung', text: '§12.3 — Verlängert sich um 24 Monate wenn nicht 90 Tage vor Ablauf gekündigt wird. Nächste Frist: 15. Juli 2026.' },
                { level: 'high', title: 'Vertragsstrafe', text: '§7.1 — Bei vorzeitiger Kündigung fällt eine Strafe von 15% des Jahresumsatzes an (~12.600€ bei Ihrem Volumen).' },
                { level: 'medium', title: 'Einseitige Preisanpassung', text: '§9.2 — Anbieter kann Preise jährlich um bis zu 8% erhöhen ohne Ihre Zustimmung.' },
              ].map(r => (
                <div key={r.title} className={`rounded-xl p-4 border ${r.level==='high' ? 'bg-red-500/10 border-red-500/20' : 'bg-yellow-500/10 border-yellow-500/20'}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-black px-2 py-0.5 rounded-full ${r.level==='high' ? 'bg-red-500/30 text-red-400' : 'bg-yellow-500/30 text-yellow-400'}`}>
                      {r.level === 'high' ? '⚠ KRITISCH' : '⚡ MITTEL'}
                    </span>
                    <span className="text-white font-bold text-sm">{r.title}</span>
                  </div>
                  <p className="text-slate-300 text-sm">{r.text}</p>
                </div>
              ))}
            </div>

            {/* Fristen */}
            <div className="bg-slate-800 rounded-2xl p-5">
              <h3 className="font-bold mb-3 flex items-center gap-2 text-sm"><Calendar size={14} className="text-teal-400" /> Wichtige Fristen</h3>
              {[
                { date: '15. Jul 2026', label: 'Kündigungsfrist (§12.3)', urgent: true },
                { date: '01. Jan 2027', label: 'Vertragsende ohne Verlängerung', urgent: false },
                { date: '01. Apr 2026', label: 'Preisanpassung möglich', urgent: false },
              ].map(f => (
                <div key={f.label} className="flex items-center justify-between py-2 border-b border-slate-700 last:border-0">
                  <span className="text-slate-300 text-sm">{f.label}</span>
                  <span className={`text-sm font-bold ${f.urgent ? 'text-red-400' : 'text-slate-400'}`}>{f.date}</span>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 bg-teal-500 hover:bg-teal-600 text-white font-bold py-4 rounded-xl transition">
              PDF-Bericht herunterladen
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
