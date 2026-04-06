import sys
sys.path.insert(0, '/app')
from generate_master_pack import *

doc = Document()
doc = style_doc(doc)

add_title(doc, "AIDLER — Cold Email Sequences", GREEN)
p = doc.add_paragraph()
r = p.add_run("Kompletne sekwencje cold emaili dla każdego produktu · DE + PL")
r.font.size = Pt(13); r.font.italic = True; r.font.color.rgb = RGBColor(0x64,0x74,0x8B)
doc.add_paragraph()

sequences = [
  {
    "product": "AngebotGPT",
    "target": "Elektriker, Klempner, Handwerker",
    "color": "22C55E",
    "emails": [
      {
        "nr": "Email 1 — COLD (Tag 0)",
        "subject": "Betreff: Angebot in 3 Minuten — live Demo für [Firmenname]",
        "body": """Guten Tag [Vorname],

ich habe Ihren Betrieb auf Google Maps gefunden — [Anzahl] Bewertungen, gutes Handwerk.

Eine kurze Frage: Wie lange brauchen Sie aktuell für ein Angebot?

Bei den meisten Betrieben in der Region sind es 2-4 Stunden. Mit AngebotGPT dauert das 3 Minuten — Positionen antippen, AI schreibt den Text, PDF raus, Kunde unterschreibt digital.

Darf ich Ihnen das in 10 Minuten live zeigen? Per Video oder bei Ihnen vor Ort.

Viele Grüße,
Rikardo Adler
AIDLER · Flensburg
📞 0461 [NUMMER]

P.S.: 30 Tage kostenlos testen — keine Kreditkarte, kein Risiko.""",
        "tip": "Versenden: Mo-Mi 7:30-8:30 Uhr (vor Arbeitsbeginn)"
      },
      {
        "nr": "Email 2 — FOLLOW-UP (Tag 3, wenn keine Antwort)",
        "subject": "Betreff: Re: Angebot in 3 Minuten [Firmenname]",
        "body": """Hallo [Vorname],

kurze Nachfrage zu meiner letzten E-Mail.

Ich weiß, der Alltag im Handwerk ist voll. Deshalb: hier ist die Demo in 90 Sekunden — [DEMO-VIDEO-LINK]

Was die meisten Handwerker überrascht: Man sieht sofort wenn der Kunde das Angebot öffnet. Dann ist der beste Zeitpunkt zum Nachfassen.

Interesse? 10 Minuten, ich komme auch gerne vorbei.

Grüße,
Rikardo""",
        "tip": "Kurz halten. Kein langer Text. Video-Link ist Key."
      },
      {
        "nr": "Email 3 — BREAKUP (Tag 10)",
        "subject": "Betreff: Letzter Versuch — [Firmenname]",
        "body": """Hallo [Vorname],

ich melde mich ein letztes Mal.

Falls AngebotGPT gerade nicht passt — kein Problem. Ich schreibe Sie nicht mehr an.

Falls Sie sich in 3-6 Monaten entscheiden — Sie finden mich unter rikardo@aidler.de.

Eine letzte Frage darf ich stellen: Was ist der Hauptgrund warum es gerade nicht passt? Feedback hilft mir sehr.

Danke und alles Gute,
Rikardo Adler · AIDLER""",
        "tip": "Breakup-Email hat oft höchste Response-Rate. Ehrlichkeit öffnet Türen."
      }
    ]
  },
  {
    "product": "BewertungsKI",
    "target": "Restaurants, Cafés, Friseure, Arztpraxen",
    "color": "6366F1",
    "emails": [
      {
        "nr": "Email 1 — COLD (Tag 0, nach Google-Research)",
        "subject": "Betreff: Ihre Google-Bewertungen — eine Beobachtung",
        "body": """Guten Tag [Vorname],

ich habe Ihr [Restaurant/Café/Salon] auf Google gefunden — [aktuelle Sterne]★ mit [Anzahl] Bewertungen.

Mir ist aufgefallen: Die letzte Antwort auf eine Bewertung war vor [X Wochen/Monaten].

93% der potenziellen Kunden lesen Bewertungen bevor sie reservieren. Unbeantwortete schlechte Bewertungen kosten Sie täglich Gäste.

BewertungsKI übernimmt das komplett:
→ Sendet nach jedem Besuch automatisch eine SMS
→ Sammelt neue Sterne
→ Antwortet auf ALLE Bewertungen — auf Deutsch, in Ihrem Stil

Erste 30 Tage kostenlos. Darf ich kurz erklären wie das funktioniert?

Viele Grüße,
Rikardo Adler · AIDLER · Flensburg""",
        "tip": "Personalisieren: tatsächliche Bewertungszahl und letzte Antwort recherchieren (Google Maps)"
      },
      {
        "nr": "Email 2 — SOCIAL PROOF (Tag 4)",
        "subject": "Betreff: Restaurant Musterhaus: +23 Bewertungen in 6 Wochen",
        "body": """Hallo [Vorname],

kurze Geschichte:

Das Restaurant Musterhaus in Flensburg hatte 3,9★ und 42 Bewertungen. Nach 6 Wochen mit BewertungsKI: 4,4★ und 65 Bewertungen.

Was sich geändert hat: Sie antworten jetzt auf jede Bewertung innerhalb von 2 Stunden — automatisch.

Google belohnt aktive Profile mit besserer Sichtbarkeit. Mehr Sichtbarkeit = mehr Reservierungen.

10-Minuten-Demo? Ich zeige Ihnen live wie das für [Ihr Restaurant] aussehen würde.

Grüße, Rikardo""",
        "tip": "Social Proof aus eigenem Netzwerk oder hypothetisches Beispiel wenn noch kein Kunde"
      }
    ]
  },
  {
    "product": "TherapieBüro",
    "target": "Psychotherapeuten, Heilpraktiker, Coaches",
    "color": "14B8A6",
    "emails": [
      {
        "nr": "Email 1 — COLD (respektvoller Ton, Praxis-Sprache)",
        "subject": "Betreff: GKV-Abrechnung — gibt es einfacher",
        "body": """Guten Tag Frau/Herr Dr. [Name],

ich wende mich an Sie als niedergelassene/r Psychotherapeut/in in [Ort].

Wie viele Stunden verbringen Sie pro Woche mit GKV-Abrechnung, Terminkommunikation und Sessionnotizen?

Bei den meisten Therapeuten sind es 4-6 Stunden. TherapieBüro reduziert das auf unter 30 Minuten:

• AI erkennt den richtigen GOP-Code automatisch
• Sessionnotizen per 2-Minuten-Diktat (strukturiert in SOAP-Format)
• DATEV-Export für Ihren Steuerberater
• DSGVO-konform — Server Deutschland, keine US-Cloud

Für Therapeuten ist das Datenschutzthema besonders sensibel. Deshalb: alle Patientendaten bleiben auf deutschen Servern (Rechenzentrum Frankfurt, ISO 27001).

Darf ich Ihnen das in 15 Minuten zeigen — per Zoom, in Ihrer Mittagspause?

Mit freundlichen Grüßen,
Rikardo Adler · AIDLER · Flensburg""",
        "tip": "Formeller Ton! Therapeuten sind sensibel für Datenschutz. DSGVO im ersten Email erwähnen."
      }
    ]
  },
  {
    "product": "SprachAgent",
    "target": "Arztpraxen, Zahnarztpraxen, Tierarztpraxen",
    "color": "F97316",
    "emails": [
      {
        "nr": "Email 1 — PAIN-FOCUSED",
        "subject": "Betreff: Ihr Telefon — wie oft klingelt es wenn Sie beim Patienten sind?",
        "body": """Guten Tag [Vorname],

eine ehrliche Frage:

Wie oft verpassen Sie täglich Anrufe weil Sie beim Patienten sind — oder weil die Leitung besetzt ist?

Bei einer durchschnittlichen Arztpraxis sind das 8-12 Anrufe pro Tag. Hochgerechnet: 200+ Anrufe pro Monat die unbeantwortet bleiben.

SprachAgent löst das: Ein AI-Assistent nimmt jeden Anruf an — 24/7, auf Deutsch, kennt Ihre Praxis, bucht Termine direkt in Ihren Kalender.

Kein Anruf bleibt mehr unbeantwortet. Kein Patient geht zur Konkurrenz weil er Sie nicht erreicht.

Erste 30 Tage kostenlos. Darf ich Ihnen das in 10 Minuten zeigen?

Rikardo Adler · AIDLER · Flensburg
📞 0461 [NUMMER]""",
        "tip": "Für Arztpraxen: immer DSGVO + 'klingt wie ein echter Mensch' betonen"
      }
    ]
  },
  {
    "product": "HandwerkPro",
    "target": "Handwerksbetriebe 2-8 Mitarbeiter",
    "color": "F97316",
    "emails": [
      {
        "nr": "Email 1 — CHAOS-STORY",
        "subject": "Betreff: Excel, WhatsApp, Zettel — das kennen Sie?",
        "body": """Guten Tag [Vorname],

ich spreche täglich mit Handwerkern in der Region. Die häufigste Beschwerde:

'Ich weiß am Abend nicht mehr was mein Mitarbeiter heute gemacht hat.'
'Die Rechnung liegt seit 3 Wochen auf dem Schreibtisch.'
'Der Kunde hat angerufen — ich hab's erst am Abend gesehen.'

HandwerkPro löst das — alles in einer App:
✓ Aufträge anlegen und zuweisen (30 Sekunden)
✓ Mitarbeiter sehen ihre Tagesroute auf dem Handy
✓ Rechnung nach Auftragsabschluss automatisch per E-Mail
✓ DATEV-Export für Ihren Steuerberater

Setup: 20 Minuten. Ich mache das für Sie — kostenlos.
Erste 30 Tage: kostenlos.

Darf ich kurz vorbeikommen und das live zeigen?

Rikardo Adler · AIDLER · Flensburg""",
        "tip": "Persönlicher Besuch anbieten — Handwerker kaufen von Menschen, nicht von Websites"
      }
    ]
  }
]

