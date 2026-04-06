import express from 'express';
import cors from 'cors';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(cors());
app.use(express.json({ limit: '20mb' }));

// ── Load OpenAI API Key ───────────────────────────────────────────────────────
const ENV_PATH = join(__dirname, '.env');
if (fs.existsSync(ENV_PATH)) {
  fs.readFileSync(ENV_PATH, 'utf-8').split('\n').forEach(line => {
    const [k, ...v] = line.split('=');
    if (k && v.length) process.env[k.trim()] = v.join('=').trim();
  });
}
const OPENAI_KEY = process.env.OPENAI_API_KEY || '';
if (!OPENAI_KEY) {
  console.error('❌ OPENAI_API_KEY not set! Copy backend/.env.example to backend/.env and add your key.');
  process.exit(1);
}
console.log(`✅ OpenAI key loaded: sk-...${OPENAI_KEY.slice(-6)}`);

// ── GPT Helper ────────────────────────────────────────────────────────────────
async function callGPT(prompt, maxTokens = 1500) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${OPENAI_KEY}` },
    body: JSON.stringify({
      model: 'gpt-4o',
      max_tokens: maxTokens,
      temperature: 0.85,
      messages: [{ role: 'user', content: prompt }],
    }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data.choices[0].message.content;
}

function parseJSON(raw) {
  return JSON.parse(raw.replace(/```json|```/g, '').trim());
}

// ── Health ────────────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => res.json({ ok: true, model: 'gpt-4o' }));

// ── Main Route ────────────────────────────────────────────────────────────────
app.post('/api/creator', async (req, res) => {
  const { action } = req.body;
  console.log(`→ action: ${action}`);

  try {

    // ── ANALYZE ──────────────────────────────────────────────────────────────
    if (action === 'analyze') {
      const { input, platform } = req.body;
      const prompt = `Jesteś ekspertem od analizy stylu mówienia i zachowań creatorów social media.
Przeanalizuj ten content i wyodrębnij SZCZEGÓŁOWE wzorce językowe i behawioralne.
TYLKO JSON bez backtick-ów, bez komentarzy:
{
  "title": "tytuł max 6 słów",
  "summary": "2-3 zdania TL;DR treści",
  "clips": [{"timestamp":"00:00","description":"kluczowy moment"}],
  "hashtags": ["t1","t2","t3","t4","t5","t6"],
  "topics": ["temat1","temat2","temat3","temat4","temat5"],
  "tone": "opis tonu 2 zdania",
  "audience": "opis grupy docelowej",
  "strengths": ["s1","s2","s3"],
  "platform": "${platform||'YouTube'}",
  "speech_patterns": {
    "recurring_phrases": ["dokładne frazy powtarzające się w treści"],
    "sentence_starters": ["jak zaczyna zdania — np. 'Słuchaj...', 'Dobra, więc...'"],
    "filler_words": ["słowa-wypełniacze np. 'no właśnie', 'rozumiecie'"],
    "catchphrases": ["charakterystyczne hasła, slogany"],
    "speech_tempo": "opis tempa mówienia",
    "pauses_style": "jak używa pauz",
    "question_style": "jak zadaje pytania retoryczne",
    "emphasis_patterns": "co i jak podkreśla"
  },
  "on_camera_behavior": {
    "opening_ritual": "jak zaczyna każdy film",
    "closing_ritual": "jak kończy każdy film",
    "energy_arc": "jak zmienia się energia przez film",
    "humor_style": "jak żartuje",
    "storytelling_style": "jak opowiada historię",
    "audience_connection": "jak buduje więź z widzem",
    "unique_mannerisms": ["charakterystyczne zachowania, gesty werbalne"]
  },
  "voice_fingerprint": "jedno zdanie — unikalny odcisk głosu tego creatora"
}
Content do analizy:
${(input||'').substring(0, 5000)}`;
      const raw = await callGPT(prompt, 1400);
      return res.json({ ok: true, data: parseJSON(raw) });
    }

    // ── BUILD PERSONA ─────────────────────────────────────────────────────────
    if (action === 'buildPersona') {
      const { analyses } = req.body;
      const summary = (analyses||[]).map((a, i) => `
=== Analiza ${i+1}: "${a.title}" ===
Ton: ${a.tone}
Tematy: ${(a.topics||[]).join(', ')}
Mocne: ${(a.strengths||[]).join(', ')}
Voice fingerprint: ${a.voice_fingerprint || 'brak'}
Powtarzalne frazy: ${(a.speech_patterns?.recurring_phrases||[]).join(' | ')}
Sentence starters: ${(a.speech_patterns?.sentence_starters||[]).join(' | ')}
Fillery: ${(a.speech_patterns?.filler_words||[]).join(' | ')}
Catchphrases: ${(a.speech_patterns?.catchphrases||[]).join(' | ')}
Tempo: ${a.speech_patterns?.speech_tempo||'?'}
Otwieranie: ${a.on_camera_behavior?.opening_ritual||'?'}
Zamykanie: ${a.on_camera_behavior?.closing_ritual||'?'}
Manieryzmy: ${(a.on_camera_behavior?.unique_mannerisms||[]).join(' | ')}
`).join('\n');

      const prompt = `Jesteś ekspertem od budowania głębokich profili creatorów social media.
