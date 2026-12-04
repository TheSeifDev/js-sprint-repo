#!/usr/bin/env python3
"""Stamp page numbers (body pages only: skip front cover + back cover)
and set PDF metadata for both JavaScript Sprint booklets."""
import io
from pypdf import PdfReader, PdfWriter
from reportlab.pdfgen import canvas
from reportlab.lib.colors import Color

MUTED = Color(0.353, 0.478, 0.588)  # #5a7a96

def stamp(pdf_path, meta):
    reader = PdfReader(pdf_path)
    writer = PdfWriter()
    n = len(reader.pages)
    w = float(reader.pages[0].mediabox.width)
    h = float(reader.pages[0].mediabox.height)
    for i, page in enumerate(reader.pages):
        # skip page 1 (front cover) and last page (back cover)
        if i == 0 or i == n - 1:
            writer.add_page(page)
            continue
        buf = io.BytesIO()
        c = canvas.Canvas(buf, pagesize=(w, h))
        c.setFont("Helvetica", 8)
        c.setFillColor(MUTED)
        c.drawCentredString(w / 2.0, 20, str(i))  # body numbering starts at 1
        c.save()
        buf.seek(0)
        overlay = PdfReader(buf).pages[0]
        page.merge_page(overlay)
        writer.add_page(page)
    if meta:
        writer.add_metadata({
            "/Title": meta["title"],
            "/Author": meta.get("author", "Z.ai"),
            "/Creator": meta.get("creator", "Z.ai"),
            "/Producer": "Z.ai",
            "/Subject": meta["subject"],
        })
    with open(pdf_path, "wb") as f:
        writer.write(f)
    print(f"{pdf_path}: stamped {n - 2} body pages of {n}, metadata set")

BASE = "/home/z/my-project/download"

stamp(f"{BASE}/JavaScript-Sprint-Plan.pdf", {
    "title": "The 3-Week JavaScript Sprint — The Learning Plan (Volume I)",
    "subject": "Three-week JavaScript curriculum: 21 daily missions (W1D1–W3D7), "
               "17 exercises, 3 projects — for students who already know HTML & CSS.",
})

stamp(f"{BASE}/JavaScript-Sprint-Quizzes.pdf", {
    "title": "The 3-Week JavaScript Sprint — Weekly Quizzes (Volume II)",
    "subject": "Weekly checkpoint quizzes with instructor answer keys: "
               "3 quizzes x 6 multiple-choice questions.",
})
