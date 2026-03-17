#!/usr/bin/env python3
"""
Helios Health — Internal Business Proposal PDF Generator
Generates a professional proposal document for competing with symplr.
"""

from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.colors import HexColor, white, black
from reportlab.lib.units import inch
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY, TA_RIGHT
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    PageBreak, KeepTogether, HRFlowable, Image
)
from reportlab.graphics.shapes import Drawing, Rect, String, Circle, Line
from reportlab.graphics import renderPDF
import os
from datetime import datetime

# ── Brand Colors ──────────────────────────────────────────────
AMBER = HexColor("#F59E0B")
AMBER_DARK = HexColor("#D97706")
AMBER_LIGHT = HexColor("#FEF3C7")
NAVY = HexColor("#0F172A")
NAVY_800 = HexColor("#1E293B")
NAVY_700 = HexColor("#334155")
SLATE_50 = HexColor("#F8FAFC")
SLATE_100 = HexColor("#F1F5F9")
SLATE_200 = HexColor("#E2E8F0")
SLATE_400 = HexColor("#94A3B8")
SLATE_500 = HexColor("#64748B")
SLATE_600 = HexColor("#475569")
SLATE_700 = HexColor("#334155")
EMERALD = HexColor("#10B981")
RED = HexColor("#EF4444")
BLUE = HexColor("#3B82F6")
WHITE = HexColor("#FFFFFF")

OUTPUT_PATH = os.path.expanduser("~/Desktop/Helios_Health_Proposal.pdf")

# ── Styles ────────────────────────────────────────────────────
styles = getSampleStyleSheet()

styles.add(ParagraphStyle(
    'CoverTitle', fontName='Helvetica-Bold', fontSize=36,
    leading=42, textColor=white, alignment=TA_LEFT,
    spaceAfter=12,
))
styles.add(ParagraphStyle(
    'CoverSubtitle', fontName='Helvetica', fontSize=16,
    leading=22, textColor=HexColor("#CBD5E1"), alignment=TA_LEFT,
    spaceAfter=8,
))
styles.add(ParagraphStyle(
    'CoverMeta', fontName='Helvetica', fontSize=11,
    leading=15, textColor=SLATE_400, alignment=TA_LEFT,
))
styles.add(ParagraphStyle(
    'SectionNumber', fontName='Helvetica-Bold', fontSize=11,
    leading=14, textColor=AMBER, spaceAfter=2,
))
styles['Heading1'].fontName = 'Helvetica-Bold'
styles['Heading1'].fontSize = 22
styles['Heading1'].leading = 28
styles['Heading1'].textColor = NAVY
styles['Heading1'].spaceBefore = 24
styles['Heading1'].spaceAfter = 12

styles['Heading2'].fontName = 'Helvetica-Bold'
styles['Heading2'].fontSize = 16
styles['Heading2'].leading = 22
styles['Heading2'].textColor = NAVY_800
styles['Heading2'].spaceBefore = 18
styles['Heading2'].spaceAfter = 8

styles['Heading3'].fontName = 'Helvetica-Bold'
styles['Heading3'].fontSize = 12
styles['Heading3'].leading = 16
styles['Heading3'].textColor = NAVY_700
styles['Heading3'].spaceBefore = 12
styles['Heading3'].spaceAfter = 6
styles.add(ParagraphStyle(
    'BodyText2', fontName='Helvetica', fontSize=10,
    leading=15, textColor=SLATE_700, alignment=TA_JUSTIFY,
    spaceAfter=8,
))
styles.add(ParagraphStyle(
    'HBullet', fontName='Helvetica', fontSize=10,
    leading=15, textColor=SLATE_700, leftIndent=20,
    bulletIndent=8, spaceAfter=4, bulletFontName='Helvetica',
    bulletFontSize=10, bulletColor=AMBER,
))
styles.add(ParagraphStyle(
    'BulletSub', fontName='Helvetica', fontSize=9.5,
    leading=14, textColor=SLATE_600, leftIndent=36,
    bulletIndent=24, spaceAfter=3, bulletFontName='Helvetica',
    bulletFontSize=9.5, bulletColor=SLATE_400,
))
styles.add(ParagraphStyle(
    'Callout', fontName='Helvetica-Bold', fontSize=10.5,
    leading=15, textColor=NAVY, spaceBefore=4, spaceAfter=4,
))
styles.add(ParagraphStyle(
    'SmallGray', fontName='Helvetica', fontSize=8.5,
    leading=11, textColor=SLATE_500, spaceAfter=4,
))
styles.add(ParagraphStyle(
    'TableHeader', fontName='Helvetica-Bold', fontSize=9,
    leading=12, textColor=white, alignment=TA_LEFT,
))
styles.add(ParagraphStyle(
    'TableCell', fontName='Helvetica', fontSize=9,
    leading=12, textColor=SLATE_700, alignment=TA_LEFT,
))
styles.add(ParagraphStyle(
    'TableCellBold', fontName='Helvetica-Bold', fontSize=9,
    leading=12, textColor=NAVY, alignment=TA_LEFT,
))
styles.add(ParagraphStyle(
    'FooterStyle', fontName='Helvetica', fontSize=8,
    leading=10, textColor=SLATE_400, alignment=TA_CENTER,
))
styles.add(ParagraphStyle(
    'TOCEntry', fontName='Helvetica', fontSize=11,
    leading=20, textColor=NAVY_800, leftIndent=0, spaceAfter=2,
))
styles.add(ParagraphStyle(
    'TOCNumber', fontName='Helvetica-Bold', fontSize=11,
    leading=20, textColor=AMBER, leftIndent=0, spaceAfter=2,
))
styles.add(ParagraphStyle(
    'KPIValue', fontName='Helvetica-Bold', fontSize=20,
    leading=24, textColor=NAVY, alignment=TA_CENTER,
))
styles.add(ParagraphStyle(
    'KPILabel', fontName='Helvetica', fontSize=9,
    leading=12, textColor=SLATE_500, alignment=TA_CENTER,
))
styles.add(ParagraphStyle(
    'QuoteText', fontName='Helvetica-Oblique', fontSize=11,
    leading=16, textColor=NAVY_700, leftIndent=16, rightIndent=16,
    spaceBefore=8, spaceAfter=8, alignment=TA_LEFT,
    borderColor=AMBER, borderWidth=0, borderPadding=0,
))

# ── Helper Functions ──────────────────────────────────────────

def hr():
    return HRFlowable(width="100%", thickness=0.5, color=SLATE_200, spaceBefore=8, spaceAfter=8)

def thin_hr():
    return HRFlowable(width="100%", thickness=0.3, color=SLATE_200, spaceBefore=4, spaceAfter=4)

def amber_hr():
    return HRFlowable(width="30%", thickness=2, color=AMBER, spaceBefore=4, spaceAfter=12)

def section_header(number, title):
    return [
        Spacer(1, 8),
        Paragraph(f"SECTION {number}", styles['SectionNumber']),
        Paragraph(title, styles['Heading1']),
        amber_hr(),
    ]

