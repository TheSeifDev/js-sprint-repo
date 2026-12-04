#!/usr/bin/env python3
# ------------------------------------------------------------------
# Build the two "3-Week JavaScript Sprint" booklets as Creative Flow
# HTML documents (rendered to PDF via html2pdf-next.js):
#   1. JavaScript-Sprint-Plan.html     (learning plan, NO quizzes)
#   2. JavaScript-Sprint-Quizzes.html (3 quizzes + instructor keys)
# Design: pdf skill Template 07 "Crystal Blue" (dark cover + light
# blue body, single ~215deg hue family, Inter + JetBrains Mono).
# ------------------------------------------------------------------
import json, html, os, sys

BASE = "/home/z/my-project"
OUT = os.path.join(BASE, "download")
DATA = json.load(open("/tmp/cur/curriculum.json"))
WEEKS, RESOURCES, RULES = DATA["weeks"], DATA["resources"], DATA["rules"]

def esc(s):
    return html.escape(str(s), quote=True)

# ---------------- JS syntax highlighter (tokenizer) ----------------
KEYWORDS = {
    "const", "let", "var", "function", "return", "if", "else", "for",
    "while", "of", "in", "new", "typeof", "true", "false", "null",
    "undefined", "NaN", "async", "await", "break", "continue", "switch",
    "case", "default", "throw", "try", "catch", "export", "import",
    "from", "class", "do", "this",
}

def _is_id_start(c):
    return c.isalpha() or c in "_$"

def _is_id_char(c):
    return c.isalnum() or c in "_$"

def hl(code):
    out, i, n = [], 0, len(code)
    while i < n:
        c = code[i]
        if c == "/" and i + 1 < n and code[i + 1] == "/":
            j = code.find("\n", i)
            j = n if j == -1 else j
            out.append(("c", code[i:j])); i = j
        elif c == "/" and i + 1 < n and code[i + 1] == "*":
            j = code.find("*/", i + 2)
            j = n if j == -1 else j + 2
            out.append(("c", code[i:j])); i = j
        elif c in "\"'`":
            j = i + 1
            while j < n:
                if code[j] == "\\":
                    j += 2; continue
                if code[j] == c:
                    break
                j += 1
            j = min(j + 1, n)
            out.append(("s", code[i:j])); i = j
        elif c.isdigit() and (i == 0 or not _is_id_char(code[i - 1])):
            j = i
            while j < n and (code[j].isalnum() or code[j] == "."):
                j += 1
            out.append(("n", code[i:j])); i = j
        elif _is_id_start(c):
            j = i
            while j < n and _is_id_char(code[j]):
                j += 1
            w = code[i:j]
            out.append(("k" if w in KEYWORDS else None, w)); i = j
        else:
            j = i
            while j < n and code[j] not in "/\"'`" and not _is_id_start(code[j]) and not code[j].isdigit():
                j += 1
            if j == i:
                j = i + 1
            out.append((None, code[i:j])); i = j
    parts = []
    for t, txt in out:
        e = esc(txt)
        if t == "k":
            parts.append('<span class="tok-k">%s</span>' % e)
        elif t == "s":
            parts.append('<span class="tok-s">%s</span>' % e)
        elif t == "c":
            parts.append('<span class="tok-c">%s</span>' % e)
        elif t == "n":
            parts.append('<span class="tok-n">%s</span>' % e)
        else:
            parts.append(e)
    return "".join(parts)

def codeblock(code):
    return '<div class="codeblock"><pre>%s</pre></div>' % hl(code)

