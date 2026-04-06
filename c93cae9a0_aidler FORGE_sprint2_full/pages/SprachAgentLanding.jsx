import { useState } from "react";

const USE_CASES = [
  { icon: "🏥", branche: "Physiotherapie", desc: "KI nimmt Terminanfragen an, prüft freie Slots und bestätigt sofort — auch nachts." },
  { icon: "🔧", branche: "Handwerksbetriebe", desc: "Kein entgangener Anruf mehr. KI notiert Auftragsdetails und schickt SMS-Bestätigung." },
  { icon: "🍽️", branche: "Restaurants", desc: "Tischreservierungen automatisch annehmen, Warteliste verwalten, Sonderwünsche aufnehmen." },
  { icon: "💇", branche: "Friseursalons", desc: "Terminbuchung rund um die Uhr — auch wenn alle Stühle besetzt sind." },
  { icon: "🦷", branche: "Zahnarztpraxen", desc: "Anmeldung, Terminerinnerungen und Absagen — alles ohne Rezeptionistin." },
  { icon: "🏢", branche: "Büro & Kanzleien", desc: "Erstgespräche qualifizieren, Rückrufwünsche verwalten, Kalender synchronisieren." },
];

const STATS = [
  { value: "97%", label: "Anrufannahme-Rate" },
  { value: "< 2s", label: "Reaktionszeit" },
  { value: "24/7", label: "Erreichbarkeit" },
  { value: "3 Sek.", label: "Termin vereinbart" },
];

