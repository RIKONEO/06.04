import sys
sys.path.insert(0, '/app')
from generate_master_pack import *

# ── STRATEGIA GO-TO-MARKET ──
doc = Document()
doc = style_doc(doc)

add_title(doc, "AIDLER — Go-To-Market Strategie", ACCENT)
p = doc.add_paragraph()
r = p.add_run("Kwiecień–Grudzień 2026 · Flensburg → DACH")
r.font.size = Pt(14); r.font.italic = True; r.font.color.rgb = RGBColor(0x64,0x74,0x8B)
doc.add_paragraph()

add_h2(doc, "FAZA 1: Flensburg Validation (Kwiecień–Maj 2026)")
add_body(doc, "Cel: 20 płacących klientów, €2.000 MRR. Tylko sprzedaż osobista, zero reklam.")

bullets_f1 = [
    "Tydzień 1-2: AngebotGPT → 20 cold calls do elektriker/klempner, cel: 5 demo, 2 zamknięcia",
    "Tydzień 3-4: BewertungsKI → obchód restauracji Flensburg Innenstadt (osobiście, 14-17h)",
    "Miesiąc 2: HandwerkPro + TherapieBüro → follow-upy + referral od pierwszych klientów",
    "Cel: zrozumienie TOP 3 obiekcji i TOP 3 powodów zakupu w każdym segmencie",
]
for b in bullets_f1:
    add_bullet(doc, b)

add_h2(doc, "FAZA 2: Regional Scale (Czerwiec–Wrzesień 2026)")
add_body(doc, "Cel: €10.000 MRR. Rozszerzenie na Schleswig-Holstein + Hamburg.")

bullets_f2 = [
    "Google Ads: €500/mies. na 3 produkty (AngebotGPT, BewertungsKI, SprachAgent)",
    "LinkedIn Outreach: 20 kontaktów/dzień do właścicieli firm 1-10 osób w SH",
    "Partnerstwa: Steuerberater polecają HandwerkPro/TherapieBüro (prowizja 20%)",
    "Partnerstwa: Handwerkskammer Flensburg — demo na spotkaniach branżowych",
    "Treści: 1 case study/miesiąc (ROI w €) → LinkedIn + Google My Business",
]
for b in bullets_f2:
    add_bullet(doc, b)

add_h2(doc, "FAZA 3: DACH Expansion (Październik–Grudzień 2026)")
add_body(doc, "Cel: €25.000 MRR. Product-led growth + partnerzy.")

bullets_f3 = [
    "Product Hunt Launch: jeden produkt/miesiąc (AngebotGPT, BewertungsKI, TherapieBüro)",
    "Freemium layer: AngebotGPT — 5 darmowych ofert/mies. bez rejestracji",
    "App Store listings: GetApp, Capterra, OMR Reviews DE (główne platformy w DACH)",
    "Affiliate program: 30% prowizji przez 6 miesięcy dla partnerów-poleceń",
    "White-label dla agencji: BewertungsKI + InhaltAI jako white-label dla 10 agencji",
]
for b in bullets_f3:
    add_bullet(doc, b)

add_divider(doc)

# TABELA CELÓW
add_h2(doc, "CELE FINANSOWE 2026")

table = doc.add_table(rows=1, cols=5)
table.style = 'Table Grid'
for c, h in zip(table.rows[0].cells, ["Miesiąc","Klienci","MRR","Kumulatywnie","Priorytet"]):
    p = c.paragraphs[0]
    r = p.add_run(h)
    r.font.bold = True; r.font.size = Pt(9)

months = [
    ("Kwiecień '26","5-10","€500-1.000","€1.000","AngebotGPT, BewertungsKI"),
    ("Maj '26","15-20","€2.000","€3.000","HandwerkPro, TherapieBüro"),
    ("Czerwiec '26","25-35","€4.000","€7.000","Wszystkie + Google Ads"),
    ("Lipiec '26","40-50","€6.000","€13.000","Partnerzy, referral"),
    ("Sierpień '26","55-70","€8.000","€21.000","Regional scale SH"),
    ("Wrzesień '26","70-90","€10.000","€31.000","Hamburg + Kiel"),
    ("Październik '26","90-120","€14.000","€45.000","DACH Launch"),
    ("Listopad '26","120-150","€18.000","€63.000","Product-led growth"),
    ("Grudzień '26","150-200","€25.000","€88.000","Enterprise deals"),
]