# ---------------- shared CSS ----------------
CSS = """
@page { size: 794px 1123px; margin: 0; }
:root {
  --bg:#f5f8fc; --bg2:#edf2f9; --card:#e4ecf5; --stripe:#eef3fa;
  --thead:#1a4a7a; --border:#c0d0e2; --accent:#2d7ab3;
  --text:#142840; --muted:#5a7a96;
  --covbg:#0a1628; --covacc:#4da8da; --covtext:#e8f0f8; --covmut:#7a9bb8;
}
html, body { margin:0; padding:0; width:794px; background:var(--bg); color:var(--text);
  font-family:'Inter','Noto Sans SC',sans-serif; }
@media screen {
  html { height:auto; display:flex; justify-content:center; background:#152234; }
  body { transform-origin:top center; scale:min(1, calc(100vw / 794)); margin:0 auto;
         box-shadow:0 0 60px rgba(0,0,0,.45); }
}
body { line-break:strict; word-break:normal; overflow-wrap:break-word; }
* { box-sizing:border-box; }
p, td, li { overflow-wrap:break-word; }

/* ---------- front/ending fixed pages ----------
   NOTE 1: class deliberately NOT named "cover": poster_validate.py auto-runs
   cover_validate.js (a standalone-cover-only tool) on any HTML containing a
   .cover class; on a Creative Flow document it false-flags body content
   (section underlines, table header rows). Real cover overlap is verified
   visually on the rendered page images instead.
   NOTE 2: glows are painted as multi-layer CSS backgrounds (not positioned
   divs) so nothing overflows the fixed page box. */
.frontpage { width:794px; height:1123px; break-after:page; position:relative;
  background-image:
    radial-gradient(circle 220px at 90px 110px, rgba(45,122,179,.08), rgba(45,122,179,0) 70%),
    radial-gradient(circle 270px at 674px 1023px, rgba(77,168,218,.07), rgba(77,168,218,0) 70%);
  background-color:var(--covbg); }
.ending { width:794px; height:1123px; break-before:page; position:relative;
  background-image:
    radial-gradient(circle 220px at 90px 110px, rgba(45,122,179,.08), rgba(45,122,179,0) 70%),
    radial-gradient(circle 270px at 674px 1023px, rgba(77,168,218,.07), rgba(77,168,218,0) 70%);
  background-color:var(--covbg); }
.cov-frame { position:absolute; top:80px; bottom:80px; left:60px; right:60px;
             border:2px solid var(--covacc); }
.cov-kicker { position:absolute; left:90px; top:135px; font-size:11pt; font-weight:300;
  color:var(--covacc); letter-spacing:5px; text-transform:uppercase; }
.cov-title { position:absolute; left:90px; top:236px; font-size:44pt; font-weight:900;
  line-height:1.15; color:var(--covtext); max-width:560px;
  text-shadow:0 0 26px rgba(77,168,218,.28); }
.cov-title.t2 { font-size:50pt; }
.cov-summary { position:absolute; left:90px; top:505px; font-size:15px; line-height:1.7;
  color:var(--covmut); max-width:520px; }
.cov-stats { position:absolute; left:90px; top:712px; display:flex; gap:40px; max-width:614px; }
.cov-stat .n { font-size:27px; font-weight:800; color:var(--covtext); }
.cov-stat .l { font-size:10px; font-weight:600; color:var(--covacc); letter-spacing:2px;
  text-transform:uppercase; margin-top:5px; }
.cov-aud { position:absolute; left:90px; top:826px; font-size:12.5px; color:var(--covmut);
  max-width:520px; line-height:1.6; }
.cov-foot { position:absolute; left:90px; bottom:110px; font-size:10pt; color:var(--covmut);
  letter-spacing:3px; text-transform:uppercase; }
.end-frame { position:absolute; top:80px; bottom:80px; left:60px; right:60px;
             border:1.5px solid rgba(77,168,218,.55); }
.end-center { position:absolute; left:120px; right:120px; top:0; bottom:0; display:flex;
  flex-direction:column; align-items:center; justify-content:center; text-align:center; }
.end-big { font-size:38pt; font-weight:900; color:var(--covtext); line-height:1.2;
  text-shadow:0 0 26px rgba(77,168,218,.25); }
.end-sub { font-size:15px; color:var(--covmut); max-width:470px; margin-top:24px; line-height:1.7; }
.end-brand { position:absolute; bottom:110px; left:0; right:0; text-align:center; font-size:10px;
  color:var(--covmut); letter-spacing:3px; text-transform:uppercase; }

/* ---------- flowing body ---------- */
.main-content { padding:56px 65px 56px 65px; }
.chapter-header { break-after:avoid; break-inside:avoid; margin-top:24px; }
.sec-tag { font-size:10px; font-weight:700; color:var(--accent); letter-spacing:3px;
  text-transform:uppercase; }
.sec-title { font-size:24px; font-weight:800; color:var(--text); margin:7px 0 0; }
.sec-divider { height:2px; margin-top:12px;
  background:linear-gradient(90deg, var(--accent), rgba(45,122,179,0)); }
.body-text { font-size:15px; line-height:1.6; margin:11px 0; color:var(--text); }
.body-text.muted { color:var(--muted); }

/* rules */
.rule { display:flex; gap:14px; break-inside:avoid; margin-bottom:10px; }
.rule-n { flex:0 0 32px; width:32px; height:32px; border-radius:8px; background:var(--card);
  border:1px solid var(--border); color:var(--accent); font-weight:800; font-size:13px;
  display:flex; align-items:center; justify-content:center; }
.rule-t { font-size:14.5px; font-weight:700; color:var(--text); }
.rule-d { font-size:13.5px; color:var(--muted); line-height:1.55; margin:3px 0 0; }

/* tables */
table.t { width:100%; border-collapse:collapse; break-inside:avoid; font-size:13.5px; margin:10px 0; }
.t th { background:var(--thead); color:#ffffff; text-align:left; padding:8px 10px;
  font-size:10.5px; letter-spacing:1.5px; text-transform:uppercase; font-weight:700; }
.t td { padding:8px 10px; border-bottom:1px solid var(--border); vertical-align:top;
  line-height:1.5; color:var(--text); }
.t tbody tr:nth-child(even) td { background:var(--stripe); }
.t thead { display:table-header-group; }
td.c-min { width:56px; white-space:nowrap; color:var(--accent); font-weight:700; }
td.c-min, td.c-tt { font-family:'JetBrains Mono','Liberation Mono','DejaVu Sans Mono',monospace; }
td.c-tt { width:190px; }

/* callouts & notices */
.callout { border-left:3px solid var(--accent); background:var(--bg2); padding:12px 16px;
  break-inside:avoid; margin:12px 0; border-radius:0 8px 8px 0; }
.callout .cl { font-size:10px; font-weight:700; letter-spacing:2px; color:var(--accent);
  text-transform:uppercase; }
.callout p { font-size:13.5px; color:var(--text); margin:4px 0 0; line-height:1.55; }
.notice { border:1px solid var(--border); border-left:4px solid var(--thead); background:var(--stripe);
  padding:13px 16px; border-radius:0 8px 8px 0; font-size:13px; color:var(--text);
  line-height:1.55; break-inside:avoid; margin:12px 0; }

/* sessions + days */
.sess { margin-top:18px; }
.sess-head { break-after:avoid; break-inside:avoid; }
.sess-row { display:flex; align-items:baseline; gap:12px; flex-wrap:wrap; max-width:100%; }
.sess-code { font-family:'JetBrains Mono','Liberation Mono',monospace; font-size:11px; font-weight:600;
  color:#ffffff; background:var(--thead); border-radius:6px; padding:3px 9px; letter-spacing:1px; }
.sess-t { font-size:20px; font-weight:800; color:var(--text); }
.sess-s { font-size:13px; color:var(--muted); margin:4px 0 0; }
.kind-chip { font-size:9.5px; font-weight:800; letter-spacing:1.2px; text-transform:uppercase;
  color:#1a4a7a; background:rgba(45,122,179,.14); border-radius:999px; padding:3px 9px; white-space:nowrap; }
.kind-chip.ship { color:#ffffff; background:var(--thead); }
.day-min { font-family:'JetBrains Mono','Liberation Mono',monospace; font-size:10.5px; font-weight:600;
  color:var(--accent); border:1px solid var(--border); border-radius:999px; padding:2.5px 9px;
  white-space:nowrap; }
/* daily task checklist (print-and-tick) */
.tk-list { margin:10px 0 0; border:1px solid var(--border); border-radius:8px; overflow:hidden; }
.tk { display:flex; gap:10px; align-items:flex-start; padding:7px 12px;
  border-bottom:1px solid var(--border); break-inside:avoid; }
.tk:last-child { border-bottom:none; }
.tk-box { flex:0 0 13px; width:13px; height:13px; margin-top:2px;
  border:1.6px solid var(--accent); border-radius:3.5px; }
.tk-tt { font-size:12.5px; color:var(--text); line-height:1.5; overflow-wrap:break-word; }
.docs { margin:8px 0 0; }
.doc { margin-bottom:6px; break-inside:avoid; }
.doc-l { display:block; font-size:12px; font-weight:600; color:var(--text); }
.doc-u { display:block; font-family:'JetBrains Mono','Liberation Mono',monospace; font-size:10.5px;
  color:var(--muted); overflow-wrap:break-word; word-break:break-all; margin-top:1px;
  padding-left:38px; }
.doc-tag { font-size:10px; font-weight:800; letter-spacing:1.5px; color:var(--accent);
  margin-right:7px; }

/* sub heads */
.sub-h { font-size:12px; font-weight:800; color:var(--accent); letter-spacing:2px;
  text-transform:uppercase; margin:14px 0 7px; break-after:avoid; }

/* agenda (flow-able rows: safer under Paged.js than <table> fragmentation) */
.agenda { margin:12px 0 0; }
.ag-head { display:flex; gap:12px; background:var(--thead); color:#ffffff; padding:8px 12px;
  border-radius:8px 8px 0 0; font-size:10.5px; letter-spacing:1.5px; text-transform:uppercase;
  font-weight:700; break-after:avoid; break-inside:avoid; }
.ag-head span:nth-child(1), .ag-min { flex:0 0 62px; }
.ag-head span:nth-child(2), .ag-tt { flex:0 0 186px; }
.ag-head span:nth-child(3), .ag-dd { flex:1 1 auto; min-width:0; }
.ag-row { display:flex; gap:12px; padding:8px 12px; border-bottom:1px solid var(--border);
  break-inside:avoid; }
.ag-row.alt { background:var(--stripe); }
.ag-min { font-family:'JetBrains Mono','Liberation Mono',monospace; font-size:11px;
  font-weight:600; color:var(--accent); padding-top:1px; }
.ag-tt { font-size:13px; font-weight:700; color:var(--text); overflow-wrap:break-word; }
.ag-dd { font-size:12.5px; color:var(--muted); line-height:1.5; overflow-wrap:break-word; }

/* exercises */
.ex { border-top:1px solid var(--border); padding-top:12px; margin-top:12px; }
.ex.first { border-top:none; padding-top:0; margin-top:2px; }
.ex-brief { break-inside:avoid; }
.cluster { break-inside:avoid; }
.ex-head { display:flex; align-items:center; gap:10px; flex-wrap:wrap; max-width:100%; }
.ex-n { font-family:'JetBrains Mono','Liberation Mono',monospace; font-size:10.5px;
  font-weight:600; color:var(--accent); letter-spacing:1.5px; }
.ex-t { font-size:15px; font-weight:700; color:var(--text); }
.chip { font-size:10px; font-weight:700; letter-spacing:1px; text-transform:uppercase;
  padding:2.5px 9px; border-radius:999px; white-space:nowrap; }
.chip.warm { background:rgba(45,122,179,.10); color:var(--accent); }
.chip.easy { background:rgba(45,122,179,.18); color:#1a4a7a; }
.chip.med  { background:var(--thead); color:#ffffff; }
.ex-p { font-size:13.5px; line-height:1.6; color:var(--text); margin:8px 0 0; }
.hintline { font-size:12.5px; color:var(--muted); margin-top:8px; padding-left:12px;
  border-left:2px solid var(--border); line-height:1.55; }
.hintline b, .takeaway b { font-size:10px; font-weight:800; letter-spacing:1.5px;
  color:var(--accent); margin-right:7px; }
.codeblock { background:#0e2036; border-radius:9px; margin-top:10px; break-inside:avoid;
  break-before:avoid; }
.codeblock pre { margin:0; padding:13px 15px;
  font-family:'JetBrains Mono','Liberation Mono','DejaVu Sans Mono',monospace;
  font-size:12px; line-height:1.55; color:#e2edf8;
  white-space:pre-wrap; overflow-wrap:break-word; word-break:break-word; }
.tok-k { color:#5db3e6; font-weight:600; }
.tok-s { color:#a9d3f2; }
.tok-c { color:#7291b3; font-style:italic; }
.tok-n { color:#7fc4ef; }
.takeaway { font-size:12.5px; color:var(--muted); margin-top:9px; line-height:1.55;
  break-before:avoid; }

/* projects */
.proj-head { break-after:avoid; break-inside:avoid; margin-top:16px; }
.p-tag { font-size:10px; font-weight:800; letter-spacing:2.5px; color:var(--accent);
  text-transform:uppercase; }
.proj-head h3 { font-size:20px; font-weight:800; margin:6px 0 0; }
.p-tag2 { font-size:13px; color:var(--muted); margin:4px 0 0; }
.p-desc { font-size:14px; line-height:1.65; color:var(--text); margin:10px 0 0; }
ul.req, ul.hints, ul.stretch, ol.miles { margin:0; padding-left:0; list-style:none; }
ul.req li, ul.hints li, ul.stretch li, ol.miles li { position:relative; padding-left:24px;
  margin-bottom:6px; font-size:13.5px; line-height:1.55; color:var(--text); break-inside:avoid; }
ul.req li::before { content:''; position:absolute; left:2px; top:7px; width:7px; height:7px;
  background:var(--accent); border-radius:2px; }
ul.hints li, ul.stretch li { color:var(--muted); }
ul.hints li::before { content:'\\2014'; position:absolute; left:0; color:var(--accent); font-weight:700; }
ul.stretch li::before { content:'+'; position:absolute; left:6px; color:var(--accent); font-weight:800; }
ol.miles { counter-reset:m; }
ol.miles li { counter-increment:m; padding-left:32px; }
ol.miles li::before { content:counter(m); position:absolute; left:0; top:0; width:21px; height:21px;
  border-radius:6px; background:var(--card); border:1px solid var(--border); color:var(--accent);
  font-weight:800; font-size:11px; line-height:21px; text-align:center; }
ol.miles li b { color:var(--text); }

/* resources */
.res { break-inside:avoid; background:var(--card); border:1px solid var(--border);
  border-radius:10px; padding:13px 16px; margin-bottom:9px; display:flex; gap:14px; max-width:100%; }
.res-tag { flex:0 0 78px; width:78px; height:22px; border-radius:999px;
  background:rgba(45,122,179,.14); color:#1a4a7a; font-size:10px; font-weight:700;
  letter-spacing:1px; text-transform:uppercase; display:flex; align-items:center;
  justify-content:center; }
.res-body { flex:1; min-width:0; }
.res-name { font-size:14px; font-weight:700; }
.res-body p { margin:3px 0 0; font-size:12.5px; color:var(--muted); line-height:1.5; }
.res-url { font-family:'JetBrains Mono','Liberation Mono',monospace; font-size:10.5px;
  color:var(--accent); margin-top:5px; overflow-wrap:break-word; word-break:break-all; }

/* quiz booklet */
.qz-meta { display:flex; gap:26px; flex-wrap:wrap; max-width:100%; margin:10px 0 4px;
  padding:13px 16px; background:var(--bg2); border-radius:8px; break-inside:avoid; }
.qz-meta .f { font-size:10px; color:var(--muted); letter-spacing:1.5px; text-transform:uppercase;
  font-weight:700; }
.qz-meta .v { flex:1; min-width:140px; border-bottom:1px solid var(--border); font-size:13px;
  color:var(--text); padding-bottom:3px; margin-top:5px; }
.qz-meta .v.score { font-weight:800; color:var(--thead); }
.q { break-inside:avoid; margin:12px 0 4px; padding-top:12px; border-top:1px solid var(--border); }
.q-n { font-family:'JetBrains Mono','Liberation Mono',monospace; font-size:10.5px; font-weight:600;
  color:var(--accent); letter-spacing:1.5px; }
.q-t { font-size:15px; font-weight:700; color:var(--text); margin:5px 0 0; line-height:1.5; }
.opt { display:flex; gap:10px; margin-top:7px; max-width:100%; }
.ol { flex:0 0 22px; font-weight:800; color:var(--accent); font-size:13px; }
.ot { font-size:13.5px; color:var(--text); line-height:1.5; }
.scale { display:flex; gap:10px; flex-wrap:wrap; margin:12px 0; max-width:100%; }
.sc { flex:1 1 130px; min-width:118px; max-width:100%; background:var(--card);
  border:1px solid var(--border); border-radius:8px; padding:10px 12px; break-inside:avoid;
  text-align:center; }
.sc .r { font-size:15px; font-weight:800; color:var(--thead); }
.sc .m { font-size:10.5px; color:var(--muted); letter-spacing:1px; text-transform:uppercase; margin-top:3px; }
.key-strip { font-family:'JetBrains Mono','Liberation Mono',monospace; font-size:12px; color:#1a4a7a;
  background:var(--bg2); border-radius:8px; padding:9px 13px; margin:10px 0; break-inside:avoid;
  letter-spacing:.5px; }
.key-strip b { font-size:10px; font-weight:800; letter-spacing:1.5px; color:var(--accent);
  margin-right:9px; font-family:'Inter','Noto Sans SC',sans-serif; }
td.k-q { width:30px; font-weight:800; color:var(--accent);
  font-family:'JetBrains Mono','Liberation Mono',monospace; }
td.k-a { width:180px; }
td.k-a b { color:var(--thead); }
"""

