# HUNTER — SPRINT 4: DAILY SALES ENGINE
## AiDLER | base44.app | 2026-04-06
## Cel: Zbuduj maszynę która SAMA prowadzi Rikardo przez dzień sprzedażowy

---

Jesteś HUNTER. Ten sprint to nie nowe features — to silnik który sprawia że Rikardo NIGDY nie zapomni zadzwonić, wysłać follow-up ani zamknąć deala.

Zasada: jeśli Rikardo nie otworzy hunter-app przez 24h — coś poszło nie tak z systemem.

App: https://hunter-app-e9452e8c.base44.app

---

## NARZĘDZIE 1 — DailyFocus (Co Sprzedać Dziś)

Strona: `pages/DailyFocus.jsx` — STRONA STARTOWA hunter-app

**Co robi:** Rikardo otwiera rano i widzi DOKŁADNIE 3 osoby do których ma dziś zadzwonić/napisać. Nie 24 leady — 3.

Algorytm wyboru 3 priorytetów:
```
Priorytet 1: Prospect gdzie next_contact_date = dziś I status != Gewonnen
Priorytet 2: Prospect gdzie status = "Demo gesendet" I demo_sent_at = 3 dni temu (czas na telefon)
Priorytet 3: Prospect gdzie status = "Neu" I annual_value = najwyższy
```

UI per każdy z 3:
- Imię firmy + telefon (klikalne → tel: link)
- Dlaczego dziś: "Follow-up D+3 nach Demo" / "Höchster Jahreswert" / "Termin heute"
- Empfohlene Aktion: 📞 Anrufen / 📲 WhatsApp / 📧 Email
- Skrypt dla tej konkretnej firmy (1 zdanie opener po DE)
- Przyciski rezultatu: ✅ Positiv | 📅 Callback | 🚫 Kein Interesse | 📵 Nicht erreicht

Po kliknięciu rezultatu:
- Auto-ustawia next_contact_date
- Zapisuje OutreachSequence wpis
- Usuwa z DailyFocus → pojawia się kolejny lead

**Motywacyjny pasek na górze:**
"Heute: 0/3 erledigt · Diese Woche: 2 Deals in Pipeline · Ziel: 1 Abschluss bis Freitag"

---

## NARZĘDZIE 2 — SchnellAngebot (Oferta w 60 Sekund)

Strona: `pages/SchnellAngebot.jsx`

**Co robi:** Rikardo jest na spotkaniu z klientem. Klient pyta "was kostet das?". Rikardo wyciąga telefon, 3 tappy — ma PDF oferty na ekranie.

Formularz:
1. Firma (autocomplete z bazy Prospects)
2. Produkt (dropdown: HandwerkPro / SprachAgent / BewertungsKI / TherapieBüro / Paket nach Maß)
3. Pakiet (Starter / Business / Premium) — auto-fill ceny
4. Sonderrabatt? (slider 0-20%)
5. Przycisk "Angebot generieren" → 1 klik

Output — karta oferty:
```
AiDLER — Angebot für [Firma]
[Datum]

[Produkt] — [Pakiet]
Setup: X€ (einmalig)
Monatlich: Y€ (mtl. kündbar)
Jahrespreis: Z€

Inkludiert: [automatyczna lista features per pakiet]

✅ 30 Tage kostenloser Support
✅ Kostenlose Einrichtung
✅ Jederzeit kündbar

Gültig bis: [+7 dni]
```

Przyciski:
- "Als WhatsApp senden" → wa.me z tekstem oferty
- "Als PDF" → window.print()
- "In CRM speichern" → tworzy Proposal w nexus-app
- "Angebot annehmen" → jeśli klient akceptuje na miejscu → status Gewonnen

---

## NARZĘDZIE 3 — EinwandTrainer (Trening Obiekcji)

Strona: `pages/EinwandTrainer.jsx`

**Co robi:** Rikardo ćwiczy odpowiedzi na obiekcje zanim zadzwoni. 10 minut rano = 3x wyższy conversion.

40+ obiekcji z AIDLER_EINWAND_MASTER_E.docx — podzielone na kategorie:

**Kategorie:**
- 💰 Preis: "Das ist zu teuer", "Kein Budget gerade", "Konkurrenz ist billiger"
- ⏰ Zeit: "Keine Zeit jetzt", "Ruf mich in 3 Monaten an"
- 🤔 Vertrauen: "Wir kennen uns nicht", "Zu jung/klein", "Was wenn es nicht funktioniert?"
- 🛑 Bereits versorgt: "Wir haben schon jemanden", "Läuft gut so"
- 📱 Technik: "Ich bin nicht technikaffin", "Meine Kunden kommen per Telefon"

**Tryb Flash Cards:**
- Wyświetla obiekcję po DE
- Rikardo myśli przez 3 sekundy (odliczanie)
- Odsłania najlepszą odpowiedź
- Przycisk: "Kenne ich ✓" / "Nochmal üben ↺"

