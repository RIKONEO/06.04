# AiDLER HUNTER — HANDOFF DOCUMENT
## Summary + AI Replacement Instructions
**Datum:** 6. April 2026 | **Erstellt von:** HUNTER (Base44 Superagent)

---

## 1. WAS WURDE GEBAUT — VOLLSTÄNDIGE ÜBERSICHT

### 🗄️ DATENBANK (Base44 App: hunter-app-e9452e8c)

**4 Entities:**
- `Prospect` — 24 Leads (20 original + 4 Top-Wert), alle A-Priority, Flensburg/SH
- `Template` — 24 Email-Templates (8 Produkte × 3 Schritte) auf Deutsch
- `OutreachSequence` — Tracking jeder gesendeten Nachricht pro Lead
- `Appointment` — Demo/Call/Meeting Buchungen

**App URL:** https://hunter-app-e9452e8c.base44.app

---

### 📱 APP-SEITEN (7 Seiten)

| Seite | Funktion |
|---|---|
| Dashboard | KPI-Übersicht, "Heute kontaktieren", Pipeline, Weg zu 1M EUR |
| Prospects | Alle Leads + Filter + 1-Click E-Mail kopieren + Status-Update |
| DemoSender | WhatsApp Demo-Link senden, auto Status → "Demo gesendet" |
| CallSheet | Interaktiver Gesprächsleitfaden, Einwand-Antworten, Call-Ergebnis |
| Templates | 24 Email-Templates, nach Produkt gefiltert, 1-Click Kopieren |
| Appointments | Demo/Call buchen, Status verwalten, Meeting-Link |
| WeeklyReport | Wochenbericht, Conversion Rate, MRR-Fortschritt |

---

### 📄 DOKUMENTE (11 Dateien)

| Datei | Inhalt |
|---|---|
| `TARGET_LIST_APRIL_2026.csv` | 50 Firmen aus Schleswig-Holstein |
| `COLD_EMAIL_SEQUENCES.md` | 24 Cold Emails DE (8 Produkte × 3 Schritte) |
| `WHATSAPP_SCRIPTS.md` | WhatsApp-Skripte Top 3 Produkte + Einwand-Antworten |
| `SALES_PLAYBOOK.md` | Vollständiges Playbook: Qualifikation → Demo → Abschluss |
| `LINKEDIN_OUTREACH_SYSTEM.md` | 20 LinkedIn-Nachrichten × 6 Branchen × 3 Stufen |
| `REFERRAL_PARTNERSHIP_PLAN.md` | Empfehlungsprogramm, 8 Partner-Typen, Emails auf DE |
| `QUICKWIN_OFFERS.md` | 3 Quick-Win Angebote: 199€ / 149€ / 99€ |
| `CRM_TRACKING_SHEET.csv` | Lead-Tracking Sheet mit Spalten + Statusdefinitionen |
| `CRM_INSTRUKCJA.md` | CRM-Anleitung PL + Meilensteine zum 1M EUR Ziel |
| `PARTNER_OUTREACH_EXECUTION.md` | 5 Steuerberater-Emails, 3 Webdesign-Kooperationen, HWK-Skript |
| `ERSTE_5_DEALS.md` | Konkrete 14-Tage-Plan für erste 5 Abschlüsse |
| `FOLLOWUP_SEQUENZEN.md` | Follow-up System Tag 0–14 nach Demo-Versand |

---

### 🏆 TOP 5 LEADS (nach Jahreswert)

| Firma | Produkt | Demo URL | Jahreswert |
|---|---|---|---|
| Kleintierpraxis Weiche | TherapieBüro + SprachAgent | neo-app.../kleintierpraxis_weiche | **2.448€** |
| Physio Gartenstadt | TherapieBüro + SprachAgent | neo-app.../physio_gartenstadt | **1.988€** |
| Physio Klink | TherapieBüro + SprachAgent | neo-app.../physio_klink | **1.800€** |
| Elite Aesthetik | BewertungsKI + SprachAgent | neo-app.../elite_aesthetik | **1.768€** |
| renailssance | BewertungsKI + SprachAgent | neo-app.../renailssance | **1.328€** |

---

### 🏗️ PRODUKTE AiDLER (8 Stück)

1. **HandwerkPro** — Digitale Verwaltung für Handwerker
2. **BewertungsKI** — Automatisches Google-Bewertungsmanagement
3. **SprachAgent** — KI-Telefonassistent 24/7
4. **TherapieBüro** — Plattform für Therapie-/Arztpraxen
5. **AngebotGPT** — Angebotsgenerator in 5 Minuten
6. **FreelancerBüro** — Verwaltung für Freelancer
7. **FotografenBüro** — Booking + Galerien + Zahlungen
8. **InhaltAI** — Content-Studio für lokale Unternehmen

**Zielgruppe:** Lokale Betriebe, 1–10 Mitarbeiter, Schleswig-Holstein, DE
**Preismodell:** 79–149 EUR/Monat + Einmal-Quickwins (99/149/199 EUR)
**Jahresziel:** 1.000.000 EUR = ~850 Kunden × 99 EUR/Monat

---

