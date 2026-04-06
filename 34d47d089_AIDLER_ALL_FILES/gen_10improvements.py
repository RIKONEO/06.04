import sys
sys.path.insert(0, '/app')
from generate_master_pack import *

PRODUCTS = [
  {
    "name": "HandwerkPro",
    "tagline": "Auftragsmanagement für Elektriker, Klempner, HVAC & Bau",
    "status": "Digitales Büro für Handwerksbetriebe: Aufträge, Kunden, Rechnungen in einer App.",
    "client": "Elektro Müller GmbH, Flensburg — 4 Mitarbeiter, Chaos in WhatsApp & Excel",
    "price_from": "€0 (Demo) → €79/Mo",
    "price_to": "€149/Mo (Team) | €299/Mo (Business)",
    "improvements": [
      ("MONETYZACJA", "DATEV-Export Add-on (€19/Mo extra)", 
       "Steuerberater-Kompatibilität als separates Modul. 80% der Kunden wechseln zu Team-Plan sobald sie den DATEV-Export brauchen. Direkte Integration via DATEV-Schnittstelle API v2.1. Zusatzeinnahme: €19/Monat pro Betrieb."),
      ("RETENCJA", "Tages-Digest per WhatsApp (7:30 Uhr)",
       "Jeden Morgen automatischer Tagesplan via WhatsApp Business API (Twilio oder 360dialog): 'Heute: 3 Aufträge, 1 offene Rechnung €480, 2 Erinnerungen.' Nutzer öffnet App täglich — Habit Loop. Churn-Reduktion um geschätzte 35%."),
      ("WIRUSOWOŚĆ", "Sharebare Angebots-PDFs mit AIDLER-Branding",
       "Jede per HandwerkPro erstellte Rechnung/Angebot enthält Fußzeile: 'Erstellt mit HandwerkPro · handwerkpro.de'. B2B-Viral: Empfänger (andere Handwerker) sehen das Produkt. Schätzung: 1 viraler Lead pro 30 Dokumente."),
      ("AI CORE", "AI-Auftragserkennung aus Sprachnotiz (Whisper API)",
       "Handwerker spricht 30 Sekunden nach dem Kundentermin: 'Weber, Steckdosen, 4 Stück, morgen früh'. OpenAI Whisper transkribiert → GPT-4o extrahiert Kunde, Leistung, Datum → Auftrag automatisch angelegt. Kein Tippen."),
      ("INTEGRACJE", "Google Calendar Sync (bidirektional)",
       "Termine in HandwerkPro ↔ Google Calendar. Setup: OAuth2 via Google Calendar API. Vorteil: Mitarbeiter sehen Touren im gewohnten Kalender. Integration auch mit Apple Calendar (CalDAV). Entwicklungszeit: ~3 Tage."),
      ("MOBILE-FIRST", "Offline-Modus + Kamera-Aufnahme für Vor-Ort-Dokumentation",
       "PWA mit Service Worker: Aufträge offline anlegen, Fotos vom Schadensfall direkt aus App hochladen (komprimiert, EXIF-stripped für DSGVO). Sync beim nächsten Internetkontakt. Kritisch für Handwerker im Keller/Dachboden."),
      ("COMPLIANCE", "DSGVO-Dashboard + automatische Aufbewahrungsfristen",
       "Kundendaten-Übersicht: welche Daten, seit wann, Löschfrist §10 HGB (10 Jahre). Ein-Klick-Löschung. Exportierbare TOM-Dokumentation (Technische & Organisatorische Maßnahmen). USP gegenüber Excel: 'DSGVO-konform by default'."),
      ("AUTOMATYZACJA", "Auto-Rechnung nach Auftragsabschluss + Zahlungserinnerung",
       "Wenn Status → 'Abgeschlossen': Rechnung wird automatisch per E-Mail gesendet (SMTP oder Mailgun API). Nach 14 Tagen ohne Zahlung: erste Erinnerung. Nach 28 Tagen: zweite. Nach 42 Tagen: Mahnschreiben-PDF. Durchschnittliche Zahlungszeit sinkt von 38 auf 12 Tage."),
      ("ANALYTICS", "ROI-Dashboard: 'Diesen Monat gespart'",
       "Echtzeitkalkulation: Zeitersparnis × Stundensatz. Z.B.: '18 Aufträge angelegt = 9h gespart = €720 Mehrwert'. Benchmark vs. Branche (Durchschnitt DE Elektriker: 8h/Woche Verwaltung). Screenshot-fähig für Testimonials."),
      ("ENTERPRISE", "Multi-Betrieb / Franchise-Modus mit zentralem Dashboard",
       "Für Handwerksketten: ein Account, mehrere Standorte. Zentrale Umsatzübersicht. Rollenbasierte Rechte: Monteur sieht nur eigene Aufträge, Chef sieht alles. SSO via Google Workspace. API-Zugang für ERP-Integration (Lexware, SAP B1).")
    ],
    "quick_win": "WhatsApp-Digest in 1 Woche: Twilio API + einfaches Cron-Job-Script, sendet täglich Zusammenfassung. Kostet €0,05/Nachricht.",
    "big_bet": "Whisper-Integration für Sprach-Auftragserfassung — schafft echten Moat, da Handwerker NIE tippen wollen."
  },
  {
    "name": "BewertungsKI",
    "tagline": "Automatisches Google-Review Management mit AI-Antworten",
    "status": "KI-gestützte Verwaltung von Google-Bewertungen: SMS-Sammlung + AI-Antworten auf Deutsch.",
    "client": "Restaurant 'Zum Anker', Flensburg — 4,1★, antwortet selten auf Bewertungen",
    "price_from": "€49/Mo (Starter)",
    "price_to": "€149/Mo (Business) | €299/Mo (Agentur-White-Label)",
    "improvements": [
      ("MONETYZACJA", "White-Label für Agenturen (€299/Mo unbegrenzt Kunden)",
       "Marketing-Agenturen kaufen BewertungsKI für €299/Mo und verkaufen es an ihre Kunden weiter. API-Endpoints + eigenes Branding. Pilot: 5 Agenturen in SH = 50+ Endkunden ohne direkten Sales-Aufwand."),
      ("RETENCJA", "Wöchentlicher Bewertungs-Report per E-Mail (automatisch)",
       "Jeden Montag 9 Uhr: PDF-Report mit neuen Bewertungen, Durchschnittsnote, Trend, Top-Wörter der Kunden. Kunden erinnern sich wöchentlich an den Mehrwert. Churn nach 90 Tagen sinkt um ~40%."),
      ("WIRUSOWOŚĆ", "QR-Code-Generator für Tisch/Theke ('Jetzt bewerten')",
       "Jeder BewertungsKI-Kunde bekommt druckfertigen QR-Code für seinen Tisch/Schaufenster. QR-Code führt zu optimierter Bewertungsseite. Code enthält UTM-Parameter → Tracking wer Bewertungen generiert. Viral: jeder QR-Code ist sichtbare Werbung."),
      ("AI CORE", "Sentiment-Analyse + automatischer Eskalations-Workflow",
       "GPT-4o analysiert jede neue Bewertung: Sentiment-Score, Hauptthema (Essen/Service/Wartezeit), Dringlichkeit. Bei 1-2 Sternen: sofortige Push-Notification + Eskalation an Chef. Bei Erwähnung von Lebensmittelvergiftung/Hygiene: automatische Flagge. Competitor-Monitoring: Analyse der Top-3-Konkurrenten."),
      ("INTEGRACJE", "Google Business Profile API + Tripadvisor + Yelp",
       "Bisher nur Google. Erweiterung auf: TripAdvisor (Tourism API), Yelp Fusion API, Booking.com (für Hotels), Facebook Reviews. Zentrale Inbox für alle Plattformen. Gastronomie braucht das dringend."),
      ("MOBILE-FIRST", "Native Push-Notifications bei neuer Bewertung (PWA)",
       "Restaurantbesitzer bekommt sofort Push auf Handy wenn neue Bewertung eingeht. AI-generierte Antwort mit einem Tap bestätigen oder anpassen. Funktioniert ohne App-Store-Download (PWA). Response-Time: unter 2 Stunden statt 2 Wochen."),
      ("COMPLIANCE", "DSGVO-konformes Review-Anfrage-System",
       "SMS-Versand über deutschen Anbieter (Sinch DE oder Telekom MMS). Opt-out-Link in jeder SMS. Einwilligungs-Tracking pro Nummer. Kein Speichern von Handynummern über 30 Tage. Dokumentation für Datenschutzbeauftragten exportierbar."),
      ("AUTOMATYZACJA", "Post-Visit SMS Trigger via POS-Integration",
       "Integration mit Kassensystem (Lightspeed, GastroHero, DISH): Sobald Rechnung gedruckt → 2h später automatisch SMS an Tischnummer. Keine manuelle Eingabe. Trigger auch via E-Mail-Hook oder Webhook. Für Restaurants: +40% mehr Bewertungen ohne Aufwand."),
      ("ANALYTICS", "Benchmark: 'Wie stehen Sie vs. Konkurrenz'",
       "Automatischer Competitor-Scan: Ihre Note vs. 3 nächste Konkurrenten. Wordcloud: Was loben Kunden bei Ihnen vs. bei Konkurrenz. Trend-Chart: Notenverlauf 12 Monate. Dieser Report ist der stärkste Retention-Faktor — kein Wechsel wenn man täglich Daten beobachtet."),
      ("ENTERPRISE", "Multi-Location für Ketten (z.B. Bäckerei mit 5 Filialen)",
       "Ein Account, alle Standorte. Zentrale Antwort-Templates die filialübergreifend gelten. Umsatz-Gegenüberstellung: welche Filiale hat beste Bewertungen = höchsten Umsatz. API für Franchise-Systeme. Zielkunde: Bäckereibetten, Fitnessstudios, Friseurketten.")
    ],
    "quick_win": "QR-Code-Generator: 1 Tag Entwicklung, sofort nutzbarer USP, differenziert von 90% der Mitbewerber.",
    "big_bet": "POS-Integration mit DISH/Lightspeed — macht das Produkt 'sticky' und unlösbar vom Betrieb."
  },
  {
    "name": "TherapieBüro",
    "tagline": "DSGVO-konformes Praxismanagementsystem für Psychotherapeuten",
    "status": "CRM + Terminbuchung + GKV/PKV-Abrechnung für therapeutische Einzelpraxen.",
    "client": "Dipl.-Psych. Müller, Flensburg — Einzelpraxis, 25 Patienten, rechnet per Hand ab",
    "price_from": "€49/Mo (Solo)",
    "price_to": "€199/Mo (Klinik) | €99/Mo (Praxis) beliebt",
    "improvements": [
      ("MONETYZACJA", "PKV-Abrechnung als Premium-Add-on (€29/Mo extra)",
       "GKV-Abrechnung im Basisplan. PKV-Direktabrechnung (GOÄ-Ziffern, Rechnungsversand an Patienten) nur im Pro-Tier oder als €29/Mo Add-on. PKV-Patienten = höhere Einnahmen für Therapeuten → sie zahlen gerne extra. Direkter Upsell-Hook im Onboarding."),
      ("RETENCJA", "Tägliche '5-Minuten-Check-in' Notification",
       "Um 18:30 Uhr Push: 'Heute: 4 Sitzungen ✓ | 1 offene Rechnung €69,80 | Nächster Termin: Morgen 9:00 Müller'. Therapeuten bestätigen Sitzungen per Tap. Habit: App täglich öffnen. Kritisch für Retention in den ersten 60 Tagen."),
      ("WIRUSOWOŚĆ", "Patientenportal mit eigenem Link (praxis-mueller.therapiebuero.de)",
       "Jeder Therapeut bekommt eigene Subdomain. Patienten buchen online, füllen Erstaufnahme aus, erhalten Terminerinnerungen. Der Link wird auf Praxis-Website, in E-Mail-Signatur, auf Visitenkarte platziert → jeder Besuch der Subdomain ist AIDLER-Sichtbarkeit."),
      ("AI CORE", "AI SOAP-Notiz aus 2-Minuten-Diktat (Whisper + GPT-4o)",
       "Nach der Sitzung: Therapeut spricht 2 Minuten Zusammenfassung ins Handy. Whisper transkribiert. GPT-4o strukturiert in SOAP-Format (Subjektiv/Objektiv/Assessment/Plan) inklusive ICD-10-Code-Vorschlag. Speicherung verschlüsselt. Zeitersparnis: 20-30 Min/Tag."),
      ("INTEGRACJE", "KV-Direkt Abrechnung (Kassenärztliche Vereinigung Nord)",
       "Automatische Übermittlung der Abrechnungsquartale an KV Nord via KV-Connect-Schnittstelle. Kein manuelles Eintippen in das KV-Portal mehr. DATEV-Export mit Kostenstelle 4730 (Praxiseinnahmen GKV, §4 UStG-befreit). Entwicklungspartner: Gematik-API."),
      ("MOBILE-FIRST", "Offline-Terminkalender + Diktat-Notizen ohne Internet",
       "PWA mit vollständiger Offline-Funktionalität: Termine einsehen, Notizen diktieren (gespeichert lokal, sync wenn online). Kritisch für Therapeuten in Altbau-Praxen mit schlechtem WLAN. Kein Datenverlust bei Verbindungsausfall."),
      ("COMPLIANCE", "Automatisches Verzeichnis von Verarbeitungstätigkeiten (Art. 30 DSGVO)",
       "Automatisch geführtes VVT-Dokument: welche Patientendaten, Zweck, Rechtsgrundlage, Speicherdauer, Empfänger. Exportierbar als PDF für Datenschutzaudit. Löschfristen nach §10 HGB (10 Jahre) automatisch gesetzt. One-Click-Auskunft bei Betroffenenanfrage."),
      ("AUTOMATYZACJA", "Terminbestätigung + 24h-Erinnerung via SMS + E-Mail",
       "Nach Terminbuchung: sofortige Bestätigungs-SMS via Sinch DE (€0,07/SMS). 24h vorher: Erinnerung mit Absagelink. Absagerate sinkt von 23% auf unter 8%. Automatische Wartelisten-Benachrichtigung bei Absage. Konfigurierbar: SMS oder E-Mail oder beide."),
      ("ANALYTICS", "Auslastungs- und Umsatz-Dashboard mit GKV/PKV-Split",
       "Wöchentliche Auslastung (Soll vs. Ist), Umsatz nach Kassenart (GKV vs. PKV vs. Selbstzahler), Ausfallquote, durchschnittliche Sitzungsdauer. Jahresvergleich. 'Diese Woche gespart: 4,2h Verwaltungszeit = €336 bei €80/h.' Perfekter Testimonial-Generator."),
      ("ENTERPRISE", "Gruppenpraxis-Modus: mehrere Therapeuten, zentrales Sekretariat",
       "Bis 20 Therapeuten pro Account. Zentrales Sekretariat sieht alle Kalender, bucht Termine, verwaltet Warteliste. Therapeuten sehen nur eigene Patienten (RLS). SSO via Google Workspace. API für externe Wartelisten-Systeme. Zielkunde: MVZ, Psychosomatische Kliniken.")
    ],
    "quick_win": "SMS-Erinnerungen via Sinch: 3 Tage Entwicklung, sofort messbar (-15% Ausfälle), Kunden sehen ROI in Woche 1.",
    "big_bet": "KV-Direkt-Abrechnung — absoluter Moat, kein Konkurrent unter €300/Mo bietet das an."
  },
  {
    "name": "AngebotGPT",
    "tagline": "AI-Angebotsgenerator für Handwerker — PDF in 3 Minuten",
    "status": "Angebote für Handwerksbetriebe: Gewerk wählen, Positionen tippen, PDF raus.",
    "client": "Elektriker Petersen, Flensburg — verliert 3-4 Stunden/Woche an Angebote schreiben",
    "price_from": "€29/Mo (Starter)",
    "price_to": "€59/Mo (Pro) | €149/Mo (Agentur)",
    "improvements": [
      ("MONETYZACJA", "Digitale Unterschrift als Pro-Feature (DocuSign-Alternative, DE-konform)",
       "Kunde erhält Angebot per Link → unterschreibt digital (qualifizierte elektronische Signatur via skribble.com DE-API oder Namirial). Handwerker bekommt sofort Bestätigung. Rechtssicherheit nach eIDAS-Verordnung. Feature rechtfertigt Upgrade von €29 auf €59."),
      ("RETENCJA", "Angebots-Tracker: 'Wer hat Ihr Angebot geöffnet?'",
       "Jede PDF-Seite enthält unsichtbaren Tracking-Pixel (1x1 PNG via eigenem Server). Handwerker sieht in App: 'Petersen GmbH hat Angebot heute um 14:32 geöffnet (3x).' Push-Notification bei Öffnung. Handwerker kann sofort nachfassen. Conversion-Rate steigt um ~25%."),
      ("WIRUSOWOŚĆ", "Angebot-Footer: 'Erstellt mit AngebotGPT — kostenlos testen'",
       "Jede Rechnung/Angebot enthält Fußzeile mit Link. B2B-Viral: Empfänger (Bauleiter, Hausverwalter, andere Handwerker) sehen Produkt täglich. Opt-out für Pro-Kunden (White-Label). Schätzung: 1 Signup pro 40 Dokumente → 500 Dokumente/Mo = 12 neue Leads."),
      ("AI CORE", "Intelligente Preis-Empfehlung basierend auf PLZ + Marktdaten",
       "GPT-4o + eigene Preisdatenbank (crowdsourced aus anonymisierten Angeboten): 'In Ihrer Region (24943 Flensburg) liegt der Marktpreis für Steckdose bei €38-52. Ihr Preis: €38 — Sie liegen 15% unter Markt.' Handwerker kann Preise optimieren. Daten werden anonymisiert aggregiert."),
      ("INTEGRACJE", "Lexoffice / sevDesk Integration — Angebot → Rechnung in 1 Klick",
       "Akzeptiertes Angebot → automatisch als Rechnung in Lexoffice (API v1) oder sevDesk (REST API) angelegt. Keine Doppeleingabe. Zielgruppe: ~500.000 Lexoffice-Nutzer in DE. Co-Marketing möglich mit Lexoffice-Partnerprogramm."),
      ("MOBILE-FIRST", "Kamera-Scan für Materiallieferscheine → automatische Position",
       "Foto von Lieferschein → OCR via Google Cloud Vision API → Positionen und Preise automatisch ins Angebot übernommen. Handwerker fotografiert auf Baustelle → App erkennt Material → Position mit Preis angelegt. Zeitersparnis: 10 Min/Angebot."),
      ("COMPLIANCE", "GoBD-konforme Angebots-Archivierung (10 Jahre)",
       "Alle Angebote und Rechnungen werden GoBD-konform archiviert (Grundsätze ordnungsgemäßer Buchführung): unveränderlich, revisionssicher, 10 Jahre verfügbar. DATEV-Export im EXTF-Format. USP: 'Ihr Steuerberater freut sich.'"),
      ("AUTOMATYZACJA", "Follow-up E-Mail 3 Tage nach Angebotsversand",
       "Wenn Angebot nicht geöffnet oder nicht angenommen nach 72h: automatische Follow-up-E-Mail: 'Haben Sie unser Angebot erhalten? Bei Fragen stehe ich gerne zur Verfügung.' Konfigurierbar: an/aus, Zeitraum. Conversion-Rate-Erhöhung: +18% in A/B-Tests vergleichbarer Tools."),
      ("ANALYTICS", "Win-Rate Dashboard: welche Gewerke / Preisklassen gewinnen",
       "Statistik: Angebote gesamt vs. gewonnen vs. verloren. Win-Rate nach Gewerk, Preisklasse, Jahreszeit. 'Im Winter gewinnen Sie 60% Ihrer Heizungsangebote, im Sommer nur 20%.' Handwerker kann Kapazität besser planen. Benchmark: Ø Win-Rate DE Elektriker = 34%."),
      ("ENTERPRISE", "Agentur-Modus: Handwerkeragenturen verwalten 10+ Betriebe",
       "Handwerksinnungen, Franchise-Systeme, Handwerker-Genossenschaften: ein Account für alle Betriebe. Zentrale Preisliste die alle nutzen. Auswertung: welcher Betrieb hat beste Conversion. API für ERP-Anbindung. Preis: €149/Mo für bis zu 10 Betriebe.")
    ],
    "quick_win": "Angebots-Tracking-Pixel: 2 Tage Entwicklung, sofortiger WOW-Effekt für Kunden ('Ich sehe wann der Kunde liest!').",
    "big_bet": "Lexoffice/sevDesk-Integration via Partnerprogramm — Zugang zu 500.000 bestehenden Nutzern als Distribution-Kanal."
  },
  {
    "name": "SprachAgent",
    "tagline": "Voice AI für automatische Anrufannahme auf Deutsch",
    "status": "AI-Telefonassistent: nimmt Anrufe an, beantwortet Fragen, bucht Termine — 24/7.",
    "client": "Zahnarztpraxis Dr. Weber, Flensburg — 40 Anrufe/Tag, Rezeption überlastet",
    "price_from": "€99/Mo",
    "price_to": "€299/Mo (Professional) | €599/Mo (Klinik)",
    "improvements": [
      ("MONETYZACJA", "Per-Minute Pricing für Hochvolumen (ab 500 Min/Mo extra)",
       "Basisplan: 200 Minuten. Darüber: €0,15/Minute. Praxen mit hohem Anrufvolumen zahlen automatisch mehr. Keine Deckelung die Kunden frustriert — transparentes Nutzungsmodell. Durchschnitt Zahnarzt: 400 Min/Mo → €30 Zusatz."),
      ("RETENCJA", "Wöchentlicher Anruf-Report: 'Themen, Spitzenzeiten, verpasste Anrufe'",
       "Montags 9 Uhr: automatischer Report. Top 5 Anrufthemen (Termin/Rezept/Abrechnung/Auskunft/Sonstiges). Spitzenzeiten (Heatmap). Anzahl verpasster Anrufe BEVOR SprachAgent eingeführt wurde vs. heute. ROI-Nachweis jede Woche."),
      ("WIRUSOWOŚĆ", "Patienten-Feedback nach Anruf: 'War der Assistent hilfreich?' (1-5★)",
       "Nach jedem AI-Anruf: SMS mit Bewertungslink (1 Tap). Bewertungen aggregiert im Dashboard. Praxis kann Testimonials nutzen: 'Unsere Patienten geben dem Assistenten 4,8★.' Referral-Mechanismus: bei 5★ optional 'Empfehlen Sie uns weiter?'"),
      ("AI CORE", "Praxisspezifisches Fein-Training auf Behandlungsangebot + Preise",
       "Onboarding: Praxis lädt eigene FAQ hoch (PDF, Website-URL). GPT-4o wird mit diesen Daten via Fine-Tuning oder RAG (Retrieval Augmented Generation, LangChain + pgvector) trainiert. Assistent kennt alle Behandlungen, Preise, Versicherungsdetails der Praxis. Moat: je länger Nutzung, desto besser das Modell."),
      ("INTEGRACJE", "Doctena / Doctolib / Jameda Termin-Sync",
       "Bei Terminvereinbarung via Sprachassistent: direkte Buchung in Doctena (DE-Marktführer Arzt), Doctolib (wächst in DE), oder eigenes Calender-System via iCal. Kein manuelles Übertragen. Für Zahnärzte: Integration mit Dampsoft/DS-Win (Praxissoftware-Marktführer DE)."),
      ("MOBILE-FIRST", "Live-Abhören + Eingreifen in Echtzeit (Supervisor-Modus)",
       "Rezeptionistin sieht in App: Anruf läuft gerade, Thema: Terminanfrage. Kann live zuhören ohne dass Anrufer es hört. Bei Bedarf: einen Knopf und sie übernimmt das Gespräch nahtlos. Kombination AI + Mensch. Kritisch für sensible Themen (Krisensituationen in Praxis)."),
      ("COMPLIANCE", "DSGVO-konforme Anruf-Aufzeichnung mit explizitem Opt-in",
       "Vor Aufzeichnung: 'Dieser Anruf wird für Qualitätszwecke aufgezeichnet. Drücken Sie 1 zum Zustimmen.' Aufzeichnungen verschlüsselt, nur für Praxis zugänglich, automatisch nach 30 Tagen gelöscht (konfigurierbar). Transkripte lokal verarbeitet (Whisper on-premise Option). BÄO-konform."),
      ("AUTOMATYZACJA", "Automatischer Rückruf bei verpasstem Anruf (innerhalb 2 Stunden)",
       "Wenn AI den Anrufer nicht zufriedenstellen kann → Ticket angelegt. Wenn Praxis-Mitarbeiter wieder verfügbar → automatischer Rückruf-Reminder + optionaler Auto-Rückruf via Twilio Programmable Voice. Kein verpasster Patient mehr."),
      ("ANALYTICS", "Cost-per-Call Rechner: 'SprachAgent vs. Vollzeitkraft'",
       "Dashboard zeigt: Anzahl Anrufe/Mo × 3 Min Ø × €0,45/Min (Assistentinnen-Minutenpreis) = Kosten Mensch. SprachAgent-Kosten. Ersparnis. Bei 1.000 Anrufen/Mo: €1.350 Personalkosten vs. €299 SprachAgent = €1.051 Ersparnis. Dieser ROI verkauft sich selbst."),
      ("ENTERPRISE", "Multi-Praxis Klinik-Modus + Weiterleitungs-Routing",
       "Klinik mit 10 Fachärzten: zentrales Telefon → AI erkennt ob Kardiologie, Orthopädie oder Dermatologie → leitet an richtigen Assistent weiter. Jede Abteilung hat eigenes AI-Training. Zentrales Reporting. SSO. Preis: €599/Mo. Zielkunde: MVZ, Rehakliniken, Unikliniken.")
    ],
    "quick_win": "Cost-per-Call Dashboard: 2 Tage, ist das stärkste Verkaufsargument — zeigt ROI in Euro.",
    "big_bet": "Doctena/Damsoft-Integration — bindet Produkt untrennbar an Praxis-Workflow, Churn nahezu 0."
  },
  {
    "name": "BewertungsKI",
    "tagline": "Automatisches Google-Review-Management mit AI-Antworten auf Deutsch",
    "status": "SMS-Bewertungsanfragen + AI-generierte Antworten auf Google Reviews.",
    "client": "Friseur 'Stil & Art', Flensburg — 3,8★, antwortet nie auf schlechte Bewertungen",
    "price_from": "€49/Mo",
    "price_to": "€99-149/Mo (Business)",
    "improvements": [
      ("MONETYZACJA", "Bewertungs-Boost Kampagne als einmaliger Upsell (€149 setup)",
       "Einmalige Kampagne: Kundenliste hochladen → BewertungsKI sendet personalisierten SMS-Blast an Bestandskunden → Ziel: +20 Bewertungen in 2 Wochen. Ergebnis messbar. Einmalig €149 + danach Monatsflatrate. Conversion bei bestehenden Kunden: ~60%."),
      ("RETENCJA", "Wöchentlicher Briefing-Report (Montag 8 Uhr, 1 Seite)",
       "Automatischer E-Mail-Report: neue Bewertungen, Durchschnittsnote-Entwicklung, beste/schlechteste Review der Woche, AI-generierte Handlungsempfehlung. So simpel dass Besitzer wirklich liest. Öffnungsrate >70% wenn personalisiert."),
      ("WIRUSOWOŚĆ", "'Powered by BewertungsKI' auf QR-Code-Standup",
       "Jeder Tisch-Aufsteller/QR-Code für Bewertungen hat kleines AIDLER-Logo. Andere Gastronomen die das Logo sehen → neugierig → Google. B2B-Viral in lokaler Gastro-Community."),
      ("AI CORE", "Tone-Matching: AI antwortet im Stil des Besitzers",
       "Onboarding: Besitzer schreibt 3-5 Beispiel-Antworten. GPT-4o analysiert Stil, Tonalität, Formulierungen. Alle künftigen AI-Antworten klingen wie der Besitzer selbst — nicht wie generischer Bot. Moat: schwer zu kopieren, je mehr Stil-Training desto besser."),
      ("INTEGRACJE", "Tripadvisor + Booking.com + Facebook Reviews",
       "Erweiterung von Google auf alle relevanten Plattformen via deren APIs. Zentrale Inbox. Besonders für Hotels: Booking.com-Bewertungen sind kritisch (66% der Buchungsentscheidungen). Für Restaurants: Tripadvisor unerlässlich."),
      ("MOBILE-FIRST", "One-Tap Antwort-Bestätigung auf Mobile",
       "AI schreibt Antwort → Push-Notification → Besitzer tippt 1x 'Senden' oder 'Anpassen'. Unter 10 Sekunden. Keine App öffnen, kein Login. Response-Time <2 Stunden statt 2 Wochen. Das allein ist den Preis wert."),
      ("COMPLIANCE", "DSGVO-konformes SMS-System mit Opt-out-Management",
       "Sinch DE oder Telekom MMS API. Opt-out in jeder SMS. Opt-out-Liste automatisch verwaltet. Keine Wiederholung an abgemeldete Nummern. Einwilligungs-Nachweis exportierbar. Wichtig: ohne das riskiert Kunde €50.000 DSGVO-Bußgeld."),
      ("AUTOMATYZACJA", "Post-Service SMS nach Terminende (automatisch via Kalender-Hook)",
       "Integration mit Buchungssystem (z.B. Plancraft, Fresha für Friseure, Timify): Termin endet → 2 Stunden später automatisch SMS: 'Wie war Ihr Besuch bei uns? 30 Sek. Feedback: [Link]'. Kein manuelles Versenden. Bewertungsrate 5x höher als manuelle Anfragen."),
      ("ANALYTICS", "Keyword-Cloud: Was Kunden wirklich denken",
       "NLP-Analyse aller Bewertungen: häufigste positive Wörter ('freundlich', 'schnell', 'sauber'), häufigste negative ('Wartezeit', 'teuer', 'unpünktlich'). Trend-Vergleich: dieser Monat vs. letzter Monat. Konkurrenz-Analyse: was loben Kunden bei Top-3-Konkurrenten."),
      ("ENTERPRISE", "Filial-Management für Ketten (Bäckerei, Friseur, Fitness)",
       "Ein Dashboard, alle Filialen. Bewertungs-Ranking nach Filiale. Zentrale Antwort-Templates. Franchise-Controlling: jede Filiale hat Mindest-Bewertungsziel. Push bei Unterschreitung. Preis: €299/Mo für bis zu 10 Filialen. Zielkunde: BackWerk, Mc Clean, Studios.")
    ],
    "quick_win": "One-Tap Push-Antwort: 3 Tage Entwicklung, dramatisch reduziert Response-Time, sichtbarer WOW für Kunden.",
    "big_bet": "Tone-Matching AI: schafft echten Moat + emotionale Bindung ('Das bin ich, das klingt wie ich')."
  }
]

