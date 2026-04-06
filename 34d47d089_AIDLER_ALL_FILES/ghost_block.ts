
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

