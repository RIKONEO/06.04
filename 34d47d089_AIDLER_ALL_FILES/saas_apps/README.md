# 5 AI SaaS Apps — Flensburg Edition

Każda apka to osobny projekt React + Vite + Tailwind, gotowy do odpalenia lokalnie.

---

## Jak uruchomić każdą apkę

```bash
cd ai_twin          # lub inna apka
npm install
npm run dev
```

Apka odpala się na localhost:3000 (każda na innym porcie, zmień w vite.config.js).

Opcjonalnie: wpisz swój OpenAI API Key w pole na stronie — wtedy AI działa naprawdę.
Bez klucza: apki działają z demo-odpowiedziami.

---

## 1. AI Twin — `ai_twin/`
**Idea:** Cyfrowy klon właściciela firmy. Klienci czatują z AI które odpowiada jak właściciel.
**Cena:** 49€/mc (Starter) · 99€/mc (Pro)
**Routes:** `/` Landing · `/setup` Konfiguracja Twina · `/chat/:id` Chat · `/dashboard` Panel

---

## 2. AI Staff Briefing — `ai_staff_briefing/`
**Idea:** Wpisujesz 3 zdania co ważne dziś → AI generuje profesjonalne briefing dla całego zespołu.
**Cena:** 29€/mc (Basic) · 79€/mc (Business)
**Routes:** `/` Landing · `/create` Generator · `/history` Historia briefingów

---

## 3. AI Price Hunter — `ai_price_hunter/`
**Idea:** Lista twoich cen → AI porównuje z rynkiem → raport "za drogi / za tani / ok".
**Cena:** 9€/analiza · 59€/mc (Monatlich)
**Routes:** `/` Landing · `/analyze` Wprowadź ceny · `/report` Raport cenowy

---

## 4. AI Complaint to Cash — `ai_complaint_cash/`
**Idea:** Wklej reklamację/negatywną opinię → AI generuje profesjonalną odpowiedź + strategię.
**Cena:** 4,90€/odpowiedź · 49€/mc (Business)
**Routes:** `/` Landing · `/solve` Rozwiąż reklamację

---

## 5. AI Exit Interview — `ai_exit_interview/`
**Idea:** Anonimowy kwestionariusz dla odchodzących pracowników → AI analizuje wzorce i wyciąga wnioski.
**Cena:** 39€/mc (Starter) · 99€/mc (HR Pro)
**Routes:** `/` Landing · `/survey` Kwestionariusz · `/insights` Dashboard z AI-analizą

---

## Stack
- React 18 + Vite
- Tailwind CSS
- Framer Motion (animacje)
- React Router v6
- OpenAI API (GPT-4o-mini)
- localStorage (dane lokalne, bez backendu)

## Deploy
Każdą apkę możesz wrzucić na:
- **Vercel:** `npm run build` → wrzuć folder `dist/`
- **Base44.app:** skopiuj pliki JSX do base44 builder
- **Netlify:** drag & drop folderu `dist/`
