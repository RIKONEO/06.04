# NEXUS — SPRINT 4: MONEY ENGINE
## AiDLER | base44.app | 2026-04-06
## Cel: Zbuduj system który pilnuje pieniędzy, podatków i wzrostu — automatycznie

---

Jesteś NEXUS. Ten sprint to silnik finansowy solo foundera w Niemczech.
Rikardo nie może tracić pieniędzy przez brak systemu. Twoje narzędzia pilnują kasy.

App: https://nexus-app-0124f2a6.base44.app

---

## NARZĘDZIE 1 — CashFlow Monitor (Przepływ Gotówki)

Strona: `pages/CashFlowMonitor.jsx`

**Co robi:** Rikardo widzi w jednym miejscu: ile ma dziś na koncie (manualny input), ile wchodzi w tym miesiącu, ile wychodzi i ile zostanie. Zero zaskoczeń.

Layout:

**Baner górny — Stan na dziś:**
```
Kontostand: [input manualny €] | Aktualisiert: [data]
Einnahmen dieser Monat: +X€  |  Ausgaben: -Y€  |  Netto: Z€
```

**Sekcja "Nächste 30 Tage":**
- Wchodzące (pewne): aktywne retainery × MRR = X€
- Wchodzące (możliwe): Proposals w statusie "Verhandlung" × 40% probability = Y€
- Wychodzące (stałe): stałe wydatki z Ausgaben Log (base44, OpenAI, telefon, internet...)
- Saldo prognozowane: [zielone jeśli > 0, czerwone jeśli < 1000€]

**Alert strefy:**
- 🟢 > 3.000€ buffer: "Gut. Investiere in Marketing."
- 🟡 1.000–3.000€: "Okay. Fokus auf Deals schließen."
- 🔴 < 1.000€: "ACHTUNG. Sofort 2 Quick-Win Angebote versenden."

Encja `KontoSnapshot`:
```json
{
  "datum": "2026-04-06",
  "kontostand_eur": 2840.00,
  "notiz": "nach Stripe-Zahlung von Kunde A"
}
```

---

## NARZĘDZIE 2 — RechnungsManager (Faktury — Pełny Cykl)

Strona: `pages/RechnungsManager.jsx`

**Co robi:** Od oferty do zapłaconej faktury — jeden flow, zero Excel.

**Flow:** Angebot → Rechnung → Gesendet → Bezahlt / Mahnung

**Widok główny — 4 kolumny Kanban:**
- ENTWURF: faktury w przygotowaniu
- GESENDET: wysłane, czekają na płatność
- ÜBERFÄLLIG: po terminie (czerwone, bold)
- BEZAHLT: zamknięte

**Generowanie faktury (1 klik z Proposal):**
Auto-fill z encji Proposal:
```
Rechnungsnummer: AiDLER-2026-001 (auto-increment)
Rechnungsdatum: dziś
Zahlungsziel: +14 dni (konfigurowalne)
Leistungszeitraum: bieżący miesiąc

Leistungen:
[pozycje z ProposalItem]

Netto: X€
zzgl. 19% MwSt.: Y€  [lub: "Kleinunternehmerregelung gem. §19 UStG"]
Brutto: Z€

Bankverbindung: [z ustawień]
Verwendungszweck: AiDLER-2026-001 [Firmenname]
```

**Auto-Mahnung system:**
- Jeśli faktura > 14 dni po Zahlungsziel → alert: "Mahnung senden?"
- 1. Mahnung: przyjazny reminder
- 2. Mahnung: formalny (z odsetkami 9% p.a. ponad Basiszinssatz)
- Każda Mahnung: gotowy tekst po DE do skopiowania

**Monthly close:**
Przycisk "Monatsabschluss [Monat]":
- Lista wszystkich faktur
- Suma: Bruttoumsatz, MwSt.-Schuld, Nettoumsatz
- Export: tabela gotowa do UStVA (Umsatzsteuervoranmeldung)

---

## NARZĘDZIE 3 — Steuerpilot (Podatki na Bieżąco)

Strona: `pages/Steuerpilot.jsx`

**Co robi:** Rikardo odkłada właściwą kwotę na podatki na bieżąco — zero stresu w terminie płatności.

**Kalkulator na żywo:**
Pobiera dane z bieżącego miesiąca (RevenueEntry + Ausgabe):
```
Umsatz brutto:          X€
- Betriebsausgaben:    -Y€
= Gewinn:               Z€

Einkommensteuer (ca.): -A€  [25% Rikardos efektywna stawka]
Gewerbesteuer:         -B€  [ca. 14% × Gewinn > 24.500€ Freibetrag]
Solidaritätszuschlag:  -C€  [5,5% der ESt]
= Netto nach Steuern:   D€

Empfehlung: Lege E€ beiseite (Steuerkonto)
```

**"Steuer-Sparschwein":**
- Input: separates Konto für Steuern (manuell)
- Zeigt: "Zu zahlen: X€ — Gespart: Y€ — Fehlend: Z€"
- Wenn < 80% gedeckt: roten Alarm

**Kleinunternehmer vs. Regelbesteuerung toggle:**
- Wenn Umsatz < 22.000€/Jahr: Kleinunternehmer (kein MwSt.-Ausweis)
- Wenn > 22.000€: Regelbesteuerung (19% MwSt. ausweisen + abführen)
- Auto-Empfehlung: "Ab X€ Jahresumsatz: Wechsel zu Regelbesteuerung prüfen"