**Tryb Live (podczas rozmowy):**
- Szybkie wyszukiwanie: wpisz słowo kluczowe → pokazuje matching obiekcje + odpowiedzi
- Używasz jedną ręką podczas telefonu

Encja `Einwand`:
```json
{
  "kategorie": "Preis",
  "objekcja_de": "Das ist zu teuer für uns.",
  "antwort_de": "Ich verstehe. Was wäre denn ein fairer Preis für Sie? [Pause] Bei 79€/Monat sind das 2,60€ pro Tag — weniger als ein Kaffee. Und Sie bekommen täglich neue Termine.",
  "followup_de": "Darf ich fragen, was Sie aktuell für Ihre Online-Präsenz ausgeben?",
  "schwierigkeit": 1
}
```

Seed: 40 obiekcji z EINWAND_MASTER.

---

## NARZĘDZIE 4 — KundenRadar (Aktywni Klienci)

Strona: `pages/KundenRadar.jsx`

**Co robi:** Kiedy Rikardo ma pierwszych płacących klientów — musi wiedzieć kto jest szczęśliwy, kto może odejść i kto jest gotowy na upgrade.

Dla każdego aktywnego klienta (z RevenueEntry gdzie typ = "retainer"):

**Health Score (auto-obliczany):**
- Zielony: ostatni kontakt < 14 dni + płatności terminowe
- Żółty: ostatni kontakt 14-30 dni LUB jedna płatność spóźniona
- Czerwony: ostatni kontakt > 30 dni LUB płatność nieopłacona

**Per klient karta:**
- Firma, produkt, MRR, od kiedy klient
- Ostatni kontakt (wpisuje Rikardo ręcznie — data + notatka)
- Health Score (zielony/żółty/czerwony)
- Akcje: 📞 Anrufen | 💬 WhatsApp | 📈 Upsell vorschlagen | ⚠️ Churn Risk markieren

**Upsell detector:**
- Jeśli klient ma tylko Starter → "Upgrade zu Business (+X€/mies) möglich?"
- Jeśli klient używa SprachAgent → "BewertungsKI als Paket → +29€/mies?"

Encja `KundeAktiv`:
```json
{
  "firma": "...",
  "produkt": "SprachAgent Business",
  "mrr_eur": 89,
  "start_datum": "2026-05-01",
  "letzter_kontakt_datum": "2026-04-06",
  "letzter_kontakt_notiz": "Zufrieden, fragt nach Bewertungs-Feature",
  "health": "green",
  "churn_risk": false,
  "upsell_kandidat": true
}
```

---

## NARZĘDZIE 5 — WochenPlaner (Plan Tygodniowy)

Strona: `pages/WochenPlaner.jsx`

**Co robi:** Niedziela wieczór lub poniedziałek rano — Rikardo planuje tydzień w 10 minut.

Layout: 5 kolumn (Pn-Pt), każda z 3 strefami:

**Strefa 1 — SALES (rano 9-11):**
- Ile telefonów? Ile demo?
- Auto-sugestia z DailyFocus algorytmu

**Strefa 2 — DEV (główna praca 11-17):**
- Który projekt / feature?
- Ile godzin (slider)
- Powiązany klient

**Strefa 3 — ADMIN (po południu 17-18):**
- Faktury do wystawienia?
- Odpowiedzi email?
- Buchführung update?

**Prawa kolumna — WOCHENZIEL:**
- "Was MUSS diese Woche passieren?" (1 zdanie)
- Ziel MRR: aktualne vs cel
- 3 Must-Do + checkbox

**Na końcu tygodnia (piątek):**
- Auto-podsumowanie: co zaplanowano vs co zrobiono
- "Nächste Woche stärker in..." (gdzie był gap)

---

## KOLEJNOŚĆ WYKONANIA

1. **DailyFocus** — musi działać od jutro rana
2. **SchnellAngebot** — na pierwsze spotkanie z klientem
3. **EinwandTrainer** — przed każdym telefonem sprzedażowym
4. **WochenPlaner** — na najbliższy poniedziałek
5. **KundenRadar** — gdy pojawią się pierwsi klienci (ale zbuduj teraz)

---

## NA KOŃCU SESJI

Wygeneruj `SPRINT4_HUNTER_HANDOFF.md` z:
- Nowe strony + URL
- Aktualny stan pipeline (ile leadów per status)
- Ile demo wysłanych łącznie
- Pierwsze odpowiedzi od leadów (jeśli są)
- Rekomendacja: co Rikardo powinien zrobić jutro rano (pierwsze 30 minut)

---
*Prompt: NEO CAPITAN — 2026-04-06*
*Do Rikardo: "HUNTER Sprint 4 załadowany. Buduję Ci DailyFocus — jutro rano otwierasz hunter-app i widzisz 3 osoby do których dzwonisz. Zero myślenia, czyste wykonanie."*