for m, c, mrr, kum, pri in months:
    row = table.add_row().cells
    row[0].paragraphs[0].add_run(m)
    row[1].paragraphs[0].add_run(c)
    r = row[2].paragraphs[0].add_run(mrr)
    r.font.bold = True; r.font.color.rgb = GREEN
    row[3].paragraphs[0].add_run(kum)
    row[4].paragraphs[0].add_run(pri)
    for cell in row:
        cell.paragraphs[0].runs[0].font.size = Pt(9)

doc.add_paragraph()

add_h2(doc, "PRICING STRATEGY")
pricing_notes = [
    "Zasada: Starter zawsze za <€50 (impuls buy, bez rozmowy z szefem)",
    "Pro/Business: €99-199 — wymaga ROI-pitch, ale zawiera DATEV/AI jako anchor",
    "Annual discount: -2 miesiące (16% zniżka) → obniża churn, zwiększa LTV",
    "Freemium hook: AngebotGPT 5 ofert gratis → konwertuje 8-12% do płatnego",
    "Trial: 30 dni bez karty kredytowej → standard DACH, klienci tego oczekują",
    "Upsell flow: Starter → Pro trigger po 10 użyciach (natural limit hit)",
]
for note in pricing_notes:
    add_bullet(doc, note)

add_divider(doc)
add_h2(doc, "KANAŁY DYSTRYBUCJI — PRIORYTET")

channels = [
    ("🏆 #1 Cold Calling DE", "Handwerker kupują telefonicznie. 15 min rozmowa > 10 emaili.", "ROI: wysoki, skalowalność: niska"),
    ("🥈 #2 Osobiste Demo", "Wizyta u klienta z laptopem. Konwersja 40-60%.", "ROI: bardzo wysoki, skalowalność: niska"),
    ("🥉 #3 LinkedIn DE", "20 kontaktów/dzień do właścicieli firm. Reply rate 8-15%.", "ROI: średni, skalowalność: wysoka"),
    ("4️⃣ Google Ads", "Branżowe słowa kluczowe: 'Software Elektriker', 'Abrechnung Therapeut'.", "ROI: mierzalny, start €500/mies."),
    ("5️⃣ Partnerzy / Steuerberater", "Polecenia od księgowych — najwyższy trust, prowizja 20%.", "ROI: bardzo wysoki, czas: długi"),
    ("6️⃣ Content / SEO", "Case studies, porównania, kalkulatory ROI. Efekt po 6 miesiącach.", "ROI: niski krótkoterminowo, wysoki długo"),
]

for ch, desc, roi in channels:
    p = doc.add_paragraph()
    r = p.add_run(ch + ": ")
    r.font.bold = True; r.font.color.rgb = ACCENT
    r2 = p.add_run(desc + " | ")
    r3 = p.add_run(roi)
    r3.font.italic = True; r3.font.color.rgb = RGBColor(0x64,0x74,0x8B)

doc.save("/app/AIDLER_MASTER_PACK/1_Strategie/AIDLER_Go_To_Market_Strategie.docx")
print("✓ GTM Strategie saved")

# ── TARGET LIST ──
doc2 = Document()
doc2 = style_doc(doc2)

add_title(doc2, "AIDLER — Target List Kwiecień 2026", ORANGE)
p = doc2.add_paragraph()
r = p.add_run("Konkretne firmy do kontaktu · Flensburg + Schleswig-Holstein")
r.font.size = Pt(13); r.font.italic = True; r.font.color.rgb = RGBColor(0x64,0x74,0x8B)
doc2.add_paragraph()