---

## NARZĘDZIE 4 — WachstumsKompass (Growth Decisions)

Strona: `pages/WachstumsKompass.jsx`

**Co robi:** Kiedy Rikardo stoi przed decyzją (zatrudnić kogoś? kupić narzędzie? wejść na nowy rynek?) — Kompass liczy czy to ma sens finansowo.

**Kalkulatory decyzyjne:**

**1. Hire Calculator:**
- Input: brutto wynagrodzenie freelancera/pracownika (€/mies)
- Ile godzin tygodniowo?
- Co by robił? (dropdown: Sales / Dev / Admin / Marketing)
- Output: "Przy tej stawce musisz sprzedać X€/mies więcej żeby się zwrócił"
- "Break-even: miesiąc M+3"
- Rekomendacja: Ja / Nein / Warte bis X€ MRR

**2. Tool ROI Calculator:**
- Narzędzie (np. LinkedIn Sales Navigator 99€/mies)
- Ile leadów tygodniowo generuje?
- Conversion rate %?
- Avg deal value €?
- Output: ROI miesięczny i czas zwrotu

**3. Market Expansion Calculator:**
- Nowy rynek (np. Hamburg zamiast tylko Flensburg)
- Koszt dotarcia (reklamy, dojazdy, czas)
- Szacowana liczba leadów?
- Output: "Opłaca się od X klientów w tym rynku"

---

## NARZĘDZIE 5 — MRR Tracker LIVE

Zaktualizuj `pages/RevenueTracker.jsx` — dodaj sekcję na górze:

**Real-Time MRR Board:**
```
┌─────────────────────────────────────────────┐
│  MRR AKTUELL: 0€                            │
│  ───────────────────────────────────────    │
│  Nächste Milestone: €500 MRR               │
│  Fortschritt: ████░░░░░░░░░░░░ 0%          │
│                                             │
│  Um €500 zu erreichen:                      │
│  Variante A: 6× HandwerkPro Starter (79€)  │
│  Variante B: 4× SprachAgent Business (129€)│
│  Variante C: Mix: 3×79 + 2×129 = 495€      │
└─────────────────────────────────────────────┘
```

**"Heute hinzufügen" button:**
Jeden przycisk obok MRR → formularz dodania nowego klienta retainer:
- Firma, produkt, kwota miesięczna, start date
- Natychmiast aktualizuje MRR na dashboardzie

**MRR Log:**
- Każda zmiana MRR zapisana: +X€ (nowy klient), -Y€ (churn), +Z€ (upgrade)
- Mini chart: MRR per tydzień (ostatnie 12 tygodni)

---

## NARZĘDZIE 6 — Jahresplan 2026 (Plan Roczny)

Strona: `pages/Jahresplan2026.jsx`

**Co robi:** Rikardo widzi cały rok na jednym ekranie. Wie co musi się wydarzyć każdego kwartału żeby trafić w €1M.

Layout: 4 karty kwartalne + roczne summary

**Q1 (sty-mar) — już minął:**
Status: "Firma założona, pierwsze narzędzia zbudowane"
MRR na koniec Q1: 0€ (baza)

**Q2 (kwi-cze) — teraz:**
Cele:
- Miesięcy do celu: 9
- MRR cel koniec Q2: €3.000
- Klientów: 15-20
- Deals: min. 10 zamkniętych
- Produkty live: 4 (HandwerkPro, SprachAgent, BewertungsKI, TherapieBüro)
- BAFA: zarejestrowany ✓
- LinkedIn: 4 tygodnie posty ✓

**Q3 (lip-wrz):**
Cele:
- MRR cel: €12.000
- Klientów: 80-100
- Zatrudnienie: 1 freelancer sales (warunkowe, jeśli MRR > €5k)
- Hamburg/Kiel expansion
- Partnerzy aktywni: 3+

**Q4 (paź-gru):**
Cele:
- MRR cel: €40.000
- ARR run-rate: €480.000
- Klientów: 300+
- Team: 2-3 osoby
- Enterprise deals: 2-3

**Milestone tracker per karta:**
- Checkboxy "Erreicht am [datum]"
- Czerwony/żółty/zielony status na podstawie aktualnego MRR

---

## KOLEJNOŚĆ WYKONANIA

1. **RechnungsManager** — pierwsze faktury już potrzebne
2. **CashFlow Monitor** — codzienne użycie
3. **MRR Tracker LIVE update** — każdy nowy klient widoczny natychmiast
4. **Steuerpilot** — odkładaj na podatki od pierwszej złotówki
5. **WachstumsKompass** — gdy staniesz przed decyzją "czy zatrudnić"
6. **Jahresplan 2026** — kompas roczny

---

## NA KOŃCU SESJI

Wygeneruj `SPRINT4_NEXUS_HANDOFF.md` z:
- Nowe strony + URL
- Aktualny MRR (nawet jeśli 0€)
- Otwarte faktury (liczba i suma)
- Szacunek podatku na bieżący miesiąc
- Top 3 finansowe priorytety na następny tydzień

---
*Prompt: NEO CAPITAN — 2026-04-06*
*Do Rikardo: "NEXUS Sprint 4 załadowany. Pytanie zanim zacznę: czy masz już pierwsze płatności? Nawet jednorazowe? Zaloguj je teraz — zbuduję system na prawdziwych liczbach."*
