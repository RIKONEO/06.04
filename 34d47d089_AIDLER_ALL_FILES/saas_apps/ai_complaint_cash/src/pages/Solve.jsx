import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader, Copy, Check, RotateCcw } from 'lucide-react'

const TYPES = ['Google-Bewertung', 'E-Mail-Reklamation', 'WhatsApp-Nachricht', 'Mündliche Beschwerde', 'Facebook-Kommentar']
const TONES = ['Entschuldigend', 'Professionell-neutral', 'Empathisch', 'Lösungsorientiert']

export default function Solve() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ type: 'Google-Bewertung', complaint: '', business: '', tone: 'Empathisch', offer: '' })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [copied, setCopied] = useState('')

  const solve = async () => {
    if (!form.complaint.trim()) return
    setLoading(true)

    const apiKey = localStorage.getItem('openai_key') || ''
    const prompt = `Du bist ein Experte für Kundenbeziehungsmanagement und Konfliktlösung.

Geschäft: ${form.business || 'Lokales Unternehmen'}
Reklamationstyp: ${form.type}
Ton der Antwort: ${form.tone}
Angebot/Wiedergutmachung (falls vorgesehen): ${form.offer || 'nach Bedarf'}

Reklamation/Bewertung:
"${form.complaint}"

Erstelle:
1. **ANALYSE** (3 Punkte): Was ist der echte Kern-Schmerz des Kunden? Welche Emotion steckt dahinter? Wie ernst ist die Situation?
2. **ANTWORT** (fertig zum Kopieren): Professionelle, empathische Antwort auf ${form.type}. Max 150 Wörter.
3. **STRATEGIE** (2-3 Punkte): Was sollte offline passieren? Wie kann das in eine Chance verwandelt werden?
4. **WARNSIGNAL**: Gibt es rechtliche Risiken oder Eskalationspotenzial? (Ja/Nein + kurze Erklärung)`

    let res
    if (apiKey) {
      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
          body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }] })
        })
        const data = await response.json()
        res = data.choices[0].message.content
      } catch {
        res = getMockResult(form)
      }
    } else {
      await new Promise(r => setTimeout(r, 1200))
      res = getMockResult(form)
    }

    setResult(res)
    setLoading(false)
  }

  const getMockResult = (form) => `**ANALYSE**
• Kern-Schmerz: Der Kunde fühlt sich nicht wertgeschätzt und seine Zeit wurde verschwendet
• Emotion: Frustration gepaart mit Enttäuschung — er/sie hatte höhere Erwartungen
• Ernsthaftigkeit: Mittel — schnelle, aufrichtige Reaktion kann die Situation vollständig wenden

**ANTWORT**
Vielen Dank für Ihr offenes Feedback! Es tut uns aufrichtig leid, dass Ihr Erlebnis nicht unseren Standards entsprochen hat. Wir nehmen solche Rückmeldungen sehr ernst, denn nur so können wir uns verbessern. Bitte kontaktieren Sie uns direkt unter [Telefon/E-Mail], damit wir die Situation persönlich klären und eine zufriedenstellende Lösung für Sie finden können. Wir freuen uns auf die Möglichkeit, Ihr Vertrauen zurückzugewinnen.

**STRATEGIE**
• Persönlich anrufen innerhalb von 24h — direkte Gespräche lösen 3x mehr Konflikte als schriftliche Antworten
• Kleines Goodwill-Angebot vorbereiten (z.B. kostenloser Termin, Rabatt) — signalisiert echtes Interesse
• Intern prüfen: Ist das ein Einzelfall oder ein Systemproblem?

**WARNSIGNAL**
Nein — kein rechtliches Risiko erkennbar. Standard-Kundenfeedback. Zeitnahe Reaktion empfohlen um Eskalation zu vermeiden.`

  const copy = (text, key) => {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(''), 2000)
  }

  // Extract response section
  const getResponse = () => {
    if (!result) return ''
    const match = result.match(/\*\*ANTWORT\*\*\n([\s\S]*?)(?:\n\*\*|$)/)
    return match ? match[1].trim() : result
  }

  return (
    <div className="min-h-screen bg-slate-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate('/')} className="text-slate-400 hover:text-white transition">← Zurück</button>
          <h1 className="text-2xl font-black text-white">Reklamation lösen</h1>
        </div>

        {!result ? (
          <div className="bg-slate-800 rounded-2xl p-8 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-slate-300 text-sm mb-2 block">Art der Reklamation</label>
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500">
                  {TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-2 block">Antwort-Ton</label>
                <select value={form.tone} onChange={e => setForm({ ...form, tone: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500">
                  {TONES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-2 block">Dein Unternehmen (optional)</label>
              <input value={form.business} onChange={e => setForm({ ...form, business: e.target.value })}
                placeholder="z.B. Friseursalon Max, Flensburg"
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500" />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-2 block">Reklamation / Bewertungstext *</label>
              <textarea value={form.complaint} onChange={e => setForm({ ...form, complaint: e.target.value })} rows={5}
                placeholder="Füge hier die Reklamation, negative Bewertung oder Beschwerde ein..."
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 resize-none" />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-2 block">Mögliche Wiedergutmachung (optional)</label>
              <input value={form.offer} onChange={e => setForm({ ...form, offer: e.target.value })}
                placeholder="z.B. kostenloses Nachbesserung, 20% Rabatt..."
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500" />
            </div>
            <input placeholder="OpenAI API Key (optional)"
              defaultValue={localStorage.getItem('openai_key') || ''}
              onChange={e => localStorage.setItem('openai_key', e.target.value)}
              className="w-full bg-slate-700/50 border border-slate-700 rounded-xl px-4 py-2 text-slate-400 text-sm focus:outline-none" />
            <button onClick={solve} disabled={!form.complaint.trim() || loading}
              className="w-full bg-purple-500 hover:bg-purple-600 disabled:opacity-40 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2">
              {loading ? <><Loader size={18} className="animate-spin" /> Analysiere...</> : '🛡️ Lösung generieren'}
            </button>
          </div>
        ) : (
          <div>
            <div className="bg-slate-800 rounded-2xl p-8 mb-4">
              <div className="prose prose-invert max-w-none">
                {result.split('\n').map((line, i) => (
                  <p key={i} className={`text-sm ${line.startsWith('**') ? 'text-purple-400 font-bold mt-4' : 'text-slate-300'}`}>
                    {line.replace(/\*\*/g, '')}
                  </p>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => copy(getResponse(), 'response')}
                className="flex-1 bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition">
                {copied === 'response' ? <><Check size={16} /> Kopiert!</> : <><Copy size={16} /> Antwort kopieren</>}
              </button>
              <button onClick={() => { setResult(null); setForm({ ...form, complaint: '' }) }}
                className="bg-slate-700 hover:bg-slate-600 text-white p-3 rounded-xl transition">
                <RotateCcw size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
