import { base44 } from "npm:@base44/sdk";

const app = base44.app;

export default async function handler(req: Request): Promise<Response> {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };

  if (req.method === "OPTIONS") return new Response(null, { status: 200, headers });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });

  const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY");
  const ANTHROPIC_API_KEY = Deno.env.get("ANTHROPIC_API_KEY");

  try {
    const body = await req.json();
    const { action, prompt, maxTokens, audioBase64, audioMime } = body;

    // === CLAUDE (Anthropic) ===
    if (action === "claude") {
      if (!ANTHROPIC_API_KEY) {
        return new Response(JSON.stringify({ error: "ANTHROPIC_API_KEY not set" }), { status: 500, headers });
      }
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-opus-4-5",
          max_tokens: maxTokens || 1200,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      if (data.error) return new Response(JSON.stringify({ error: data.error.message }), { status: 500, headers });
      const text = data.content?.map((b: any) => b.text || "").join("") || "";
      return new Response(JSON.stringify({ text }), { headers });
    }

    // === GPT (OpenAI) — fallback for text ===
    if (action === "gpt") {
      if (!OPENAI_API_KEY) {
        return new Response(JSON.stringify({ error: "OPENAI_API_KEY not set" }), { status: 500, headers });
      }
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o",
          max_tokens: maxTokens || 1200,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      if (data.error) return new Response(JSON.stringify({ error: data.error.message }), { status: 500, headers });
      const text = data.choices?.[0]?.message?.content || "";
      return new Response(JSON.stringify({ text }), { headers });
    }

    // === WHISPER (OpenAI) — audio transcription ===
    if (action === "whisper") {
      if (!OPENAI_API_KEY) {
        return new Response(JSON.stringify({ error: "OPENAI_API_KEY not set" }), { status: 500, headers });
      }
      if (!audioBase64) return new Response(JSON.stringify({ error: "audioBase64 required" }), { status: 400, headers });

      // Decode base64 to binary
      const binaryStr = atob(audioBase64);
      const bytes = new Uint8Array(binaryStr.length);
      for (let i = 0; i < binaryStr.length; i++) bytes[i] = binaryStr.charCodeAt(i);

      const mime = audioMime || "audio/webm";
      const ext = mime.includes("mp4") ? "mp4" : mime.includes("wav") ? "wav" : mime.includes("mp3") ? "mp3" : "webm";
      const blob = new Blob([bytes], { type: mime });

      const formData = new FormData();
      formData.append("file", blob, `audio.${ext}`);
      formData.append("model", "whisper-1");
      formData.append("language", "pl");

      const res = await fetch("https://api.openai.com/v1/audio/transcriptions", {
        method: "POST",
        headers: { "Authorization": `Bearer ${OPENAI_API_KEY}` },
        body: formData,
      });
      const data = await res.json();
      if (data.error) return new Response(JSON.stringify({ error: data.error.message }), { status: 500, headers });
      return new Response(JSON.stringify({ text: data.text || "" }), { headers });
    }

    return new Response(JSON.stringify({ error: "Unknown action. Use: claude, gpt, whisper" }), { status: 400, headers });

  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || "Server error" }), { status: 500, headers });
  }
}