FONTS = ('<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900'
         '&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">')

def head_html(title):
    return ('<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            '<title>%s</title>\n%s\n<style>%s\n</style>\n'
            '<script>window.renderMathInElement = function(){};</script>\n'
            '</head>\n<body>\n'
            % (esc(title), FONTS, CSS))

# ---------------- component builders ----------------
def chapter(tag, title, first=False):
    mt = "0" if first else "28px"
    return ('<div class="chapter-header" style="margin-top:%s">'
            '<div class="sec-tag">%s</div>'
            '<div class="sec-title">%s</div>'
            '<div class="sec-divider"></div></div>' % (mt, esc(tag), esc(title)))

def exercise_pieces(n, e):
    diff = {"Warm-up": "warm", "Easy": "easy", "Medium": "med"}[e["difficulty"]]
    note = ""
    if e.get("solutionNote"):
        note = '<p class="takeaway"><b>TAKEAWAY</b>%s</p>' % esc(e["solutionNote"])
    brief = ('<div class="ex-head"><span class="ex-n">EX %02d</span>'
             '<span class="ex-t">%s</span>'
             '<span class="chip %s">%s</span></div>'
             '<p class="ex-p">%s</p>'
             '<p class="hintline"><b>HINT</b>%s</p>'
             % (n, esc(e["title"]), diff, esc(e["difficulty"]),
                esc(e["prompt"]), esc(e["hint"])))
    tail = codeblock(e["solution"]) + note
    return brief, tail