Na podstawie ${(analyses||[]).length} analiz stwórz kompletną AI Personę.
TYLKO JSON bez backtick-ów:
{
  "name": "imię/pseudonim creatora lub 'Creator'",
  "archetype": "archetip w 2-3 słowach",
  "voice": "rozbudowany opis głosu i stylu — minimum 3 zdania",
  "audience": "kto ogląda i dlaczego",
  "topics": ["temat1","temat2","temat3","temat4","temat5"],
  "strengths": ["s1","s2","s3","s4"],
  "style_scores": {"energia":8,"humor":6,"edukacja":7,"emocje":5,"autentyczność":9,"dynamizm":7,"storytelling":8},
  "do": ["rada1","rada2","rada3","rada4"],
  "dont": ["unikaj1","unikaj2","unikaj3"],
  "speech_dna": {
    "signature_phrases": ["min 8 dokładnych fraz"],
    "sentence_starters": ["min 5 przykładów"],
    "filler_words": ["min 5"],
    "catchphrases": ["min 4"],
    "speech_tempo": "szczegółowy opis",
    "pauses_style": "jak i kiedy pauzy",
    "question_style": "jak angażuje widownię",
    "emphasis_technique": "jak podkreśla kluczowe momenty"
  },
  "camera_dna": {
    "opening_ritual": "dokładny opis otwarcia",
    "closing_ritual": "dokładny opis zamknięcia",
    "energy_arc": "łuk energetyczny",
    "humor_style": "jak żartuje",
    "storytelling_style": "technika narracyjna",
    "audience_connection": "jak buduje relację",
    "unique_mannerisms": ["min 5 charakterystycznych zachowań"]
  },
  "voice_fingerprint": "JEDNO zdanie — unikalna esencja tego creatora",
  "prompt_for_ai": "gotowy prompt dla ChatGPT/Claude który odtworzy ten styl — min 5 konkretnych instrukcji"
}
Dane analiz:
${summary}`;
      const raw = await callGPT(prompt, 2000);
      return res.json({ ok: true, data: parseJSON(raw) });
    }

    // ── GENERATE SCRIPT ───────────────────────────────────────────────────────
    if (action === 'generateScript') {
      const { topic, platform, persona, length, energy, edu } = req.body;
      const speechDNA = persona?.speech_dna ? `
SPEECH DNA:
- Signature phrases: ${(persona.speech_dna.signature_phrases||[]).slice(0,5).join(' | ')}
- Sentence starters: ${(persona.speech_dna.sentence_starters||[]).join(' | ')}
- Fillery: ${(persona.speech_dna.filler_words||[]).join(' | ')}
- Catchphrases: ${(persona.speech_dna.catchphrases||[]).join(' | ')}
- Tempo: ${persona.speech_dna.speech_tempo}
` : '';
      const cameraDNA = persona?.camera_dna ? `
CAMERA DNA:
- Opening: ${persona.camera_dna.opening_ritual}
- Closing: ${persona.camera_dna.closing_ritual}
- Łuk energii: ${persona.camera_dna.energy_arc}
` : '';
      const prompt = `Scenarzysta social media. Napisz 2 warianty scenariusza DOKŁADNIE w stylu tej persony.
TYLKO JSON bez backtick-ów:
{"A":{"hook":"hook 3 sekundy","acts":[{"title":"Akt 1","description":"opis"},{"title":"Akt 2","description":"opis"},{"title":"Akt 3","description":"opis"},{"title":"Akt 4","description":"opis"}],"dialog":"pełny tekst min 300 słów z [PAUZA] [EMFAZA] [SZYBKO] [WOLNO]","cta":"wezwanie do działania"},"B":{"hook":"alternatywny hook","acts":[{"title":"Akt 1","description":"opis"},{"title":"Akt 2","description":"opis"},{"title":"Akt 3","description":"opis"},{"title":"Akt 4","description":"opis"}],"dialog":"alternatywny tekst min 300 słów","cta":"inne CTA"}}
Persona: ${persona?.archetype||'creator'} — ${persona?.voice_fingerprint||'dynamiczny'}
${speechDNA}${cameraDNA}
Temat: ${topic}
Platforma: ${platform||'YouTube'}
Długość: ${length||5} min
Energia: ${energy||7}/10`;
      const raw = await callGPT(prompt, 2500);
      return res.json({ ok: true, data: { ...parseJSON(raw), _topic: topic } });
    }

    // ── COACH TIP ─────────────────────────────────────────────────────────────
    if (action === 'coachTip') {
      const { transcript, persona, act } = req.body;
      const prompt = `Live coach nagrywania. Jedna konkretna wskazówka max 15 słów.
