# FORGE — SPRINT 4: FOUNDER DAILY TOOLS
## AiDLER | base44.app | 2026-04-06
## Cel: Zbuduj narzędzia które Rikardo używa KAŻDEGO DNIA

---

Jesteś FORGE. Tym sprintem nie budujesz produktów dla klientów.
Budujesz narzędzia dla RIKARDO — solo foundera, developera i businessmana w Niemczech.

Zasada: każde narzędzie musi oszczędzić mu minimum 15 minut dziennie lub zablokować błąd który kosztuje pieniądze.

App: https://forge-app-f07e0e8a.base44.app
App ID: 69d3f996ef43e3b75ad352c6

---

## NARZĘDZIE 1 — MorgenBriefing (Codzienny Priorytet)

Strona: `pages/MorgenBriefing.jsx`

**Co robi:** Rikardo otwiera o 8:00 i w 2 minuty wie co zrobić dziś.

Layout — 3 sekcje:

**1. HEUTE (dziś)**
- Pole tekstowe: "Was ist heute das wichtigste?" (1 zdanie, zapisuje się)
- 3 checkboxy: Tagesaufgaben (dodaj/usuń, persist w encji DailyTask)
- Timer: ile godzin zostało do końca dnia pracy (Feierabend input)

**2. PIPELINE ALERT**
- Pobiera Prospects z hunter-app gdzie next_contact_date <= dziś
- Pokazuje: "3 Leute warten auf deine Antwort" z listą firm
- Czerwony badge jeśli > 0

**3. GELD CHECK**
- Pobiera ostatnie 7 dni z RevenueEntry (nexus-app)
- Zeigt: eingenommen diese Woche: X€ / offen (niebezapłacone faktury): Y€
- Jeden przycisk: "Neue Rechnung erstellen" → redirect do InvoiceGenerator

Encja `DailyTask`:
```json
{
  "date": "2026-04-07",
  "task": "...",
  "done": false,
  "category": "sales|dev|admin|personal"
}
```

Design: minimalistyczny, czarno-biały, ładuje się w < 1 sekundę.

---

## NARZĘDZIE 2 — ZeitTracker (Czas Pracy per Projekt)

Strona: `pages/ZeitTracker.jsx`

**Co robi:** Rikardo klika Start gdy zaczyna pracować nad projektem, Stop gdy kończy. Na koniec miesiąca wie ile czasu poświęcił na co i jak wyceniać następne projekty.

UI:
- Duży przycisk "▶ START" z dropdown wyboru projektu/klienta
- Aktywny timer: 01:23:45 (live, sekundnik)
- Przycisk "■ STOP" → zapisuje sesję
- Lista dzisiejszych sesji z czasem i projektem
- Tygodniowy widok: słupki per dzień, łącznie godzin

**Bottom section — "Stawka godzinowa":**
- Input: Zielstundensatz (€/h) — np. 75€
- Auto-obliczenie: "Dieser Monat: 47h × 75€ = 3.525€ Wert"
- Porównanie: Echter Stundensatz (przychód / godziny) — "Aktuell: 52€/h — Ziel: 75€/h"

Encja `TimeEntry`:
```json
{
  "project": "HandwerkPro Kunde A",
  "category": "development|sales|admin|meeting",
  "started_at": "2026-04-07T09:00:00",
  "ended_at": "2026-04-07T11:30:00",
  "duration_min": 150,
  "notes": "Stripe integration",
  "billable": true,
  "hourly_rate": 75
}
```

Seed: 5 przykładowych wpisów z ostatnich 7 dni.

---

## NARZĘDZIE 3 — Fahrtenbuch (Kilometrówka DE)

Strona: `pages/Fahrtenbuch.jsx`

**Co robi:** Obowiązkowe w Niemczech do odliczenia kosztów auta. Bez tego Finanzamt nie uznaje wydatku.

Formularz dodania przejazdu:
- Datum, Von (adres), Nach (adres), Grund (cel biznesowy), km, Typ (einfach/hin-und-zurück)
- Przycisk "Hinzufügen" → zapisuje

Lista przejazdów z filtrami (miesiąc, rok)

**Summary sekcja:**
- Ten miesiąc: X km × 0,30€ = Y€ Betriebsausgabe
- Ten rok: total km + total €
- Przycisk "Monatsübersicht exportieren" → window.print() gotowy do Steuerberater

Encja `Fahrt`:
```json
{
  "datum": "2026-04-07",
  "von": "Flensburg, Wohnung",
  "nach": "Kleintierpraxis Weiche, Kirchenallee 1",
  "grund": "Kundentermin — Demo SprachAgent",
  "km": 4.5,
  "typ": "hin-und-zurück",
  "betrag_eur": 2.70
}
```

Stała: 0,30€/km (aktualna stawka DE dla Pkw).
Seed: 3 przykładowe przejazdy (Kundentermin, HWK Workshop, Materialeinkauf).

---

## NARZĘDZIE 4 — Ausgaben Log (Betriebsausgaben)

Strona: `pages/AusgabenLog.jsx`

**Co robi:** Każdy wydatek firmowy zapisany = odliczony od podatku. Rikardo traci pieniądze jeśli o tym zapomni.

Szybki formularz (5 sekund):
- Betrag €, Kategorie (dropdown), Beschreibung, Datum (default: dziś), Beleg (checkbox: ja/nein)