KIND_LABEL = {"study": "Study day", "build": "Build day", "ship": "Ship day"}

def day_block(d):
    kind = KIND_LABEL.get(d["kind"], d["kind"])
    ship = d["kind"] == "ship"
    meta = ('<span class="kind-chip%s">%s</span>'
            '<span class="day-min">%s min</span>' % (" ship" if ship else "", kind, d["minutes"]))

    agenda = ""
    if d["topics"]:
        rows = []
        for idx, t in enumerate(d["topics"]):
            rows.append('<div class="ag-row%s"><div class="ag-min">%s min</div>'
                        '<div class="ag-tt"><b>%s</b></div><div class="ag-dd">%s</div></div>'
                        % (" alt" if idx % 2 == 1 else "", t["minutes"],
                           esc(t["title"]), esc(t["detail"])))
        agenda = ('<div class="agenda">'
                  '<div class="ag-head"><span>TIME</span><span>TOPIC</span><span>WHAT YOU COVER</span></div>'
                  '%s</div>' % "".join(rows))

    tasks = ""
    if d["tasks"]:
        tks = "".join('<div class="tk"><span class="tk-box"></span>'
                      '<span class="tk-tt">%s</span></div>' % esc(t) for t in d["tasks"])
        tasks = ('<div class="sub-h">DAILY TASKS &middot; TICK AS YOU GO</div>'
                 '<div class="tk-list">%s</div>' % tks)

    docs = []
    for doc in d["docs"]:
        docs.append('<div class="doc"><span class="doc-tag">DOCS</span>'
                    '<span class="doc-l">%s</span>'
                    '<span class="doc-u">%s</span></div>'
                    % (esc(doc["label"]), esc(doc["url"])))
    exs = []
    for i, e in enumerate(d["exercises"]):
        brief, tail = exercise_pieces(i + 1, e)
        label = '<div class="sub-h">EXERCISES &middot; TRY BEFORE YOU PEEK</div>' if i == 0 else ''
        first = " first" if i == 0 else ""
        exs.append('<div class="ex%s"><div class="ex-brief">%s%s</div></div>%s'
                   % (first, label, brief, tail))

    head = ('<div class="sess">'
            '<div class="sess-head">'
            '<div class="sess-row"><span class="sess-code">%s</span>'
            '<span class="sess-t">%s</span>%s</div>'
            '<p class="sess-s">%s</p></div>%s%s%s<div class="docs">%s</div></div>'
            % (esc(d["code"]), esc(d["title"]), meta, esc(d["subtitle"]),
               agenda, tasks, "".join(exs), "".join(docs)))
    return head