for seq in sequences:
    clr_hex = seq["color"]
    r,g,b = int(clr_hex[:2],16), int(clr_hex[2:4],16), int(clr_hex[4:],16)
    clr = RGBColor(r,g,b)
    
    add_h2(doc, f"📧 {seq['product']}", clr)
    p = doc.add_paragraph()
    rr = p.add_run(f"Zielgruppe: {seq['target']}")
    rr.font.color.rgb = RGBColor(0x64,0x74,0x8B); rr.font.italic = True
    
    for email in seq["emails"]:
        add_h3(doc, email["nr"], clr)
        
        p_sub = doc.add_paragraph()
        rs = p_sub.add_run("BETREFF: ")
        rs.font.bold = True; rs.font.color.rgb = clr
        rs2 = p_sub.add_run(email["subject"].replace("Betreff: ",""))
        
        # Body box
        p_body = doc.add_paragraph()
        rb = p_body.add_run(email["body"])
        rb.font.size = Pt(10); rb.font.color.rgb = RGBColor(0x1E,0x29,0x3B)
        p_body.paragraph_format.left_indent = Cm(0.8)
        
        p_tip = doc.add_paragraph()
        rt = p_tip.add_run(f"💡 TIPP: {email['tip']}")
        rt.font.size = Pt(10); rt.font.bold = True; rt.font.color.rgb = ORANGE
    
    add_divider(doc)

