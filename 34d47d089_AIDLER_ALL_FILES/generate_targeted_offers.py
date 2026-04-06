from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import datetime

today = datetime.date.today().strftime("%d.%m.%Y")

def add_hr(doc):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(2)
    pPr = p._p.get_or_add_pPr()
    pBdr = OxmlElement('w:pBdr')
    bottom = OxmlElement('w:bottom')
    bottom.set(qn('w:val'), 'single')
    bottom.set(qn('w:sz'), '6')
    bottom.set(qn('w:space'), '1')
    bottom.set(qn('w:color'), 'CCCCCC')
    pBdr.append(bottom)
    pPr.append(pBdr)

def make_offer(filename, recipient, product_name, tagline, intro, sections, cta, color_hex):
    doc = Document()
    for section in doc.sections:
        section.top_margin = Cm(2)
        section.bottom_margin = Cm(2)
        section.left_margin = Cm(2.5)
        section.right_margin = Cm(2.5)

    h = doc.add_paragraph()
    h.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    r1 = h.add_run("Rikardo Adler  |  AI Solutions  |  Flensburg")
    r1.font.size = Pt(9); r1.font.color.rgb = RGBColor(150,150,150)
    r2 = h.add_run(f"\nDatum: {today}")
    r2.font.size = Pt(9); r2.font.color.rgb = RGBColor(150,150,150)

    add_hr(doc)

    rec = doc.add_paragraph()
    rr = rec.add_run(f"An: {recipient}")
    rr.font.size = Pt(10); rr.font.color.rgb = RGBColor(100,100,100)
    rr.font.italic = True

    doc.add_paragraph()

    title = doc.add_paragraph()
    tr = title.add_run(product_name)
    tr.font.size = Pt(26); tr.font.bold = True
    tr.font.color.rgb = RGBColor(*color_hex)

    tl = doc.add_paragraph()
    tlr = tl.add_run(tagline)
    tlr.font.size = Pt(12); tlr.font.italic = True
    tlr.font.color.rgb = RGBColor(80,80,80)

    add_hr(doc)
    doc.add_paragraph()

    intro_p = doc.add_paragraph()
    intro_p.add_run("Sehr geehrte Damen und Herren,").font.size = Pt(11)
    body = doc.add_paragraph(intro)
    for run in body.runs: run.font.size = Pt(11)

    for sec_title, sec_content, bullets in sections:
        doc.add_paragraph()
        sh = doc.add_paragraph()
        sr = sh.add_run(sec_title)
        sr.font.bold = True; sr.font.size = Pt(13)
        sr.font.color.rgb = RGBColor(*color_hex)
        
        if sec_content:
            sp = doc.add_paragraph(sec_content)
            for run in sp.runs: run.font.size = Pt(11)
        
        for b in bullets:
            bp = doc.add_paragraph(style='List Bullet')
            br = bp.add_run(b); br.font.size = Pt(11)

    doc.add_paragraph()
    add_hr(doc)
    doc.add_paragraph()

    cta_p = doc.add_paragraph()
    cta_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cr = cta_p.add_run(cta)
    cr.font.bold = True; cr.font.size = Pt(12)
    cr.font.color.rgb = RGBColor(*color_hex)

    doc.add_paragraph()
    ft = doc.add_paragraph()
    ft.alignment = WD_ALIGN_PARAGRAPH.CENTER
    ftr = ft.add_run("Rikardo Adler  ·  AI Solutions  ·  Flensburg")
    ftr.font.size = Pt(9); ftr.font.color.rgb = RGBColor(160,160,160)

    doc.save(f"/app/oferty/{filename}")
    print(f"✓ {filename}")