def h2(text):
    return Paragraph(text, styles['Heading2'])

def h3(text):
    return Paragraph(text, styles['Heading3'])

def body(text):
    return Paragraph(text, styles['BodyText2'])

def bullet(text):
    return Paragraph(f"<bullet>&bull;</bullet> {text}", styles['HBullet'])

def bullet_sub(text):
    return Paragraph(f"<bullet>&#8211;</bullet> {text}", styles['BulletSub'])

def callout(text):
    return Paragraph(text, styles['Callout'])

def spacer(h=12):
    return Spacer(1, h)

def make_table(headers, rows, col_widths=None):
    """Create a styled table with header row."""
    header_cells = [Paragraph(h, styles['TableHeader']) for h in headers]
    data = [header_cells]
    for row in rows:
        data.append([Paragraph(str(c), styles['TableCell']) for c in row])

    w = col_widths or [None] * len(headers)
    t = Table(data, colWidths=w, repeatRows=1)
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), NAVY),
        ('TEXTCOLOR', (0, 0), (-1, 0), white),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 9),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 8),
        ('TOPPADDING', (0, 0), (-1, 0), 8),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('BACKGROUND', (0, 1), (-1, -1), WHITE),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [WHITE, SLATE_50]),
        ('GRID', (0, 0), (-1, -1), 0.5, SLATE_200),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 1), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 1), (-1, -1), 6),
    ]))
    return t

def kpi_box(value, label, color=AMBER):
    """Create a KPI metric box."""
    data = [[
        Paragraph(value, styles['KPIValue']),
    ], [
        Paragraph(label, styles['KPILabel']),
    ]]
    t = Table(data, colWidths=[1.5*inch])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), WHITE),
        ('BOX', (0, 0), (-1, -1), 1, color),
        ('TOPPADDING', (0, 0), (-1, 0), 12),
        ('BOTTOMPADDING', (0, -1), (-1, -1), 10),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LINEABOVE', (0, 0), (-1, 0), 3, color),
    ]))
    return t

def kpi_row(items):
    """Row of KPI boxes. items = [(value, label, color), ...]"""
    boxes = [kpi_box(v, l, c) for v, l, c in items]
    row = Table([boxes], colWidths=[1.7*inch]*len(items))
    row.setStyle(TableStyle([
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 4),
        ('RIGHTPADDING', (0, 0), (-1, -1), 4),
    ]))
    return row

def callout_box(text, bg=AMBER_LIGHT, border=AMBER):
    """Colored callout box."""
    data = [[Paragraph(text, ParagraphStyle(
        'CalloutBoxText', fontName='Helvetica-Bold', fontSize=10,
        leading=14, textColor=NAVY,
    ))]]
    t = Table(data, colWidths=[6.5*inch])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), bg),
        ('BOX', (0, 0), (-1, -1), 1, border),
        ('LEFTPADDING', (0, 0), (-1, -1), 14),
        ('RIGHTPADDING', (0, 0), (-1, -1), 14),
        ('TOPPADDING', (0, 0), (-1, -1), 10),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 10),
        ('LINEBELOW', (0, 0), (-1, -1), 0, border),
        ('LINEBEFORE', (0, 0), (0, -1), 4, border),
    ]))
    return t


# ── Page Template Callbacks ───────────────────────────────────

def cover_page_bg(canvas, doc):
    """Draw navy background for cover page."""
    canvas.saveState()
    canvas.setFillColor(NAVY)
    canvas.rect(0, 0, letter[0], letter[1], fill=1, stroke=0)
    # Amber accent bar at top
    canvas.setFillColor(AMBER)
    canvas.rect(0, letter[1] - 6, letter[0], 6, fill=1, stroke=0)
    # Subtle amber circle
    canvas.setFillColor(HexColor("#1a2744"))
    canvas.circle(letter[0] - 100, 200, 300, fill=1, stroke=0)
    canvas.restoreState()

def later_pages(canvas, doc):
    """Header + footer for all pages after cover."""
    canvas.saveState()
    # Top amber bar
    canvas.setFillColor(AMBER)
    canvas.rect(0, letter[1] - 3, letter[0], 3, fill=1, stroke=0)
    # Header text
    canvas.setFont('Helvetica', 8)
    canvas.setFillColor(SLATE_400)
    canvas.drawString(inch, letter[1] - 20, "HELIOS HEALTH  |  INTERNAL PROPOSAL  |  CONFIDENTIAL")
    canvas.drawRightString(letter[0] - inch, letter[1] - 20, "March 2026")
    # Footer
    canvas.setFont('Helvetica', 8)
    canvas.setFillColor(SLATE_400)
    canvas.drawCentredString(letter[0] / 2, 30, f"Page {doc.page}")
    canvas.drawString(inch, 30, "Helios Health, Inc.")
    canvas.drawRightString(letter[0] - inch, 30, "CONFIDENTIAL")
    # Bottom line
    canvas.setStrokeColor(SLATE_200)
    canvas.setLineWidth(0.5)
    canvas.line(inch, 45, letter[0] - inch, 45)
    canvas.restoreState()


# ── Build Document ────────────────────────────────────────────