def project_block(p, weekno):
    def cluster(label, items, tag, cls):
        return ('<div class="cluster"><div class="sub-h">%s</div><%s class="%s">%s</%s></div>'
                % (label, tag, cls, items, tag))
    reqs = "".join("<li>%s</li>" % esc(r) for r in p["requirements"])
    hints = "".join("<li>%s</li>" % esc(h) for h in p["hints"])
    stretch = "".join("<li>%s</li>" % esc(x) for x in p["stretch"])
    miles = ""
    if p.get("milestones"):
        ms = "".join("<li><b>%s</b> %s</li>" % (esc(m["title"]), esc(m["detail"]))
                     for m in p["milestones"])
        miles = cluster("MILESTONES", ms, "ol", "miles")
    head = ('<div class="proj-head">'
            '<div class="p-tag">WEEK %d PROJECT · SHIP IT</div>'
            '<h3>%s</h3><p class="p-tag2">%s</p></div>'
            % (weekno, esc(p["title"]), esc(p["tagline"])))
    desc = '<p class="p-desc">%s</p>' % esc(p["description"])
    return ('<div class="cluster">%s%s</div>%s%s%s'
            % (head, desc,
               cluster("REQUIREMENTS", reqs, "ul", "req"),
               cluster("HINTS", hints, "ul", "hints") + miles,
               cluster("STRETCH GOALS", stretch, "ul", "stretch")))