# ─── 1. STEUERBERATER (Innenstadt) ─── ContractRadar + ProposalEngine
make_offer(
    filename="angebot_steuerberater_flensburg.docx",
    recipient="Steuerberatungskanzleien Flensburg (Innenstadt)",
    product_name="ContractRadar + ProposalEngine",
    tagline="Mandantenverträge in Sekunden prüfen — Angebote in 60 Sekunden erstellen.",
    intro="ich wende mich an Sie als eine der führenden Steuerberatungskanzleien im Herzen Flensburgs. Ich habe zwei KI-Tools entwickelt, die speziell für Kanzleien wie Ihre Zeit und Kosten sparen — ohne Systemwechsel.",
    sections=[
        ("Das kostet Sie Zeit", "Jeden Tag prüfen Sie Mandantenverträge auf Risiken, Fristen und Klauseln. Jede Neumandat-Akquise bedeutet manuell erstellte Angebote und Honorarberechnungen.", []),
        ("ContractRadar — für Ihre Kanzlei", "Mandant bringt Vertrag — AI scannt ihn in 60 Sek. und zeigt Risiken, Fristen, Verlängerungen:", [
            "Automatische Risikomarkierung (Hoch / Mittel / Niedrig)",
            "Fristenkalender mit Kalender-Export",
            "Vertragsvergleich: zwei Versionen nebeneinander",
            "Spart 30–60 Min. pro Vertragsprüfung",
        ]),
        ("ProposalEngine — für Ihre Mandantenakquise", "Brief oder Anfrage rein → professionelles Honorarangebot raus:", [
            "Kanzlei-Branding automatisch eingebettet",
            "Stundensatz-Kalkulator integriert",
            "PDF-Export — sofort versandfertig",
            "Spart 45 Min. pro Angebot",
        ]),
        ("Investment", "", [
            "ContractRadar: ab 69€/Monat (unbegrenzte Scans)",
            "ProposalEngine: ab 89€/Monat",
            "Kombination beider Tools: 129€/Monat",
            "Einrichtung & Schulung: kostenlos",
        ]),
    ],
    cta="Ich zeige Ihnen beide Tools live — 20 Minuten, in Ihrer Kanzlei oder per Video.",
    color_hex=(5, 150, 105)
)

# ─── 2. RECHTSANWÄLTE (Südergraben / Rathausstraße) ─── ContractRadar
make_offer(
    filename="angebot_rechtsanwalt_flensburg.docx",
    recipient="Rechtsanwaltskanzleien Flensburg (Südergraben, Große Str.)",
    product_name="ContractRadar für Anwaltskanzleien",
    tagline="AI-gestützte Erstprüfung von Verträgen — für Mandanten ohne Stundensatz.",
    intro="ich möchte Ihnen ein Tool vorstellen, das Ihre Kanzlei in zwei Bereichen stärkt: schnellere Mandantenberatung und ein neues digitales Serviceangebot für Privatkunden.",
    sections=[
        ("Das Marktproblem", "Viele Privatpersonen und kleine Unternehmen können sich keine vollständige Vertragsberatung leisten — und unterschreiben Verträge mit versteckten Risiken.", []),
        ("Ihr neues Serviceangebot: AI-Vertrags-Check", "Bieten Sie Ihren Mandanten einen günstigen Erst-Check via ContractRadar an:", [
            "Mandant lädt Vertrag hoch → AI liefert Risikoübersicht",
            "Sie prüfen die kritischen Punkte → persönliche Beratung nur wo nötig",
            "Neues Produkt: 'Quick-Check' für 49€ — attraktiv für Privatkunden",
            "Upsell-Potenzial: AI-Check deckt auf → Mandant beauftragt vollständige Beratung",
        ]),
        ("Für interne Nutzung", "", [
            "Unbegrenzte Scans für laufende Mandate",
            "Fristenkalender mit automatischen Erinnerungen",
            "Team-Zugang für alle Mitarbeiter",
        ]),
        ("Preise", "", [
            "Business-Lizenz: 69€/Monat (unbegrenzt)",
            "White-Label für Ihr Kanzlei-Portal: auf Anfrage",
            "Testmonat: kostenlos",
        ]),
    ],
    cta="Ich bringe das Tool zum Erstgespräch mit — live Demo in 15 Minuten.",
    color_hex=(20, 100, 200)
)

