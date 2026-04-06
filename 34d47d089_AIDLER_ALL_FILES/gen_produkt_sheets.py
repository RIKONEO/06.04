import sys
sys.path.insert(0, '/app')
from generate_master_pack import *

PRODUCTS_FULL = [
  ("HandwerkPro","Auftragsmanagement für Handwerksbetriebe","🔨","F97316",
   "Elektriker, Klempner, HVAC, Reinigung, Gartenbau","€79/Mo Starter · €149/Mo Team · €299/Mo Business",
   ["Aufträge anlegen & zuweisen (30 Sek.)","Kundenkartei mit vollständiger History","Rechnungen in 30 Sekunden","DATEV-Export für Steuerberater","Mitarbeiter-App (Route + Aufgaben)","AI-Spracherfassung für Aufträge","WhatsApp-Tagesdigest um 7:30h","Google Calendar Sync"],
   "Wer täglich mit WhatsApp-Chaos, Excel-Tabellen und Zetteln kämpft — und Aufträge verliert weil Rechnungen zu spät kommen.",
   "€1.280/Mo bei 16h Verwaltungsaufwand/Woche á €80/h. HandwerkPro kostet €149."),
   
  ("BewertungsKI","Google Review Management mit AI","⭐","6366F1",
   "Restaurant, Café, Friseur, Arztpraxis, Hotel","€49/Mo Starter · €99/Mo Business · €299/Mo Agentur",
   ["Automatische SMS nach jedem Besuch","AI-Antworten auf alle Bewertungen","Tone-Matching: AI klingt wie der Besitzer","Sentiment-Analyse & Alerts","QR-Code-Generator für Tische","Wöchentlicher Report","Competitor-Monitoring","Multi-Plattform: Google + TripAdvisor + Facebook"],
   "Wer unter 4★ hat, selten auf Bewertungen antwortet, oder manuell SMS an Kunden schickt.",
   "1 gewonnener Tisch/Tag durch bessere Sichtbarkeit = €50/Tag = €1.500/Mo. BewertungsKI kostet €99."),

  ("TherapieBüro","DSGVO-konformes Praxismanagement","🧠","14B8A6",
   "Psychotherapeuten, Heilpraktiker, Coaches","€49/Mo Solo · €99/Mo Praxis · €199/Mo Klinik",
   ["Terminbuchung 24/7 online","SMS-Erinnerungen (reduziert Ausfälle 23% → 8%)","AI SOAP-Notizen aus 2-Min-Diktat","GKV + PKV Abrechnung automatisch","DATEV-Export (§4 UStG-befreit)","KV-Direkt-Übermittlung","DSGVO VVT-Dokumentation auto","Patientenportal mit eigenem Link"],
   "Therapeut in Einzelpraxis mit 15-30 Patienten, der 4-6h/Woche mit Abrechnung und Verwaltung verbringt.",
   "4h/Woche × €80/h × 4 Wochen = €1.280 Mehrwert. TherapieBüro kostet €99."),

  ("AngebotGPT","AI-Angebotsgenerator für Handwerker","✍️","22C55E",
   "Alle Gewerke: Elektriker, Klempner, Bau, Gartenbau, HVAC","€29/Mo Starter · €59/Mo Pro",
   ["5 Gewerke-Vorlagen (50+ Positionen)","Preiskalkulation live","AI-Angebotstext generieren","PDF-Export druckfertig","Digitale Unterschrift (eIDAS)","Angebots-Tracking (Öffnungs-Push)","Lexoffice/sevDesk Integration","GoBD-konforme Archivierung 10 Jahre"],
   "Handwerker der Aufträge verliert weil er zu langsam oder gar kein Angebot schreibt.",
   "1 gewonnener Auftrag/Monat durch schnelleres Angebot = €500-2.000. AngebotGPT kostet €59."),

  ("SprachAgent","AI-Telefonassistent auf Deutsch","📞","F59E0B",
   "Arztpraxis, Zahnarzt, Tierarzt, Handwerksbetrieb","€99/Mo Basic · €149/Mo Pro · €299/Mo Professional",
   ["Anrufannahme 24/7 auf Deutsch","Terminbuchung direkt in Kalender","FAQ-Beantwortung (praxisspezifisch)","Eskalation bei Notfällen","Live-Monitoring für Rezeption","Wöchentlicher Anruf-Report","DSGVO-konform, Server DE","Integration Doctena/Doctolib"],
   "Praxis mit 30+ Anrufen täglich, überlasteter Rezeption, oder Betrieb ohne Sekretariat.",
   "8-12 verpasste Anrufe/Tag × €50 Patientenwert = €400-600/Tag Verlust. SprachAgent kostet €149."),

  ("FreelancerBüro","All-in-One für Selbstständige","💼","6366F1",
   "IT-Freelancer, Designer, Texter, Berater","€29/Mo Starter · €49/Mo Pro",
   ["Rechnungen nach §14 UStG","Kleinunternehmer + Regelbesteuerung","DATEV-Export für Steuerberater","Vertragsvorlagen DE-konform","Zeiterfassung + Stundennachweis","E-Rechnungs-Format (ZUGFeRD)","Jahresübersicht für Steuererklärung","AI-Textbausteine für Angebote"],
   "Selbstständiger der Excel für Rechnungen nutzt oder Steuerberater zu viel zahlt.",
   "2h/Woche Verwaltungszeit × 48 Wochen × €60/h = €5.760/Jahr gespart. FreelancerBüro: €49/Mo."),

  ("FotografenBüro","CRM + Booking für Fotografen","📸","A78BFA",
   "Hochzeitsfotografen, Business-Fotografen, Videografen","€29/Mo Starter · €49/Mo Pro",
   ["Online-Buchungssystem mit Deposit","Galerie-Lieferung (verschlüsselt)","Vertragsvorlagen für Fotografie","Rechnungen mit Steuer-Handling","Kundenkartei mit Projekt-History","Shot-List Generator (AI)","Behind-the-scenes Content-Ideen","Equipment-Tracking"],
   "Fotograf der Anfragen per E-Mail bearbeitet, Verträge in Word schreibt und Galerien per WeTransfer schickt.",
   "5h/Woche Admin × €80/h = €400/Wo = €1.600/Mo gespart. FotografenBüro: €49."),

  ("MenuAI","Digitales Menü für Gastronomie","🍽️","EF4444",
   "Restaurant, Café, Bar, Hotel — besonders Tourismusregionen","€29/Mo · €79/Mo (multilingual)",
   ["QR-Code-Menü ohne App","Mehrsprachig DE/EN/DK (wichtig Flensburg/Grenzgebiet)","Allergene automatisch markiert","Saisonale Updates in 2 Minuten","Bestellungen direkt zum Tisch","Tageskarte als Push-Benachrichtigung","Google My Business Menü-Sync","Print-PDF für physisches Menü"],
   "Restaurant im Tourismus-Gebiet (Flensburg, Ostsee) mit internationalem Publikum, papiernen Menüs.",
   "Menü-Druck €200-500/Saison gespart. Mehr Umsatz durch bessere UX für ausländische Gäste."),
]

