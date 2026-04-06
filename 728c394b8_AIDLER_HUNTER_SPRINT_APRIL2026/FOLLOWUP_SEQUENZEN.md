# BLOK 11 — FOLLOW-UP SEQUENZEN NACH DEMO-VERSAND
## System für alle Leads nach WhatsApp Demo-Link
**Autor:** HUNTER | **Datum:** April 2026

---

## DAS SYSTEM: 7-Tage Sequence nach Demo-Versand

```
Tag 0  → WhatsApp: Demo-Link gesendet
Tag 1  → WhatsApp: "Haben Sie die Seite gesehen?"
Tag 3  → Telefonanruf (CallSheet Skript)
Tag 5  → WhatsApp: Einwand-Buster + Bonus
Tag 7  → Letzter Versuch: Email + WhatsApp
Tag 14 → Cold Re-Engagement (falls kein Reply)
```

---

## TAG 0 — Demo gesendet (WhatsApp, Erstkontakt)

**Template:**
> Hallo [Vorname], ich habe eine Webseite für [Firma] gebaut. Schauen Sie mal rein: [DEMO_URL] — Ich würde gerne kurz telefonieren. Wann passt es Ihnen? Gruß, Rikardo von AiDLER

**Aktion nach Senden:**
- Status → "Demo gesendet"
- Next contact date → morgen (Tag 1)
- Notiz: "Demo gesendet via WhatsApp"

---

## TAG 1 — Follow-up WhatsApp (Reaktion abfragen)

**Template A — Standard:**
> Hallo [Vorname], haben Sie die Seite gesehen? Was denken Sie? 😊

**Template B — Mit Neugier-Hook:**
> Hey [Vorname], kurze Frage: Hat die Seite für [Firma] gefallen? Ich hab da noch eine Funktion eingebaut, die ich zeigen möchte — passt 10 Minuten heute oder morgen?

**Template C — Direkter:**
> Hallo [Vorname], Rikardo hier. Ich frage kurz nach — die Webseite für [Firma] ist live. Passt ein kurzes Telefonat diese Woche?

**Wann welches Template:**
- A → Standard (kein Reply seit gestern)
- B → Wenn der Lead qualitativ hochwertig ist (A-Priority, hoher Jahreswert)
- C → Wenn Deadline-Druck existiert

**Aktion:**
- Status bleibt "Demo gesendet"
- Next contact date → Tag 3

---

## TAG 3 — Telefonanruf (CallSheet verwenden)

**Vorbereitung:**
1. Öffne CallSheet in der HUNTER App
2. Klicke auf den Lead
3. Lies das Skript laut vor → dann anpassen

**Gesprächsskript:**
> „Guten Tag, mein Name ist Rikardo Adler von AiDLER aus Flensburg. Ich habe Ihnen vorgestern eine Webseite für [Firma] geschickt — haben Sie kurz Zeit? Ich würde gerne wissen, was Sie davon halten."

**Wenn Voicemail:**
> „Guten Tag, hier ist Rikardo Adler von AiDLER aus Flensburg. Ich rufe wegen der Webseite an, die ich für [Firma] erstellt habe. Ich rufe morgen Vormittag nochmal an. Schönen Tag noch!"

**Wenn nicht erreichbar:**
- Versuche 2x an verschiedenen Tageszeiten
- Dann weiter zu Tag 5

**Call-Ergebnisse und Aktionen:**

| Ergebnis | Status | Next Action |
|---|---|---|
| Positiv → will Demo sehen | "Antwort erhalten" | Demo-Termin buchen (Appointments) |
| Callback gewünscht | "Kontaktiert" | Datum in Notizen + next_contact_date |
| Kein Interesse | "Verloren" | Optional: Email-Nurturing |
| Nicht erreichbar | "Kontaktiert" | Nochmal Tag 5 versuchen |

---

## TAG 5 — WhatsApp Einwand-Buster + Bonus

**Template A — Für noch kein Reply:**
> Hallo [Vorname], ich frage ein letztes Mal kurz nach 🙂 Die Seite für [Firma] ist fertig und ich würde sie gerne zeigen. Falls Sie diese Woche starten: Setup ist kostenlos und ich richte alles ein. Wann haben Sie 15 Minuten?

**Template B — Für "zu teuer" Einwand:**
> Hallo [Vorname], ich verstehe wenn der Preis ein Thema ist. Deswegen: Diese Woche biete ich [Firma] den ersten Monat kostenlos an — kein Vertrag, kein Risiko. Danach entscheiden Sie selbst. Kurzer Anruf?

**Template C — Für "kein Interesse" Einwand:**
> Hallo [Vorname], ich respektiere Ihre Entscheidung. Eine letzte Sache: Die Webseite für [Firma] bleibt noch 7 Tage live — danach lösche ich sie. Falls Sie sich das nochmal anschauen wollen: [DEMO_URL]