# ─── 3. LOGISTIK / SPEDITION (Husumer Str., Wittenberger Weg) ─── SupplierPulse + LogiRoute
make_offer(
    filename="angebot_logistik_flensburg.docx",
    recipient="Logistikzentrum Flensburg GmbH, Nielsen & Sørensen, Ove Oehler Spedition",
    product_name="SupplierPulse + LogiRoute AI",
    tagline="Lieferantenrisiken früh erkennen. Routen automatisch optimieren.",
    intro="ich spreche mit Ihnen als Logistik- und Speditionsunternehmen im Großraum Flensburg — einer Region mit direktem Grenzverkehr nach Dänemark. Ich habe zwei KI-Lösungen entwickelt, die speziell auf Ihre täglichen Herausforderungen zugeschnitten sind.",
    sections=[
        ("Problem 1: Lieferantenausfälle", "Ein Lieferant fällt aus, ändert Preise oder gerät in finanzielle Schwierigkeiten — Sie erfahren es zu spät.", []),
        ("SupplierPulse — Ihr Frühwarnsystem", "", [
            "AI überwacht alle Ihre Lieferanten kontinuierlich",
            "Signale: Verzögerungen, Preisänderungen, Insolvenzmeldungen, Nachrichtenartikel",
            "Alert-System: Sie werden gewarnt bevor es Ihr Betrieb merkt",
            "Dashboard: alle Lieferanten auf einen Blick — Risiko-Ampel",
        ]),
        ("Problem 2: Routenplanung kostet täglich Stunden", "", []),
        ("LogiRoute AI — Automatische Tourenoptimierung", "", [
            "Fahrer, Pakete, Zeitfenster eingeben → optimierte Route in Sekunden",
            "Berücksichtigt Echtzeit-Staus und Prioritäten",
            "Grenzübergänge Flensburg–Dänemark einkalkuliert",
            "Spart 1–2 Stunden Disponenten-Zeit pro Tag",
        ]),
        ("Investment", "", [
            "SupplierPulse: 99€/Monat (bis 50 Lieferanten)",
            "LogiRoute AI: 79€/Monat (unbegrenzte Touren)",
            "Kombination: 149€/Monat",
        ]),
    ],
    cta="Ich komme gerne zu Ihnen — auch in den Betrieb. Live-Demo 30 Minuten.",
    color_hex=(234, 88, 12)
)

# ─── 4. BAUUNTERNEHMEN / HANDWERK (Südstadt, Kleintastrup) ─── ProposalEngine + TenderHunter
make_offer(
    filename="angebot_bauhandwerk_flensburg.docx",
    recipient="Bauunternehmen & Handwerksbetriebe Flensburg (Südstadt, Weiche, Kleintastrup)",
    product_name="TenderHunter + ProposalEngine",
    tagline="Öffentliche Aufträge automatisch finden — Angebote in Minuten schreiben.",
    intro="ich richte mich an Bau- und Handwerksbetriebe in Flensburg und Umgebung. Als Handwerker verbringen Sie täglich wertvolle Zeit mit der Suche nach Aufträgen und der Erstellung von Angeboten — Zeit, die Sie eigentlich auf der Baustelle brauchen.",
    sections=[
        ("Das tägliche Problem", "", [
            "Stundenlange Suche nach öffentlichen Ausschreibungen (DTVP, Vergabe24, Kommunen)",
            "Angebote manuell erstellen kostet 1–2 Stunden pro Stück",
            "Fristen verpassen, weil man nicht täglich alle Portale checkt",
        ]),
        ("TenderHunter — Ausschreibungen automatisch finden", "", [
            "Durchsucht täglich alle deutschen Ausschreibungsportale",
            "Filtert nur Aufträge die zu Ihrem Betrieb passen (Gewerk, Region, Volumen)",
            "Alert per E-Mail innerhalb 1 Stunde nach Veröffentlichung",
            "Relevante Ausschreibungen: Kreis Schleswig-Flensburg, Stadt Flensburg, Kommunen",
        ]),
        ("ProposalEngine — Angebote in 5 Minuten", "", [
            "Ausschreibungstext reinkopieren → AI erstellt vollständiges Angebot",
            "Mit Leistungsverzeichnis, Preiskalkulation und Ihrem Briefkopf",
            "PDF sofort versandfertig",
            "Spart 1–2 Stunden pro Angebot",
        ]),
        ("Investment", "", [
            "TenderHunter Business: 89€/Monat",
            "ProposalEngine Handwerk: 29€/Monat",
            "Kombination: 99€/Monat — Amortisierung nach dem ersten gewonnenen Auftrag",
        ]),
    ],
    cta="Ein gewonnener Auftrag durch TenderHunter reicht — der Rest ist Gewinn. Demo auf Wunsch.",
    color_hex=(161, 90, 0)
)

