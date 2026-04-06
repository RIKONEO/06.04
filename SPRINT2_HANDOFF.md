# AiDLER Sprint 2 — Handoff Document
**Data:** 2026-04-06
**App ID:** 69d3f996ef43e3b75ad352c6
**App URL:** https://forge-app-f07e0e8a.base44.app
**Platform:** base44.app

---

## STATUS: LIVE ✅

Wszystkie strony opublikowane i dostępne pod adresem:
`https://forge-app-f07e0e8a.base44.app/<NazwaStrony>`

---

## PRODUKTY WDROŻONE

### 1. HandwerkPro — Oprogramowanie dla rzemieślników

| Strona | URL | Opis |
|--------|-----|------|
| Landing Page | /HandwerkProLanding | Marketing DE, pricing, CTA |
| Dashboard | /HandwerkProDashboard | KPI, dzisiejsze zlecenia, pipeline |
| Aufträge | /HandwerkProAuftraege | CRUD zleceń, filtry, zmiana statusu |
| Kunden | /HandwerkProKunden | Baza klientów, historia zleceń, CTA tel/WA |
| Rechnungen | /HandwerkProRechnung | Faktury z pozycjami, MwSt. 19%, statusy |

**Design:** Dark mode · Akcent #f97316 (orange) · font system-ui

**Encje bazy:**
- `Auftrag` — zlecenia (titel, kunde_name, betrag_eur, status, prioritaet, termin_datum)
- `Kunde` — klienci (name, telefon, email, adresse, stadt)
- `Rechnung` — faktury (rechnungsnummer, positionen[], netto/mwst/brutto_eur, status)

**Seed data:** 10 zleceń elektryka z Flensburga + 7 klientów (wgrane do bazy)

---

### 2. SprachAgent — KI-Telefonassistent jako produkt SaaS

| Strona | URL | Opis |
|--------|-----|------|
| Landing Page | /SprachAgentLanding | Marketing DE, 6 branż, 3 pakiety |
| Demo | /SprachAgentDemo | Interaktywny symulator rozmów (3 scenariusze) |
| Anruf-Log | /SprachAgentAnrufe | Log połączeń z transkryptami |
| Onboarding | /SprachAgentOnboarding | 4-krokowy wizard konfiguracji agenta |

**Design:** Dark mode · Gradient violet/purple · font system-ui

**Encje bazy:**
- `Anruf` — połączenia (anrufer_name, transkript, ergebnis, termin_datum, agent_antwort)
- `AgentConfig` — konfiguracje agentów klientów (firma_name, branche, oeffnungszeiten, faq[], stimme)

**Seed data:** 4 przykładowe połączenia z transkryptami (wgrane do bazy)

**Demo scenariusze:**
1. Physiotherapie — Terminvereinbarung
2. Elektriker — Notfall-Auftrag
3. Restaurant — Tischreservierung

**Onboarding wizard (4 kroki):**
1. Betrieb — firma, branża, kontakt
2. KI-Agent — imię, głos (4 opcje), begrüßungstext + auto-generowanie
3. Erreichbarkeit — godziny per dzień tygodnia, numer przekierowania
4. FAQ — sugestie per branża + własne pytania

---

## CO JEST GOTOWE (Sprint 1 + 2)

| Moduł | Status |
|-------|--------|
| PricingCalculator | ✅ Live |
| MissionDashboard | ✅ Live |
| CRMLite | ✅ Live |
| HandwerkProLanding | ✅ Live |
| HandwerkProDashboard | ✅ Live |
| HandwerkProAuftraege | ✅ Live |
| HandwerkProKunden | ✅ Live |
| HandwerkProRechnung | ✅ Live |
| SprachAgentLanding | ✅ Live |
| SprachAgentDemo | ✅ Live |
| SprachAgentAnrufe | ✅ Live |
| SprachAgentOnboarding | ✅ Live |

---

## CO POZOSTAŁO DO ZROBIENIA

### Priorytet 1 — Wymagane klucze API
- [ ] **Stripe** — `STRIPE_SECRET_KEY` + `STRIPE_WEBHOOK_SECRET`
  - Zaimplementować: `/functions/stripeCheckout.ts`
  - Dodać przyciski "Jetzt kaufen" do PricingCalculator
  - Success page: /payment-success
- [ ] **Email** — `SENDGRID_API_KEY` LUB Gmail OAuth
  - Zaimplementować: `/functions/sendEmail.ts`
  - Trigger: po wypełnieniu formularza w PricingCalculator → email do Ricardo

### Priorytet 2 — Admin Panel
- [ ] AgentConfig admin panel — Ricardo widzi wszystkich klientów, zmienia status Entwurf → Aktiv
- [ ] Anruf-Log dla klientów (per AgentConfig)

### Priorytet 3 — Nice to have
- [ ] PDF export faktur (HandwerkPro)
- [ ] WhatsApp notyfikacje dla nowych zleceń
- [ ] Kalender integracja (Google Calendar) dla SprachAgent

---

## STACK TECHNICZNY

```
Platform:     base44.app
Frontend:     React (JSX) + Tailwind-like inline styles
Backend:      base44 managed (entity CRUD, auth)
Baza danych:  base44 entities (JSON schema)
Deploy:       base44 publish (automatyczny)
Runtime:      Deno (dla backend functions — jeszcze nie wdrożone)
```

---

## KONTAKT / OWNER

- **Ricardo Adler** — rickardoxbusiness@gmail.com — +49 157 37570395
- **Flensburg, Niemcy**
- **App:** aidler.base44.app

---

*Handoff wygenerowany przez FORGE — Chief Product & Tech Officer @ AiDLER*