for prod in PRODUCTS:
    doc = Document()
    doc = style_doc(doc)
    
    # Cover
    header_block(doc, prod["name"], prod["tagline"], prod["price_from"], prod["price_to"], prod["client"])
    add_divider(doc)
    
    add_h2(doc, "Aktueller Stand")
    add_body(doc, prod["status"])
    
    add_h2(doc, "10 Software-Verbesserungen")
    
    EMO = {"MONETYZACJA":"💰","RETENCJA":"🔄","WIRUSOWOŚĆ":"🦠","AI CORE":"🤖",
           "INTEGRACJE":"🔗","MOBILE-FIRST":"📱","COMPLIANCE":"🛡️","AUTOMATYZACJA":"⚙️",
           "ANALYTICS":"📊","ENTERPRISE":"🏢"}
    COLORS = {"MONETYZACJA":GREEN,"RETENCJA":ACCENT,"WIRUSOWOŚĆ":RGBColor(0xDB,0x27,0x77),
              "AI CORE":RGBColor(0x0E,0xA5,0xE9),"INTEGRACJE":ORANGE,
              "MOBILE-FIRST":RGBColor(0x10,0xB9,0x81),"COMPLIANCE":RGBColor(0x64,0x74,0x8B),
              "AUTOMATYZACJA":RGBColor(0xF5,0x9E,0x0B),"ANALYTICS":RGBColor(0x8B,0x5C,0xF6),
              "ENTERPRISE":RGBColor(0xEF,0x44,0x44)}
    
    for i, (cat, title, desc) in enumerate(prod["improvements"], 1):
        emo = EMO.get(cat, "•")
        clr = COLORS.get(cat, ACCENT)
        add_h3(doc, f"{i}. {emo} [{cat}] — {title}", clr)
        add_body(doc, desc)
    
    add_divider(doc)
    p = doc.add_paragraph()
    r = p.add_run("⚡ Quick Win (1 Woche): ")
    r.font.bold = True; r.font.color.rgb = GREEN
    r2 = p.add_run(prod["quick_win"])
    r2.font.color.rgb = DARK
    
    p2 = doc.add_paragraph()
    r3 = p2.add_run("🎯 Big Bet (1 Quartal): ")
    r3.font.bold = True; r3.font.color.rgb = ACCENT
    r4 = p2.add_run(prod["big_bet"])
    r4.font.color.rgb = DARK
    
    # Footer
    doc.add_paragraph()
    pf = doc.add_paragraph()
    rf = pf.add_run(f"AIDLER · Rikardo Adler · Flensburg 2026 · aidler.de")
    rf.font.size = Pt(9); rf.font.color.rgb = RGBColor(0x94,0xA3,0xB8)
    pf.alignment = WD_ALIGN_PARAGRAPH.CENTER
    
    fname = f"/app/AIDLER_MASTER_PACK/6_10_Verbesserungen/{prod['name']}_10_Verbesserungen.docx"
    doc.save(fname)
    print(f"✓ {prod['name']}")

print("✓ ALL 10-improvements docs generated")
