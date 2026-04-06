import os
from docx import Document
from docx.shared import Pt, RGBColor, Inches, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import datetime

OUT = "/app/AIDLER_MASTER_PACK"
os.makedirs(OUT, exist_ok=True)
os.makedirs(f"{OUT}/1_Strategie", exist_ok=True)
os.makedirs(f"{OUT}/2_Sales_Playbook", exist_ok=True)
os.makedirs(f"{OUT}/3_Cold_Emails", exist_ok=True)
os.makedirs(f"{OUT}/4_Angebote_Templates", exist_ok=True)
os.makedirs(f"{OUT}/5_Produktbeschreibungen", exist_ok=True)
os.makedirs(f"{OUT}/6_10_Verbesserungen", exist_ok=True)

ACCENT = RGBColor(0x6B, 0x21, 0xA8)  # AIDLER purple
DARK    = RGBColor(0x0F, 0x17, 0x2A)
WHITE   = RGBColor(0xFF, 0xFF, 0xFF)
GREEN   = RGBColor(0x16, 0xA3, 0x4A)
ORANGE  = RGBColor(0xEA, 0x58, 0x0C)

def style_doc(doc):
    style = doc.styles['Normal']
    style.font.name = 'Calibri'
    style.font.size = Pt(11)
    # Margins
    for section in doc.sections:
        section.top_margin = Cm(2.2)
        section.bottom_margin = Cm(2.2)
        section.left_margin = Cm(2.5)
        section.right_margin = Cm(2.5)
    return doc

def add_title(doc, text, color=None):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    run = p.add_run(text)
    run.font.size = Pt(26)
    run.font.bold = True
    run.font.color.rgb = color or ACCENT
    p.paragraph_format.space_after = Pt(6)
    return p

def add_h2(doc, text, color=None):
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.font.size = Pt(16)
    run.font.bold = True
    run.font.color.rgb = color or DARK
    p.paragraph_format.space_before = Pt(14)
    p.paragraph_format.space_after = Pt(4)
    return p

def add_h3(doc, text, color=None):
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.font.size = Pt(13)
    run.font.bold = True
    run.font.color.rgb = color or ACCENT
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(2)
    return p

def add_body(doc, text, bold_parts=None):
    p = doc.add_paragraph(text)
    p.paragraph_format.space_after = Pt(4)
    return p

def add_bullet(doc, text, level=0):
    p = doc.add_paragraph(style='List Bullet')
    p.add_run(text)
    p.paragraph_format.space_after = Pt(2)
    return p

def add_divider(doc):
    p = doc.add_paragraph()
    run = p.add_run("─" * 80)
    run.font.color.rgb = RGBColor(0xE2, 0xE8, 0xF0)
    run.font.size = Pt(8)
    p.paragraph_format.space_after = Pt(6)

def add_info_box(doc, title, text, color=None):
    p = doc.add_paragraph()
    run = p.add_run(f"▌ {title}: ")
    run.font.bold = True
    run.font.color.rgb = color or ACCENT
    run2 = p.add_run(text)
    run2.font.color.rgb = DARK
    p.paragraph_format.space_after = Pt(3)

def header_block(doc, product, tagline, price_from, price_to, ideal_client):
    p = doc.add_paragraph()
    run = p.add_run("AIDLER Product Brief")
    run.font.size = Pt(10)
    run.font.color.rgb = RGBColor(0x94, 0xA3, 0xB8)
    doc.add_paragraph()
    add_title(doc, product)
    p2 = doc.add_paragraph()
    r = p2.add_run(tagline)
    r.font.size = Pt(14)
    r.font.italic = True
    r.font.color.rgb = RGBColor(0x64, 0x74, 0x8B)
    p2.paragraph_format.space_after = Pt(12)
    table = doc.add_table(rows=1, cols=3)
    table.style = 'Table Grid'
    cells = table.rows[0].cells
    for c, (lbl, val, clr) in zip(cells, [
        ("💰 PREIS HEUTE", price_from, ORANGE),
        ("🚀 PREIS NACH UPGRADE", price_to, GREEN),
        ("🎯 IDEALER KUNDE", ideal_client, ACCENT)
    ]):
        p = c.paragraphs[0]
        r1 = p.add_run(lbl + "\n")
        r1.font.size = Pt(9); r1.font.bold = True; r1.font.color.rgb = clr
        r2 = p.add_run(val)
        r2.font.size = Pt(13); r2.font.bold = True
    doc.add_paragraph()

print("✓ Helper functions ready")