for prod, tagline, icon, color_hex, target, pricing, features, icp, roi in PRODUCTS_FULL:
    doc = Document()
    doc = style_doc(doc)
    
    r,g,b = int(color_hex[:2],16), int(color_hex[2:4],16), int(color_hex[4:],16)
    clr = RGBColor(r,g,b)
    
    # Header
    p_icon = doc.add_paragraph()
    ri = p_icon.add_run(f"{icon}  {prod}")
    ri.font.size = Pt(28); ri.font.bold = True; ri.font.color.rgb = clr
    
    p_tag = doc.add_paragraph()
    rt = p_tag.add_run(tagline)
    rt.font.size = Pt(14); rt.font.italic = True; rt.font.color.rgb = RGBColor(0x64,0x74,0x8B)
    
    p_ai = doc.add_paragraph()
    ra = p_ai.add_run("by AIDLER · Rikardo Adler · Flensburg 2026")
    ra.font.size = Pt(10); ra.font.color.rgb = RGBColor(0x94,0xA3,0xB8)
    
    add_divider(doc)
    
    # KEY INFO TABLE
    table = doc.add_table(rows=1, cols=3)
    table.style = 'Table Grid'
    for c, (l, v) in zip(table.rows[0].cells, [("🎯 ZIELKUNDE",target),("💰 PREISE",pricing),("📈 ROI FÜR KUNDE",roi[:60]+"...")]):
        cp = c.paragraphs[0]
        cr = cp.add_run(l+"\n")
        cr.font.bold = True; cr.font.size = Pt(8); cr.font.color.rgb = clr
        cr2 = cp.add_run(v)
        cr2.font.size = Pt(9)
    doc.add_paragraph()
    
    # FEATURES
    add_h2(doc, "Kern-Features", clr)
    for i, feat in enumerate(features, 1):
        p = doc.add_paragraph()
        r1 = p.add_run(f"✓  {feat}")
        r1.font.color.rgb = DARK; r1.font.size = Pt(11)
        p.paragraph_format.space_after = Pt(3)
    
    # ICP
    add_h2(doc, "Idealer Kunde (ICP)", clr)
    add_body(doc, icp)
    
    # ROI
    add_h2(doc, "ROI-Kalkulation", clr)
    p_roi = doc.add_paragraph()
    r_roi = p_roi.add_run(roi)
    r_roi.font.size = Pt(12); r_roi.font.bold = True; r_roi.font.color.rgb = GREEN
    p_roi.paragraph_format.left_indent = Cm(0.5)
    
    # PITCH
    add_h2(doc, "30-Sekunden-Pitch", clr)
    pitch_map = {
        "AngebotGPT": "Sie verlieren Aufträge weil Ihr Angebot zu spät kommt. AngebotGPT erstellt es in 3 Minuten — beim Kunden, auf dem Handy, mit PDF und Unterschrift.",
        "BewertungsKI": "93% Ihrer Kunden lesen Google-Bewertungen bevor sie anrufen. BewertungsKI sammelt automatisch neue Sterne und antwortet auf Bewertungen — ohne Ihren Aufwand.",
        "HandwerkPro": "Schluss mit WhatsApp-Chaos und Excel. HandwerkPro: Auftrag, Mitarbeiter, Rechnung, DATEV — alles in einer App, auf dem Handy.",
        "TherapieBüro": "GKV-Abrechnung, Sessionnotizen, Terminbuchung — TherapieBüro übernimmt alles. DSGVO-konform, Server Deutschland, ab €49/Monat.",
        "SprachAgent": "Jeder verpasste Anruf ist ein verlorener Patient. SprachAgent nimmt jeden Anruf an — 24/7, auf Deutsch, kennt Ihre Praxis, bucht Termine automatisch.",
        "FreelancerBüro": "Excel für Rechnungen? FreelancerBüro macht das professionell: Rechnung in 30 Sekunden, DATEV-Export, Verträge — alles DSGVO-konform.",
        "FotografenBüro": "Keine mehr Anfragen per E-Mail, Verträge in Word, Galerien per WeTransfer. FotografenBüro: Buchung, Vertrag, Galerie, Rechnung — in einer App.",
        "MenuAI": "Papiermenüs drucken kostet €500 pro Saison — und dann ändert sich der Preis. MenuAI: QR-Code, mehrsprachig DE/EN/DK, in 2 Minuten aktualisiert.",
    }
    p_pitch = doc.add_paragraph()
    rp = p_pitch.add_run(f'"{pitch_map.get(prod, "Spart Zeit, spart Geld, spart Nerven.")}"')
    rp.font.size = Pt(13); rp.font.italic = True; rp.font.color.rgb = clr
    p_pitch.paragraph_format.left_indent = Cm(0.5)
    
    add_divider(doc)
    pf = doc.add_paragraph()
    rf = pf.add_run(f"AIDLER · {prod} · aidler.de · Rikardo Adler · Flensburg 2026")
    rf.font.size = Pt(9); rf.font.color.rgb = RGBColor(0x94,0xA3,0xB8)
    pf.alignment = WD_ALIGN_PARAGRAPH.CENTER
    
    fname = f"/app/AIDLER_MASTER_PACK/5_Produktbeschreibungen/{prod}_Produktblatt.docx"
    doc.save(fname)
    print(f"✓ {prod}")

print("✓ ALL product sheets done")
