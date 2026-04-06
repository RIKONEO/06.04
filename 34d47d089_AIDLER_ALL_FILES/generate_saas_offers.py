from docx import Document
from docx.shared import Pt, RGBColor, Inches, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import datetime

today = datetime.date.today().strftime("%d.%m.%Y")

def set_heading_color(run, r, g, b):
    run.font.color.rgb = RGBColor(r, g, b)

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

def make_offer(filename, product_name, tagline, intro, problem, solution_lines, price_starter, price_starter_features, price_pro, price_pro_features, cta, color_hex=(0,100,200)):
    doc = Document()
    # Margins
    for section in doc.sections:
        section.top_margin = Cm(2)
        section.bottom_margin = Cm(2)
        section.left_margin = Cm(2.5)
        section.right_margin = Cm(2.5)

    # Header
    header_p = doc.add_paragraph()
    header_p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    run = header_p.add_run("Rikardo Adler  |  AI Solutions")
    run.font.size = Pt(9)
    run.font.color.rgb = RGBColor(150, 150, 150)
    run2 = header_p.add_run(f"\nDatum: {today}")
    run2.font.size = Pt(9)
    run2.font.color.rgb = RGBColor(150, 150, 150)

    add_hr(doc)

    # Product name
    h = doc.add_paragraph()
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    r = h.add_run(product_name)
    r.font.size = Pt(28)
    r.font.bold = True
    r.font.color.rgb = RGBColor(*color_hex)

    # Tagline
    tl = doc.add_paragraph()
    rt = tl.add_run(tagline)
    rt.font.size = Pt(13)
    rt.font.italic = True
    rt.font.color.rgb = RGBColor(80, 80, 80)

    add_hr(doc)
    doc.add_paragraph()

    # Intro block
    intro_p = doc.add_paragraph()
    intro_r = intro_p.add_run("Sehr geehrte Damen und Herren,")
    intro_r.font.size = Pt(11)

    body = doc.add_paragraph(intro)
    body.paragraph_format.space_after = Pt(10)
    for run in body.runs:
        run.font.size = Pt(11)

    # Problem section
    prob_h = doc.add_paragraph()
    pr = prob_h.add_run("Das Problem")
    pr.font.bold = True
    pr.font.size = Pt(13)
    pr.font.color.rgb = RGBColor(*color_hex)

    prob_p = doc.add_paragraph(problem)
    for run in prob_p.runs:
        run.font.size = Pt(11)

    doc.add_paragraph()

    # Solution
    sol_h = doc.add_paragraph()
    sr = sol_h.add_run("Die Lösung: " + product_name)
    sr.font.bold = True
    sr.font.size = Pt(13)
    sr.font.color.rgb = RGBColor(*color_hex)

    for line in solution_lines:
        p = doc.add_paragraph(style='List Bullet')
        r = p.add_run(line)
        r.font.size = Pt(11)

    doc.add_paragraph()

    # Pricing
    price_h = doc.add_paragraph()
    phr = price_h.add_run("Preise & Pakete")
    phr.font.bold = True
    phr.font.size = Pt(13)
    phr.font.color.rgb = RGBColor(*color_hex)

    # Starter
    s1 = doc.add_paragraph()
    s1r = s1.add_run(f"📦 {price_starter[0]}  —  {price_starter[1]}")
    s1r.font.bold = True
    s1r.font.size = Pt(12)
    for f in price_starter_features:
        p = doc.add_paragraph(style='List Bullet')
        r = p.add_run(f)
        r.font.size = Pt(10)

    doc.add_paragraph()

    # Pro
    s2 = doc.add_paragraph()
    s2r = s2.add_run(f"🚀 {price_pro[0]}  —  {price_pro[1]}")
    s2r.font.bold = True
    s2r.font.size = Pt(12)
    s2r.font.color.rgb = RGBColor(*color_hex)
    for f in price_pro_features:
        p = doc.add_paragraph(style='List Bullet')
        r = p.add_run(f)
        r.font.size = Pt(10)

    doc.add_paragraph()
    add_hr(doc)
    doc.add_paragraph()

    # CTA
    cta_p = doc.add_paragraph()
    cta_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cr = cta_p.add_run(cta)
    cr.font.bold = True
    cr.font.size = Pt(12)
    cr.font.color.rgb = RGBColor(*color_hex)

    doc.add_paragraph()

    # Footer
    ft = doc.add_paragraph()
    ft.alignment = WD_ALIGN_PARAGRAPH.CENTER
    ftr = ft.add_run("Rikardo Adler  ·  AI Solutions  ·  Flensburg")
    ftr.font.size = Pt(9)
    ftr.font.color.rgb = RGBColor(160, 160, 160)

    doc.save(f"/app/oferty/{filename}")
    print(f"✓ {filename}")