export default function SprachAgentLanding() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-[system-ui]">
      {/* Nav */}
      <nav className="border-b border-zinc-800 px-4 py-4 sticky top-0 bg-[#09090b]/95 backdrop-blur z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-sm font-bold">S</div>
            <span className="font-bold text-lg">SprachAgent</span>
            <span className="text-xs text-zinc-500 hidden md:block">by AiDLER</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="/SprachAgentAnrufe" className="text-sm text-zinc-400 hover:text-white">Anrufe →</a>
            <a href="/SprachAgentDemo" className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
              Demo starten
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs px-3 py-1.5 rounded-full mb-6">
          🤖 KI-gestützte Telefonassistenz für Deutschland
        </div>
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
          Ihr KI-Mitarbeiter<br />
          <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">am Telefon.</span><br />
          Rund um die Uhr.
        </h1>
        <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
          SprachAgent nimmt Anrufe für Sie an, vereinbart Termine, beantwortet Fragen und protokolliert alles — auf Deutsch, 24/7, ohne Pause.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
          <a href="/SprachAgentDemo"
            className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-4 rounded-xl text-lg font-bold transition-colors shadow-lg shadow-violet-500/20">
            🎙️ Demo anhören →
          </a>
          <a href="/SprachAgentAnrufe"
            className="border border-zinc-700 hover:border-zinc-500 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors">
            Anruf-Log ansehen
          </a>
        </div>
        <p className="text-zinc-500 text-sm">Ab 99 €/Monat · Keine Einrichtungsgebühr · 30 Tage Geld-zurück-Garantie</p>
      </section>

      {/* Animated phone mockup */}
      <section className="max-w-md mx-auto px-4 mb-16">
        <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 font-mono text-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-zinc-500 text-xs ml-2">Eingehender Anruf — 14:32 Uhr</span>
          </div>
          <div className="space-y-3 text-xs">
            <div className="flex gap-2"><span className="text-zinc-500 shrink-0">📞</span><span className="text-zinc-400">Anruf von +49 461 55432</span></div>
            <div className="flex gap-2"><span className="text-violet-400 shrink-0">🤖</span><span><span className="text-violet-400">SprachAgent:</span> <span className="text-zinc-300">"Guten Tag, Sie rufen bei Physiotherapie Sonnenschein an. Wie kann ich Ihnen helfen?"</span></span></div>
            <div className="flex gap-2"><span className="text-zinc-500 shrink-0">👤</span><span><span className="text-zinc-500">Kunde:</span> <span className="text-zinc-300">"Ich hätte gerne einen Termin für nächste Woche."</span></span></div>
            <div className="flex gap-2"><span className="text-violet-400 shrink-0">🤖</span><span><span className="text-violet-400">SprachAgent:</span> <span className="text-zinc-300">"Gerne! Mittwoch um 14:00 Uhr wäre frei. Passt das?"</span></span></div>
            <div className="flex gap-2"><span className="text-zinc-500 shrink-0">👤</span><span><span className="text-zinc-500">Kunde:</span> <span className="text-zinc-300">"Ja, perfekt."</span></span></div>
            <div className="flex gap-2"><span className="text-green-400 shrink-0">✅</span><span className="text-green-400">Termin vereinbart: Mi. 08.04. 14:00 · SMS-Bestätigung gesendet</span></div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-zinc-800 py-10">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map(s => (
            <div key={s.label}>
              <div className="text-3xl font-black text-violet-400">{s.value}</div>
              <div className="text-zinc-400 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-black text-center mb-4">Für wen ist SprachAgent?</h2>
        <p className="text-zinc-400 text-center mb-12">Für jeden Betrieb der Anrufe bekommt — und nie einen verpassen darf.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {USE_CASES.map(u => (
            <div key={u.branche} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-violet-500/30 transition-all">
              <div className="text-3xl mb-3">{u.icon}</div>
              <h3 className="font-bold text-lg mb-2">{u.branche}</h3>
              <p className="text-zinc-400 text-sm">{u.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-zinc-900/50 border-y border-zinc-800 py-20">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12">Faire Preise. Keine Überraschungen.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Starter", price: "99", calls: "100 Anrufe/Monat", features: ["Terminvereinbarung", "FAQ-Beantwortung", "Anruf-Log", "E-Mail Zusammenfassung"] },
              { name: "Business", price: "199", calls: "500 Anrufe/Monat", features: ["Alles in Starter", "Kalender-Integration", "WhatsApp Follow-up", "Mehrsprachig (DE/EN/PL)", "Custom Voice"], highlight: true },
              { name: "Enterprise", price: "399", calls: "Unbegrenzt", features: ["Alles in Business", "CRM Integration", "Dedizierte Telefonnummer", "Priority Support", "Custom Training"] },
            ].map(p => (
              <div key={p.name} className={`border rounded-xl p-6 relative ${p.highlight ? "border-violet-500 bg-violet-500/5" : "border-zinc-800 bg-zinc-900"}`}>
                {p.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet-600 text-white text-xs px-3 py-1 rounded-full font-bold">BELIEBTESTE</div>}
                <div className="font-bold text-lg mb-1">{p.name}</div>
                <div className="text-xs text-zinc-500 mb-2">{p.calls}</div>
                <div className="flex items-end gap-1 mb-4">
                  <span className={`text-4xl font-black ${p.highlight ? "text-violet-400" : ""}`}>{p.price} €</span>
                  <span className="text-zinc-500 text-sm mb-1">/Monat</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {p.features.map(f => <li key={f} className="text-sm text-zinc-400 flex items-center gap-2"><span className="text-violet-400">✓</span>{f}</li>)}
                </ul>
                <a href="/SprachAgentDemo" className={`block text-center py-3 rounded-lg font-semibold transition-colors ${p.highlight ? "bg-violet-600 hover:bg-violet-700 text-white" : "border border-zinc-600 hover:border-zinc-400 text-zinc-300"}`}>
                  Demo ansehen
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-black mb-4">Kein Anruf mehr verpassen.</h2>
        <p className="text-zinc-400 mb-8">Starten Sie in 24 Stunden. Wir richten alles ein.</p>
        {submitted ? (
          <div className="bg-violet-500/20 border border-violet-500/30 rounded-xl p-4 text-violet-300">✅ Danke! Wir melden uns innerhalb von 24 Stunden.</div>
        ) : (
          <div className="flex gap-3 max-w-md mx-auto">
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="ihre@email.de"
              className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-violet-500" />
            <button onClick={() => email && setSubmitted(true)} className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-xl font-bold transition-colors">
              Anfragen →
            </button>
          </div>
        )}
      </section>

      <footer className="border-t border-zinc-800 py-8 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-500 text-sm">
          <div>© 2026 SprachAgent by AiDLER · Ricardo Adler · Flensburg</div>
          <div className="flex gap-4">
            <a href="/SprachAgentDemo" className="hover:text-white">Demo</a>
            <a href="/SprachAgentAnrufe" className="hover:text-white">Anruf-Log</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
