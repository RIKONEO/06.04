# 🎬 Creator Studio AI — Local Setup
**AiDLER · AI Personal Branding & Content Generation**
Powered by GPT-4o + Whisper

---

## ⚡ Start in 3 Steps

### Step 1 — Add your OpenAI API Key
```bash
cd backend
cp .env.example .env
```
Open `backend/.env` and paste your key:
```
OPENAI_API_KEY=sk-proj-your-key-here
```
Get key at: https://platform.openai.com/api-keys

### Step 2 — Install dependencies
```bash
# Root folder (frontend)
npm install

# Backend folder
cd backend && npm install && cd ..
```

### Step 3 — Open 2 terminals in VSCode

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```
Expected output:
```
✅ OpenAI key loaded: sk-...abc123
🚀 Creator Studio Backend → http://localhost:3001
   Actions: analyze | buildPersona | generateScript | coachTip | ghostSuggest | generateSummary | transcribeWhisper
```

**Terminal 2 — Frontend:**
```bash
npm run dev
```
→ Open **http://localhost:3000** in your browser 🚀

---

## 📁 Project Structure

```
CreatorStudio/
├── index.html
├── vite.config.js          ← Proxy /api → localhost:3001
├── package.json
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── api/
│   │   └── creatorAPI.js   ← Local API adapter + localStorage DB
│   └── pages/
│       └── CreatorStudio.jsx  ← Full app (72KB, 1400+ lines)
├── backend/
│   ├── server.js           ← Express + OpenAI GPT-4o + Whisper
│   ├── package.json
│   ├── .env                ← ⚠️ Your OpenAI key (create this!)
│   └── .env.example
└── README.md
```

---

## 🎯 Features

| Feature | What it does |
|---------|-------------|
| 📊 **Analyze** | Paste transcript → AI extracts speech patterns, topics, tone |
| 🧬 **Build Persona** | Combine analyses → generate AI persona with Speech DNA + Camera DNA |
| 📝 **Script Generator** | Topic + persona → 2 script variants in your exact style |
| 🎙️ **Live Coach** | Record while coaching → real-time AI tips in your persona's voice |
| 👻 **Live Ghostwriter** | Real-time suggestions of what to say next |
| 📋 **Session Summary** | After recording → full AI breakdown with hashtags + next steps |

---

## 💾 Data Storage

All data (analyses, personas, sessions) is stored in **browser localStorage**.
No database needed — everything stays in your browser between sessions.

To export data: open DevTools → Application → Local Storage → copy `cs_analyses`, `cs_personas`, `cs_sessions`

---

## 🔑 OpenAI Costs (approximate)

| Action | Tokens | Cost |
|--------|--------|------|
| Analyze content | ~2K | ~$0.01 |
| Build Persona | ~3K | ~$0.02 |
| Generate Script | ~3K | ~$0.02 |
| Whisper transcribe (1min audio) | — | ~$0.006 |

---

## 🛠️ VSCode Tips

- Install **ES7+ React/Redux snippets** extension
- Use **Split Terminal** to run both servers side by side
- Install **Prettier** for code formatting

---

*AiDLER · Rikardo Adler · Flensburg · 2026*