# ─── 5. IMMOBILIENMAKLER (Fördeimmobilien, Jensen & Doering, VR Bank) ─── DealScore + ProposalEngine
make_offer(
    filename="angebot_immobilien_flensburg.docx",
    recipient="Immobilienmakler Flensburg (Fördeimmobilien, Jensen & Doering, VR Bank Immobilien)",
    product_name="DealScore AI + ProposalEngine",
    tagline="Welche Objekte verkaufen sich diesen Monat? AI weiß es.",
    intro="ich richte mich an Immobilienmakler in Flensburg und entlang der Förde. Ihr Markt ist schnell — Objekte, Interessenten, Besichtigungen, Exposés. Ich habe zwei Tools entwickelt, die Ihnen helfen Ihre Zeit genau dort zu investieren wo der nächste Abschluss wartet.",
    sections=[
        ("Das Problem im Makleralltag", "", [
            "Zu viele Interessenten — welcher ist kaufbereit?",
            "Exposés und Angebote manuell erstellen kostet Stunden",
            "Wichtige Follow-ups werden vergessen weil kein System warnt",
        ]),
        ("DealScore AI — für Ihr Objekt-Portfolio", "Verbinden Sie Ihr CRM (oder Excel-Liste) — AI bewertet jeden Interessenten:", [
            "Score 0–100: Kaufwahrscheinlichkeit basierend auf Aktivität, Anfragen, Besichtigungen",
            "Frühwarnung: 'Herr Müller hat 3 Wochen nicht reagiert — jetzt anrufen'",
            "Monatliche Abschlussprognose: welche Objekte werden diesen Monat verkauft",
        ]),
        ("ProposalEngine — Exposés & Angebote in Minuten", "", [
            "Objekt-Daten eingeben → vollständiges Exposé in 2 Minuten",
            "Kaufangebot / Mietangebot automatisch im Kanzlei-Layout generiert",
            "PDF-Export — direkt per E-Mail oder WhatsApp versendbar",
        ]),
        ("Preise", "", [
            "DealScore AI: 79€/Monat",
            "ProposalEngine: 29€/Monat",
            "Kombipaket: 89€/Monat",
        ]),
    ],
    cta="Ich zeige Ihnen wie DealScore Ihr aktuelles Portfolio bewertet — kostenloser Test.",
    color_hex=(37, 99, 235)
)

