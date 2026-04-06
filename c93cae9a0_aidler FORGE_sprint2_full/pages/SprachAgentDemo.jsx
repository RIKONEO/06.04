import { useState, useEffect, useRef } from "react";

const SCENARIOS = [
  {
    id: "physio",
    title: "Physiotherapie-Praxis",
    emoji: "🏥",
    desc: "Terminvereinbarung für eine Physiotherapie",
    steps: [
      { delay: 0, speaker: "system", text: "📞 Eingehender Anruf von +49 461 55432 — 14:32 Uhr" },
      { delay: 800, speaker: "ai", text: "Guten Tag! Sie rufen bei Physiotherapie Sonnenschein an. Mein Name ist Sara, ich bin Ihre digitale Assistentin. Wie kann ich Ihnen helfen?" },
      { delay: 2500, speaker: "kunde", text: "Hallo, ich hätte gerne einen Termin für nächste Woche. Am besten Nachmittag." },
      { delay: 4000, speaker: "ai", text: "Sehr gerne! Ich schaue kurz in unseren Kalender... Mittwoch, den 8. April um 14:00 Uhr wäre frei, oder Donnerstag um 15:30 Uhr. Was passt Ihnen besser?" },
      { delay: 6000, speaker: "kunde", text: "Mittwoch 14 Uhr ist perfekt." },
      { delay: 7200, speaker: "ai", text: "Wunderbar! Darf ich kurz Ihren Namen aufnehmen?" },
      { delay: 8500, speaker: "kunde", text: "Sandra Holm." },
      { delay: 9500, speaker: "ai", text: "Danke, Frau Holm. Ihr Termin am Mittwoch, 8. April um 14:00 Uhr ist reserviert. Sie erhalten gleich eine SMS zur Bestätigung. Gibt es noch etwas, womit ich Ihnen helfen kann?" },
      { delay: 11500, speaker: "kunde", text: "Nein, danke. Tschüss!" },
      { delay: 12500, speaker: "ai", text: "Auf Wiederhören, Frau Holm! Bis Mittwoch." },
      { delay: 13500, speaker: "result", text: "✅ Anruf angenommen · ✅ Termin vereinbart: Mi. 08.04.2026, 14:00 Uhr · ✅ SMS-Bestätigung gesendet · Dauer: 1:24 Min." },
    ]
  },
  {
    id: "handwerk",
    title: "Elektriker-Betrieb",
    emoji: "🔧",
    desc: "Auftragsannahme für Elektrikernotfall",
    steps: [
      { delay: 0, speaker: "system", text: "📞 Eingehender Anruf von +49 461 77002 — 19:47 Uhr" },
      { delay: 800, speaker: "ai", text: "Guten Abend! Elektro Müller Flensburg, digitaler Anrufservice. Was kann ich für Sie tun?" },
      { delay: 2500, speaker: "kunde", text: "Hallo, bei uns hat gerade der Strom in der Küche aufgehört zu funktionieren. Können Sie heute noch jemanden schicken?" },
      { delay: 4200, speaker: "ai", text: "Das klingt nach einem Kurzschluss oder einer ausgelösten Sicherung. Ich nehme den Auftrag sofort auf. Ihr Name und Adresse bitte?" },
      { delay: 6000, speaker: "kunde", text: "Petra Bauer, Norderstraße 12 in Flensburg." },
      { delay: 7500, speaker: "ai", text: "Danke Frau Bauer. Unser Techniker kann heute Abend noch zwischen 20 und 21 Uhr bei Ihnen vorbeikommen. Passt das?" },
      { delay: 9500, speaker: "kunde", text: "Oh ja, das wäre super!" },
      { delay: 10800, speaker: "ai", text: "Perfekt. Der Auftrag ist notiert als dringend. Bitte halten Sie gut beleuchtet Bereich frei und berühren Sie keine elektrischen Geräte. Unser Techniker meldet sich kurz vor der Ankunft. Auf Wiederhören!" },
      { delay: 13000, speaker: "result", text: "🚨 Notfall-Auftrag erstellt · ✅ Techniker benachrichtigt · ✅ Termin: Heute 20:00-21:00 Uhr · Norderstraße 12 · Dauer: 1:52 Min." },
    ]
  },
  {
    id: "restaurant",
    title: "Restaurant-Reservierung",
    emoji: "🍽️",
    desc: "Tischreservierung für Restaurant Fjord",
    steps: [
      { delay: 0, speaker: "system", text: "📞 Eingehender Anruf von +49 461 33219 — 12:15 Uhr" },
      { delay: 800, speaker: "ai", text: "Guten Tag, Restaurant Fjord Flensburg! Ich bin Ihr digitaler Assistent. Möchten Sie einen Tisch reservieren?" },
      { delay: 2500, speaker: "kunde", text: "Ja, für Samstag Abend. Wir sind zu viert." },
      { delay: 3800, speaker: "ai", text: "Gerne! Samstag, den 11. April — wann möchten Sie kommen? Wir haben noch Plätze um 18:00 Uhr und 20:00 Uhr frei." },
      { delay: 5800, speaker: "kunde", text: "20 Uhr wäre toll. Einer von uns ist Vegetarier, geht das?" },
      { delay: 7200, speaker: "ai", text: "Natürlich, kein Problem! Wir haben eine ausgezeichnete vegetarische Karte. Ihr Name für die Reservierung?" },
      { delay: 9000, speaker: "kunde", text: "Familie Hansen." },
      { delay: 10200, speaker: "ai", text: "Wunderbar! Tisch für 4 Personen, Samstag 11. April um 20:00 Uhr, auf Familie Hansen — 1 Vegetarier notiert. Bestätigung per SMS folgt. Herzlichen Dank und bis Samstag!" },
      { delay: 13000, speaker: "result", text: "✅ Reservierung erstellt · 4 Personen · Sa. 11.04. 20:00 Uhr · Hinweis: 1 Vegetarier · SMS gesendet · Dauer: 1:41 Min." },
    ]
  }
];