def rule_block(idx, r, detail_override=None):
    detail = detail_override if detail_override is not None else r["detail"]
    return ('<div class="rule"><div class="rule-n">%d</div>'
            '<div><div class="rule-t">%s</div><p class="rule-d">%s</p></div></div>'
            % (idx, esc(r["title"]), esc(detail)))

# ================= DOCUMENT 1: THE PLAN =================
def build_plan():
    frontcover = ('<div class="frontpage">'
             '<div class="cov-frame"></div>'
             '<div class="cov-kicker">STUDENT HANDBOOK · VOLUME I</div>'
             '<div class="cov-title">The 3-Week<br>JavaScript<br>Sprint</div>'
             '<div class="cov-summary">Twenty-one daily missions (W1D1 → W3D7), three shipped '
             'projects and seventeen graded exercises &mdash; a complete, no-fluff path from '
             'HTML &amp; CSS confidence to React-ready, in three focused weeks.</div>'
             '<div class="cov-stats">'
             '<div class="cov-stat"><div class="n">21</div><div class="l">Daily missions</div></div>'
             '<div class="cov-stat"><div class="n">3</div><div class="l">Projects</div></div>'
             '<div class="cov-stat"><div class="n">17</div><div class="l">Exercises</div></div>'
             '</div>'
             '<div class="cov-aud">For complete JavaScript beginners who already know HTML &amp; CSS. '
             'Curriculum mapped to roadmap.sh, MDN and W3Schools.</div>'
             '<div class="cov-foot">DECEMBER 2026 · VOLUME I &mdash; THE LEARNING PLAN</div>'
             '</div>')

    body = ['<div class="main-content">']

    # ---- chapter 1: ground rules ----
    body.append(chapter("GROUND RULES · READ THIS FIRST", "How this sprint works", first=True))
    body.append('<p class="body-text">This plan turns three weeks into a working knowledge of '
                'JavaScript &mdash; the language running inside roughly 98% of the browsers on earth. '
                'You already know HTML and CSS, so you know how pages <i>look</i>; over the next 21 '
                'daily missions you will teach them to <i>think</i>. Every day is one focused block '
                'of 45&ndash;90 minutes, labelled W1D1 to W3D7: a few topics, a short task list and '
                'on most days one graded exercise. Days 1&ndash;6 of each week are study days; day 7 '
                'is the ship day &mdash; project plus checkpoint quiz.</p>')
    body.append('<p class="body-text">The rhythm never changes: daily topics, a task list, exercises with '
                'hints and full solutions, and one project per week that you actually ship. Weekly '
                'quizzes keep you honest &mdash; they live in a separate companion booklet '
                '<b>Volume II &mdash; Weekly Quizzes</b>, together with the instructor answer keys.</p>')
    for i, r in enumerate(RULES):
        if i == 4:  # quiz rule -> point to companion booklet
            det = ("6 questions, 10 minutes — in the companion booklet, Volume II. "
                   "Under 4/6? Re-read the weakest topic of that week before starting the next week.")
            body.append(rule_block(i + 1, r, det))
        elif i == 5:  # checkboxes rule -> adapted for print
            det = ("Tick every topic, exercise and milestone as you finish it — watching the "
                   "list fill up is the whole game. Print this plan and keep it on your desk.")
            body.append(rule_block(i + 1, r, det))
        else:
            body.append(rule_block(i + 1, r))
    glance_rows = ""
    for w in WEEKS:
        first, last = w["days"][0], w["days"][-1]
        glance_rows += ('<tr><td class="c-min">W%d</td>'
                        '<td class="c-tt"><b>%s</b></td>'
                        '<td>W%dD1 · %s<br>W%dD7 · %s</td>'
                        '<td><b>%s</b></td></tr>'
                        % (w["number"], esc(w["theme"]),
                           w["number"], esc(first["title"]),
                           w["number"], esc(last["title"]),
                           esc(w["project"]["title"])))
    body.append('<div class="cluster"><div class="sub-h">THE SPRINT AT A GLANCE</div>'
                '<table class="t"><thead><tr><th style="width:56px">WEEK</th>'
                '<th style="width:190px">FOCUS</th><th>DAILY PLAN (DAYS 1 &amp; 7)</th><th style="width:150px">YOU SHIP</th>'
                '</tr></thead><tbody>%s</tbody></table></div>' % glance_rows)
    body.append('<p class="body-text muted">Each week is seven daily missions (W1D1 → W1D7), and it ends '
                'with two things: the project above, and a checkpoint quiz from the companion '
                'booklet. Pass the quiz, ship the project, then open the next week.</p>')

    # ---- week chapters ----
    for w in WEEKS:
        head = chapter("WEEK %d · %s" % (w["number"], w["theme"].upper()), w["title"])
        sub = '<p class="body-text muted">%s</p>' % esc(w["subtitle"])
        call = ('<div class="callout"><span class="cl">BY THE END OF WEEK %d YOU CAN</span>'
                '<p>%s</p></div>' % (w["number"], esc(w["outcome"])))
        body.append('<div class="cluster">%s%s%s</div>' % (head, sub, call))
        for d in w["days"]:
            body.append(day_block(d))
        body.append(project_block(w["project"], w["number"]))

    # ---- resources ----
    body.append('<div class="cluster">' + chapter("AFTER THE SPRINT · THE BOOKMARK SHELF", "Keep going — resources")
                + '<p class="body-text">The sprint ends, the road does not. These six bookmarks carry '
                'you from here to React: the first two for direction, the middle two for daily '
                'reference, the last two for practice and for your final project&rsquo;s API.</p></div>')
    for r in RESOURCES:
        body.append('<div class="res"><span class="res-tag">%s</span>'
                    '<div class="res-body"><div class="res-name">%s</div>'
                    '<p>%s</p><div class="res-url">%s</div></div></div>'
                    % (esc(r["tag"]), esc(r["name"]), esc(r["description"]), esc(r["url"])))
    body.append('<div class="notice"><b>Looking for the quizzes?</b> All three weekly checkpoints '
                '&mdash; 18 questions &mdash; plus the instructor answer keys live in the companion '
                'booklet: <b>The 3-Week JavaScript Sprint, Volume II &mdash; Weekly Quizzes</b>.</div>')
    body.append('</div>')  # /main-content

    ending = ('<div class="ending">'
              '<div class="end-frame"></div>'
              '<div class="end-center">'
              '<div class="end-big">Ship it.</div>'
              '<div class="end-sub">Ugly-but-working beats pretty-but-broken. Three projects from '
              'zero &mdash; a guessing game, a real to-do app, a live weather dashboard &mdash; and '
              'the road to React is open. Keep going at roadmap.sh/react. You are ready.</div>'
              '</div>'
              '<div class="end-brand">THE 3-WEEK JAVASCRIPT SPRINT · VOLUME I &mdash; THE LEARNING PLAN</div>'
              '</div>')

    return head_html("The 3-Week JavaScript Sprint — The Learning Plan (Volume I)") \
        + frontcover + "".join(body) + ending + "\n</body>\n</html>\n"