# ─── 6. ZAHNARZT / ARZTPRAXEN (Mürwik, Weiche, Friedheim) ─── AI Twin + Complaint to Cash
make_offer(
    filename="angebot_arztpraxis_flensburg.docx",
    recipient="Zahnarzt- & Arztpraxen Flensburg (Mürwik, Weiche, Sonwik, Friedheim)",
    product_name="AI Twin + Complaint to Cash",
    tagline="24/7 Patientenkommunikation — ohne Mehraufwand für Ihr Team.",
    intro="ich wende mich an Sie als Arzt- oder Zahnarztpraxis in Flensburg. Ihr Team verbringt täglich Stunden mit Telefonanrufen, Terminanfragen und dem Beantworten immer gleicher Fragen. Ich habe zwei Lösungen die das radikal vereinfachen.",
    sections=[
        ("Das kostet Ihre MFAs täglich Zeit", "", [
            "Telefonanrufe: 'Wann haben Sie den nächsten freien Termin?'",
            "E-Mails: 'Was kostet eine professionelle Zahnreinigung?'",
            "Google-Bewertungen: negative Kommentare die unbeantwortet bleiben",
        ]),
        ("AI Twin — Ihr digitaler Praxisassistent", "", [
            "Beantwortet Patientenfragen auf Ihrer Website rund um die Uhr",
            "Kennt Ihre Leistungen, Preise, Öffnungszeiten, Ablauf",
            "Terminanfragen weiterleiten an Ihr Buchungssystem",
            "Spricht Deutsch und — wichtig in Flensburg — Dänisch",
            "Einrichtung in 1 Tag, kein Techniker nötig",
        ]),
        ("Complaint to Cash — Negative Bewertungen professionell beantworten", "", [
            "Negative Google-Bewertung einfügen → AI generiert die perfekte Antwort",
            "Deeskalierend, professionell, empathisch",
            "67% der richtig behandelten Patienten kommen wieder",
            "Schützt Ihren Ruf als lokale Praxis",
        ]),
        ("Investment", "", [
            "AI Twin Starter: 49€/Monat",
            "Complaint to Cash: 49€/Monat (unbegrenzt)",
            "Kombipaket Praxis: 79€/Monat",
            "Einrichtung: kostenlos — ich mache alles",
        ]),
    ],
    cta="Ich richte den AI Twin für Ihre Praxis kostenlos ein — Sie testen 2 Wochen gratis.",
    color_hex=(16, 185, 129)
)

# ─── 7. PFLEGEDIENSTE / SENIORENHEIME (Nordstadt, Marienhof, Südstadt) ─── Staff Briefing + OnboardingPilot
make_offer(
    filename="angebot_pflege_flensburg.docx",
    recipient="Ambulante Pflegedienste & Seniorenheime Flensburg (Vitalis, AWO, DIAKO, Seniorenzentrum am Gut)",
    product_name="Staff Briefing AI + OnboardingPilot",
    tagline="Tägliche Schichtübergaben automatisieren. Neue Pflegekräfte schneller einarbeiten.",
    intro="ich spreche mit Ihnen als Pflegeeinrichtung in Flensburg — einem Bereich mit chronischem Fachkräftemangel und hohem Dokumentationsaufwand. Ich habe zwei KI-Tools entwickelt, die Ihren Leitungskräften täglich 1–2 Stunden Verwaltungsarbeit ersparen.",
    sections=[
        ("Problem 1: Schichtübergabe & Briefings", "Jeden Morgen verbringt die Pflegedienstleitung Zeit damit Schichtbriefings vorzubereiten und zu kommunizieren.", []),
        ("Staff Briefing AI", "", [
            "PDL tippt 3 Sätze zu besonderen Vorkommnissen und Tagesaufgaben",
            "AI generiert ein vollständiges, strukturiertes Schichtbriefing",
            "Automatischer Versand per WhatsApp oder E-Mail an alle Mitarbeiter um 06:30 Uhr",
            "Dokumentation aller Briefings archiviert — für Qualitätsnachweise",
        ]),
        ("Problem 2: Neue Mitarbeiter einarbeiten dauert zu lang", "", []),
        ("OnboardingPilot", "", [
            "Neue Pflegekraft startet → AI erstellt persönlichen 30-Tage-Einarbeitungsplan",
            "Aufgaben, Schulungen, Ansprechpartner automatisch strukturiert",
            "Spart PDL 3–5 Stunden pro Neueinstellung",
            "Besonders wertvoll bei osteuropäischen Pflegekräften — mehrsprachig",
        ]),
        ("Investment", "", [
            "Staff Briefing AI: 29€/Monat pro Einrichtung",
            "OnboardingPilot: 39€/Monat",
            "Gesamtpaket Pflege: 49€/Monat",
            "Pilotphase kostenlos für 30 Tage",
        ]),
    ],
    cta="Ich komme in Ihre Einrichtung und zeige in 20 Minuten wie es funktioniert.",
    color_hex=(124, 58, 237)
)