export default function SprachAgentDemo() {
  const [activeScenario, setActiveScenario] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const chatRef = useRef(null);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach(t => clearTimeout(t));
    timersRef.current = [];
  };

  const startDemo = (scenario) => {
    clearTimers();
    setMessages([]);
    setIsDone(false);
    setIsRunning(true);
    setActiveScenario(scenario);

    scenario.steps.forEach((step, i) => {
      const t = setTimeout(() => {
        setMessages(prev => [...prev, step]);
        if (i === scenario.steps.length - 1) {
          setIsRunning(false);
          setIsDone(true);
        }
        if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
      }, step.delay);
      timersRef.current.push(t);
    });
  };

  const reset = () => {
    clearTimers();
    setMessages([]);
    setIsRunning(false);
    setIsDone(false);
    setActiveScenario(null);
  };

  useEffect(() => () => clearTimers(), []);
  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-[system-ui]">
      <nav className="border-b border-zinc-800 px-4 py-3 sticky top-0 bg-[#09090b]/95 backdrop-blur z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-xs font-bold">S</div>
            <a href="/SprachAgentLanding" className="font-bold">SprachAgent</a>
            <span className="text-zinc-600">·</span>
            <span className="text-zinc-400 text-sm">Interaktives Demo</span>
          </div>
          <div className="flex gap-3">
            <a href="/SprachAgentAnrufe" className="text-sm text-zinc-400 hover:text-white border border-zinc-700 px-3 py-1.5 rounded-lg">Anruf-Log →</a>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs px-3 py-1.5 rounded-full mb-4">
            🎙️ Live Demo — Echte KI-Gespräche simuliert
          </div>
          <h1 className="text-3xl font-black mb-3">So klingt SprachAgent</h1>
          <p className="text-zinc-400">Wählen Sie ein Szenario und erleben Sie, wie die KI Anrufe abwickelt.</p>
        </div>

        {/* Scenario Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {SCENARIOS.map(s => (
            <button key={s.id} onClick={() => !isRunning && startDemo(s)}
              disabled={isRunning}
              className={`border rounded-xl p-5 text-left transition-all ${activeScenario?.id === s.id ? "border-violet-500 bg-violet-500/10" : "border-zinc-800 bg-zinc-900 hover:border-violet-500/40"} ${isRunning ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}>
              <div className="text-3xl mb-3">{s.emoji}</div>
              <div className="font-semibold mb-1">{s.title}</div>
              <div className="text-xs text-zinc-400">{s.desc}</div>
              {activeScenario?.id === s.id && isRunning && (
                <div className="mt-2 flex items-center gap-1.5 text-violet-400 text-xs">
                  <span className="animate-pulse">●</span> Läuft...
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Chat Window */}
        {(activeScenario || messages.length > 0) && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {isRunning && <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />}
                {isDone && <span className="w-2 h-2 rounded-full bg-zinc-500" />}
                <span className="font-semibold text-sm">{activeScenario?.title}</span>
                {isRunning && <span className="text-xs text-zinc-500">— Gespräch läuft...</span>}
                {isDone && <span className="text-xs text-zinc-500">— Abgeschlossen</span>}
              </div>
              {isDone && (
                <button onClick={reset} className="text-xs text-zinc-400 hover:text-white border border-zinc-700 px-3 py-1.5 rounded-lg">
                  ↺ Neu starten
                </button>
              )}
            </div>
            <div ref={chatRef} className="p-5 space-y-4 max-h-[500px] overflow-y-auto font-mono text-sm">
              {messages.map((msg, i) => (
                <div key={i}>
                  {msg.speaker === "system" && (
                    <div className="text-center text-zinc-600 text-xs py-2">{msg.text}</div>
                  )}
                  {msg.speaker === "ai" && (
                    <div className="flex gap-3 items-start">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-xs font-bold shrink-0">KI</div>
                      <div className="flex-1">
                        <div className="text-xs text-violet-400 mb-1">SprachAgent</div>
                        <div className="bg-violet-500/10 border border-violet-500/20 rounded-xl rounded-tl-none px-4 py-3 text-zinc-200 leading-relaxed">
                          {msg.text}
                        </div>
                      </div>
                    </div>
                  )}
                  {msg.speaker === "kunde" && (
                    <div className="flex gap-3 items-start flex-row-reverse">
                      <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-xs shrink-0">👤</div>
                      <div className="flex-1">
                        <div className="text-xs text-zinc-500 mb-1 text-right">Kunde</div>
                        <div className="bg-zinc-800 rounded-xl rounded-tr-none px-4 py-3 text-zinc-200 leading-relaxed text-right">
                          {msg.text}
                        </div>
                      </div>
                    </div>
                  )}
                  {msg.speaker === "result" && (
                    <div className="bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-3 text-green-300 text-xs">
                      {msg.text}
                    </div>
                  )}
                </div>
              ))}
              {isRunning && messages.length > 0 && messages[messages.length - 1].speaker !== "result" && (
                <div className="flex gap-3 items-center">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-xs font-bold shrink-0">KI</div>
                  <div className="flex gap-1 items-center px-4 py-3">
                    <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
            </div>
            {!activeScenario && messages.length === 0 && (
              <div className="p-12 text-center text-zinc-500">
                <div className="text-4xl mb-3">🎙️</div>
                <div>Wählen Sie oben ein Szenario, um das Demo zu starten.</div>
              </div>
            )}
          </div>
        )}

        {!activeScenario && messages.length === 0 && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-16 text-center">
            <div className="text-5xl mb-4">🎙️</div>
            <h3 className="text-xl font-bold mb-2">Wählen Sie ein Szenario</h3>
            <p className="text-zinc-400 text-sm">Klicken Sie auf eine der Karten oben, um das Demo zu starten.</p>
          </div>
        )}

        {isDone && (
          <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center">
            <h3 className="font-bold text-lg mb-2">Beeindruckt? 🎯</h3>
            <p className="text-zinc-400 text-sm mb-4">SprachAgent kann für Ihren Betrieb eingerichtet werden — in 24 Stunden.</p>
            <a href="/SprachAgentLanding" className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors inline-block">
              Jetzt anfragen →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
