import { createClientFromRequest } from 'npm:@base44/sdk@0.8.23';

async function getGoogleAccessToken(serviceAccountJson: string): Promise<string> {
  const sa = JSON.parse(serviceAccountJson);
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/cloud-platform",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  };
  const header = { alg: "RS256", typ: "JWT" };
  const b64 = (v: string) => btoa(v).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  const b64Header = b64(JSON.stringify(header));
  const b64Payload = b64(JSON.stringify(payload));
  const signingInput = `${b64Header}.${b64Payload}`;
  const pemKey = sa.private_key.replace("-----BEGIN PRIVATE KEY-----", "").replace("-----END PRIVATE KEY-----", "").replace(/\n/g, "");
  const keyBytes = Uint8Array.from(atob(pemKey), c => c.charCodeAt(0));
  const cryptoKey = await crypto.subtle.importKey("pkcs8", keyBytes.buffer, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", cryptoKey, new TextEncoder().encode(signingInput));
  const b64Sig = b64(String.fromCharCode(...new Uint8Array(sig)));
  const jwt = `${signingInput}.${b64Sig}`;
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`,
  });
  const tokenData = await tokenRes.json();
  if (!tokenData.access_token) throw new Error(`Token error: ${JSON.stringify(tokenData)}`);
  return tokenData.access_token;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json().catch(() => ({}));
    const { action, analysisId, videoUrl, videoSource, features, title } = body;

    const SA_JSON = Deno.env.get("GOOGLE_SERVICE_ACCOUNT_JSON");
    if (!SA_JSON) return Response.json({ error: "Service account not configured" }, { status: 500 });

    const accessToken = await getGoogleAccessToken(SA_JSON);

    // ── START ──────────────────────────────────────────────────────────────
    if (action === "start") {
      const selectedFeatures = features || ["LABEL_DETECTION", "SHOT_CHANGE_DETECTION", "OBJECT_TRACKING", "TEXT_DETECTION", "EXPLICIT_CONTENT_DETECTION"];
      const viRequest: Record<string, unknown> = {
        inputUri: videoUrl,
        features: selectedFeatures,
        videoContext: {} as Record<string, unknown>,
      };
      if (selectedFeatures.includes("SPEECH_TRANSCRIPTION")) {
        (viRequest.videoContext as Record<string, unknown>).speechTranscriptionConfig = {
          languageCode: "de-DE",
          enableAutomaticPunctuation: true,
        };
      }
      const viRes = await fetch("https://videointelligence.googleapis.com/v1/videos:annotate", {
        method: "POST",
        headers: { "Authorization": `Bearer ${accessToken}`, "Content-Type": "application/json" },
        body: JSON.stringify(viRequest),
      });
      const viData = await viRes.json();
      if (viData.error) return Response.json({ error: viData.error.message }, { status: 400 });

      const record = await base44.entities.VideoAnalysis.create({
        title: title || `Analyse ${new Date().toLocaleString("de-DE")}`,
        video_url: videoUrl,
        video_source: videoSource || "gcs",
        status: "processing",
        features: selectedFeatures,
        operation_name: viData.name,
        processing_started: new Date().toISOString(),
      });
      return Response.json({ ok: true, operationName: viData.name, recordId: record.id });
    }

    // ── POLL ───────────────────────────────────────────────────────────────
    if (action === "poll") {
      if (!analysisId) return Response.json({ error: "analysisId required" }, { status: 400 });

      const records = await base44.asServiceRole.entities.VideoAnalysis.list();
      const record = records.find((r: Record<string, unknown>) => r.id === analysisId);
      if (!record) return Response.json({ error: "Record not found" }, { status: 404 });

      if (record.status === "done") {
        // parse JSON strings back to objects for the response
        return Response.json({ status: "done", record: parseRecord(record) });
      }
      if (record.status === "error") return Response.json({ status: "error", record });

      const opRes = await fetch(`https://videointelligence.googleapis.com/v1/${record.operation_name}`, {
        headers: { "Authorization": `Bearer ${accessToken}` },
      });
      const opData = await opRes.json();

      if (opData.error) {
        await base44.asServiceRole.entities.VideoAnalysis.update(analysisId, {
          status: "error",
          error_message: opData.error.message,
          processing_finished: new Date().toISOString(),
        });
        return Response.json({ status: "error", error: opData.error.message });
      }

      if (!opData.done) {
        const progress = opData.metadata?.annotationProgress?.[0]?.progressPercent || 0;
        return Response.json({ status: "processing", progress });
      }

      // ── PARSE RESULTS ──────────────────────────────────────────────────
      const ann = opData.response?.annotationResults?.[0] || {};

      const labels = (ann.segmentLabelAnnotations || []).map((l: Record<string, unknown>) => ({
        name: (l.entity as Record<string, unknown>)?.description,
        confidence: Math.round(((((l.segments as Record<string, unknown>[])?.[0]) as Record<string, unknown>)?.confidence as number || 0) * 100),
        category: ((l.categoryEntities as Record<string, unknown>[])?.[0] as Record<string, unknown>)?.description || null,
      })).sort((a: Record<string, unknown>, b: Record<string, unknown>) => (b.confidence as number) - (a.confidence as number));

      const shots = (ann.shotAnnotations || []).map((s: Record<string, unknown>, i: number) => ({
        index: i + 1,
        start: parseFloat(((s.startTimeOffset as string) || "0s").replace("s", "")),
        end: parseFloat(((s.endTimeOffset as string) || "0s").replace("s", "")),
      }));

      const objectsMap = new Map();
      for (const obj of (ann.objectAnnotations || [])) {
        const o = obj as Record<string, unknown>;
        const name = (o.entity as Record<string, unknown>)?.description;
        if (!name) continue;
        if (!objectsMap.has(name)) objectsMap.set(name, { name, confidence: Math.round((o.confidence as number || 0) * 100), count: 0 });
        objectsMap.get(name).count++;
      }
      const objects = Array.from(objectsMap.values()).sort((a, b) => b.confidence - a.confidence);

      const textItems = (ann.textAnnotations || []).map((t: Record<string, unknown>) => ({
        text: t.text,
        confidence: Math.round(((((t.segments as Record<string, unknown>[])?.[0]) as Record<string, unknown>)?.confidence as number || 0) * 100),
      }));

      const explicit = ann.explicitAnnotation ? {
        frames: (ann.explicitAnnotation.frames || []).length,
        maxLikelihood: (ann.explicitAnnotation.frames || []).reduce((max: string, f: Record<string, unknown>) => {
          const order = ["VERY_UNLIKELY", "UNLIKELY", "POSSIBLE", "LIKELY", "VERY_LIKELY"];
          return order.indexOf(f.pornographyLikelihood as string) > order.indexOf(max) ? f.pornographyLikelihood as string : max;
        }, "VERY_UNLIKELY"),
      } : null;

      const speech = (ann.speechTranscriptions || []).flatMap((st: Record<string, unknown>) => {
        const alt = ((st.alternatives as Record<string, unknown>[])?.[0]) as Record<string, unknown>;
        return alt ? [{ transcript: alt.transcript, confidence: Math.round((alt.confidence as number || 0) * 100) }] : [];
      });

      const duration = shots.length > 0 ? shots[shots.length - 1].end : 0;
      const topLabels = labels.slice(0, 5).map((l: Record<string, unknown>) => l.name).join(", ");
      const summary = `${shots.length} Szenen · Top: ${topLabels || "–"} · ${objects.length} Objekte · ${textItems.length} Texte · ${speech.length} Sprach-Segmente`;

      // Save all results as JSON strings
      await base44.asServiceRole.entities.VideoAnalysis.update(analysisId, {
        status: "done",
        result_labels: JSON.stringify(labels),
        result_shots: JSON.stringify(shots),
        result_objects: JSON.stringify(objects),
        result_text: JSON.stringify(textItems),
        result_explicit: explicit ? JSON.stringify(explicit) : null,
        result_speech: JSON.stringify(speech),
        summary,
        duration_seconds: duration,
        processing_finished: new Date().toISOString(),
      });

      return Response.json({
        status: "done",
        record: {
          id: analysisId, status: "done",
          result_labels: labels, result_shots: shots, result_objects: objects,
          result_text: textItems, result_explicit: explicit, result_speech: speech,
          summary, duration_seconds: duration,
        }
      });
    }

    return Response.json({ error: "Unknown action" }, { status: 400 });
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 500 });
  }
});

function parseRecord(r: Record<string, unknown>) {
  const parse = (v: unknown) => { try { return typeof v === "string" ? JSON.parse(v) : v; } catch { return v; } };
  return {
    ...r,
    result_labels: parse(r.result_labels),
    result_shots: parse(r.result_shots),
    result_objects: parse(r.result_objects),
    result_text: parse(r.result_text),
    result_explicit: parse(r.result_explicit),
    result_speech: parse(r.result_speech),
  };
}