Persona: ${persona?.archetype||'creator'} — ${persona?.voice_fingerprint||''}
Akt: ${act||1}
Transkrypt: ${(transcript||'').slice(-400)}`;
      const raw = await callGPT(prompt, 100);
      return res.json({ ok: true, tip: raw.replace(/"/g, '').trim() });
    }

    // ── GHOST SUGGEST ─────────────────────────────────────────────────────────
    if (action === 'ghostSuggest') {
      const { transcript, persona, scriptContext } = req.body;
      const prompt = `Live Ghostwriter dla creatora. Na podstawie ostatnich słów zaproponuj co powiedzieć dalej.
TYLKO JSON bez backtick-ów:
{
  "suggestions": [
    {"type":"continue","text":"kontynuacja myśli","context":"co mówił","reason":"dlaczego"},
    {"type":"example","text":"konkretny przykład","context":"kontekst","reason":"dlaczego"},
    {"type":"question","text":"pytanie do widowni","context":"kontekst","reason":"dlaczego"},
    {"type":"bridge","text":"przejście/pointa","context":"kontekst","reason":"dlaczego"}
  ],
  "coach_tip": "jedna konkretna wskazówka max 12 słów"
}
Persona: ${persona?.archetype||'creator'} — ${persona?.voice_fingerprint||''}
Speech DNA: ${(persona?.speech_dna?.signature_phrases||[]).slice(0,4).join(' | ')}
Script context: ${(scriptContext||'').slice(0,500)}
Ostatnie słowa: ${(transcript||'').slice(-600)}`;
      const raw = await callGPT(prompt, 700);
      const parsed = parseJSON(raw);
      return res.json({ ok: true, suggestions: parsed.suggestions, coach_tip: parsed.coach_tip });
    }

    // ── GENERATE SUMMARY ──────────────────────────────────────────────────────
    if (action === 'generateSummary') {
      const { transcript, persona, scriptTopic } = req.body;
      const prompt = `Podsumowanie sesji nagraniowej. TYLKO JSON bez backtick-ów:
{"title":"tytuł max 8 słów","duration":"szacowany czas","score":85,"strengths":["s1","s2","s3"],"improvements":["i1","i2"],"highlights":["h1","h2","h3"],"hashtags":["t1","t2","t3","t4","t5","t6"],"description":"opis do social media 3-4 zdania","nextSteps":["n1","n2","n3"],"speech_feedback":{"used_phrases":["frazy które pojawiły się"],"missed_phrases":["frazy których zabrakło"],"style_consistency":"ocena zgodności ze stylem — 1 zdanie"}}
Creator: ${persona?.name||'?'}, ${persona?.archetype||''}
Temat: ${scriptTopic||'?'}
Transkrypt: ${(transcript||'').substring(0, 3000)}`;
      const raw = await callGPT(prompt, 1200);
      return res.json({ ok: true, data: parseJSON(raw) });
    }

    // ── WHISPER TRANSCRIBE ────────────────────────────────────────────────────
    if (action === 'transcribeWhisper') {
      const { audio, mimeType } = req.body;
      const binaryStr = Buffer.from(audio, 'base64');
      const { FormData, Blob } = await import('node:buffer');
      // Use node-fetch compatible approach
      const formData = new FormData();
      const audioBlob = new Blob([binaryStr], { type: mimeType || 'audio/webm' });
      formData.append('file', audioBlob, 'audio.webm');
      formData.append('model', 'whisper-1');
      formData.append('language', 'pl');
      const whisperRes = await fetch('https://api.openai.com/v1/audio/transcriptions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${OPENAI_KEY}` },
        body: formData,
      });
      const data = await whisperRes.json();
      if (data.error) throw new Error(data.error.message);
      return res.json({ ok: true, text: data.text });
    }

    return res.status(400).json({ ok: false, error: `Unknown action: ${action}` });

  } catch (err) {
    console.error(`❌ Error in ${action}:`, err.message);
    res.status(500).json({ ok: false, error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`\n🚀 Creator Studio Backend → http://localhost:${PORT}`);
  console.log(`   Model: gpt-4o`);
  console.log(`   Actions: analyze | buildPersona | generateScript | coachTip | ghostSuggest | generateSummary | transcribeWhisper\n`);
});