# --- 1. AI Twin ---
make_offer(
    filename="angebot_ai_twin.docx",
    product_name="AI Twin",
    tagline="Ihr digitaler Klon — antwortet für Sie, während Sie schlafen.",
    intro="ich freue mich, Ihnen heute ein Tool vorstellen zu dürfen, das Ihre Kundenkommunikation revolutioniert. AI Twin ist eine KI-gestützte Lösung, die lernt wie Sie sprechen, denken und antworten — und das rund um die Uhr für Sie übernimmt.",
    problem="Kundenanfragen kommen zu jeder Tageszeit. Wer nicht sofort antwortet, verliert Aufträge. Eine Sekretärin kostet 2.000–3.000 €/Monat. Chatbots klingen nach Maschine. Was fehlt, ist jemand der antwortet wie Sie selbst.",
    solution_lines=[
        "10-Minuten-Aufnahme Ihrer Stimme & Persönlichkeit genügen",
        "GPT-4 lernt Ihren Tonfall, Ihren Stil, Ihre typischen Antworten",
        "Kunden chatten direkt auf Ihrer Website — AI Twin antwortet sofort",
        "Einbindung per einfachem Code-Snippet (kein Techniker nötig)",
        "Funktioniert auf Deutsch, Englisch, Dänisch",
    ],
    price_starter=("Starter", "49 €/Monat"),
    price_starter_features=["1 AI Twin", "500 Nachrichten/Monat", "Website-Embed", "E-Mail Support"],
    price_pro=("Pro", "99 €/Monat"),
    price_pro_features=["3 AI Twins", "Unbegrenzte Nachrichten", "Custom Branding", "WhatsApp Integration", "Prioritäts-Support"],
    cta="Interesse? Ich zeige Ihnen in 15 Minuten eine Live-Demo — kostenlos und unverbindlich.",
    color_hex=(37, 99, 235)
)

# --- 2. AI Staff Briefing ---
make_offer(
    filename="angebot_ai_staff_briefing.docx",
    product_name="Staff Briefing AI",
    tagline="Jeden Morgen ein professionelles Team-Briefing — automatisch.",
    intro="ich möchte Ihnen eine Lösung vorstellen, die Ihnen täglich 30–60 Minuten spart. Staff Briefing AI generiert jeden Morgen um 07:00 Uhr automatisch ein strukturiertes Briefing für Ihr Team — mit Tagesaufgaben, Checklisten und Prioritäten.",
    problem="Führungskräfte verlieren täglich Zeit mit dem Vorbereiten und Verteilen von Informationen ans Team. Das kostet Nerven, Zeit und führt zu Missverständnissen, wenn Infos nicht rechtzeitig ankommen.",
    solution_lines=[
        "Sie tippen 3 Sätze — AI erstellt ein vollständiges Briefing",
        "Automatischer Versand per WhatsApp oder E-Mail um 07:00 Uhr",
        "Professionell formatiert: Aufgaben, Prioritäten, Checklisten",
        "Verlauf aller Briefings jederzeit abrufbar",
        "Keine App-Installation nötig — läuft im Browser",
    ],
    price_starter=("Basic", "29 €/Monat"),
    price_starter_features=["1 Team (bis 10 Personen)", "Tägliches Briefing", "E-Mail-Versand", "7 Tage Verlauf"],
    price_pro=("Business", "79 €/Monat"),
    price_pro_features=["Bis 5 Teams", "WhatsApp Integration", "Custom Branding", "API-Zugang", "Analytics-Dashboard"],
    cta="Testen Sie 14 Tage kostenlos — ich richte alles für Sie ein.",
    color_hex=(5, 150, 105)
)

