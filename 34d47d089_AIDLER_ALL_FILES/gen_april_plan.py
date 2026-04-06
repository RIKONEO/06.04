import sys
sys.path.insert(0, '/app')
from generate_master_pack import *

doc = Document()
doc = style_doc(doc)

add_title(doc, "AIDLER — Plan Działania Kwiecień 2026", ACCENT)
p = doc.add_paragraph()
r = p.add_run("Tygodniowy breakdown · Cele, akcje, priorytety · Rikardo Adler · Flensburg")
r.font.size = Pt(13); r.font.italic = True; r.font.color.rgb = RGBColor(0x64,0x74,0x8B)
doc.add_paragraph()

# TYDZIEN 1
add_h2(doc, "TYDZIEŃ 1 (7-11 Kwiecień) — LAUNCH", GREEN)
add_h3(doc, "Cel: 5 demo, 2 pierwsze płacące klientury", GREEN)

week1 = [
    ("Poniedziałek 7.04", "Setup", [
        "Finalizuj AngebotGPT demo — upewnij się że PDF działa",
        "Skonfiguruj Google Calendar + numer telefonu do demo",
        "Przygotuj 20 nazwisk z Google Maps (Elektriker Flensburg)",
        "Zainstaluj Twilio lub 360dialog dla WhatsApp follow-upów",
    ]),
    ("Wtorek 8.04", "Cold Calling — Elektriker", [
        "7:30-9:00: 10 cold calls (Elektriker Flensburg, lista z Google Maps)",
        "Skrypt: 'Wie lange dauert bei Ihnen ein Angebot?' → pitch → Demo-Termin",
        "Cel: 3 zugesagte Demo-Termine",
        "14:00-16:00: E-Mails do tych co nie odbierali (template Email 1)",
    ]),
    ("Środa 9.04", "Cold Calling — Klempner + pierwsze dema", [
        "8:00-10:00: 10 cold calls (Klempner/Sanitär Flensburg)",
        "11:00: Demo #1 (jeśli umówione wtorek)",
        "14:00: Demo #2",
        "Wieczór: wyślij follow-up WhatsApp do wszystkich demo",
    ]),
    ("Czwartek 10.04", "Follow-upy + BewertungsKI research", [
        "Sprawdź 20 restauracji Flensburg: notatka o gwiazdkach, ostatnia odpowiedź",
        "Follow-up do poniedziałkowych calls (Email 2)",
        "Jeśli zamknąłeś klienta: setup, onboarding, zbierz testimonial",
        "Przygotuj demo BewertungsKI na następny tydzień",
    ]),
    ("Piątek 11.04", "Review + Planowanie", [
        "Policz wyniki: ile calls, ile demo, ile closed",
        "Jeśli 0 closures: co poszło nie tak? Zmień pitch lub target",
        "Wyślij cold email batch #2 (15 Handwerker którzy nie odbierali)",
        "Plan tygodnia 2 finalizuj",
    ]),
]

for day, focus, tasks in week1:
    add_h3(doc, f"📅 {day} — {focus}")
    for task in tasks:
        add_bullet(doc, task)

add_divider(doc)

# TYDZIEN 2
add_h2(doc, "TYDZIEŃ 2 (14-18 Kwiecień) — BEWERTUNGSKI PUSH", RGBColor(0x63,0x66,0xF1))
add_h3(doc, "Cel: 8 demo BewertungsKI, 3 pierwsze płatności", RGBColor(0x63,0x66,0xF1))

week2 = [
    ("Poniedziałek 14.04", "Osobiste wizyty — restauracje", [
        "14:00-18:00: Obchód Flensburg Innenstadt, 10 restauracji",
        "Miej ze sobą laptop/tablet z demo gotowym",
        "Pitch: 'Ile gwiazdek ma Pan/Pani na Google? Kiedy ostatnio Pan odpowiedział?'",
        "Zostaw wizytówkę i link do demo jeśli nie ma czasu teraz",
    ]),
    ("Wtorek 15.04", "Follow-up poniedziałkowych wizyt", [
        "9:00-11:00: WhatsApp follow-up do wszystkich odwiedzonych",
        "11:00-13:00: Telefony do tych co mieli zainteresowanie",
        "14:00: Demo Restauracja #1",
        "16:00: Demo Restauracja #2",
    ]),
    ("Środa 16.04", "Cold calls — Friseure + Praxen", [
        "8:00-10:00: 10 cold calls (Friseur Flensburg)",
        "Pitch specjalny dla fryzjerów: 'Po każdej wizycie SMS automatycznie'",
        "Wyślij cold email batch do 15 salonów fryzjerskich Schleswig",
        "Wieczór: update Lead-CRM (zapisz każdy kontakt!)",
    ]),
    ("Czwartek-Piątek 17-18.04", "Zamykanie + testimoniale", [
        "Osobiste demos + zamykanie otwartych rozmów",
        "Przy każdym nowym kliencie: zbierz 1-2 zdania testimonial (screenshot WhatsApp)",
        "Setup i onboarding nowych klientów (max 30 min/klient)",
        "Przygotuj LinkedIn post z pierwszymi wynikami",
    ]),
]

for day, focus, tasks in week2:
    add_h3(doc, f"📅 {day} — {focus}")
    for task in tasks:
        add_bullet(doc, task)

add_divider(doc)