# ─── 8. RESTAURANTS / GASTRONOMIE (Hafen, Schiffbrücke) ─── AI Twin + Complaint to Cash
make_offer(
    filename="angebot_gastronomie_flensburg.docx",
    recipient="Restaurants & Gastronomie Flensburg (Hafen, Schiffbrücke, Hafenküche, Piet im Fischmarkt)",
    product_name="AI Twin + Complaint to Cash",
    tagline="Reservierungen rund um die Uhr. Schlechte Bewertungen professionell drehen.",
    intro="ich richte mich an Restaurantbetreiber im Flensburger Hafen und Stadtzentrum. Der Flensburger Hafen ist eine der attraktivsten Gastronomie-Lagen Schleswig-Holsteins — und Ihr Ruf im Netz entscheidet ob der Tisch voll ist.",
    sections=[
        ("Das kostet täglich Umsatz", "", [
            "Anrufe für Reservierungen während Stoßzeiten — niemand geht ran, Gast bucht woanders",
            "Negative Google-Bewertungen bleiben unbeantwortet — Gäste sehen das",
            "Anfragen spätabends oder am Ruhetag werden zu spät beantwortet",
        ]),
        ("AI Twin — Ihr digitaler Restaurantassistent", "", [
            "Beantwortet Reservierungsanfragen per Website-Chat rund um die Uhr",
            "Kennt Speisekarte, Öffnungszeiten, Allergeninformationen, Events",
            "Leitet Buchungen an Ihr Reservierungssystem weiter",
            "Spricht Deutsch, Englisch und Dänisch — wichtig für Touristen und Grenzpendler",
        ]),
        ("Complaint to Cash — Google-Bewertungen als Marketinginstrument", "", [
            "Negative Bewertung einfügen → AI schreibt professionelle, einladende Antwort",
            "Zeigt anderen Gästen: 'Hier kümmert man sich'",
            "Strategie: wie man den unzufriedenen Gast zurückgewinnt",
        ]),
        ("Investment", "", [
            "AI Twin für Gastronomie: 49€/Monat",
            "Complaint to Cash: 49€/Monat",
            "Kombipaket Gastro: 79€/Monat",
            "Setup & Integration in Ihre Website: inklusive",
        ]),
    ],
    cta="Ich richte den Chat-Assistenten für Ihr Restaurant ein — Sie zahlen erst nach dem Testmonat.",
    color_hex=(239, 68, 68)
)

