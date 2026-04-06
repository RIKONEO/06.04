import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mic, Upload, Users, Euro, CheckCircle, AlertCircle } from 'lucide-react'

const DEMO_RESULT = {
  duration: 52,
  cost: 541,
  participants: [
    { name: 'Thomas K. (CEO)', minutes: 18, percent: 35, hourly: 150 },
    { name: 'Maria S. (Marketing)', minutes: 14, percent: 27, hourly: 80 },
    { name: 'Peter W. (IT)', minutes: 10, percent: 19, hourly: 90 },
    { name: 'Jana L. (Sales)', minutes: 6, percent: 12, hourly: 75 },
    { name: 'Kai M. (Finanzen)', minutes: 4, percent: 7, hourly: 100 },
  ],
  action_items: [
    { task: 'CRM-Migration bis 15. April abschließen', owner: 'Peter W.', deadline: '15.04.' },
    { task: 'Angebotspräsentation für Müller GmbH überarbeiten', owner: 'Jana L.', deadline: '10.04.' },
    { task: 'Q2 Budget-Review ansetzen', owner: 'Thomas K.', deadline: '20.04.' },
    { task: 'Newsletter-Kampagne Entwurf einreichen', owner: 'Maria S.', deadline: '12.04.' },
  ],
  recommendation: 'Dieses Meeting hätte mit 3 Teilnehmern (CEO, Sales, IT) in 20 Minuten erledigt werden können. Einsparung: ~350€ und 32 Minuten pro Person.',
}

export default function Analyze() {
  const [step, setStep] = useState('input') // input | config | result
  const [participants, setParticipants] = useState([
    { name: '', hourly: '' },
    { name: '', hourly: '' },
  ])

  const addParticipant = () => setParticipants(p => [...p, { name: '', hourly: '' }])

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-violet-500 rounded-lg flex items-center justify-center">
            <Mic size={14} className="text-white" />
          </div>
          <span className="font-bold text-white">MeetingROI</span>
        </div>
        <div className="flex gap-2">
          {['input','config','result'].map((s, i) => (
            <div key={s} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step === s ? 'bg-violet-500' : 'bg-slate-800 text-slate-500'}`}>{i+1}</div>
          ))}
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-12">
        {step === 'input' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-2xl font-black mb-2">Meeting hochladen</h2>
            <p className="text-slate-400 mb-8">Aufnahme hochladen oder direkt im Browser aufnehmen.</p>
            <div className="border-2 border-dashed border-slate-700 rounded-2xl p-12 text-center hover:border-violet-500 transition cursor-pointer mb-6">
              <Upload size={40} className="text-slate-500 mx-auto mb-4" />
              <div className="text-white font-bold mb-1">Datei hierher ziehen</div>
              <div className="text-slate-400 text-sm">.mp3, .mp4, .wav, .m4a — max 500MB</div>
            </div>
            <div className="text-center text-slate-500 mb-6">oder</div>
            <button className="w-full flex items-center justify-center gap-3 bg-violet-500/10 border border-violet-500/30 hover:bg-violet-500/20 text-violet-400 font-bold py-4 rounded-xl transition">
              <Mic size={20} /> Jetzt aufnehmen
            </button>
            <button onClick={() => setStep('result')} className="w-full mt-4 bg-violet-500 hover:bg-violet-600 text-white font-bold py-4 rounded-xl transition">
              Demo-Ergebnis anzeigen →
            </button>
          </motion.div>
        )}

        {step === 'result' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-2xl font-black mb-6">Meeting-Analyse</h2>

            {/* Cost Header */}
            <div className="bg-violet-500/10 border border-violet-500/30 rounded-2xl p-6 mb-6 flex items-center justify-between">
              <div>
                <div className="text-slate-400 text-sm">Meetingkosten gesamt</div>
                <div className="text-4xl font-black text-violet-400 mt-1">{DEMO_RESULT.cost}€</div>
              </div>
              <div className="text-right">
                <div className="text-slate-400 text-sm">Dauer</div>
                <div className="text-2xl font-black text-white">{DEMO_RESULT.duration} min</div>
              </div>
            </div>

            {/* Speaker */}
            <div className="bg-slate-800 rounded-2xl p-6 mb-6">
              <h3 className="font-bold mb-4 flex items-center gap-2"><Users size={16} className="text-violet-400" /> Redeanteil</h3>
              <div className="space-y-3">
                {DEMO_RESULT.participants.map(p => (
                  <div key={p.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white">{p.name}</span>
                      <span className="text-slate-400">{p.minutes} min · {Math.round(p.minutes * p.hourly / 60)}€</span>
                    </div>
                    <div className="w-full h-2 bg-slate-700 rounded-full">
                      <div className="h-2 bg-violet-500 rounded-full" style={{ width: `${p.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Items */}
            <div className="bg-slate-800 rounded-2xl p-6 mb-6">
              <h3 className="font-bold mb-4 flex items-center gap-2"><CheckCircle size={16} className="text-green-400" /> Action Items</h3>
              <div className="space-y-3">
                {DEMO_RESULT.action_items.map(a => (
                  <div key={a.task} className="flex items-start gap-3 bg-slate-900/50 rounded-xl p-3">
                    <CheckCircle size={16} className="text-green-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-white text-sm font-medium">{a.task}</div>
                      <div className="text-slate-400 text-xs mt-0.5">👤 {a.owner} · 📅 {a.deadline}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Recommendation */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <AlertCircle size={18} className="text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-amber-400 font-bold text-sm mb-1">AI Empfehlung</div>
                  <div className="text-slate-300 text-sm">{DEMO_RESULT.recommendation}</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
