import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader, Copy, Check, Send } from 'lucide-react'

const INDUSTRIES = ['Restaurant/Café', 'Friseursalon', 'Werkstatt/KFZ', 'Physiotherapie', 'Reinigungsunternehmen', 'Einzelhandel', 'Sonstiges']

export default function Create() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ industry: '', points: '', focus: '', team_size: '5', date: new Date().toLocaleDateString('de-DE') })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [copied, setCopied] = useState(false)

  const generate = async () => {
    if (!form.points.trim()) return
    setLoading(true)

    const apiKey = localStorage.getItem('openai_key') || ''
    const prompt = `Erstelle ein professionelles Morgen-Briefing für ein Team in der Branche "${form.industry}".
Datum: ${form.date}
Teamgröße: ${form.team_size} Personen
Wichtige Punkte heute: ${form.points}
Fokus heute: ${form.focus}

Erstelle:
1. 📋 TAGES-BRIEFING (Überschrift + Kurzbegrüßung)
2. ✅ AUFGABEN-CHECKLISTE (5-7 Punkte für heute)
3. ⚠️ WICHTIGE HINWEISE (2-3 Punkte)
4. 💪 MOTIVATION (1 kurzer motivierender Satz)

Format: Gut lesbar, mit Emojis, auf Deutsch. Kurz und präzise.`

    if (apiKey) {
      try {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
          body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }] })
        })
        const data = await res.json()
        setResult(data.choices[0].message.content)
      } catch {
        setResult('Fehler beim Generieren. Prüfen Sie Ihren API-Key.')
      }
    } else {
      await new Promise(r => setTimeout(r, 1200))
      setResult(`📋 TAGES-BRIEFING — ${form.date}

Guten Morgen Team! 👋 Heute ist ein wichtiger Tag. Wir packen das gemeinsam an!

✅ AUFGABEN-CHECKLISTE
□ Öffnung und Vorbereitung bis 08:30 Uhr
□ Tagesablauf mit dem Team abstimmen
□ ${form.points}
□ Kundentermine und Buchungen prüfen
□ Reinigung und Ordnung der Arbeitsbereiche
□ Materialien und Vorräte checken
□ Abschluss und Tagesauswertung um 18:00 Uhr

⚠️ WICHTIGE HINWEISE
• ${form.focus || 'Heute besonders auf Qualität achten'}
• Alle Fragen direkt ans Team weiterleiten
• Bei Problemen sofort melden

💪 Gemeinsam machen wir heute einen großartigen Job! 🚀`)
    }
    setLoading(false)

    // Save to history
    const history = JSON.parse(localStorage.getItem('briefing_history') || '[]')
    history.unshift({ date: form.date, preview: form.points.slice(0, 60) + '...', industry: form.industry })
    localStorage.setItem('briefing_history', JSON.stringify(history.slice(0, 20)))
  }

  const copy = () => {
    navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-slate-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate('/')} className="text-slate-400 hover:text-white transition">← Zurück</button>
          <h1 className="text-2xl font-black text-white">Briefing erstellen</h1>
        </div>

        {!result ? (
          <div className="bg-slate-800 rounded-2xl p-8 space-y-5">
            <div>
              <label className="text-slate-300 text-sm mb-2 block">Branche</label>
              <select value={form.industry} onChange={e => setForm({ ...form, industry: e.target.value })}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500">
                <option value="">Wählen...</option>
                {INDUSTRIES.map(i => <option key={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-2 block">Was ist heute wichtig? (3 Sätze reichen)</label>
              <textarea value={form.points} onChange={e => setForm({ ...form, points: e.target.value })} rows={4}
                placeholder="z.B. Heute kommt ein wichtiger Kunde um 14 Uhr. Wir haben Personalengpass — Stefan fehlt. Lager muss bis Mittag aufgefüllt werden."
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 resize-none" />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-2 block">Hauptfokus heute (optional)</label>
              <input value={form.focus} onChange={e => setForm({ ...form, focus: e.target.value })}
                placeholder="z.B. Kundenzufriedenheit, Schnelligkeit, Sauberkeit..."
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-slate-300 text-sm mb-2 block">Teamgröße</label>
                <input type="number" value={form.team_size} onChange={e => setForm({ ...form, team_size: e.target.value })} min="1" max="100"
                  className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500" />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-2 block">Datum</label>
                <input type="text" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500" />
              </div>
            </div>
            <div className="pt-2">
              <input placeholder="OpenAI API Key (für echte AI)" defaultValue={localStorage.getItem('openai_key') || ''}
                onChange={e => localStorage.setItem('openai_key', e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-400 text-sm focus:outline-none focus:border-emerald-500 mb-4" />
              <button onClick={generate} disabled={!form.points.trim() || loading}
                className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2">
                {loading ? <><Loader size={18} className="animate-spin" /> Generiere Briefing...</> : '✨ Briefing generieren'}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="bg-slate-800 rounded-2xl p-8">
              <pre className="text-slate-200 whitespace-pre-wrap text-sm leading-relaxed font-sans">{result}</pre>
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={copy}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition">
                {copied ? <><Check size={18} /> Kopiert!</> : <><Copy size={18} /> Kopieren</>}
              </button>
              <button onClick={() => setResult(null)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-xl transition">
                Neues Briefing
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
