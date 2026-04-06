import sys
sys.path.insert(0, '/app')
from generate_master_pack import *

doc = Document()
doc = style_doc(doc)

# COVER
add_title(doc, "AIDLER SALES PLAYBOOK", ACCENT)
p = doc.add_paragraph()
r = p.add_run("Kompletny przewodnik sprzedaży — Kwiecień 2026")
r.font.size = Pt(14); r.font.italic = True; r.font.color.rgb = RGBColor(0x64,0x74,0x8B)

p2 = doc.add_paragraph()
r2 = p2.add_run("Rikardo Adler · AIDLER · Flensburg")
r2.font.size = Pt(12); r2.font.bold = True

add_divider(doc)

# SECTION 1 — PRODUKTY
add_h2(doc, "1. PORTFOLIO OVERVIEW")

products_overview = [
    ("AngebotGPT", "€59/Mo", "Elektriker, Klempner, HVAC, Bau", "Angebot in 3 Min statt 3h"),
    ("BewertungsKI", "€99/Mo", "Restaurant, Friseur, Arztpraxis", "Google-Sterne automatisch sammeln"),
    ("HandwerkPro", "€149/Mo", "Handwerksbetriebe 1-10 MA", "Komplettes digitales Büro"),
    ("TherapieBüro", "€99/Mo", "Psychotherapeuten, Heilpraktiker", "GKV/PKV + DSGVO automatisch"),
    ("SprachAgent", "€149/Mo", "Arzt, Zahnarzt, Tierarzt", "AI nimmt Anrufe an — 24/7"),
    ("FreelancerBüro", "€49/Mo", "Selbstständige, IT-Freelancer", "Rechnung, DATEV, Verträge"),
    ("FotografenBüro", "€49/Mo", "Fotografen, Videografen", "Buchung, Galerie, Rechnung"),
    ("InhaltAI", "€79/Mo", "Marketing, Agenturen", "Content auf Deutsch repurposen"),
    ("ComplianceBot", "€199/Mo", "KMU, HR-Abteilungen", "DSGVO-Dokumente per AI"),
    ("GutachtenGPT", "€149/Mo", "KFZ-Gutachter, Sachverständige", "Gutachten in 10 Min"),
    ("MenuAI", "€79/Mo", "Restaurant, Hotel, Café", "Digitales Menü DE/EN/DK"),
    ("Creator Studio", "€99/Mo", "Content Creator, Speaker", "AI-Ghostwriter im eigenen Stil"),
    ("ProposalEngine", "€59/Mo", "Berater, Agenturen", "Angebot in 60 Sekunden"),
    ("ContractRadar", "€99/Mo", "Selbstständige, KMU", "Vertragsrisiken per AI erkennen"),
    ("InvoiceWhisperer", "€149/Mo", "CFO, Buchhaltung KMU", "Cashflow aus Rechnungen vorhersagen"),
    ("DealScore AI", "€149/Mo", "Vertrieb, CRM-Nutzer", "Deal-Qualität automatisch bewerten"),
    ("MeetingROI", "€79/Mo", "Manager, Berater", "Meetingkosten in Echtzeit sehen"),
    ("CompetitorWatch", "€149/Mo", "Marketing, Strategy", "Konkurrenz automatisch monitoren"),
    ("TenderHunter", "€199/Mo", "Baufirmen, Berater", "Öffentliche Ausschreibungen finden"),
    ("RegWatch", "€249/Mo", "Compliance, Legal, Finance", "Gesetzesänderungen automatisch tracken"),
]

table = doc.add_table(rows=1, cols=4)
table.style = 'Table Grid'
hdr = table.rows[0].cells
for c, h in zip(hdr, ["Produkt", "Preis/Mo", "Zielkunde", "Kern-Nutzen"]):
    p = c.paragraphs[0]
    r = p.add_run(h)
    r.font.bold = True; r.font.size = Pt(9); r.font.color.rgb = WHITE
    tc = c._tc
    tcPr = tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:fill'), '6B21A8')
    tcPr.append(shd)

for prod, price, target, value in products_overview:
    row = table.add_row().cells
    row[0].paragraphs[0].add_run(prod).font.bold = True
    row[1].paragraphs[0].add_run(price).font.color.rgb = GREEN
    row[2].paragraphs[0].add_run(target)
    row[3].paragraphs[0].add_run(value)
    for cell in row:
        cell.paragraphs[0].runs[0].font.size = Pt(9)

doc.add_paragraph()

# SECTION 2 — TOP 5 PITCHES
add_h2(doc, "2. TOP 5 PITCHES (30 Sekunden)")

pitches = [
    ("AngebotGPT — €59/Mo", "#1 PRIORITÄT",
     "Sie verlieren Aufträge weil Ihr Angebot 3 Tage später ankommt als das vom Konkurrenten. Mit AngebotGPT erstellen Sie das Angebot in 3 Minuten — beim Kunden, auf dem Handy, mit PDF und Unterschrift. Wer schneller anbietet, gewinnt.",
     "Elektriker, Klempner, HVAC — alle mit 1-8 MA, ohne eigenes Büro"),
    ("BewertungsKI — €99/Mo", "#2 PRIORITÄT",
     "93% Ihrer Kunden lesen Ihre Google-Bewertungen bevor sie anrufen. Beantworten Sie die aktuell? [Pause] BewertungsKI sendet nach jedem Besuch automatisch eine SMS, sammelt Bewertungen und antwortet auf Deutsch — ohne dass Sie etwas tun.",
     "Restaurant, Friseur, Praxis — jeder mit Google My Business"),
    ("HandwerkPro — €149/Mo", "#3 PRIORITÄT",
     "Wie viel Zeit verbringen Sie pro Tag mit WhatsApp, Excel und Zetteln? HandwerkPro ersetzt das komplett — Auftrag, Kunde, Route, Rechnung — alles in einer App, auf dem Handy. DATEV-Export für Ihren Steuerberater inklusive.",
     "Handwerksbetriebe 2-8 MA mit Verwaltungschaos"),
    ("TherapieBüro — €99/Mo", "#4 PRIORITÄT",
     "Wie lange dauert Ihre GKV-Abrechnung pro Woche? TherapieBüro erkennt den richtigen GOP-Code automatisch, exportiert für DATEV und schreibt Sessionnotizen aus 2-Minuten-Diktat. DSGVO-konform, Server Deutschland, keine US-Cloud.",
     "Psychotherapeuten Einzelpraxis, Heilpraktiker"),
    ("SprachAgent — €149/Mo", "#5 PRIORITÄT",
     "Wie oft verpassen Sie Anrufe wenn Sie beim Patienten sind? SprachAgent nimmt jeden Anruf an — auf Deutsch, in Ihrem Stil — bucht Termine, beantwortet Fragen, eskaliert Notfälle. Sie sehen eine Zusammenfassung auf dem Handy.",
     "Arztpraxis, Zahnarzt, Tierarzt — 30-60 Anrufe/Tag"),
]

for prod, prio, pitch, target in pitches:
    add_h3(doc, prod)
    p = doc.add_paragraph()
    r = p.add_run(f"[{prio}] Zielkunde: ")
    r.font.bold = True; r.font.color.rgb = ORANGE
    r2 = p.add_run(target)
    
    p2 = doc.add_paragraph()
    r3 = p2.add_run("Pitch: ")
    r3.font.bold = True
    r4 = p2.add_run(f'"{pitch}"')
    r4.font.italic = True
    add_divider(doc)

doc.save("/app/AIDLER_MASTER_PACK/2_Sales_Playbook/AIDLER_Sales_Playbook.docx")
print("✓ Playbook saved")
