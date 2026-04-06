import React, { useState, useRef, useEffect } from 'react'
import { Bot, Send, User } from 'lucide-react'

const DEMO_RESPONSES = [
  'Hallo! Ich bin Max, der AI-Assistent. Wie kann ich Ihnen helfen? 😊',
  'Unsere Öffnungszeiten sind Montag bis Freitag von 9-18 Uhr und Samstag von 9-14 Uhr.',
  'Einen Termin können Sie direkt hier buchen oder uns unter 0461-123456 anrufen.',
  'Ja, wir bieten auch Hausbesuche an. Bitte nennen Sie uns Ihren Standort und wir prüfen die Verfügbarkeit.',
  'Das freut mich zu hören! Gibt es noch etwas womit ich helfen kann?',
]

export default function Chat() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hallo! Ich bin Max, dein AI-Assistent. Wie kann ich helfen? 😊' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const apiKey = localStorage.getItem('openai_key') || ''

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const send = async () => {
    if (!input.trim()) return
    const userMsg = { role: 'user', text: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    if (apiKey) {
      try {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              { role: 'system', content: 'Du bist Max, ein freundlicher Friseur-Assistent. Antworte kurz und auf Deutsch.' },
              ...messages.map(m => ({ role: m.role, content: m.text })),
              { role: 'user', content: input }
            ]
          })
        })
        const data = await res.json()
        setMessages(prev => [...prev, { role: 'assistant', text: data.choices[0].message.content }])
      } catch {
        setMessages(prev => [...prev, { role: 'assistant', text: 'Entschuldigung, ein Fehler ist aufgetreten.' }])
      }
    } else {
      await new Promise(r => setTimeout(r, 800))
      const resp = DEMO_RESPONSES[Math.floor(Math.random() * DEMO_RESPONSES.length)]
      setMessages(prev => [...prev, { role: 'assistant', text: resp }])
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col max-w-2xl mx-auto">
      {/* Header */}
      <div className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
          <Bot size={20} className="text-white" />
        </div>
        <div>
          <div className="text-white font-bold">Max – AI Twin</div>
          <div className="text-green-400 text-xs flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-green-400 rounded-full" /> Online
          </div>
        </div>
        <div className="ml-auto">
          <input
            placeholder="OpenAI API Key (optional)"
            value={apiKey}
            onChange={e => localStorage.setItem('openai_key', e.target.value)}
            className="bg-slate-700 text-slate-300 text-xs px-3 py-1 rounded-lg focus:outline-none w-48"
          />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
              ${m.role === 'assistant' ? 'bg-blue-500' : 'bg-slate-600'}`}>
              {m.role === 'assistant' ? <Bot size={16} className="text-white" /> : <User size={16} className="text-white" />}
            </div>
            <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl text-sm
              ${m.role === 'assistant' ? 'bg-slate-700 text-slate-100' : 'bg-blue-500 text-white'}`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <Bot size={16} className="text-white" />
            </div>
            <div className="bg-slate-700 px-4 py-3 rounded-2xl flex gap-1">
              {[0, 1, 2].map(i => <div key={i} className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />)}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="bg-slate-800 border-t border-slate-700 p-4 flex gap-3">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Nachricht schreiben..."
          className="flex-1 bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
        />
        <button onClick={send} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-xl transition">
          <Send size={18} />
        </button>
      </div>
    </div>
  )
}
