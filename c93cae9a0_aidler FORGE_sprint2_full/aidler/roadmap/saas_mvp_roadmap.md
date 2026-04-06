# AiDLER SaaS MVP — 90-Day Roadmap
## Produkt: **LocalOps** — Digitale Betriebsplattform für lokale Handwerksbetriebe (DACH)

**Rationale:** AiDLER hat bereits Meierhof (Hotel), REMA/Thomsen (Automobile), Weiche Welle (Friseur) gebaut — das Pattern ist klar: lokale DACH-Betriebe brauchen digitale Ops-Tools und zahlen dafür. Produktisieren wir das.

---

## Produkt-Vision

**LocalOps** = All-in-one Betriebsplattform für Handwerksbetriebe, Elektriker, SHK, KFZ, Restaurants:
- Online-Terminbuchung
- Kundenmanagement (mini-CRM)
- Angebots- & Rechnungserstellung
- WhatsApp-Benachrichtigungen
- Einfaches Dashboard

**Preismodell:** 49€/Monat (Starter) · 99€/Monat (Pro) · 199€/Monat (Team)
**Ziel:** 200 zahlende Kunden = ~15.000 € MRR = ~180.000 € ARR in 12 Monaten

---

## Tech Stack

| Komponente | Technologie | Kosten/Monat |
|------------|-------------|-------------|
| Frontend | Base44 (React) | 0 € (bereits vorhanden) |
| Backend | Base44 Entities + Functions | 0 € (bereits vorhanden) |
| Auth | Base44 Auth | 0 € |
| WhatsApp | WhatsApp Business API (Twilio) | ~30 € |
| Email | SendGrid / Resend | ~10 € |
| Hosting | Base44 (inkl.) | 0 € |
| Domain | Eigene Domain | ~15 €/Jahr |
| **Gesamt** | | **~55 €/Monat** |

**Startup-Kosten:** ~200 € (Domain, erste Twilio-Credits, Design-Assets)

---

## 90-Day Timeline

### 🟡 WOCHE 1-2: Discovery & Validation (Days 1-14)

**Ziel:** Zahlungswillen bestätigen, bevor eine Zeile Code geschrieben wird.

- [ ] 10 Kaltgespräche mit Elektriker/SHK-Betrieben aus HUNTER Target List
- [ ] Pain Points dokumentieren (Terminbuchung? Rechnungen? Kundenkommunikation?)
- [ ] Landing Page erstellen: "LocalOps — Beta-Zugang für 49€/Monat"
- [ ] 5 LOIs (Letter of Intent) oder Pre-Orders sammeln
- [ ] Pricing validieren (49/99/199 EUR?)

**Deliverable:** Validiertes Produkt-Konzept + 5 potenzielle Beta-Kunden

---

### 🟠 WOCHE 3-5: MVP Build (Days 15-35)

**Ziel:** Funktionsfähiges MVP in Base44 bauen.

**Sprint 1 (Woche 3):** Core
- [ ] Entity-Schema: Kunden, Termine, Dienstleistungen, Notizen
- [ ] Online-Buchungsformular (öffentlich, per Link teilbar)
- [ ] Kalender-Ansicht für den Betrieb
- [ ] E-Mail-Bestätigung an Kunden (automatisch)

**Sprint 2 (Woche 4):** CRM + Angebote
- [ ] Kunden-Dashboard (Liste, Suche, Details)
- [ ] Einfache Angebotserstellung (PDF-Export)
- [ ] Status-Tracking (Termin bestätigt / offen / abgeschlossen)
- [ ] WhatsApp-Benachrichtigung bei neuem Termin

**Sprint 3 (Woche 5):** Polish + Onboarding
- [ ] Onboarding-Flow (5-Minuten Setup)
- [ ] Anpassbares Profil (Logo, Firmenname, Dienstleistungen)
- [ ] Mobile-optimiertes Design
- [ ] Demo-Daten für neue Nutzer

**Deliverable:** Vollständiges MVP, bereit für Beta-Nutzer

---

### 🔵 WOCHE 6-8: Beta Launch (Days 36-56)

**Ziel:** Erste 5 zahlende Beta-Kunden onboarden.

- [ ] Beta-Kunden aus Woche 1-2 onboarden
- [ ] Onboarding-Calls (je 30 Min.) mit jedem Beta-Kunden
- [ ] Feedback sammeln (wöchentlich, kurzes Formular)
- [ ] Kritische Bugs fixen (max. 48h Response Time)
- [ ] Stripe-Integration für Zahlungen
- [ ] Beta-Preis: 29€/Monat (Frühbucher-Rabatt)

**KPI-Ziel:** 5 aktive Beta-Nutzer, NPS ≥ 7

---

### 🟢 WOCHE 9-12: Go-to-Market (Days 57-90)

**Ziel:** 20 zahlende Kunden bis Tag 90.

**Marketing:**
- [ ] SIGNAL: Landing Page DE + SEO für "Terminbuchung Handwerk Software"
- [ ] HUNTER: Cold Email Sequence an 50 Betriebe in Flensburg + SH
- [ ] Google My Business für LocalOps
- [ ] 3 Case Studies von Beta-Kunden (kurze Testimonials)
- [ ] LinkedIn-Posts: Ricardo als Gesicht der Marke

**Sales:**
- [ ] Demo-Video (5 Min.) erstellen
- [ ] Kostenlose 14-Tage Trial anbieten
- [ ] Referral-Programm: "Empfehle einen Kollegen, 1 Monat gratis"

**Deliverable:** 20 zahlende Kunden = ~1.000 € MRR

---

## Finanzmodell — Weg zu 1M EUR

| Monat | Kunden | MRR | ARR |
|-------|--------|-----|-----|
| Monat 3 | 20 | 1.000 € | 12.000 € |
| Monat 6 | 80 | 5.600 € | 67.200 € |
| Monat 9 | 180 | 13.500 € | 162.000 € |
| Monat 12 | 350 | 27.500 € | 330.000 € |
| + Services | — | +50.000 € | +600.000 € |
| **GESAMT** | | | **~930.000 €** |

**Annahmen:** Avg. Revenue/Kunde = 79€/Monat | Churn = 5%/Monat | Services = 10 Projekte/Monat @ 5.000€ avg.

---

## Risiken & Mitigation

| Risiko | Wahrscheinlichkeit | Mitigation |
|--------|-------------------|------------|
| Kunden zahlen nicht | Mittel | Pre-Validation in Woche 1-2 |
| Zu langsames Wachstum | Mittel | HUNTER für Outreach, Ricardo als Face |
| Konkurrenz (Calendly, etc.) | Hoch | DACH-Fokus, Deutsch-first, Handwerk-spezifisch |
| Technische Probleme | Niedrig | Base44 als stabile Plattform |

---

*FORGE @ AiDLER | 2026-04-06*
