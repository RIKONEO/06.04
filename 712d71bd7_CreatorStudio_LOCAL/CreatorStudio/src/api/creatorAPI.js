// Replaces base44 function calls — routes to local Express backend

export async function callAPI(action, payload = {}, retries = 1) {
  const attempt = async () => {
    const res = await fetch('/api/creator', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, ...payload }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: res.statusText }));
      throw new Error(err.error || `HTTP ${res.status}`);
    }
    return res.json();
  };

  let lastErr;
  for (let i = 0; i <= retries; i++) {
    try { return await attempt(); }
    catch (e) { lastErr = e; if (i < retries) await new Promise(r => setTimeout(r, 1000)); }
  }
  throw lastErr;
}

// localStorage-based persona/analysis storage (replaces base44 entities)
const KEYS = { analyses: 'cs_analyses', personas: 'cs_personas', sessions: 'cs_sessions' };

function getStore(key) {
  try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
}
function saveStore(key, data) { localStorage.setItem(key, JSON.stringify(data)); }
function genId() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }

function makeEntity(storageKey) {
  return {
    list: () => Promise.resolve(getStore(storageKey).sort((a,b) => new Date(b.created_date)-new Date(a.created_date))),
    create: (data) => {
      const all = getStore(storageKey);
      const r = { ...data, id: genId(), created_date: new Date().toISOString(), updated_date: new Date().toISOString() };
      all.unshift(r); saveStore(storageKey, all); return Promise.resolve(r);
    },
    update: (id, data) => {
      const all = getStore(storageKey);
      const i = all.findIndex(r => r.id === id);
      if (i === -1) return Promise.reject(new Error('Not found'));
      all[i] = { ...all[i], ...data, updated_date: new Date().toISOString() };
      saveStore(storageKey, all); return Promise.resolve(all[i]);
    },
    delete: (id) => { saveStore(storageKey, getStore(storageKey).filter(r => r.id !== id)); return Promise.resolve(); },
    filter: (query) => {
      const all = getStore(storageKey);
      const filtered = all.filter(r => Object.entries(query).every(([k,v]) => r[k] === v));
      return Promise.resolve(filtered);
    }
  };
}

export const ContentAnalysis = makeEntity(KEYS.analyses);
export const PersonaLibrary  = makeEntity(KEYS.personas);
export const RecordingSession = makeEntity(KEYS.sessions);