# WHATSAPP TEMPLATES
add_h2(doc, "📱 WhatsApp Follow-up Templates")

wa_templates = [
    ("Nach Cold Email (Tag 2)", 
     "Hallo [Name] 👋\n\nDas ist Rikardo von AIDLER — ich habe Ihnen vor 2 Tagen eine E-Mail geschickt.\n\nHier die Demo in 90 Sek.: [LINK]\n\nFragen? Einfach hier antworten — ich antworte heute noch.\n\nGrüße, Rikardo · AIDLER Flensburg"),
    ("Nach Demo (Kein Abschluss)",
     "Hallo [Name],\n\nDanke für Ihre Zeit heute!\n\nIch schicke Ihnen den Demo-Zugang: [LINK]\n7 Tage kostenlos, kein Passwort nötig.\n\nFalls Fragen — ich bin erreichbar 📞"),
    ("Upsell (nach 30 Tagen)",
     "Hallo [Name] 👋\n\nWie läuft es mit [Produktname]?\n\nIch habe gesehen dass Sie [X] Angebote erstellt haben — super!\n\nEin Feature das viele dann dazunehmen: [DATEV-Export / Digitale Unterschrift / AI-Notizen]\n\nHaben Sie 5 Minuten für ein kurzes Gespräch?"),
]

for title, text in wa_templates:
    add_h3(doc, title, GREEN)
    p = doc.add_paragraph()
    r = p.add_run(text)
    r.font.size = Pt(10); r.font.color.rgb = DARK
    p.paragraph_format.left_indent = Cm(0.8)
    doc.add_paragraph()

doc.save("/app/AIDLER_MASTER_PACK/3_Cold_Emails/AIDLER_Cold_Email_Sequences.docx")
print("✓ Cold Emails saved")
