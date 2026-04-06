import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mic, MicOff, Upload, CheckCircle, ArrowRight, Bot } from 'lucide-react'
import { motion } from 'framer-motion'

const STEPS = ['Profil', 'Persönlichkeit', 'Stimme', 'Fertig']

export default function Setup() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [recording, setRecording] = useState(false)
  const [recordingDone, setRecordingDone] = useState(false)
  const [timer, setTimer] = useState(0)
  const timerRef = useRef(null)
  const mediaRef = useRef(null)

  const [profile, setProfile] = useState({ name: '', business: '', language: 'de' })
  const [personality, setPersonality] = useState({ tone: 'freundlich', style: 'kurz', emoji: true })

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      mediaRef.current = stream
      setRecording(true)
      setTimer(0)
      timerRef.current = setInterval(() => setTimer(t => t + 1), 1000)
    } catch {
      alert('Mikrofon-Zugriff verweigert')
    }
  }

  const stopRecording = () => {
    if (mediaRef.current) {
      mediaRef.current.getTracks().forEach(t => t.stop())
    }
    clearInterval(timerRef.current)
    setRecording(false)
    setRecordingDone(true)
  }

  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-xl">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className={`flex items-center gap-1 ${i <= step ? 'text-blue-400' : 'text-slate-600'}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                  ${i < step ? 'bg-blue-500 text-white' : i === step ? 'border-2 border-blue-500 text-blue-400' : 'border-2 border-slate-700 text-slate-600'}`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className="text-sm hidden sm:inline">{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 ${i < step ? 'bg-blue-500' : 'bg-slate-700'}`} />}
            </React.Fragment>
          ))}
        </div>

        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-slate-800 rounded-2xl p-8">

          {step === 0 && (
            <div>
              <Bot size={32} className="text-blue-400 mb-4" />
              <h2 className="text-2xl font-black text-white mb-2">Dein Twin-Profil</h2>
              <p className="text-slate-400 mb-6">Wie soll dein AI Twin heißen?</p>
              <div className="space-y-4">
                <div>
                  <label className="text-slate-300 text-sm mb-1 block">Dein Name / Firmenname</label>
                  <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                    placeholder="z.B. Max Müller / Friseursalon Max" />
                </div>
                <div>
                  <label className="text-slate-300 text-sm mb-1 block">Branche</label>
                  <input value={profile.business} onChange={e => setProfile({ ...profile, business: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                    placeholder="z.B. Friseur, Physiotherapeut, Werkstatt..." />
                </div>
                <div>
                  <label className="text-slate-300 text-sm mb-1 block">Sprache der Antworten</label>
                  <select value={profile.language} onChange={e => setProfile({ ...profile, language: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500">
                    <option value="de">Deutsch</option>
                    <option value="en">English</option>
                    <option value="pl">Polski</option>
                    <option value="tr">Türkçe</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="text-2xl font-black text-white mb-2">Persönlichkeit</h2>
              <p className="text-slate-400 mb-6">Wie kommunizierst du normalerweise?</p>
              <div className="space-y-6">
                <div>
                  <label className="text-slate-300 text-sm mb-3 block">Ton</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['freundlich', 'professionell', 'locker'].map(t => (
                      <button key={t} onClick={() => setPersonality({ ...personality, tone: t })}
                        className={`py-3 rounded-xl text-sm font-medium transition capitalize
                          ${personality.tone === t ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-slate-300 text-sm mb-3 block">Antwort-Stil</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['kurz', 'mittel', 'ausführlich'].map(s => (
                      <button key={s} onClick={() => setPersonality({ ...personality, style: s })}
                        className={`py-3 rounded-xl text-sm font-medium transition capitalize
                          ${personality.style === s ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 text-sm">Emojis verwenden</span>
                  <button onClick={() => setPersonality({ ...personality, emoji: !personality.emoji })}
                    className={`w-12 h-6 rounded-full transition-all ${personality.emoji ? 'bg-blue-500' : 'bg-slate-600'}`}>
                    <div className={`w-5 h-5 bg-white rounded-full transition-all mx-0.5 ${personality.emoji ? 'translate-x-6' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="text-center">
              <h2 className="text-2xl font-black text-white mb-2">Stimme aufnehmen</h2>
              <p className="text-slate-400 mb-8">Lies den folgenden Text laut vor (mind. 2 Minuten)</p>
              <div className="bg-slate-700 rounded-xl p-4 mb-8 text-left text-slate-300 text-sm leading-relaxed">
                "Hallo, ich bin {profile.name || 'der Inhaber'}. Willkommen bei {profile.business || 'uns'}! 
                Ich helfe meinen Kunden immer gerne. Bei Fragen zu unseren Öffnungszeiten, Terminen oder Preisen 
                stehe ich gerne zur Verfügung. Mein Ziel ist es, jeden Kunden zufrieden zu stellen. 
                Rufen Sie einfach an oder schreiben Sie mir – ich melde mich schnellstmöglich zurück..."
              </div>

              {!recordingDone ? (
                <div>
                  {recording && (
                    <div className="text-3xl font-mono text-blue-400 mb-4">{fmt(timer)}</div>
                  )}
                  <button
                    onClick={recording ? stopRecording : startRecording}
                    className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto transition
                      ${recording ? 'bg-red-500 hover:bg-red-600 animate-pulse' : 'bg-blue-500 hover:bg-blue-600'}`}
                  >
                    {recording ? <MicOff size={28} className="text-white" /> : <Mic size={28} className="text-white" />}
                  </button>
                  <p className="text-slate-400 text-sm mt-3">{recording ? 'Klicken zum Stoppen' : 'Klicken zum Aufnehmen'}</p>
                </div>
              ) : (
                <div className="text-center">
                  <CheckCircle size={48} className="text-green-400 mx-auto mb-3" />
                  <p className="text-white font-bold">Aufnahme gespeichert!</p>
                  <p className="text-slate-400 text-sm">{fmt(timer)} aufgenommen</p>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="text-center">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-green-400" />
              </div>
              <h2 className="text-2xl font-black text-white mb-2">Dein Twin ist bereit!</h2>
              <p className="text-slate-400 mb-8">
                <strong className="text-white">{profile.name || 'Dein Twin'}</strong> ist jetzt trainiert und 
                bereit, deine Kunden zu empfangen.
              </p>
              <div className="bg-slate-700 rounded-xl p-4 mb-6 text-left">
                <p className="text-slate-400 text-xs mb-1">Embed-Code für deine Website:</p>
                <code className="text-green-400 text-xs break-all">
                  {`<script src="https://ai-twin.app/embed.js" data-twin="twin_${Math.random().toString(36).slice(2, 8)}"></script>`}
                </code>
              </div>
              <button
                onClick={() => navigate('/chat/demo')}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2"
              >
                Twin testen <ArrowRight size={18} />
              </button>
            </div>
          )}

          <div className="flex justify-between mt-8">
            <button onClick={() => step > 0 && setStep(step - 1)}
              className={`text-slate-400 hover:text-white transition text-sm ${step === 0 ? 'invisible' : ''}`}>
              ← Zurück
            </button>
            {step < 3 && (
              <button
                onClick={() => setStep(step + 1)}
                disabled={step === 0 && !profile.name}
                className="bg-blue-500 hover:bg-blue-600 disabled:opacity-40 text-white font-bold px-6 py-2 rounded-xl transition"
              >
                Weiter →
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