# --- 3. AI Price Hunter ---
make_offer(
    filename="angebot_ai_price_hunter.docx",
    product_name="AI Price Hunter",
    tagline="Wissen Sie wirklich, was Ihre Konkurrenz verlangt?",
    intro="ich zeige Ihnen ein Tool, das in 60 Sekunden analysiert ob Ihre Preise marktgerecht sind. AI Price Hunter vergleicht Ihre Preisliste mit typischen Marktpreisen in Ihrer Region — und zeigt Ihnen genau wo Sie Geld verschenken.",
    problem="Die meisten Selbständigen und KMUs setzen Preise aus dem Bauch heraus. Zu günstig = Umsatz verloren. Zu teuer = Kunden verloren. Ohne Marktüberblick tappt man im Dunkeln.",
    solution_lines=[
        "Ihre Preisliste hochladen oder manuell eingeben",
        "AI analysiert den Markt und Ihre Branche automatisch",
        "Ampel-Darstellung: Grün = OK, Gelb = prüfen, Rot = handeln",
        "Konkrete Empfehlungen: erhöhen, senken, Pakete schnüren",
        "PDF-Bericht zum Teilen und Archivieren",
    ],
    price_starter=("Einzel-Report", "9 €/Analyse"),
    price_starter_features=["Bis 20 Produkte/Services", "PDF-Bericht", "Marktvergleich", "48h Zugang"],
    price_pro=("Monatlich", "59 €/Monat"),
    price_pro_features=["Unbegrenzte Analysen", "Automatische Updates", "Trend-Erkennung", "Wettbewerber-Tracking", "API-Zugang"],
    cta="Lassen Sie Ihre Preise jetzt prüfen — erste Analyse auf meine Kosten.",
    color_hex=(234, 88, 12)
)

# --- 4. AI Complaint to Cash ---
make_offer(
    filename="angebot_ai_complaint_cash.docx",
    product_name="Complaint to Cash",
    tagline="Aus jeder Reklamation einen treuen Stammkunden machen.",
    intro="ich möchte Ihnen eine Lösung vorstellen, die negative Bewertungen und Reklamationen in Ihren größten Vorteil verwandelt. Complaint to Cash analysiert jede Beschwerde und generiert die perfekte Antwort — die den Kunden zurückgewinnt.",
    problem="Negative Google-Bewertungen, E-Mail-Beschwerden, WhatsApp-Reklamationen: Wer falsch reagiert, verliert den Kunden für immer. Wer gar nicht reagiert, verliert seinen Ruf. Die meisten Inhaber wissen nicht wie sie richtig antworten sollen.",
    solution_lines=[
        "Reklamation oder Bewertung eintippen oder einfügen",
        "AI analysiert die Situation und die Emotionen dahinter",
        "Generiert eine professionelle, deeskalierende Antwort",
        "Strategie: wie Sie die Situation in einen Vorteil verwandeln",
        "67 % der richtig behandelten Reklamanten werden zu Stammkunden",
    ],
    price_starter=("Pay-per-use", "4,90 €/Lösung"),
    price_starter_features=["1 Reklamations-Analyse", "Antwort-Entwurf", "Strategie-Tipps", "24h Zugang"],
    price_pro=("Business", "49 €/Monat"),
    price_pro_features=["Unbegrenzte Analysen", "Google-Bewertungs-Manager", "Vorlagen-Bibliothek", "Team-Zugang"],
    cta="Haben Sie gerade eine offene Reklamation? Ich zeige Ihnen live wie AI sie löst.",
    color_hex=(124, 58, 237)
)

# --- 5. AI Exit Interview ---
make_offer(
    filename="angebot_ai_exit_interview.docx",
    product_name="AI Exit Interview",
    tagline="Erfahren Sie warum Mitarbeiter wirklich gehen — bevor der Nächste kündigt.",
    intro="ich möchte Ihnen ein Tool vorstellen, das Ihnen zeigt was Ihre Mitarbeiter wirklich denken — anonym, ehrlich und aufschlussreich. AI Exit Interview analysiert Abgangsfragebögen und zeigt systemische Muster auf, die Sie sofort beheben können.",
    problem="Mitarbeiterfluktuation kostet bis zu 12 Monatsgehälter pro Person. Doch die wahren Gründe erfährt man selten — Mitarbeiter sagen beim Abgang nicht die Wahrheit um Konflikte zu vermeiden. Das führt dazu, dass sich dieselben Fehler wiederholen.",
    solution_lines=[
        "Mitarbeiter füllen einen anonymen 5-Minuten-Fragebogen aus",
        "Keine Namen, keine IPs — volle Anonymität garantiert",
        "GPT-4 analysiert Muster über mehrere Interviews hinweg",
        "Klarer Bericht: Was läuft falsch und was muss sich ändern",
        "Benchmark-Vergleich mit der Branche",
    ],
    price_starter=("Starter", "39 €/Monat"),
    price_starter_features=["Bis 10 Interviews/Monat", "AI-Analyse", "Anonym-Garantie", "PDF-Bericht"],
    price_pro=("HR Pro", "99 €/Monat"),
    price_pro_features=["Unbegrenzte Interviews", "Trend-Analyse", "Benchmark-Vergleich", "Team-Dashboard", "White-Label"],
    cta="Setzen Sie das erste Interview heute noch auf — ich helfe Ihnen beim Setup kostenlos.",
    color_hex=(225, 29, 72)
)

print("\n✅ Alle 5 Angebote erstellt.")