# ─── 9. PERSONALVERMITTLUNG / ZEITARBEIT (Mürwiker Str., Norderhofenden) ─── OnboardingPilot + AI Exit Interview
make_offer(
    filename="angebot_personal_flensburg.docx",
    recipient="Personalvermittlung & Zeitarbeit Flensburg (fördejob, Randstad, DIEPA, 4u2work)",
    product_name="AI Exit Interview + OnboardingPilot",
    tagline="Warum wechseln Kandidaten nach 3 Monaten? AI findet es heraus — anonym.",
    intro="ich spreche mit Ihnen als Personalvermittler in Flensburg — einer Region in der der Fachkräftemangel besonders spürbar ist. Ich habe zwei KI-Tools entwickelt, die Ihre Vermittlungsqualität steigern und Ihre Kunden-Unternehmen langfristig binden.",
    sections=[
        ("Das Problem Ihrer Kunden", "Unternehmen beklagen: vermittelte Kräfte verlassen die Stellen nach wenigen Monaten. Fluktuation kostet beide Seiten Geld und Nerven.", []),
        ("AI Exit Interview — für Ihre Kundenunternehmen", "Bieten Sie es als Premium-Service an:", [
            "Ausscheidende Mitarbeiter füllen anonym einen 5-Min-Fragebogen aus",
            "AI analysiert Muster: 'Bei 3 von 5 Abgängen war Überstunden-Kultur der Grund'",
            "Ihr Kunde sieht was er ändern muss → Fluktuation sinkt",
            "Sie gelten als strategischer Partner — nicht nur als Lieferant",
        ]),
        ("OnboardingPilot — für reibungslose Integration", "", [
            "Neue Kraft wird platziert → AI erstellt sofort persönlichen Einarbeitungsplan",
            "Aufgaben, Ansprechpartner, Schulungen für die ersten 30 Tage",
            "Ihr Kunde spart Zeit, die platzierte Kraft fühlt sich wohler, bleibt länger",
            "Whitepaper für Akquise: 'Wir liefern nicht nur Kandidaten — wir liefern Erfolg'",
        ]),
        ("Preismodell für Ihre Kanzlei", "", [
            "AI Exit Interview: 39€/Monat pro Kundenunternehmen",
            "OnboardingPilot: 39€/Monat pro Kundenunternehmen",
            "Reseller-Modell verfügbar: Sie verkaufen es mit Marge weiter",
        ]),
    ],
    cta="Ich erstelle Ihnen ein White-Label Angebot das Sie sofort an Ihre Kunden weitergeben können.",
    color_hex=(225, 29, 72)
)

# ─── 10. HOTELS / EVENTS (Hotel Das James, Ramada, Ibis) ─── AI Twin + MeetingROI
make_offer(
    filename="angebot_hotel_flensburg.docx",
    recipient="Hotels & Eventlocations Flensburg (Hotel Das James, Ramada, Ibis Handewitt)",
    product_name="AI Twin + MeetingROI",
    tagline="Buchungsanfragen automatisch beantworten. Konferenzgäste mit Mehrwert überzeugen.",
    intro="ich richte mich an Hotels und Eventlocations in Flensburg. Die Lage an der dänischen Grenze macht Flensburg zu einem attraktiven Tagungs- und Übernachtungsstandort — ich helfe Ihnen dabei diese Gäste besser zu bedienen und mehr Buchungen zu gewinnen.",
    sections=[
        ("Was Buchungen kostet", "", [
            "Anfragen für Gruppen und Events gehen abends ein — niemand antwortet bis morgen",
            "MICE-Kunden (Meetings, Incentives, Conferences) wollen sofort Verfügbarkeit wissen",
            "Manuelle Angebotserstellung für Tagungspakete dauert zu lange",
        ]),
        ("AI Twin — Ihr 24/7 Reservierungsassistent", "", [
            "Beantwortet Zimmer-, Event- und Tagungsanfragen rund um die Uhr",
            "Kennt Kapazitäten, Preise, Pakete, Ausstattung aller Räume",
            "Dänische Gäste werden auf Dänisch bedient — automatisch",
            "Weiterleitung an Ihr PMS (Property Management System)",
        ]),
        ("MeetingROI — Ihr Verkaufsargument für Firmenveranstaltungen", "", [
            "Bieten Sie MICE-Kunden ein kostenfreies Analyse-Tool: 'Was kosten Ihre Meetings wirklich?'",
            "Kunden sehen: 'Im Hotel Das James wäre das Meeting X€ günstiger als intern'",
            "Starkes Verkaufsargument im B2B-Segment",
        ]),
        ("Investment", "", [
            "AI Twin Hotel: 79€/Monat (inkl. mehrsprachig)",
            "MeetingROI als Marketing-Tool: 49€/Monat",
            "Paket Hotel & Events: 99€/Monat",
        ]),
    ],
    cta="Ich konfiguriere den AI Twin für Ihr Hotel in einem halben Tag — Sie starten sofort.",
    color_hex=(79, 70, 229)
)

print("\n✅ Alle 10 spezialisierten Angebote erstellt.")