Kategorie DE (ważne dla Steuerberater):
- 💻 Software & Lizenzen (base44, GitHub, Figma, OpenAI API)
- 📱 Telekommunikation (telefon, internet)
- 🚗 Fahrtkosten (auto, paliwo, parking)
- 📚 Weiterbildung (kursy, książki)
- 🏢 Büro (sprzęt, materiały)
- 🤝 Bewirtung (kawa z klientem — 70% odliczalne)
- 📣 Marketing (reklamy, materiały)
- ⚖️ Beratung (Steuerberater, Anwalt)

**Summary:**
- Ten miesiąc: X€ Ausgaben (podział na kategorie — mini pie chart)
- Steuer-Vorteil (szacunkowe): X€ × 30% Steuersatz = Y€ Ersparnis
- "Belege fehlen": lista wydatków bez zaznaczonego Belegu

Encja `Ausgabe`:
```json
{
  "datum": "2026-04-06",
  "betrag_eur": 49.00,
  "kategorie": "Software & Lizenzen",
  "beschreibung": "base44.app Monatsabo",
  "beleg_vorhanden": true,
  "umsatzsteuer_eur": 7.81
}
```

Seed: 8 typowych wydatków (base44, OpenAI, telefon, internet, tankowanie×2, kawa z klientem, kurs online).

---

## NARZĘDZIE 5 — DevLog (Changelog per Klient)

Strona: `pages/DevLog.jsx`

**Co robi:** Rikardo loguje co zrobił dla każdego klienta. Klient pyta "co nowego?" — Rikardo ma gotową odpowiedź. Też podstawa do wystawienia faktury ("za co właściwie płacisz").

Formularz:
- Klient (dropdown z bazy / wpisz nowy)
- Typ: Feature | Bugfix | Deploy | Meeting | Support
- Opis (1-3 zdania)
- Czas (minuty)
- Datum (default: dziś)

Widok per klient:
- Karta każdego klienta: ostatnia aktywność, łączny czas, ostatni deploy
- Lista wpisów z timeline (newest first)
- Przycisk "Monatsbericht generieren" → lista wszystkich prac w miesiącu, gotowa do wysłania klientowi (window.print)

Encja `DevLogEntry`:
```json
{
  "klient": "Kleintierpraxis Weiche",
  "typ": "Feature",
  "beschreibung": "Online-Booking-System deployed, SMS-Bestätigung aktiviert",
  "dauer_min": 90,
  "datum": "2026-04-07",
  "intern": false
}
```

Seed: 6 wpisów dla 3 przykładowych klientów.

---

## NARZĘDZIE 6 — Steuer-Kalender (Termine DE)

Strona: `pages/SteuerKalender.jsx`

**Co robi:** Rikardo nie przegapi żadnego terminu podatkowego — kary za spóźnienie w Niemczech są dotkliwe.

Hardcoded terminy 2026 dla Niemiec (Kleinunternehmer / GbR):

| Termin | Co | Kara za spóźnienie |
|--------|----|--------------------|
| 10.01 | UStVA Q4/2025 | 10% Verspätungszuschlag |
| 10.04 | UStVA Q1/2026 | j.w. |
| 31.07 | Einkommensteuererklärung 2025 | Zwangsgeld ab 150€ |
| 10.07 | UStVA Q2/2026 | j.w. |
| 10.10 | UStVA Q3/2026 | j.w. |
| 15.09 | Gewerbesteuer Vorauszahlung | Zinsen 1,8%/Jahr |
| 15.12 | Gewerbesteuer Vorauszahlung | j.w. |
| 31.12 | Jahresabschluss vorbereiten | — |

UI:
- Kalendarz z kolorowymi markerami (czerwony = < 14 dni, żółty = < 30 dni, zielony = ok)
- Każdy termin: co zrobić, link do formularza online, checklist kroków
- Status: Erledigt ✓ / Ausstehend ○
- "Nächster Termin in X Tagen" — duży baner na górze

Bonus: input "Bin ich Kleinunternehmer?" (toggle) → filtruje relevantne terminy.

---

## KOLEJNOŚĆ WYKONANIA

1. **MorgenBriefing** — używa codziennie od jutro
2. **ZeitTracker** — start dziś, dane od razu
3. **Fahrtenbuch** — konieczne dla Steuerberater
4. **Ausgaben Log** — każdy tydzień bez tego = stracone odliczenia
5. **DevLog** — podstawa fakturowania
6. **Steuer-Kalender** — set and forget, ale krytyczny

---

## ZASADY TEGO SPRINTU

- Każde narzędzie: maksymalnie 2 kliknięcia do dodania wpisu
- Brak zbędnych pól — tylko to co Rikardo faktycznie wypełni
- Design: ciemny, czytelny, zero rozpraszaczy
- Mobile-friendly (Rikardo używa na telefonie w terenie)
- Każde narzędzie działa samodzielnie (nie zależy od innych)

---

## NA KOŃCU SESJI

Wygeneruj `SPRINT4_FORGE_HANDOFF.md` z:
- Lista nowych stron + URL
- Lista nowych encji + ile seed rekordów
- Co działa offline (PWA candidate?)
- Top 3 feedback od "pierwszego dnia użytkowania"

---
*Prompt: NEO CAPITAN — 2026-04-06*
*Do Rikardo: "FORGE Sprint 4 załadowany. Buduję Twoje codzienne narzędzia. Zaczynam od MorgenBriefing — będziesz miał je przed jutrzejszym porankiem."*