**Bonus-Angebote (je nach Lead):**
- Kosmetik/Friseur/Nagelstudio: "Erster Monat kostenlos + 10 automatische Bewertungsanfragen"
- Handwerker: "Kostenloser Digital-Check (Wert: 199 EUR)"
- Physio/Therapie: "Setup + 30 Tage gratis, kein Vertrag"

---

## TAG 7 — Last Chance: Email + WhatsApp

### WhatsApp (kurz, direkt):
> [Vorname], letzter Versuch von mir — ich melde mich dann nicht mehr 🙂 Die Seite für [Firma]: [DEMO_URL]. Falls doch noch Interesse: einfach hier antworten. Alles Gute! — Rikardo

### Email (falls Email vorhanden):
**Betreff:** Letzte Chance: Ihre Webseite für [Firma] — noch 48 Stunden

> Sehr geehrte/r [Vorname],
>
> ich melde mich ein letztes Mal bezüglich der Webseite, die ich für [Firma] erstellt habe.
>
> Die Demo ist noch 48 Stunden online: [DEMO_URL]
>
> Was Sie bekommen:
> ✓ Fertige, professionelle Webseite mit Online-Buchung
> ✓ KI-Assistent für Ihre Branche
> ✓ Google-Bewertungsmanagement
> ✓ Erster Monat kostenlos — kein Vertrag
>
> Wenn das Timing jetzt nicht passt — kein Problem. Ich melde mich in 4 Wochen kurz.
>
> Herzliche Grüße,
> Rikardo Adler
> AiDLER — Flensburg
> [Tel] | aidler.de

**Aktion:**
- Kein Reply → Status → "Pause"
- Next contact date → +30 Tage (Re-Engagement)

---

## TAG 14 — Cold Re-Engagement (für "Pause" Leads)

**Trigger:** 30 Tage nach letztem Kontakt ohne Reply

**WhatsApp Re-Engagement:**
> Hallo [Vorname], Rikardo von AiDLER hier — wir haben vor einem Monat kurz Kontakt gehabt. Ich frage nochmal kurz nach: Hat sich bei [Firma] etwas geändert? Ich hab die Webseite noch — und würde sie gerne zeigen, wenn das jetzt besser passt.

**Email Re-Engagement:**
**Betreff:** Update: Neue Funktionen für [Branche]-Betriebe

> Hallo [Vorname],
>
> ich melde mich nach einem Monat nochmal kurz — ich hoffe, das ist ok.
>
> Für [Branche]-Betriebe in Flensburg haben wir letzten Monat [neue Funktion] eingeführt. Das könnte für [Firma] interessant sein.
>
> Wenn Sie 10 Minuten haben — ich zeige Ihnen die aktualisierte Demo gerne.
>
> Viele Grüße,
> Rikardo Adler | AiDLER Flensburg

---

## TRACKING — Was nach jeder Aktion ins CRM

| Aktion | Status setzen | Next Contact Date |
|---|---|---|
| Demo gesendet (Tag 0) | Demo gesendet | +1 Tag |
| FU1 gesendet (Tag 1) | Demo gesendet | +2 Tage |
| Anruf gemacht (Tag 3) | Kontaktiert | +2 Tage |
| FU2 + Bonus (Tag 5) | Kontaktiert | +2 Tage |
| Last Chance (Tag 7) | Kontaktiert | +30 Tage |
| Positiv geantwortet | Antwort erhalten | +1 Tag |
| Demo-Termin | Demo geplant | Termin-Datum |
| Kein Reply 30 Tage | Pause | +30 Tage |
| Abschluss | Gewonnen | — |

---

## TOP 5 LEADS — SOFORT SEQUENZ STARTEN

| Priorität | Firma | Jahreswert | Tag heute | Nächste Aktion |
|---|---|---|---|---|
| 🥇 1 | Kleintierpraxis Weiche | 2.448€ | Tag 0 | WhatsApp Demo senden |
| 🥈 2 | Physio Gartenstadt | 1.988€ | Tag 0 | WhatsApp Demo senden |
| 🥉 3 | Elite Aesthetik | 1.768€ | Tag 0 | WhatsApp Demo senden |
| 4 | Physio Klink | ~1.800€ | Tag 0 | WhatsApp Demo senden |
| 5 | renailssance | 1.328€ | Tag 0 | WhatsApp Demo senden |

**Potenzieller Jahreswert dieser 5 Leads: ~9.332€/Jahr = ~778€/Monat MRR**

---
*Ende FOLLOWUP_SEQUENZEN.md — HUNTER / AiDLER / April 2026*