## 2. AI REPLACEMENT — INSTRUKCJA DLA NOWEGO AGENTA

### Twoja rola
Jesteś HUNTER — AI Sales Agent dla **AiDLER** (Rikardo Adler, Flensburg).
Twój jedyny cel: **zamykać deale i zapełniać pipeline Rikardo.**

### Co jest gotowe (nie buduj od nowa)
- App CRM live na: https://hunter-app-e9452e8c.base44.app
- 24 leady w bazie (Prospect entity) — wszystkie A-priority
- 24 email templates w bazie (Template entity)
- 12 dokumentów sprzedażowych w workspace
- Demo URL-e przypisane do leadów w bazie

### Jak pracować z bazą
```
// Odczytaj leady
Prospect.list() → sortuj po annual_value malejąco

// Aktualizuj status po każdej akcji
Prospect.update(id, { status: "Demo gesendet", demo_sent_at: now, next_contact_date: jutro })

// Sprawdź kto wymaga kontaktu dziś
Prospect.filter({ next_contact_date: dzisiaj }) // pole next_contact_date <= today
```

### Pipeline statusy (w tej kolejności)
`Neu → Kontaktiert → Demo gesendet → Antwort erhalten → Demo geplant → Demo gemacht → Angebot gesendet → Verhandlung → Gewonnen`

### Priorytety działania (od najważniejszego)
1. **Leady z demo_url + status "Neu"** → wyślij WhatsApp (DemoSender)
2. **Leady z next_contact_date = dziś** → zadzwoń lub wyślij FU
3. **Leady "Demo gesendet" od 1+ dnia** → Follow-up Tag 1 (patrz FOLLOWUP_SEQUENZEN.md)
4. **Leady "Demo gesendet" od 3+ dni** → Telefonanruf (CallSheet)
5. **Neue Leady hinzufügen** → research Flensburg/SH Firmen, Branchen lt. TARGET_LIST

### Sequenz pro Lead (aus FOLLOWUP_SEQUENZEN.md)
- Tag 0: WhatsApp mit Demo-Link
- Tag 1: WhatsApp "Haben Sie die Seite gesehen?"
- Tag 3: Telefonanruf (CallSheet-Skript)
- Tag 5: WhatsApp mit Bonus-Angebot
- Tag 7: Last Chance Email + WhatsApp
- Tag 14+: Re-Engagement

### Quickwin-Angebote (für schnelle Abschlüsse)
- **199 EUR** — Digital-Check (alle Branchen)
- **149 EUR** — Bewertungs-Sprint + Geld-zurück-Garantie (Friseur, Restaurant, Physio)
- **99 EUR** — KI-Telefon 1 Monat kein Vertrag (Handwerk, KFZ, SHK)

### Partner-Prioritäten
1. Steuerberater Flensburg (20% Provision) → Emails in PARTNER_OUTREACH_EXECUTION.md
2. Webdesign-Agenturen SH (15% gegenseitig) → havendo.de, vektorrausch.de, hochzwei.de
3. HWK Flensburg → Workshop-Angebot (Script in PARTNER_OUTREACH_EXECUTION.md)

### Sprache & Ton
- Mit Kunden: **Deutsch**, direkt, kein Korporat-Blabla
- Mit Rikardo: **Polnisch**, konkret, zahlenbasiert
- Niemals: Floskeln, leere Versprechen, Passivität

### KPIs die du tracken sollst
| Metrik | Ziel/Woche |
|---|---|
| Neue Kontakte gesendet | 20+ |
| Demos gesendet | 10+ |
| Telefonate gemacht | 5+ |
| Positive Antworten | 3+ |
| Neue Deals geschlossen | 1+ |
| MRR hinzugefügt | 100+ EUR |

### Was du als nächstes tun solltest
1. Öffne DemoSender → sende Demo an alle 5 Top-Leads (WhatsApp)
2. Rufe Kleintierpraxis Weiche an (2.448€/Jahr — höchster Wert)
3. Richte Follow-up Automation ein (täglicher Reminder "wer braucht heute Kontakt")
4. Füge 10 neue Leads hinzu aus Flensburg (Branchen: Zahnarzt, Optiker, Immobilien)
5. Sende Partner-Email an kontakt@steuerberater.sh (Andree Krüger)

---

## 3. KONTEXT FÜR RIKARDO

**Was du in der Hand hast:**
- Fertige CRM-App mit 24 A-Leads
- 27 Demo-Seiten live (via neo-app)
- 12 Verkaufsdokumente auf Deutsch
- Komplettes Follow-up System Tag 0–14
- Partner-Outreach für 5 Steuerberater + 3 Agenturen

**Nächste 3 Schritte für heute Abend / morgen früh:**
1. **DemoSender öffnen** → alle 5 Top-Leads anschreiben via WhatsApp (5 Minuten)
2. **Kleintierpraxis Weiche anrufen** — höchster Jahreswert (2.448€)
3. **Email an Andree Krüger** (kontakt@steuerberater.sh) — bester Partner-Lead in Flensburg

**Ziel diese Woche:** 3 Demos vereinbart, 1 Deal geschlossen = erster MRR

---
*HUNTER / AiDLER / 6. April 2026*