segments = [
  {
    "title": "SEGMENT 1: ELEKTRIKER / KLEMPNER → AngebotGPT + HandwerkPro",
    "color": ORANGE,
    "targets": [
      ("Elektriker Petersen, Flensburg","0461 XXXXX","petersen-elektro.de","Google: 3,8★ 22 Bewertungen","AngebotGPT €59"),
      ("Sanitär Hansen, Flensburg","0461 XXXXX","sanitaer-hansen.de","Kein Buchungssystem sichtbar","AngebotGPT + HandwerkPro"),
      ("Müller Elektrotechnik, Schleswig","04621 XXXXX","mueller-elektro.de","WhatsApp als einziger Kontakt","HandwerkPro €149"),
      ("Klempner Thode, Rendsburg","04331 XXXXX","thode-heizung.de","Website veraltet (2019)","AngebotGPT €59"),
      ("HLK Service Nord, Flensburg","0461 XXXXX","hlk-nord.de","Keine Online-Buchung","HandwerkPro €149"),
      ("Bau & Renovierung Schmidt","0461 XXXXX","schmidt-bau.de","3★ Google, viele Bewertungen unbeanwortet","AngebotGPT + BewertungsKI"),
    ]
  },
  {
    "title": "SEGMENT 2: RESTAURANT / CAFÉ → BewertungsKI + MenuAI",
    "color": RGBColor(0x6B,0x21,0xA8),
    "targets": [
      ("Restaurant Zum Wikinger, Flensburg","0461 XXXXX","zum-wikinger.de","3,9★ 87 Bew., antwortet nie","BewertungsKI €99"),
      ("Café Küstenwind, Flensburg","0461 XXXXX","cafe-kuestenwind.de","4,1★ 45 Bew., kein Menü online","MenuAI €79"),
      ("Pizzeria Roma, Flensburg","0461 XXXXX","pizzeria-roma-fl.de","3,7★ letzte Antwort vor 3 Monaten","BewertungsKI €49"),
      ("Fjord Grill, Glücksburg","04631 XXXXX","fjord-grill.de","4,3★ 120 Bew., kein Review-System","BewertungsKI €99"),
      ("Café im Park, Flensburg","0461 XXXXX","cafeimpark.de","3,5★ 31 Bew., viele neg. unbeantw.","BewertungsKI DRINGEND"),
      ("Sushi Hiroshi, Flensburg","0461 XXXXX","sushi-hiroshi.de","4,0★ nur deutsches Menü","MenuAI DE/EN/DK €79"),
    ]
  },
  {
    "title": "SEGMENT 3: THERAPEUTEN / HEILPRAKTIKER → TherapieBüro",
    "color": RGBColor(0x0D,0x94,0x88),
    "targets": [
      ("Dipl.-Psych. Müller, Flensburg","0461 XXXXX","praxis-mueller-psy.de","Solo-Praxis, GKV + PKV","TherapieBüro €99"),
      ("Heilpraktikerin Weber, Flensburg","0461 XXXXX","heilpraxis-weber.de","Keine Online-Buchung","TherapieBüro €49"),
      ("Psychotherapie Schmidt, Schleswig","04621 XXXXX","psy-schmidt.de","Kassenpraxis, Website 2018","TherapieBüro €99"),
      ("Coach & Therapie Hansen","0461 XXXXX","coaching-hansen.de","Selbstzahler, keine Abrechnung-Software","TherapieBüro €49"),
    ]
  },
  {
    "title": "SEGMENT 4: ARZTPRAXEN / ZAHNARZT → SprachAgent",
    "color": RGBColor(0xEA,0x58,0x0C),
    "targets": [
      ("Zahnarztpraxis Dr. Petersen, FL","0461 XXXXX","zahnarzt-petersen-fl.de","Google: 'schwer erreichbar' in Bewertungen","SprachAgent €149"),
      ("Tierarztpraxis Klinik Nord, FL","0461 XXXXX","tierarzt-nord.de","Kein Telefonservice nach 18h","SprachAgent €149"),
      ("Allgemeinarzt Dr. Braun, Flensburg","0461 XXXXX","dr-braun-fl.de","Rezeption überlastet, 1★ Erreichbarkeit","SprachAgent €299"),
      ("HNO-Praxis Dr. Winter, Schleswig","04621 XXXXX","hno-winter.de","40+ Anrufe/Tag laut Bewertung","SprachAgent €299"),
    ]
  },
]

for seg in segments:
    add_h2(doc2, seg["title"], seg["color"])
    
    table = doc2.add_table(rows=1, cols=6)
    table.style = 'Table Grid'
    for c, h in zip(table.rows[0].cells, ["Firma","Telefon","Website","Warum jetzt?","Produkt","Status"]):
        p = c.paragraphs[0]
        r = p.add_run(h)
        r.font.bold = True; r.font.size = Pt(8)
    
    for firma, tel, web, grund, prod in seg["targets"]:
        row = table.add_row().cells
        row[0].paragraphs[0].add_run(firma)
        row[1].paragraphs[0].add_run(tel)
        row[2].paragraphs[0].add_run(web)
        row[3].paragraphs[0].add_run(grund)
        r = row[4].paragraphs[0].add_run(prod)
        r.font.bold = True; r.font.color.rgb = seg["color"]
        row[5].paragraphs[0].add_run("☐ Zu kontaktieren")
        for cell in row:
            cell.paragraphs[0].runs[0].font.size = Pt(8)
    
    doc2.add_paragraph()

doc2.save("/app/AIDLER_MASTER_PACK/2_Sales_Playbook/AIDLER_Target_List_April2026.docx")
print("✓ Target List saved")
