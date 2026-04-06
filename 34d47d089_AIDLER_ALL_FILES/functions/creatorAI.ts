import { createClientFromRequest } from 'npm:@base44/sdk@0.8.23';

const OPENAI_KEY = Deno.env.get("OPENAI_API_KEY") || "";

async function callGPT(prompt: string, maxTokens = 1500) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${OPENAI_KEY}` },
    body: JSON.stringify({ model: "gpt-4o", max_tokens: maxTokens, temperature: 0.85, messages: [{ role: "user", content: prompt }] }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data.choices[0].message.content;
}

function parseJSON(raw: string) {
  return JSON.parse(raw.replace(/```json|```/g, "").trim());
}

Deno.serve(async (req) => {
  const corsHeaders = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization,api_key"
  };

  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = await req.json().catch(() => ({}));
    const { action } = body;

    // ─── ANALYZE ────────────────────────────────────────────────
    if (action === "analyze") {
      const { input, platform } = body;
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
    "recurring_phrases": ["dokładne frazy powtarzające się w treści — cytuj je 1:1 jeśli możliwe"],
    "sentence_starters": ["jak zaczyna zdania — np. 'Słuchaj...', 'Dobra, więc...'"],
    "filler_words": ["słowa-wypełniacze, powiedzonka np. 'no właśnie', 'rozumiecie co mówię'"],
    "catchphrases": ["charakterystyczne hasła, slogany, powtarzalne zakończenia"],
    "speech_tempo": "opis tempa mówienia: szybkie/wolne/zmienne z przykładami",
    "pauses_style": "jak używa pauz — dramatyczne cisze, rytmiczne przerwy itp.",
    "question_style": "jak zadaje pytania retoryczne lub do widowni",
    "emphasis_patterns": "co i jak podkreśla — np. powtórzenia, zmiana tonu, gestykulacja werbalna"
  },
  "on_camera_behavior": {
    "opening_ritual": "jak zaczyna każdy film — stały schemat otwierający",
    "closing_ritual": "jak kończy każdy film — stały schemat zamykający",
    "energy_arc": "jak zmienia się energia przez film — np. spokojny start → eksplozja w połowie",
    "humor_style": "jak żartuje — samoironia / absurd / obserwacje / none",
    "storytelling_style": "jak opowiada historię — chronologicznie / in medias res / porównania",
    "audience_connection": "jak buduje więź z widzem — np. 'wy wiecie jak to jest...'",
    "unique_mannerisms": ["charakterystyczne zachowania, gesty werbalne, specyficzne zwroty"]
  },
  "voice_fingerprint": "jedno zdanie — unikalny odcisk głosu tego creatora który odróżnia go od innych"
}
Content do analizy:
${(input||"").substring(0,5000)}`;
      const raw = await callGPT(prompt, 1400);
      return Response.json({ ok: true, data: parseJSON(raw) }, { headers: corsHeaders });
    }

    // ─── BUILD PERSONA ──────────────────────────────────────────
    if (action === "buildPersona") {
      const { analyses } = body;
      const summary = (analyses||[]).map((a: any, i: number) => `
=== Analiza ${i+1}: "${a.title}" ===
Ton: ${a.tone}
Tematy: ${(a.topics||[]).join(", ")}
Mocne: ${(a.strengths||[]).join(", ")}
Voice fingerprint: ${a.voice_fingerprint || "brak"}
Powtarzalne frazy: ${(a.speech_patterns?.recurring_phrases||[]).join(" | ")}
Sentence starters: ${(a.speech_patterns?.sentence_starters||[]).join(" | ")}
Fillery: ${(a.speech_patterns?.filler_words||[]).join(" | ")}
Catchphrases: ${(a.speech_patterns?.catchphrases||[]).join(" | ")}
Tempo: ${a.speech_patterns?.speech_tempo||"?"}
Pauzy: ${a.speech_patterns?.pauses_style||"?"}
Pytania: ${a.speech_patterns?.question_style||"?"}
Podkreślenia: ${a.speech_patterns?.emphasis_patterns||"?"}
Otwieranie: ${a.on_camera_behavior?.opening_ritual||"?"}
Zamykanie: ${a.on_camera_behavior?.closing_ritual||"?"}
Łuk energii: ${a.on_camera_behavior?.energy_arc||"?"}
Humor: ${a.on_camera_behavior?.humor_style||"?"}
Storytelling: ${a.on_camera_behavior?.storytelling_style||"?"}
Więź: ${a.on_camera_behavior?.audience_connection||"?"}
Manieryzmy: ${(a.on_camera_behavior?.unique_mannerisms||[]).join(" | ")}
`).join("\n");

      const prompt = `Jesteś ekspertem od budowania głębokich profili creatorów social media.
Na podstawie ${(analyses||[]).length} szczegółowych analiz stwórz kompletną AI Personę.
Skup się SZCZEGÓLNIE na stylu mówienia — to jest najważniejsza część persony.
TYLKO JSON bez backtick-ów:
{
  "name": "imię/pseudonim creatora lub 'Creator'",
  "archetype": "archetip w 2-3 słowach (np. 'Buntownik z klasą')",
  "voice": "rozbudowany opis głosu i stylu — minimum 3 zdania, konkretnie",
  "audience": "kto ogląda i dlaczego właśnie tego creatora",
  "topics": ["temat1","temat2","temat3","temat4","temat5"],
  "strengths": ["s1","s2","s3","s4"],
  "style_scores": {
    "energia": 8,
    "humor": 6,
    "edukacja": 7,
    "emocje": 5,
    "autentyczność": 9,
    "dynamizm": 7,
    "storytelling": 8
  },
  "do": ["konkretna rada 1","konkretna rada 2","konkretna rada 3","konkretna rada 4"],
  "dont": ["unikaj 1","unikaj 2","unikaj 3"],
  "speech_dna": {
    "signature_phrases": ["DOKŁADNE powtarzalne frazy — cytaty 1:1 z analiz, minimum 8"],
    "sentence_starters": ["jak zaczyna zdania — min 5 przykładów"],
    "filler_words": ["fillery i powiedzonka — min 5"],
    "catchphrases": ["hasła/slogany/zakończenia — min 4"],
    "speech_tempo": "szczegółowy opis tempa i rytmu mówienia",
    "pauses_style": "jak i kiedy używa pauz dla efektu",
    "question_style": "jak angażuje widownię przez pytania",
    "emphasis_technique": "jak podkreśla kluczowe momenty"
  },
  "camera_dna": {
    "opening_ritual": "dokładny opis jak otwiera każdy film",
    "closing_ritual": "dokładny opis jak kończy każdy film",
    "energy_arc": "opis łuku energetycznego przez film",
    "humor_style": "jak i kiedy żartuje",
    "storytelling_style": "technika narracyjna",
    "audience_connection": "jak buduje relację z widzem",
    "unique_mannerisms": ["charakterystyczne zachowania i gesty werbalne — min 5"]
  },
  "voice_fingerprint": "JEDNO zdanie — unikalna esencja tego creatora której nie można pomylić z nikim innym",
  "prompt_for_ai": "gotowy prompt do użycia w AI (ChatGPT/Claude) który odtworzy ten styl mówienia — minimum 5 konkretnych instrukcji"
}
Dane analiz:
${summary}`;
      const raw = await callGPT(prompt, 2000);
      return Response.json({ ok: true, data: parseJSON(raw) }, { headers: corsHeaders });
    }

    // ─── GENERATE SCRIPT ────────────────────────────────────────
    if (action === "generateScript") {
      const { topic, platform, persona, length, energy, edu } = body;
      const speechDNA = persona?.speech_dna ? `
SPEECH DNA (używaj tego):
- Signature phrases: ${(persona.speech_dna.signature_phrases||[]).slice(0,5).join(" | ")}
- Sentence starters: ${(persona.speech_dna.sentence_starters||[]).join(" | ")}
- Fillery: ${(persona.speech_dna.filler_words||[]).join(" | ")}
- Catchphrases: ${(persona.speech_dna.catchphrases||[]).join(" | ")}
- Tempo: ${persona.speech_dna.speech_tempo}
- Pytania: ${persona.speech_dna.question_style}
- Podkreślenia: ${persona.speech_dna.emphasis_technique}
` : "";
      const cameraDNA = persona?.camera_dna ? `
CAMERA DNA:
- Opening: ${persona.camera_dna.opening_ritual}
- Closing: ${persona.camera_dna.closing_ritual}
- Łuk energii: ${persona.camera_dna.energy_arc}
- Manieryzmy: ${(persona.camera_dna.unique_mannerisms||[]).join(" | ")}
` : "";
      const prompt = `Scenarzysta social media. Napisz 2 warianty scenariusza DOKŁADNIE w stylu tej persony.
W dialogu OBOWIĄZKOWO wpleć signature phrases, sentence starters i catchphrases z DNA.
TYLKO JSON bez backtick-ów:
{"A":{"hook":"hook 3 sekundy — tekst DO POWIEDZENIA w stylu persony","acts":[{"title":"Akt 1","description":"opis"},{"title":"Akt 2","description":"opis"},{"title":"Akt 3","description":"opis"},{"title":"Akt 4","description":"opis"}],"dialog":"pełny tekst min 300 słów z [PAUZA] [EMFAZA] [SZYBKO] [WOLNO] zgodnie z DNA persony — wpleć naturalne fillery i signature phrases","cta":"wezwanie do działania w stylu persony"},"B":{"hook":"alternatywny hook","acts":[{"title":"Akt 1","description":"opis"},{"title":"Akt 2","description":"opis"},{"title":"Akt 3","description":"opis"},{"title":"Akt 4","description":"opis"}],"dialog":"alternatywny tekst min 300 słów w tym samym stylu","cta":"inne CTA"}}
Persona: ${persona?.archetype||"creator"} — ${persona?.voice_fingerprint||"styl dynamiczny"}
${speechDNA}${cameraDNA}
Temat: ${topic}
Platforma: ${platform||"YouTube"}
Długość: ${length||5} min
Energia: ${energy||7}/10
Edu: ${edu||50}%`;
      const raw = await callGPT(prompt, 2500);
      return Response.json({ ok: true, data: { ...parseJSON(raw), _topic: topic } }, { headers: corsHeaders });
    }

    // ─── LIVE COACH TIP ─────────────────────────────────────────
    if (action === "coachTip") {
      const { transcript, persona, act } = body;
      const phrases = persona?.speech_dna?.signature_phrases || [];
      const prompt = `Live coach nagrywania. Jedna konkretna wskazówka max 15 słów.
Persona: ${persona?.archetype||"creator"} — ${persona?.voice_fingerprint||""}
Signature phrases do wplecenia: ${phrases.slice(0,3).join(" | ")}
Akt: ${act||"?"}
Ostatnie słowa: "${(transcript||"(cisza)").slice(-300)}"
Odpowiedz TYLKO jednym zdaniem — konkretna wskazówka:`;
      const tip = await callGPT(prompt, 80);
      return Response.json({ ok: true, tip: tip.trim() }, { headers: corsHeaders });
    }


    // ─── GHOST SUGGEST ──────────────────────────────────────────
    // Heart of Live Ghostwriter: reads both mic transcripts + persona DNA
    // Returns 3 ranked suggestions + coach tip, fast (gpt-4o-mini)
    if (action === "ghostSuggest") {
      const { myTranscript, theirTranscript, persona, act, actDescription, scriptHook } = body;

      const speechDNA = persona?.speech_dna ? `
SPEECH DNA twojej persony (OBOWIĄZKOWO wpleć w sugestie):
- Signature phrases: ${(persona.speech_dna.signature_phrases||[]).slice(0,6).join(" | ")}
- Sentence starters: ${(persona.speech_dna.sentence_starters||[]).slice(0,4).join(" | ")}
- Fillery: ${(persona.speech_dna.filler_words||[]).slice(0,4).join(" | ")}
- Catchphrases: ${(persona.speech_dna.catchphrases||[]).slice(0,3).join(" | ")}
- Tempo: ${persona.speech_dna.speech_tempo||"normalny"}
- Podkreślanie: ${persona.speech_dna.emphasis_technique||"naturalny"}
` : `Styl: dynamiczny, autentyczny, bezpośredni.`;

      const cameraHints = persona?.camera_dna ? `
Manieryzmy: ${(persona.camera_dna.unique_mannerisms||[]).slice(0,3).join(" | ")}
Audience connection: ${persona.camera_dna.audience_connection||""}
` : "";

      const prompt = `Jesteś AI Ghostwriterem w czasie rzeczywistym. Twoje zadanie: podpowiedz creatorowi co powiedzieć TERAZ.

PERSONA: ${persona?.name||"Creator"} — ${persona?.archetype||""}
Voice fingerprint: "${persona?.voice_fingerprint||""}"
${speechDNA}${cameraHints}

KONTEKST SCENARIUSZA:
- Aktualny akt: ${act||"start"}
- Opis aktu: ${actDescription||""}
- Hook scenariusza: ${scriptHook||""}

CO WŁAŚNIE POWIEDZIAŁ CREATOR (ostatnie ~600 znaków):
"${myTranscript||"(cisza)"}"

CO WŁAŚNIE POWIEDZIAŁ ROZMÓWCA / WIDZ:
"${theirTranscript||"(cisza)"}"

Wygeneruj 3 konkretne sugestie co creator powinien TERAZ powiedzieć.
Każda sugestia musi:
1. Brzmieć DOKŁADNIE jak ta persona — użyj jej fraz, tempa, stylu
2. Naturalnie nawiązywać do tego co powiedział rozmówca (jeśli coś powiedział)
3. Prowadzić rozmowę/nagranie do przodu zgodnie z aktem

Typy sugestii:
- "phrase" = wpleć signature phrase creatorki naturalnie w zdanie
- "question" = pytanie które angażuje/pogłębia temat  
- "bridge" = przejście do następnego punktu / zmiany tematu
- "punchline" = mocna pointa / pointowanie myśli

TYLKO JSON bez backtick-ów:
{
  "suggestions": [
    {
      "type": "phrase",
      "text": "pełne zdanie/zdania do powiedzenia — min 10 słów — DOSŁOWNIE w stylu persony",
      "context": "dlaczego to teraz — max 5 słów",
      "reason": "krótkie wyjaśnienie dlaczego to działa — max 15 słów"
    },
    {
      "type": "question",
      "text": "pytanie do powiedzenia",
      "context": "kontekst",
      "reason": "dlaczego to pytanie"
    },
    {
      "type": "bridge",
      "text": "przejście/pointa",
      "context": "kontekst",
      "reason": "dlaczego teraz"
    }
  ],
  "coach_tip": "jedna konkretna wskazówka techniczna dla creatora — max 12 słów"
}`;

      const raw = await callGPT(prompt, 700);
      const parsed = parseJSON(raw);
      return Response.json({ ok: true, suggestions: parsed.suggestions, coach_tip: parsed.coach_tip }, { headers: corsHeaders });
    }

    // ─── GENERATE SUMMARY ───────────────────────────────────────
    if (action === "generateSummary") {
      const { transcript, persona, scriptTopic } = body;
      const prompt = `Podsumowanie sesji nagraniowej creatora. TYLKO JSON bez backtick-ów:
{"title":"tytuł max 8 słów","duration":"szacowany czas","score":85,"strengths":["s1","s2","s3"],"improvements":["i1","i2"],"highlights":["h1","h2","h3"],"hashtags":["t1","t2","t3","t4","t5","t6"],"description":"opis do social media 3-4 zdania","nextSteps":["n1","n2","n3"],"speech_feedback":{"used_phrases":["frazy z DNA które pojawiły się w sesji"],"missed_phrases":["frazy z DNA których zabrakło"],"style_consistency":"ocena zgodności ze stylem persony — 1 zdanie"}}
Creator: ${persona?.name||"?"}, ${persona?.archetype||""}
Voice fingerprint: ${persona?.voice_fingerprint||"?"}
Temat: ${scriptTopic||"?"}
Transkrypt: ${(transcript||"").substring(0,3000)}`;
      const raw = await callGPT(prompt, 1200);
      return Response.json({ ok: true, data: parseJSON(raw) }, { headers: corsHeaders });
    }

    // ─── WHISPER TRANSCRIBE ─────────────────────────────────────
    if (action === "transcribeWhisper") {
      const { audio, mimeType } = body;
      const binaryStr = atob(audio);
      const bytes = new Uint8Array(binaryStr.length);
      for (let i = 0; i < binaryStr.length; i++) bytes[i] = binaryStr.charCodeAt(i);
      const fd = new FormData();
      fd.append("file", new Blob([bytes], { type: mimeType||"audio/webm" }), "audio.webm");
      fd.append("model", "whisper-1");
      fd.append("language", "pl");
      const res = await fetch("https://api.openai.com/v1/audio/transcriptions", {
        method: "POST",
        headers: { "Authorization": `Bearer ${OPENAI_KEY}` },
        body: fd
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      return Response.json({ ok: true, text: data.text }, { headers: corsHeaders });
    }

    return Response.json({ ok: false, error: "Unknown action" }, { status: 400, headers: corsHeaders });

  } catch (err: any) {
    return Response.json({ ok: false, error: err.message }, { status: 500, headers: corsHeaders });
  }
});