# ================= DOCUMENT 2: THE QUIZZES =================
LETTERS = "ABCD"

def question_block(qi, q):
    opts = ""
    for i, o in enumerate(q["options"]):
        opts += ('<div class="opt"><span class="ol">%s</span><span class="ot">%s</span></div>'
                 % (LETTERS[i], esc(o)))
    return ('<div class="q"><div class="q-n">Q%d</div>'
            '<div class="q-t">%s</div>%s</div>' % (qi, esc(q["question"]), opts))

def build_quizzes():
    frontcover = ('<div class="frontpage">'
             '<div class="cov-frame"></div>'
             '<div class="cov-kicker">ASSESSMENT BOOKLET · VOLUME II</div>'
             '<div class="cov-title t2">Weekly<br>Quizzes</div>'
             '<div class="cov-summary">Eighteen checkpoint questions across three weeks &mdash; six '
             'per quiz, ten minutes each. Answer keys with full explanations for the instructor are '
             'bound at the back of this booklet.</div>'
             '<div class="cov-stats">'
             '<div class="cov-stat"><div class="n">3</div><div class="l">Quizzes</div></div>'
             '<div class="cov-stat"><div class="n">18</div><div class="l">Questions</div></div>'
             '<div class="cov-stat"><div class="n">10 min</div><div class="l">Per quiz</div></div>'
             '</div>'
             '<div class="cov-aud">Companion to Volume I &mdash; The Learning Plan. One quiz at the '
             'end of each week, before opening the next one.</div>'
             '<div class="cov-foot">DECEMBER 2026 · VOLUME II &mdash; THE QUIZZES</div>'
             '</div>')

    body = ['<div class="main-content">']

    # ---- instructions ----
    body.append(chapter("INSTRUCTIONS · READ THIS FIRST", "How to run these quizzes", first=True))
    body.append('<p class="body-text">These are checkpoint quizzes, not exams. Each one has six '
                'multiple-choice questions and takes about ten minutes &mdash; run it at the end of '
                'each week, before starting the next one. One answer per question: circle the letter. '
                'No notes, no console, no copy-pasting into the browser &mdash; the point is to find '
                'out what stuck and what did not.</p>')
    body.append('<p class="body-text">The bar is 4 out of 6. Below that, the quiz has done its job: '
                'it has named the exact topic to re-read. Go back to that week in the Learning Plan, '
                'study the weakest topic again, then retake the quiz the next day &mdash; a second '
                'pass cements it far better than a first pass ever did.</p>')
    body.append('<div class="scale">'
                '<div class="sc"><div class="r">6 / 6</div><div class="m">Flawless</div></div>'
                '<div class="sc"><div class="r">5 / 6</div><div class="m">Strong</div></div>'
                '<div class="sc"><div class="r">4 / 6</div><div class="m">Pass</div></div>'
                '<div class="sc"><div class="r">&lt; 4</div><div class="m">Re-read &amp; retake</div></div>'
                '</div>')
    body.append('<div class="notice"><b>Instructor note.</b> The answer keys with per-question '
                'explanations start at the back of this booklet. Detach or cover that section before '
                'photocopying quizzes for students &mdash; or print only the pages of the quiz you '
                'need.</div>')

    # ---- quiz chapters ----
    for w in WEEKS:
        qz = w["quiz"]
        head = chapter("WEEK %d · %s" % (w["number"], w["theme"].upper()),
                       "Week %d Checkpoint" % w["number"])
        desc = '<p class="body-text muted">%s</p>' % esc(qz["description"])
        meta = ('<div class="qz-meta">'
                '<div class="f">NAME</div><div class="v">&nbsp;</div>'
                '<div class="f">DATE</div><div class="v">&nbsp;</div>'
                '<div class="f">SCORE</div><div class="v score">&nbsp;/ 6</div>'
                '</div>')
        body.append('<div class="cluster">%s%s%s</div>' % (head, desc, meta))
        for qi, q in enumerate(qz["questions"]):
            body.append(question_block(qi + 1, q))

    # ---- answer keys ----
    body.append('<div class="cluster">' + chapter("INSTRUCTOR SECTION · KEPT AT THE BACK", "Answer keys & explanations")
                + '<p class="body-text">Every question below shows the correct letter, the full text '
                'of the right option, and a one-line explanation of <i>why</i> &mdash; the part '
                'students actually learn from. Read the explanations aloud when you hand the quizzes '
                'back; two minutes per quiz is enough, and it fixes the exact misconception the '
                'question was hunting.</p></div>')
    for w in WEEKS:
        qz = w["quiz"]
        strip = " &middot; ".join("%d-%s" % (i + 1, LETTERS[q["answer"]])
                                 for i, q in enumerate(qz["questions"]))
        rows = ""
        for i, q in enumerate(qz["questions"]):
            rows += ('<tr><td class="k-q">%d</td>'
                    '<td class="k-a"><b>%s</b> &mdash; %s</td>'
                    '<td>%s</td></tr>'
                    % (i + 1, LETTERS[q["answer"]], esc(q["options"][q["answer"]]),
                       esc(q["explanation"])))
        table = ('<table class="t"><thead><tr><th style="width:30px">#</th>'
                 '<th style="width:180px">ANSWER</th><th>WHY IT IS RIGHT</th></tr></thead>'
                 '<tbody>%s</tbody></table>' % rows)
        body.append('<div class="cluster">'
                    '<div class="sub-h">WEEK %d &mdash; QUICK KEY</div>'
                    '<div class="key-strip"><b>ANSWERS</b>%s</div>%s</div>'
                    % (w["number"], strip, table))
    body.append('</div>')  # /main-content

    ending = ('<div class="ending">'
              '<div class="end-frame"></div>'
              '<div class="end-center">'
              '<div class="end-big">Under 4 / 6?</div>'
              '<div class="end-sub">Then the quiz just did its job: it named the exact topic to '
              're-read. One pass through the weakest topic in Volume I, a retake tomorrow, and you '
              'continue. Struggle builds skill &mdash; drowning kills it.</div>'
              '</div>'
              '<div class="end-brand">THE 3-WEEK JAVASCRIPT SPRINT · VOLUME II &mdash; THE QUIZZES</div>'
              '</div>')

    return head_html("The 3-Week JavaScript Sprint — Weekly Quizzes (Volume II)") \
        + frontcover + "".join(body) + ending + "\n</body>\n</html>\n"

# ---------------- main ----------------
if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    p1 = build_plan()
    p2 = build_quizzes()
    f1 = os.path.join(OUT, "JavaScript-Sprint-Plan.html")
    f2 = os.path.join(OUT, "JavaScript-Sprint-Quizzes.html")
    open(f1, "w").write(p1)
    open(f2, "w").write(p2)
    print("plan html:", len(p1), "bytes ->", f1)
    print("quiz html:", len(p2), "bytes ->", f2)
