import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, Send, Lock } from 'lucide-react'

const QUESTIONS = [
  { id: 'main_reason', type: 'textarea', question: 'Was ist der Hauptgrund für deine Kündigung?', placeholder: 'Sei so ehrlich wie du möchtest — diese Antwort ist vollständig anonym...' },
  { id: 'management', type: 'scale', question: 'Wie zufrieden warst du mit deiner direkten Führungskraft?', min: 'Sehr unzufrieden', max: 'Sehr zufrieden' },
  { id: 'would_return', type: 'choice', question: 'Würdest du unter anderen Umständen zurückkehren?', options: ['Ja, definitiv', 'Vielleicht', 'Nein', 'Nur wenn sich viel ändert'] },
  { id: 'biggest_problem', type: 'textarea', question: 'Was war das größte ungelöste Problem in deiner Zeit hier?', placeholder: 'Was hätte dich zum Bleiben bewegt, wenn es anders gewesen wäre?' },
  { id: 'team_culture', type: 'scale', question: 'Wie bewertest du die Teamkultur und das Arbeitsklima?', min: 'Toxisch', max: 'Ausgezeichnet' },
  { id: 'salary', type: 'choice', question: 'Hat das Gehalt eine Rolle bei deiner Entscheidung gespielt?', options: ['Ja, hauptsächlich', 'Ja, teilweise', 'Nein', 'Lieber nicht sagen'] },
  { id: 'advice', type: 'textarea', question: 'Was würdest du dem Geschäftsführer direkt sagen, wenn es anonym wäre?', placeholder: 'Hier ist deine Chance — was soll sich wirklich ändern?' },
]

export default function Survey() {
  const navigate = useNavigate()
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const q = QUESTIONS[currentQ]
  const answer = answers[q.id]
  const canNext = answer !== undefined && answer !== '' && answer !== null

  const setAnswer = (val) => setAnswers({ ...answers, [q.id]: val })

  const next = () => {
    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ(currentQ + 1)
    } else {
      submit()
    }
  }

  const submit = () => {
    const existing = JSON.parse(localStorage.getItem('exit_interviews') || '[]')
    existing.push({ ...answers, date: new Date().toISOString() })
    localStorage.setItem('exit_interviews', JSON.stringify(existing))
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-rose-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Send size={36} className="text-rose-400" />
          </div>
          <h2 className="text-3xl font-black text-white mb-4">Danke für deine Ehrlichkeit</h2>
          <p className="text-slate-400 mb-8">Deine Antworten wurden anonym gespeichert. Sie helfen dabei, das Arbeitsumfeld für zukünftige Mitarbeiter zu verbessern.</p>
          <div className="flex items-center justify-center gap-2 text-slate-500 text-sm">
            <Lock size={14} /> Vollständig anonym
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-xl">
        {/* Progress */}
        <div className="flex gap-1 mb-8">
          {QUESTIONS.map((_, i) => (
            <div key={i} className={`flex-1 h-1 rounded-full transition-all ${i <= currentQ ? 'bg-rose-500' : 'bg-slate-700'}`} />
          ))}
        </div>
        <div className="text-slate-400 text-sm mb-2">{currentQ + 1} / {QUESTIONS.length}</div>

        <AnimatePresence mode="wait">
          <motion.div key={currentQ} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <div className="bg-slate-800 rounded-2xl p-8">
              <div className="flex items-center gap-2 text-rose-400 text-xs mb-4">
                <Lock size={12} /> Anonym
              </div>
              <h2 className="text-xl font-black text-white mb-6">{q.question}</h2>

              {q.type === 'textarea' && (
                <textarea value={answer || ''} onChange={e => setAnswer(e.target.value)} rows={5}
                  placeholder={q.placeholder}
                  className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500 resize-none" />
              )}

              {q.type === 'scale' && (
                <div>
                  <input type="range" min="1" max="10" value={answer || 5} onChange={e => setAnswer(parseInt(e.target.value))}
                    className="w-full accent-rose-500" />
                  <div className="flex justify-between text-slate-400 text-xs mt-2">
                    <span>{q.min}</span>
                    <span className="text-rose-400 font-bold text-base">{answer || 5}/10</span>
                    <span>{q.max}</span>
                  </div>
                </div>
              )}

              {q.type === 'choice' && (
                <div className="grid grid-cols-2 gap-3">
                  {q.options.map(opt => (
                    <button key={opt} onClick={() => setAnswer(opt)}
                      className={`py-3 px-4 rounded-xl text-sm font-medium text-left transition ${answer === opt ? 'bg-rose-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex justify-between mt-8">
                <button onClick={() => currentQ > 0 && setCurrentQ(currentQ - 1)}
                  className={`text-slate-400 hover:text-white transition text-sm ${currentQ === 0 ? 'invisible' : ''}`}>
                  ← Zurück
                </button>
                <button onClick={next} disabled={!canNext}
                  className="bg-rose-500 hover:bg-rose-600 disabled:opacity-40 text-white font-bold px-6 py-2 rounded-xl flex items-center gap-2 transition">
                  {currentQ === QUESTIONS.length - 1 ? 'Absenden' : 'Weiter'} <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