def build():
    doc = SimpleDocTemplate(
        OUTPUT_PATH,
        pagesize=letter,
        topMargin=0.9*inch,
        bottomMargin=0.75*inch,
        leftMargin=inch,
        rightMargin=inch,
    )

    story = []

    # ╔══════════════════════════════════════════════════════════╗
    # ║  COVER PAGE                                              ║
    # ╚══════════════════════════════════════════════════════════╝

    story.append(Spacer(1, 2.5*inch))
    story.append(Paragraph("HELIOS HEALTH", ParagraphStyle(
        'CoverLogo', fontName='Helvetica-Bold', fontSize=14,
        leading=18, textColor=AMBER, spaceAfter=24,
        tracking=4,
    )))
    story.append(Paragraph(
        "Internal Business Proposal",
        styles['CoverTitle']
    ))
    story.append(Paragraph(
        "Competing with symplr in Healthcare Operations",
        styles['CoverTitle']
    ))
    story.append(Spacer(1, 20))
    story.append(Paragraph(
        "A comprehensive strategy to build, launch, and scale a modern healthcare<br/>"
        "operations platform that directly competes with and surpasses symplr \u2014<br/>"
        "the incumbent serving 9 of 10 U.S. hospitals.",
        styles['CoverSubtitle']
    ))
    story.append(Spacer(1, 40))
    story.append(HRFlowable(width="20%", thickness=2, color=AMBER, spaceBefore=0, spaceAfter=16))
    story.append(Paragraph("Prepared: March 16, 2026", styles['CoverMeta']))
    story.append(Paragraph("Classification: CONFIDENTIAL \u2014 Internal Use Only", styles['CoverMeta']))
    story.append(Paragraph("Version: 1.0", styles['CoverMeta']))

    story.append(PageBreak())

    # ╔══════════════════════════════════════════════════════════╗
    # ║  TABLE OF CONTENTS                                       ║
    # ╚══════════════════════════════════════════════════════════╝

    story.append(Spacer(1, 20))
    story.append(Paragraph("Table of Contents", styles['Heading1']))
    story.append(amber_hr())
    story.append(Spacer(1, 8))

    toc_items = [
        ("01", "Executive Summary"),
        ("02", "Market Opportunity"),
        ("03", "Competitive Intelligence: symplr Deep Dive"),
        ("04", "Helios Health: Product Vision"),
        ("05", "Competitive Advantages & Differentiation"),
        ("06", "AI-First, Zero-Employee Operating Model"),
        ("07", "Go-to-Market Strategy"),
        ("08", "Technical Architecture & Roadmap"),
        ("09", "Financial Model & Pricing Strategy"),
        ("10", "Risk Analysis & Mitigation"),
        ("11", "12-Month Execution Roadmap"),
        ("12", "Appendix: Data Sources"),
    ]

    for num, title in toc_items:
        toc_row = Table(
            [[Paragraph(num, styles['TOCNumber']), Paragraph(title, styles['TOCEntry'])]],
            colWidths=[0.5*inch, 5.5*inch],
        )
        toc_row.setStyle(TableStyle([
            ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
            ('LEFTPADDING', (0, 0), (-1, -1), 0),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
            ('TOPPADDING', (0, 0), (-1, -1), 2),
            ('LINEBELOW', (0, 0), (-1, -1), 0.3, SLATE_200),
        ]))
        story.append(toc_row)

    story.append(PageBreak())

    # ╔══════════════════════════════════════════════════════════╗
    # ║  SECTION 1: EXECUTIVE SUMMARY                            ║
    # ╚══════════════════════════════════════════════════════════╝

    story.extend(section_header("01", "Executive Summary"))

    story.append(body(
        "Helios Health is a next-generation healthcare operations platform designed to displace "
        "symplr \u2014 the dominant but vulnerable incumbent in a $4\u20136 billion market growing at "
        "11\u201315% CAGR. symplr serves 9 of 10 U.S. hospitals but suffers from an outdated user "
        "experience, fragmented product architecture (18 acquisitions in 8 years), leadership "
        "instability (interim CEO and CFO), declining customer support quality, and opaque pricing."
    ))
    story.append(spacer(8))
    story.append(body(
        "Helios Health will exploit these weaknesses through a modern, AI-native platform built "
        "from scratch \u2014 not stitched together through acquisitions. Our strategy prioritizes "
        "speed-to-market, transparent pricing, and a near-zero human employee model leveraging "
        "AI agents for development, operations, and customer support."
    ))
    story.append(spacer(12))

    story.append(callout_box(
        "\u26A1 Key Thesis: symplr\u2019s acquisition-driven growth created integration debt and UX fragmentation. "
        "A purpose-built, AI-native platform can deliver 10x better UX at 1/10th the organizational "
        "complexity. The healthcare operations market is ready for disruption."
    ))

    story.append(spacer(16))
    story.append(h2("Key Metrics at a Glance"))
    story.append(spacer(8))

    story.append(kpi_row([
        ("$4\u20136B", "Total Addressable\nMarket (2025)", AMBER),
        ("11\u201315%", "Market CAGR\nThrough 2030", EMERALD),
        ("9/10", "US Hospitals Use\nsymplr (Target)", RED),
        ("74%", "symplr Customer\nSatisfaction", BLUE),
    ]))

    story.append(PageBreak())

    # ╔══════════════════════════════════════════════════════════╗
    # ║  SECTION 2: MARKET OPPORTUNITY                           ║
    # ╚══════════════════════════════════════════════════════════╝

    story.extend(section_header("02", "Market Opportunity"))

    story.append(body(
        "The healthcare operations software market encompasses credentialing, workforce management, "
        "compliance, quality/safety, and spend management. Combined, these segments represent a "
        "massive and growing opportunity driven by staffing crises, regulatory mandates, and the "
        "push toward digital transformation in healthcare."
    ))

    story.append(spacer(12))
    story.append(h2("Market Size by Segment"))
    story.append(spacer(8))

    story.append(make_table(
        ["Segment", "2025 Size", "2030/2034 Projected", "CAGR"],
        [
            ["Healthcare Workforce Management", "$2.4B", "$4.7B (2030)", "14.4%"],
            ["Healthcare Credentialing", "$1.2B", "$2.5B (2034)", "8.5\u201311.9%"],
            ["Healthcare Compliance Software", "$3.9B", "$6.8B (2030)", "11.7%"],
            ["Healthcare Enterprise Software", "$49.6B", "$158.6B (2034)", "13.8%"],
            ["Healthcare SaaS (Overall)", "$38.5B", "$103.0B (2035)", "10.3%"],
        ],
        col_widths=[2.2*inch, 1.2*inch, 1.8*inch, 1.0*inch],
    ))

    story.append(spacer(12))
    story.append(h2("The Healthcare Staffing Crisis \u2014 A Market Catalyst"))
    story.append(spacer(6))

    crisis_stats = [
        "<b>500,000+</b> nurses short in the U.S. (2025)",
        "<b>6.5 million</b> healthcare professionals may exit the workforce by 2026",
        "<b>187,000 FTE</b> physician shortage projected by 2037",
        "<b>$61,110</b> average cost per RN turnover event",
        "<b>83 days</b> average time to hire an experienced RN",
        "<b>81%</b> of healthcare leaders report care delays from staffing shortages",
        "<b>43.2%</b> physician burnout rate; <b>65%</b> of nurses report high stress/burnout",
    ]
    for s in crisis_stats:
        story.append(bullet(s))

    story.append(spacer(12))
    story.append(h2("The Administrative Burden Opportunity"))
    story.append(spacer(6))

    story.append(body(
        "U.S. healthcare spends <b>$760B\u2013$935B annually</b> on wasteful spending, with "
        "<b>$266 billion</b> attributed specifically to administrative complexity. The U.S. spends "
        "<b>$1,055 per capita</b> on healthcare administration \u2014 vs. $306 in Germany (the 2nd highest). "
        "Electronic transactions avoided $258B in admin costs in 2024, with <b>$21 billion in remaining "
        "savings opportunity</b> through full automation."
    ))

    story.append(spacer(12))
    story.append(h2("Credentialing: The Entry Point"))
    story.append(spacer(6))

    cred_stats = [
        "Average credentialing timeline: <b>60\u2013180 days</b>",
        "84% of credentialing teams exceed 15-day turnaround targets",
        "Revenue loss from delays: <b>$6,000\u2013$8,000/month per provider</b> ($100K\u2013$450K total)",
        "Manual credentialing requires <b>20\u201330 hours</b> of staff time per provider",
        "Automated credentialing saves <b>~$29,000 annually per physician</b>",
        "<b>4.8 million</b> providers maintain CAQH ProView profiles",
    ]
    for s in cred_stats:
        story.append(bullet(s))

    story.append(PageBreak())

    # ╔══════════════════════════════════════════════════════════╗
    # ║  SECTION 3: COMPETITIVE INTELLIGENCE \u2014 SYMPLR           ║
    # ╚══════════════════════════════════════════════════════════╝

    story.extend(section_header("03", "Competitive Intelligence: symplr Deep Dive"))

    story.append(h2("Company Overview"))
    story.append(spacer(6))

    story.append(make_table(
        ["Metric", "Detail"],
        [
            ["Founded", "2006 (Houston, TX)"],
            ["Ownership", "Clearlake Capital Group (PE-backed since 2018)"],
            ["Acquisition Price (2018)", "$550 million"],
            ["Est. Valuation (2021)", "$4+ billion"],
            ["Equity Capital (2022)", "~$1.6 billion (Clearlake recapitalization)"],
            ["Est. Annual Revenue", "$500M \u2013 $1B"],
            ["Employees", "~1,800"],
            ["Customers", "9/10 U.S. hospitals, 400+ health plans"],
            ["Total Acquisitions", "18 M&A transactions"],
            ["CEO Status", "INTERIM (Chris Colpitts) \u2014 leadership transition"],
            ["CFO Status", "INTERIM (Tom Fink) \u2014 leadership transition"],
            ["KLAS Score", "76.4 / 100 (March 2025\u2013March 2026)"],
            ["G2 Rating", "4.3 stars (356 reviews)"],
            ["User Satisfaction", "74% (across 157 reviews on 4 platforms)"],
        ],
        col_widths=[2.5*inch, 3.7*inch],
    ))

    story.append(spacer(12))
    story.append(h2("symplr\u2019s Product Portfolio (20+ Products)"))
    story.append(spacer(6))

    story.append(make_table(
        ["Category", "Products", "Key Notes"],
        [
            ["Provider Data Mgmt", "symplr Provider, CVO, Directory, Payer", "Core business. 60% faster onboarding claimed"],
            ["Workforce Mgmt", "symplr Workforce, Smart Square, Clinical Comms", "Smart Square: Best in KLAS 2025-2026. Acquired for $75M"],
            ["Talent Mgmt", "Recruiting, Hiring, Assessments, Performance, Learning", "Acquired from Francisco Partners (HealthcareSource)"],
            ["Quality & Safety", "Midas Analytics, Midas Care Mgmt, Safety, Quality Review", "Midas acquired from Conduent (2022)"],
            ["Spend & Contract", "Contract, Spend Analysis, Value Analysis, Evidence", "AI-powered contract review launched 2026"],
            ["Access Mgmt", "symplr Access (IntelliCentrics)", "3M+ vendor check-ins/year. Smart Badge launched 2026"],
            ["Compliance", "symplr Compliance", "Regulatory tracking and workflow automation"],
        ],
        col_widths=[1.4*inch, 2.3*inch, 2.5*inch],
    ))

    story.append(spacer(12))
    story.append(h2("symplr\u2019s Acquisition History (Key Deals)"))
    story.append(spacer(6))

    story.append(make_table(
        ["Year", "Acquired Company", "Capability Added"],
        [
            ["2016", "Cactus Software", "Provider credentialing (legacy since 1985)"],
            ["2019", "API Healthcare (ShiftSelect)", "Workforce management, scheduling, timekeeping"],
            ["2020", "ComplyTrack", "Risk and compliance SaaS (from Wolters Kluwer)"],
            ["2020", "TPSC (Patient Safety Co.)", "Incident reporting, patient safety"],
            ["2020", "TractManager", "Contract and spend management"],
            ["2021", "HealthcareSource", "HR and talent management (from Francisco Partners)"],
            ["2021", "Halo Health", "Clinical communications"],
            ["2021", "Phynd Technologies", "Provider directory/search"],
            ["2021", "SpinFusion", "Physician scheduling"],
            ["2022", "Midas Health Analytics", "Quality, safety, and risk analytics (from Conduent)"],
            ["2022", "GreenLight Medical", "Supply chain value analysis"],
            ["~2024", "IntelliCentrics", "Vendor credentialing and access management"],
            ["2025", "Smart Square ($75M)", "AI nurse scheduling (from AMN Healthcare)"],
        ],
        col_widths=[0.6*inch, 2.2*inch, 3.4*inch],
    ))

    story.append(PageBreak())

    story.append(h2("symplr\u2019s Critical Weaknesses"))
    story.append(spacer(6))

    story.append(callout_box(
        "\u26A0\uFE0F These weaknesses represent direct opportunities for Helios Health. Each one is a competitive "
        "vector we can exploit with a purpose-built platform."
    ))

    story.append(spacer(8))

    weaknesses = [
        ("<b>Fragmented Architecture</b>", "18 acquisitions in 8 years created a patchwork of poorly integrated products. Users report friction moving between modules. This is fundamentally unfixable without a ground-up rebuild."),
        ("<b>Outdated, Clunky UX</b>", "Consistently cited as the #1 complaint. Interface requires too many clicks, has a steep learning curve, and looks dated. Mobile app described as \u201cvery glitchy and slow.\u201d"),
        ("<b>Leadership Instability</b>", "Both CEO and CFO positions are held by interim appointees. Former CEO BJ Schaknowski transitioned to board role. This signals organizational uncertainty and can slow product innovation."),
        ("<b>Declining Support Quality</b>", "Users report support staff who don\u2019t know the product, tickets that take weeks to resolve, and minor upgrades that become 4-month processes. One review: \u201cWorst platform ever.\u201d"),
        ("<b>Slow Performance</b>", "System is slow during peak hours, particularly for large schedules and custom reports. This is table-stakes functionality that should never be slow."),
        ("<b>Limited Reporting</b>", "Custom reports are \u201clengthy and complicated\u201d to create. Analytics capabilities lag behind competitors. Data-driven decision-making is hindered."),
        ("<b>Opaque Pricing</b>", "No public pricing. Enterprise \u201ccall us\u201d model frustrates modern buyers who expect transparency. Creates distrust before the relationship even begins."),
        ("<b>Poor Mobile Experience</b>", "Desktop-first design in an industry where frontline workers need mobile access. Mobile app requires frequent reinstalls."),
        ("<b>Credentialing Gaps</b>", "LEMM web crawler only works for MD/DO boards. No support for DPM, DDS, and other provider types. Requires daily manual cleanup."),
    ]

    for title, desc in weaknesses:
        story.append(bullet(f"{title}: {desc}"))
        story.append(spacer(2))

    story.append(PageBreak())

    # ╔══════════════════════════════════════════════════════════╗
    # ║  SECTION 4: HELIOS HEALTH PRODUCT VISION                 ║
    # ╚══════════════════════════════════════════════════════════╝

    story.extend(section_header("04", "Helios Health: Product Vision"))

    story.append(body(
        "Helios Health is a unified, AI-native healthcare operations platform that replaces "
        "fragmented legacy tools with a single, modern system. Unlike symplr\u2019s acquisition-assembled "
        "patchwork, Helios is built from scratch on a single codebase with a consistent UX, "
        "shared data model, and AI woven into every workflow."
    ))

    story.append(spacer(12))
    story.append(h2("Core Platform Modules"))
    story.append(spacer(6))

    modules = [
        ("Credentialing & Provider Management", [
            "Automated primary source verification (NPDB, state boards, DEA, OIG/SAM)",
            "Support for ALL provider types (MD, DO, DPM, DDS, NP, PA, RN, and more)",
            "AI-powered document extraction and validation",
            "Configurable privileging matrices by department and facility",
            "CVO-as-a-Service for organizations that want managed credentialing",
            "Automated expiration tracking with 90/60/30-day alerts",
            "eSignature integration for attestations and agreements",
            "CAQH ProView integration for data pre-population",
        ]),
        ("Workforce & Scheduling", [
            "AI-powered predictive scheduling based on historical volume patterns",
            "Constraint-based optimization (certifications, preferences, labor rules, union contracts)",
            "Real-time demand matching with float pool management",
            "Mobile-first self-scheduling and shift swap capabilities",
            "Overtime and fatigue rule enforcement with automatic alerts",
            "EMR-integrated staffing based on actual patient acuity",
            "Contingent/travel staff management and onboarding",
        ]),
        ("Compliance & Safety", [
            "Continuous compliance monitoring against Joint Commission, CMS, and state standards",
            "Automated audit readiness with gap analysis dashboards",
            "Incident reporting with configurable workflows",
            "Policy management with version control and acknowledgment tracking",
            "Real-time compliance scoring by department, facility, and system",
            "Automated regulatory change monitoring and impact analysis",
        ]),
        ("Analytics & AI Insights", [
            "Real-time operational dashboards with customizable KPIs",
            "AI-generated insights and anomaly detection",
            "Predictive analytics for staffing needs, credential expirations, and compliance risks",
            "Benchmarking against peer organizations",
            "Custom report builder with drag-and-drop interface (no SQL required)",
            "Cost optimization recommendations powered by AI analysis",
        ]),
    ]

    for title, features in modules:
        story.append(h3(title))
        for f in features:
            story.append(bullet(f))
        story.append(spacer(4))

    story.append(PageBreak())

    # ╔══════════════════════════════════════════════════════════╗
    # ║  SECTION 5: COMPETITIVE ADVANTAGES                       ║
    # ╚══════════════════════════════════════════════════════════╝

    story.extend(section_header("05", "Competitive Advantages & Differentiation"))

    story.append(body(
        "Every design decision at Helios Health is calibrated to exploit symplr\u2019s specific "
        "weaknesses. The following comparison maps our advantages against their documented pain points."
    ))

    story.append(spacer(12))

    story.append(make_table(
        ["Dimension", "symplr (Incumbent)", "Helios Health (Challenger)"],
        [
            ["Architecture", "18 acquired products, poorly integrated", "Single codebase, unified data model"],
            ["User Experience", "Clunky, outdated, steep learning curve", "Modern, intuitive, mobile-first"],
            ["Implementation", "6\u201312+ months, heavy services", "2\u20134 weeks, self-service onboarding"],
            ["Mobile", "Glitchy app, desktop-first design", "Mobile-first, progressive web app"],
            ["AI Integration", "Bolted-on AI (2026 contract tool only)", "AI-native across all modules"],
            ["Reporting", "Complex, limited customization", "Drag-and-drop builder, AI insights"],
            ["Performance", "Slow during peak hours", "Cloud-native, auto-scaling infrastructure"],
            ["Pricing", "Opaque, call-for-quote", "Transparent per-user tiers, public pricing"],
            ["Support", "Declining quality, slow resolution", "AI-first support + dedicated CSM"],
            ["Credentialing", "MD/DO only for auto-verification", "All provider types, full PSV automation"],
            ["Data Integration", "Siloed across acquired products", "Unified provider data graph"],
            ["Leadership", "Interim CEO and CFO", "Founder-led, mission-driven"],
        ],
        col_widths=[1.3*inch, 2.3*inch, 2.6*inch],
    ))

    story.append(spacer(16))

    story.append(callout_box(
        "\U0001F3AF Core Insight: symplr cannot fix its fundamental architecture problem without rebuilding from scratch \u2014 "
        "which would mean competing with itself. This is the classic innovator\u2019s dilemma. "
        "Helios has the advantage of starting clean."
    ))

    story.append(PageBreak())

    # ╔══════════════════════════════════════════════════════════╗
    # ║  SECTION 6: AI-FIRST OPERATING MODEL                    ║
    # ╚══════════════════════════════════════════════════════════╝

    story.extend(section_header("06", "AI-First, Zero-Employee Operating Model"))

    story.append(body(
        "Helios Health is designed to operate with minimal human headcount by leveraging AI agents "
        "across every function. This is not a cost-cutting measure \u2014 it\u2019s a structural advantage "
        "that allows us to move faster, iterate continuously, and scale without the overhead that "
        "burdens symplr\u2019s 1,800-person organization."
    ))

    story.append(spacer(12))
    story.append(h2("AI-Powered Operations"))
    story.append(spacer(6))

    ai_ops = [
        ("<b>Product Development</b>: AI-assisted coding (Claude Code, Cursor) for feature development, testing, and deployment. Estimated 5\u201310x productivity multiplier vs. traditional engineering teams."),
        ("<b>Customer Support</b>: AI-first support with trained models on product documentation. Human escalation only for complex implementation issues. Target: 90%+ automated resolution."),
        ("<b>Sales & Marketing</b>: AI-generated content, automated lead nurturing, product-led growth through self-service trials. Minimal outbound sales team."),
        ("<b>Compliance Monitoring</b>: AI agents that continuously scan regulatory databases, flag changes, and auto-update compliance rules in the platform."),
        ("<b>Quality Assurance</b>: AI-powered test generation, automated regression testing, and continuous deployment pipelines."),
        ("<b>Data Integration</b>: AI agents that monitor and maintain integrations with external data sources (state boards, NPDB, CAQH)."),
    ]
    for item in ai_ops:
        story.append(bullet(item))
        story.append(spacer(2))

    story.append(spacer(12))
    story.append(h2("Recommended Human Roles (Core Team of 3\u20135)"))
    story.append(spacer(6))

    story.append(make_table(
        ["Role", "Responsibility", "Why Human?"],
        [
            ["Founder / CEO", "Vision, strategy, fundraising, key partnerships", "Relationship-driven; requires trust and judgment"],
            ["Healthcare Domain Lead", "Clinical workflows, regulatory expertise, customer discovery", "Deep domain knowledge; credibility with buyers"],
            ["Technical Architect", "System design, security, HIPAA compliance oversight", "Accountability for security and architecture decisions"],
            ["Sales Lead (Month 6+)", "Enterprise sales, health system relationships", "Healthcare sales requires human trust and relationships"],
            ["Customer Success (Month 9+)", "Onboarding, implementation, retention", "Complex implementations need human empathy"],
        ],
        col_widths=[1.4*inch, 2.4*inch, 2.4*inch],
    ))

    story.append(spacer(12))

    story.append(callout_box(
        "\U0001F4A1 symplr operates with ~1,800 employees and ~$500M\u2013$1B in revenue. "
        "Helios targets the same market with 3\u20135 humans + AI agents, enabling dramatically lower "
        "burn rate and faster iteration. This is our structural cost advantage."
    ))

    story.append(PageBreak())

    # ╔══════════════════════════════════════════════════════════╗
    # ║  SECTION 7: GO-TO-MARKET STRATEGY                        ║
    # ╚══════════════════════════════════════════════════════════╝

    story.extend(section_header("07", "Go-to-Market Strategy"))

    story.append(h2("Phase 1: Land \u2014 Credentialing (Months 1\u20136)"))
    story.append(spacer(6))

    story.append(body(
        "<b>Why start with credentialing:</b> It\u2019s symplr\u2019s weakest-reviewed product, has clear ROI "
        "($29K saved per physician annually), is a regulatory mandate (every hospital must do it), "
        "and has a smaller surface area than workforce management \u2014 making it faster to build correctly."
    ))

    story.append(spacer(6))
    story.append(h3("Target Customer Profile"))
    story.append(spacer(4))

    targets = [
        "<b>Primary:</b> Mid-size health systems (200\u20131,000 beds) \u2014 large enough to have real pain, small enough to not be locked into 5-year symplr contracts",
        "<b>Secondary:</b> Community health centers and critical access hospitals \u2014 underserved by symplr, price-sensitive, faster procurement cycles",
        "<b>Tertiary:</b> Medical groups and multi-specialty practices \u2014 growing credentialing needs, simpler buying process",
    ]
    for t in targets:
        story.append(bullet(t))

    story.append(spacer(8))
    story.append(h3("Customer Acquisition Strategy"))
    story.append(spacer(4))

    acq_strats = [
        "<b>Design Partners (3\u20135 organizations):</b> Free/discounted access in exchange for feedback and case studies. Target health systems with symplr contracts expiring within 12 months.",
        "<b>Product-Led Growth:</b> Free tier for small practices (up to 50 providers). Self-service onboarding. Drives bottom-up adoption that expands into health systems.",
        "<b>Content Marketing:</b> AI-generated thought leadership on credentialing automation, compliance readiness, and operational efficiency. SEO-optimized for \u201csymplr alternative\u201d keywords.",
        "<b>Industry Events:</b> NAMSS Annual Conference (THE credentialing event), HIMSS Global Health Conference, ViVE. Focus on live demos showing speed difference vs. symplr.",
        "<b>Free Data Migration:</b> Offer free migration from symplr \u2014 the #1 switching barrier. Build automated migration tools.",
    ]
    for s in acq_strats:
        story.append(bullet(s))

    story.append(spacer(12))
    story.append(h2("Phase 2: Expand \u2014 Workforce + Compliance (Months 6\u201312)"))
    story.append(spacer(6))

    story.append(body(
        "Once credentialing establishes trust with initial customers, expand into workforce scheduling "
        "and compliance \u2014 the two highest-value adjacent modules. Each new module increases platform "
        "stickiness and average contract value."
    ))

    story.append(spacer(6))
    story.append(h3("Expansion Triggers"))
    story.append(spacer(4))

    exp_triggers = [
        "Credentialing customers see data flow naturally into workforce planning",
        "Provider credential data powers compliance monitoring automatically",
        "Cross-sell campaigns timed to contract renewal cycles",
        "Feature demonstrations during quarterly business reviews",
    ]
    for t in exp_triggers:
        story.append(bullet(t))

    story.append(spacer(12))
    story.append(h2("Phase 3: Dominate \u2014 Full Platform (Months 12\u201324)"))
    story.append(spacer(6))

    story.append(body(
        "Expand to full platform parity with symplr: analytics, contract management, spend management, "
        "and access management. By this point, the unified platform advantage compounds \u2014 each "
        "module benefits from shared data that symplr\u2019s siloed products cannot replicate."
    ))

    story.append(PageBreak())

    # ╔══════════════════════════════════════════════════════════╗
    # ║  SECTION 8: TECHNICAL ARCHITECTURE                       ║
    # ╚══════════════════════════════════════════════════════════╝

    story.extend(section_header("08", "Technical Architecture & Roadmap"))

    story.append(h2("Technology Stack"))
    story.append(spacer(6))

    story.append(make_table(
        ["Layer", "Technology", "Rationale"],
        [
            ["Frontend", "Next.js 15+, React, Tailwind CSS, TypeScript", "Modern, fast, SEO-friendly, mobile-responsive"],
            ["Backend API", "Node.js (tRPC) or Python (FastAPI)", "Type-safe APIs, rapid development, AI integration"],
            ["Database", "PostgreSQL with Row-Level Security", "Multi-tenant from day one, HIPAA-grade security"],
            ["Auth & Identity", "Auth0 Healthcare or AWS Cognito + BAA", "HIPAA-compliant, SAML/OIDC SSO support"],
            ["Cloud Infrastructure", "AWS GovCloud or Azure Healthcare", "HIPAA BAA, FedRAMP path, auto-scaling"],
            ["AI/ML", "Claude API, custom fine-tuned models", "Document extraction, anomaly detection, insights"],
            ["Search", "Elasticsearch/OpenSearch", "Fast provider search, document indexing"],
            ["File Storage", "S3 with encryption at rest", "HIPAA-compliant document management"],
            ["Monitoring", "Datadog, PagerDuty", "Real-time performance and uptime monitoring"],
            ["CI/CD", "GitHub Actions, automated testing", "Continuous deployment, AI-powered QA"],
        ],
        col_widths=[1.3*inch, 2.5*inch, 2.4*inch],
    ))

    story.append(spacer(12))
    story.append(h2("Critical Integrations"))
    story.append(spacer(6))

    integrations = [
        "<b>EHR Systems:</b> Epic (FHIR R4 + App Orchard), Oracle Health/Cerner (FHIR + Millennium), MEDITECH (Expanse APIs)",
        "<b>Verification Sources:</b> NPDB (continuous query), state medical board APIs (all 50 states), DEA, OIG/SAM exclusion lists, ABMS board certification",
        "<b>Provider Data:</b> CAQH ProView (4.8M provider profiles), AMA Physician Masterfile",
        "<b>Identity:</b> SAML 2.0 / OIDC single sign-on (required by every hospital)",
        "<b>HR/Payroll:</b> Workday, ADP, Kronos integration",
        "<b>eSignature:</b> DocuSign, Adobe Sign for attestations",
        "<b>Interoperability:</b> HL7 FHIR R4/R5, USCDI+, SMART on FHIR, TEFCA readiness",
    ]
    for i in integrations:
        story.append(bullet(i))

    story.append(spacer(12))
    story.append(h2("Security & Compliance Requirements"))
    story.append(spacer(6))

    security = [
        "<b>HIPAA:</b> Full compliance with Privacy Rule, Security Rule, and Breach Notification Rule. BAA with every customer.",
        "<b>SOC 2 Type I:</b> Target certification within 6 months of launch. Type II within 12 months.",
        "<b>HITRUST:</b> Begin certification process at month 9 (gold standard for enterprise healthcare sales).",
        "<b>Encryption:</b> AES-256 at rest, TLS 1.3 in transit. Zero-trust architecture.",
        "<b>Audit Logging:</b> Immutable audit trail for every data access and modification (HIPAA requirement).",
        "<b>Penetration Testing:</b> Third-party pen test before first customer deployment.",
        "<b>RBAC:</b> Granular role-based access control with principle of least privilege.",
    ]
    for s in security:
        story.append(bullet(s))

    story.append(PageBreak())

    # ╔══════════════════════════════════════════════════════════╗
    # ║  SECTION 9: FINANCIAL MODEL                              ║
    # ╚══════════════════════════════════════════════════════════╝

    story.extend(section_header("09", "Financial Model & Pricing Strategy"))

    story.append(h2("Transparent Pricing \u2014 Our Competitive Weapon"))
    story.append(spacer(6))

    story.append(body(
        "symplr\u2019s opaque pricing is a consistent complaint. Helios will publish pricing publicly \u2014 "
        "a radical move in enterprise healthcare that signals confidence and builds trust before the "
        "first sales call."
    ))

    story.append(spacer(8))

    story.append(make_table(
        ["Tier", "Price", "Target", "Key Features"],
        [
            ["Essentials", "$15/user/mo (annual)", "Clinics, small practices", "Credentialing (up to 200 providers), basic scheduling, compliance monitoring, email support"],
            ["Professional", "$35/user/mo (annual)", "Hospitals, health systems", "Unlimited credentialing, AI scheduling, advanced compliance, custom analytics, API access, 24/7 support"],
            ["Enterprise", "Custom", "Large health systems, networks", "Multi-facility, dedicated CSM, custom integrations, on-premise option, HIPAA BAA, 99.99% SLA"],
        ],
        col_widths=[1.0*inch, 1.3*inch, 1.3*inch, 2.6*inch],
    ))

    story.append(spacer(12))
    story.append(h2("Revenue Projections (Conservative)"))
    story.append(spacer(6))

    story.append(make_table(
        ["Milestone", "Timeline", "Customers", "ARR"],
        [
            ["Design Partners", "Month 3\u20136", "3\u20135 (free/discounted)", "$0\u2013$50K"],
            ["First Paying Customers", "Month 6\u20139", "10\u201320", "$200K\u2013$500K"],
            ["Product-Market Fit", "Month 9\u201312", "30\u201350", "$750K\u2013$1.5M"],
            ["Growth Phase", "Month 12\u201318", "75\u2013150", "$2M\u2013$5M"],
            ["Scale Phase", "Month 18\u201324", "200\u2013500", "$5M\u2013$15M"],
        ],
        col_widths=[1.5*inch, 1.2*inch, 1.5*inch, 2.0*inch],
    ))

    story.append(spacer(12))
    story.append(h2("Startup Costs (Months 1\u201312)"))
    story.append(spacer(6))

    story.append(make_table(
        ["Category", "Estimated Cost", "Notes"],
        [
            ["HIPAA Compliance Consultant", "$15,000\u2013$30,000", "One-time setup, policies, risk assessment"],
            ["Legal (BAA, ToS, Privacy)", "$10,000\u2013$20,000", "Templates + healthcare attorney review"],
            ["Cloud Infrastructure", "$2,000\u2013$5,000/mo", "AWS GovCloud or Azure Healthcare"],
            ["AI API Costs (Claude, etc.)", "$1,000\u2013$3,000/mo", "Document processing, support, insights"],
            ["NPDB Organizational Access", "$2\u2013$4/query", "Per-query pricing for verification"],
            ["SOC 2 Audit", "$20,000\u2013$50,000", "Type I certification (month 6\u20139)"],
            ["Penetration Testing", "$10,000\u2013$25,000", "Third-party security assessment"],
            ["Domain, Hosting, Tools", "$500\u2013$1,000/mo", "Vercel, GitHub, monitoring tools"],
            ["Industry Events (NAMSS, HIMSS)", "$5,000\u2013$15,000/event", "Booth, travel, materials"],
        ],
        col_widths=[2.0*inch, 1.5*inch, 2.7*inch],
    ))

    story.append(spacer(8))

    story.append(callout_box(
        "\U0001F4B0 Total Year 1 Budget Estimate: $250K\u2013$500K (with zero-employee model). "
        "Compare to symplr\u2019s ~1,800 employees and $500M+ in annual operating costs. "
        "Our cost structure is 1,000x more efficient."
    ))

    story.append(PageBreak())

    # ╔══════════════════════════════════════════════════════════╗
    # ║  SECTION 10: RISK ANALYSIS                               ║
    # ╚══════════════════════════════════════════════════════════╝

    story.extend(section_header("10", "Risk Analysis & Mitigation"))

    story.append(make_table(
        ["Risk", "Severity", "Probability", "Mitigation"],
        [
            ["HIPAA breach or compliance failure", "Critical", "Low", "HIPAA consultant from day one. SOC 2 certification. Third-party pen testing. Encryption everywhere."],
            ["symplr retaliatory pricing", "High", "Medium", "Focus on customers with expiring contracts. Emphasize UX and speed, not just price. Build switching tools."],
            ["Slow enterprise sales cycle", "High", "High", "Product-led growth through free tier. Design partners for credibility. Target mid-market first."],
            ["EHR integration complexity", "High", "Medium", "Start with FHIR R4 (standard). Apply for Epic App Orchard early. Hire integration consultant."],
            ["AI hallucination in clinical context", "Critical", "Low", "Human-in-the-loop for all clinical decisions. AI assists, never decides. Clear audit trails."],
            ["Regulatory changes", "Medium", "Medium", "AI agents monitoring regulatory databases. Modular compliance engine. Fast update cycles."],
            ["Competitor response (QGenda, Medallion)", "Medium", "Medium", "Speed to market. Full-platform vision (not point solution). Transparent pricing as moat."],
            ["Data migration from symplr", "Medium", "High", "Build automated migration tools. Offer free migration. Maintain parallel operation during transition."],
        ],
        col_widths=[1.5*inch, 0.7*inch, 0.8*inch, 3.2*inch],
    ))

    story.append(PageBreak())

    # ╔══════════════════════════════════════════════════════════╗
    # ║  SECTION 11: 12-MONTH EXECUTION ROADMAP                  ║
    # ╚══════════════════════════════════════════════════════════╝

    story.extend(section_header("11", "12-Month Execution Roadmap"))

    roadmap = [
        ("Month 1\u20132", "Foundation", [
            "HIPAA compliance framework and policies",
            "Database schema design (PostgreSQL, multi-tenant)",
            "Authentication and authorization (SAML/OIDC SSO)",
            "Core provider data model and API",
            "Immutable audit logging system",
            "Cloud infrastructure setup (AWS GovCloud)",
        ]),
        ("Month 2\u20133", "Credentialing MVP", [
            "Provider profile management (all provider types)",
            "NPDB integration for continuous monitoring",
            "State medical board verification (top 10 states)",
            "OIG/SAM exclusion list checks",
            "Document upload and management",
            "Basic workflow engine for credentialing process",
        ]),
        ("Month 3\u20134", "Credentialing Complete", [
            "All 50 state board integrations",
            "DEA verification integration",
            "AI-powered document extraction",
            "Privileging matrix configuration",
            "Expiration tracking and automated alerts",
            "eSignature integration (DocuSign)",
            "CAQH ProView data import",
        ]),
        ("Month 4\u20135", "Launch Prep", [
            "Third-party penetration testing",
            "SOC 2 Type I audit initiated",
            "Design partner recruitment (3\u20135 organizations)",
            "Free migration tool from symplr",
            "Self-service onboarding flow",
            "Customer support AI agent deployment",
        ]),
        ("Month 5\u20136", "Beta Launch", [
            "Deploy with design partners",
            "Iterate based on real-world feedback",
            "NAMSS conference attendance / demo",
            "First case studies and ROI documentation",
            "Begin public marketing and content strategy",
            "Product-led growth: free tier launch",
        ]),
        ("Month 6\u20138", "Workforce Module", [
            "Staff scheduling engine with constraint optimization",
            "AI-powered demand forecasting",
            "Mobile self-scheduling and shift swap",
            "EMR integration for acuity-based staffing",
            "Overtime and fatigue rule enforcement",
            "Float pool management",
        ]),
        ("Month 8\u201310", "Compliance Module", [
            "Joint Commission standards mapping",
            "CMS Conditions of Participation tracking",
            "Automated compliance scoring by department",
            "Incident reporting workflows",
            "Policy management with version control",
            "Audit readiness dashboards",
        ]),
        ("Month 10\u201312", "Scale & Certify", [
            "SOC 2 Type I certification complete",
            "HITRUST certification process initiated",
            "Epic App Orchard listing submitted",
            "Analytics and AI insights module",
            "Custom report builder",
            "Enterprise sales motion launch",
            "Target: 30\u201350 paying customers, $750K\u2013$1.5M ARR",
        ]),
    ]

    for period, title, items in roadmap:
        story.append(h3(f"{period}: {title}"))
        for item in items:
            story.append(bullet(item))
        story.append(spacer(6))

    story.append(PageBreak())

    # ╔══════════════════════════════════════════════════════════╗
    # ║  SECTION 12: APPENDIX                                    ║
    # ╚══════════════════════════════════════════════════════════╝

    story.extend(section_header("12", "Appendix: Data Sources"))

    story.append(body(
        "All market data, financial estimates, and competitive intelligence in this proposal are "
        "sourced from the following publicly available resources:"
    ))

    story.append(spacer(8))

    sources = [
        "Grand View Research \u2014 Healthcare SaaS, Credentialing, Compliance market reports",
        "Precedence Research \u2014 Healthcare Compliance Software market",
        "GlobeNewsWire \u2014 Healthcare Workforce Management Systems market ($6.26B by 2035)",
        "Fortune Business Insights \u2014 Healthcare IT market ($961B by 2030)",
        "CAQH \u2014 2025 Index Report (4.8M provider profiles, $258B in avoided admin costs)",
        "Gartner \u2014 Global IT spending forecasts",
        "Definitive Healthcare \u2014 Average IT expenses by hospital size",
        "KLAS Research \u2014 symplr vendor ratings (76.4/100)",
        "G2 \u2014 symplr reviews (4.3 stars, 356 reviews)",
        "GetApp, Capterra, Software Advice \u2014 User reviews and alternatives analysis",
        "Clearlake Capital \u2014 symplr acquisition and recapitalization announcements",
        "PRNewswire \u2014 symplr product launches and AI innovations (ViVE 2026)",
        "Becker\u2019s Hospital Review \u2014 Healthcare IT budgets and M&A trends",
        "Healthcare Dive \u2014 VC investment and digital health funding",
        "SVB (Silicon Valley Bank) \u2014 2026 Healthcare Investment Trends",
        "PwC \u2014 2026 Healthcare Investment Themes",
        "AAG Health \u2014 Healthcare staffing statistics",
        "American Hospital Association \u2014 Costs of Caring report",
        "Peter G. Peterson Foundation \u2014 Healthcare spending waste analysis",
        "HHS.gov \u2014 TEFCA interoperability data (500M records exchanged)",
        "symplr.com \u2014 Products, solutions, press releases, leadership",
        "Mergr, PitchBook, Crunchbase, Tracxn \u2014 symplr M&A and financial data",
        "DirectShifts \u2014 Credentialing cost breakdown and ROI analysis",
        "MedTrainer \u2014 Compliance trends 2026, symplr alternatives analysis",
        "TeamMed Global \u2014 Credentialing risks healthcare organizations underestimate (2026)",
    ]
    for s in sources:
        story.append(bullet(s))

    story.append(spacer(24))
    story.append(hr())
    story.append(spacer(8))

    # Final note
    story.append(Paragraph(
        "This document is confidential and intended for internal use only. "
        "The market data and competitive intelligence contained herein are based on publicly "
        "available sources and reasonable estimates as of March 2026.",
        ParagraphStyle('Disclaimer', fontName='Helvetica-Oblique', fontSize=9,
                      leading=13, textColor=SLATE_500, alignment=TA_CENTER),
    ))

    story.append(spacer(16))

    # Logo footer
    story.append(Paragraph(
        "\u2600 HELIOS HEALTH",
        ParagraphStyle('FinalLogo', fontName='Helvetica-Bold', fontSize=14,
                      leading=18, textColor=AMBER, alignment=TA_CENTER),
    ))
    story.append(Paragraph(
        "Healthcare Operations, Illuminated.",
        ParagraphStyle('FinalTagline', fontName='Helvetica-Oblique', fontSize=11,
                      leading=15, textColor=SLATE_500, alignment=TA_CENTER),
    ))

    # ── Build PDF ─────────────────────────────────────────────

    doc.build(
        story,
        onFirstPage=cover_page_bg,
        onLaterPages=later_pages,
    )

    print(f"\n\u2705 Proposal generated: {OUTPUT_PATH}")
    print(f"   Pages: ~25+")
    print(f"   Size: {os.path.getsize(OUTPUT_PATH) / 1024:.0f} KB")


if __name__ == "__main__":
    build()