# TYDZIEN 3-4
add_h2(doc, "TYDZIEŃ 3-4 (21 Apr - 2 Maj) — THERAPEUTEN + SCALE", RGBColor(0x14,0xB8,0xA6))
add_h3(doc, "Cel: €1.500 MRR total, pierwsze referrale", RGBColor(0x14,0xB8,0xA6))

week34 = [
    "Wyślij personalizowane emaile do 20 terapeutów z kassenärztliche Vereinigung Schleswig-Holstein",
    "LinkedIn: codzienne posty o produktach (DE) — zaczynaj budować inbound",
    "Zbierz pierwsze 3 testimoniale i wstaw na Landing Pages",
    "Steuerberater outreach: wyjaśnij DATEV-Export, poproś o referencje klientów",
    "Follow-up do WSZYSTKICH demo które nie zamknęły się w tygodniu 1-2",
    "Uruchom Google Ads kampanię testową: €200 budżet, 3 słowa kluczowe",
    "Handwerkskammer Flensburg: zapytaj o możliwość demo na spotkaniu członków",
    "Wyślij 'Month 1 Report' do istniejących klientów: ile zaoszczędzili €",
    "Zaplanuj treści na Maj: 4 case studies, 4 LinkedIn posts, 1 webinar",
    "Przegląd: co działa, co nie, gdzie pivot?",
]
for w in week34:
    add_bullet(doc, w)

add_divider(doc)

# KPI
add_h2(doc, "📊 KPI KWIECIEŃ 2026 — DASHBOARD")
table = doc.add_table(rows=1, cols=5)
table.style = 'Table Grid'
for c, h in zip(table.rows[0].cells, ["Metryka","Tydzień 1","Tydzień 2","Tydzień 3-4","Cel April"]):
    p = c.paragraphs[0]; r = p.add_run(h); r.font.bold = True; r.font.size = Pt(9)

kpis = [
    ("Cold Calls/Emails","20","20","30","70+"),
    ("Demo Meetings","3-5","5-8","4-6","15-20"),
    ("New Paid Customers","1-2","2-3","2-3","5-8"),
    ("MRR Added","€100-200","€200-300","€300-500","€600-1.000"),
    ("Testimonials Collected","1","2","3","5+"),
    ("Linkedin Followers","0","+10","+30","50+"),
]
for metric, w1, w2, w34, goal in kpis:
    row = table.add_row().cells
    row[0].paragraphs[0].add_run(metric).font.bold = True
    row[1].paragraphs[0].add_run(w1)
    row[2].paragraphs[0].add_run(w2)
    row[3].paragraphs[0].add_run(w34)
    r = row[4].paragraphs[0].add_run(goal)
    r.font.bold = True; r.font.color.rgb = GREEN
    for cell in row: cell.paragraphs[0].runs[0].font.size = Pt(9)

doc.add_paragraph()

# DAILY ROUTINE
add_h2(doc, "⏰ IDEALNA TYGODNIOWA RUTYNA")
routine = [
    ("7:30-8:00","WhatsApp Digest check + odpowiedź na pilne wiadomości"),
    ("8:00-9:00","Cold calls (najlepsza godzina — Handwerker przed wyjazdem)"),
    ("9:00-11:00","Demo meetings (umówione dzień wcześniej)"),
    ("11:00-12:00","Follow-upy email + LinkedIn outreach (20 kontaktów)"),
    ("12:00-13:00","Przerwa + research następnych targetów"),
    ("14:00-17:00","Osobiste wizyty (restauracje, salony) LUB drugi blok calls"),
    ("17:00-18:00","CRM update, notatki, plan jutro"),
    ("18:00-19:00","LinkedIn post, content, odpowiedź na komentarze"),
]
for time, task in routine:
    p = doc.add_paragraph()
    r1 = p.add_run(f"{time}: ")
    r1.font.bold = True; r1.font.color.rgb = ACCENT
    p.add_run(task)

add_divider(doc)

# TOOLS
add_h2(doc, "🛠️ NARZĘDZIA — STACK SPRZEDAŻOWY")
tools = [
    ("CRM", "Notion lub Google Sheets — prosta tabela: Firma, Kontakt, Status, Notatki, Next Action"),
    ("Cold Email", "Gmail z Gmass lub Lemlist (€59/Mo) — personalizacja na dużą skalę"),
    ("WhatsApp Business", "Oficjalne konto AIDLER — follow-upy, voice messages, demos"),
    ("LinkedIn Sales Navigator", "€100/Mo — precyzyjny targeting firm 1-10 MA w Schleswig-Holstein"),
    ("Calendly", "Darmowy — link do umawiania demo, sync z Google Calendar"),
    ("Loom", "Darmowy — nagrywaj 90-sek demo video do cold emaili"),
    ("Google Maps Research", "Manual research + eksport do arkusza — 30 min/tydzień"),
    ("Zapier/Make", "Automatyzacja follow-upów: nowy lead → WhatsApp → email sequence"),
]
for tool, desc in tools:
    p = doc.add_paragraph()
    r1 = p.add_run(f"• {tool}: ")
    r1.font.bold = True; r1.font.color.rgb = ORANGE
    p.add_run(desc)

doc.save("/app/AIDLER_MASTER_PACK/1_Strategie/AIDLER_Plan_Kwiecien_2026.docx")
print("✓ April Plan saved")
