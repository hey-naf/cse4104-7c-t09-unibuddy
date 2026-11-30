# -*- coding: utf-8 -*-
"""Clean, readable UniBuddy UI concept sheets. Replaces the earlier glowing set."""
import os

BASE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(BASE, "sources")
os.makedirs(SRC, exist_ok=True)

# Five restrained, light design systems. No gradients, no glow, no dark themes.
STYLES = [
    dict(slug="c1", name="Clean Blue", tag="White / Navy blue", sidebar=True,
         css={"--page": "#F7F9FC", "--surface": "#FFFFFF", "--surface2": "#F1F5FB",
              "--ink": "#16233A", "--muted": "#5B687E", "--line": "#DDE4EE",
              "--accent": "#1D4ED8", "--tint": "#EAF1FF", "--nav": "#FFFFFF",
              "--radius": "8px", "--btn": "6px"}),
    dict(slug="c2", name="Forest", tag="White / Deep green", sidebar=True,
         css={"--page": "#F7FAF8", "--surface": "#FFFFFF", "--surface2": "#EFF6F2",
              "--ink": "#17342A", "--muted": "#5C7569", "--line": "#D9E7DE",
              "--accent": "#137A5B", "--tint": "#E8F4EE", "--nav": "#FFFFFF",
              "--radius": "8px", "--btn": "6px"}),
    dict(slug="c3", name="Ink and Paper", tag="Warm paper / Black", sidebar=False,
         css={"--page": "#FAF8F4", "--surface": "#FFFDF9", "--surface2": "#F3EEE5",
              "--ink": "#24211C", "--muted": "#6B6459", "--line": "#E4DCCF",
              "--accent": "#9A5B14", "--tint": "#F5EBDD", "--nav": "#FFFDF9",
              "--radius": "3px", "--btn": "3px"}),
    dict(slug="c4", name="Slate and Teal", tag="Cool grey / Teal", sidebar=True,
         css={"--page": "#F5F7F8", "--surface": "#FFFFFF", "--surface2": "#EDF2F3",
              "--ink": "#14262B", "--muted": "#5A6E72", "--line": "#D8E2E4",
              "--accent": "#0F6E70", "--tint": "#E6F1F1", "--nav": "#FFFFFF",
              "--radius": "6px", "--btn": "5px"}),
    dict(slug="c5", name="Soft Indigo", tag="Pale lilac / Indigo", sidebar=False,
         css={"--page": "#F9F8FE", "--surface": "#FFFFFF", "--surface2": "#F1EEFC",
              "--ink": "#241F3D", "--muted": "#6B6486", "--line": "#E2DCF3",
              "--accent": "#4F46E5", "--tint": "#EFEBFF", "--nav": "#FFFFFF",
              "--radius": "12px", "--btn": "16px"}),
]

PAGES = [
    ("01-home", "Home / Landing Page"),
    ("02-register", "Registration Page"),
    ("03-dashboard", "Dashboard"),
    ("04-profile", "User Profile Page"),
    ("05-ai", "AI Interaction Page"),
    ("06-admin", "Admin Panel"),
]

ICO = {
    "home": '<path d="M3 8l9-7 9 7v11a2 2 0 0 1-2 2h-5v-7H10v7H5a2 2 0 0 1-2-2z"/>',
    "book": '<path d="M4 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4z"/><path d="M20 4h-3a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h3z"/>',
    "chat": '<path d="M4 5h16v11H9l-5 4z"/>',
    "user": '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    "gear": '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10l2 2M19 5l-2 2M7 17l-2 2"/>',
    "bell": '<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6z"/><path d="M10 20h4"/>',
    "search": '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>',
    "doc": '<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v6h5"/>',
    "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
    "spark": '<path d="M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3z"/>',
}


def icon(name, size=15):
    return ('<svg class="ico" width="%d" height="%d" viewBox="0 0 24 24" fill="none" '
            'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" '
            'stroke-linejoin="round">%s</svg>') % (size, size, ICO[name])


def btn(text, kind=""):
    return '<span class="btn %s">%s</span>' % (kind, text)


def badge(text):
    return '<span class="badge">%s</span>' % text


def brand():
    return '<div class="brand"><span class="logo">U</span><span>UniBuddy</span></div>'


# ---------------------------------------------------------------- page content
def home(mobile):
    if mobile:
        return '''
        <div class="hero">
          <div class="eyebrow">AI STUDY COMPANION</div>
          <h1>Ask your notes.<br>Get the page.</h1>
          <p>Answers come only from the PDFs you upload, with the source page attached.</p>
          <div class="hero-actions">%s %s</div>
        </div>
        <div class="qa-card">
          <div class="qa-q">Why does TCP need a three-way handshake?</div>
          <div class="qa-a">Both sides agree on initial sequence numbers before data is sent.</div>
          <div class="qa-src">Source: CSE4104-Lecture-03.pdf, page 9</div>
        </div>
        <div class="section-title">One place for the semester</div>
        <div class="feature-list">
          <div class="feature">%s<div><b>Every deadline</b><p>Courses, quizzes and exams in one list.</p></div></div>
          <div class="feature">%s<div><b>Every answer sourced</b><p>Document name and page, always.</p></div></div>
        </div>''' % (btn("Start free"), btn("See how", "ghost"), icon("clock", 18), icon("doc", 18))
    return '''
    <div class="hero">
      <div class="hero-copy">
        <div class="eyebrow">AI STUDY COMPANION · CSE4104-7C-T09</div>
        <h1>Ask your notes.<br>Get the page.</h1>
        <p>Upload the lecture PDFs your teachers gave you. Ask in plain language. Get an answer with the exact document and page it came from.</p>
        <div class="hero-actions">%s %s</div>
        <div class="hero-meta">Grounded in your PDFs &nbsp;·&nbsp; Page-level citations &nbsp;·&nbsp; One place for 5 courses</div>
      </div>
      <div class="qa-card">
        <div class="qa-head">Ask UniBuddy <span>CSE 4104</span></div>
        <div class="qa-q">Why does the system use pgvector?</div>
        <div class="qa-a">It stores one embedding per chunk, so the system can search by meaning rather than by matching words.</div>
        <div class="qa-src">Source: SystemDesign.pdf, page 6</div>
      </div>
    </div>
    <div class="section-title">Everything in one place</div>
    <div class="feature-grid">
      <div class="feature">%s<div><b>Never miss a deadline</b><p>Assessments sorted by due date. Overdue work flagged.</p></div></div>
      <div class="feature">%s<div><b>Your PDFs, your scope</b><p>Only documents in the selected course are searched.</p></div></div>
      <div class="feature">%s<div><b>Answers you can check</b><p>Every reply names the document and page behind it.</p></div></div>
    </div>''' % (btn("Start studying"), btn("See how it works", "ghost"),
                 icon("clock", 20), icon("doc", 20), icon("spark", 20))


def register(mobile):
    fields = '''
      <div class="field"><label>Full name</label><div class="input">Md Nafew Yeasin</div></div>
      <div class="field"><label>Institutional email</label><div class="input">nafew@student.nub.ac.bd</div></div>
      <div class="field"><label>Password</label><div class="input">At least 8 characters</div></div>
      <div class="field"><label>Confirm password</label><div class="input">Re-enter password</div></div>
      <div class="check"><span class="box"></span> I agree to the terms of use</div>
      %s
      <div class="auth-foot">Already have an account? <b>Sign in</b></div>''' % btn("Create account")
    if mobile:
        return ('<div class="auth-card">%s<h2>Create account</h2>'
                '<p class="sub">Use your university email address.</p>%s</div>') % (brand(), fields)
    return '''
    <div class="auth-wrap">
      <div class="auth-aside">
        <div class="eyebrow dark-eyebrow">GET STARTED</div>
        <h2>Your semester, in one place.</h2>
        <p>UniBuddy joins your deadline list and your own lecture PDFs, so every answer arrives with its context.</p>
        <div class="aside-list">
          <div><span class="bullet"></span> Record courses and every due date</div>
          <div><span class="bullet"></span> Upload lecture PDFs up to 20 MB</div>
          <div><span class="bullet"></span> Ask questions and see page citations</div>
        </div>
      </div>
      <div class="auth-card">
        <h2>Create account</h2>
        <p class="sub">Use your university email address.</p>
        %s
      </div>
    </div>''' % fields


def dashboard(mobile):
    head = ('<div class="page-head"><div><h2>Good morning, Nafew</h2>'
            '<p>Monday, 30 November 2026</p></div>%s</div>'
            % (btn("+ Add", "ghost") if mobile else btn("+ Add assessment")))
    stats = '''<div class="%s">
      <div class="stat"><div class="stat-label">Courses</div><div class="stat-value">5</div></div>
      <div class="stat"><div class="stat-label">Due this week</div><div class="stat-value">4</div></div>
      <div class="stat"><div class="stat-label">Overdue</div><div class="stat-value accent">1</div></div>
      <div class="stat"><div class="stat-label">Indexed PDFs</div><div class="stat-value">23</div></div>
    </div>''' % ("m-stats" if mobile else "stats")
    due = '''<div class="card">
      <div class="card-head"><b>What's due next</b><span class="link">See all</span></div>
      <div class="row"><div class="row-main"><div class="row-title">Week 5 UI/UX Design</div><div class="row-sub">CSE 4104 · Assignment</div></div><span class="date">Fri 04 Dec</span></div>
      <div class="row"><div class="row-main"><div class="row-title">Quiz 3 — Normalisation</div><div class="row-sub">CSE 4105 · Quiz</div></div><span class="date">Thu 03 Dec</span></div>
      <div class="row"><div class="row-main"><div class="row-title">Lab report 04</div><div class="row-sub">CSE 4106 · Assignment</div></div><span class="date">Tue 01 Dec</span></div>
    </div>'''
    side = '''<div class="side-stack">
      <div class="card"><div class="card-head"><b>Recently opened</b></div>
        <div class="row"><div class="row-main"><div class="row-title">CSE 4104 · Software Development III</div><div class="row-sub">5 assessments · 12 PDFs</div></div></div>
        <div class="row"><div class="row-main"><div class="row-title">CSE 4105 · Database Systems</div><div class="row-sub">3 assessments · 6 PDFs</div></div></div>
      </div>
      <div class="card tint-card"><b>Stuck on a topic?</b><p>Ask your own lecture PDFs. Every answer shows its source page.</p>%s</div>
    </div>''' % btn("Ask UniBuddy", "ghost")
    if mobile:
        return head + stats + due + '<div class="gap"></div>' + side.split('<div class="card tint-card">')[0] + '</div>'
    return head + stats + '<div class="cols">' + due + side + '</div>'


def profile(mobile):
    head = '''<div class="profile-head"><div class="big-avatar">NY</div><div>
      <h2>Md Nafew Yeasin</h2><div class="sub">Student ID 11230321355 · CSE, NUB Khulna</div>
      <div class="chip-row"><span class="chip">Fall 2026</span><span class="chip">Semester 7</span><span class="chip">English</span></div>
    </div></div>'''
    form = '''<div class="form-grid">
      <div class="field"><label>Full name</label><div class="input">Md Nafew Yeasin</div></div>
      <div class="field"><label>Email (read only)</label><div class="input muted">nafew@student.nub.ac.bd</div></div>
      <div class="field"><label>University</label><div class="input">NUB, Khulna</div></div>
      <div class="field"><label>Department</label><div class="input">Computer Science and Engineering</div></div>
    </div><div class="form-actions">%s</div>''' % btn("Save changes")
    security = '''<div class="card"><div class="card-head"><b>Change password</b></div>
      <div class="field"><label>Current password</label><div class="input">Enter current password</div></div>
      <div class="field"><label>New password</label><div class="input">At least 8 characters</div></div>
      %s
      <div class="danger-line">Delete account — removes all courses, PDFs and chats.</div>
    </div>''' % btn("Update password", "ghost")
    tabs = '<div class="tabs"><span class="tab active">Account details</span><span class="tab">Security</span><span class="tab">Notifications</span></div>'
    if mobile:
        return head + tabs + form + '<div class="gap"></div>' + security
    return head + tabs + '<div class="cols profile-cols"><div class="profile-form">' + form + '</div>' + security + '</div>'


def ai_page(mobile):
    head = '''<div class="page-head"><div><h2>Ask UniBuddy</h2><p>Answers come only from your uploaded PDFs.</p></div></div>
    <div class="chip-row"><span class="chip">CSE 4104 · Software Development III</span><span class="chip">All 12 documents</span></div>'''
    chat = '''<div class="chat">
      <div class="bubble ai"><b>What can I help with?</b><br>Ask about any topic in this course. You will see the document and page for every answer.</div>
      <div class="bubble user">Why use pgvector instead of keyword search?</div>
      <div class="bubble ai">Keyword search misses meaning. pgvector stores one embedding per chunk, so related passages can be retrieved even when the words differ.<div class="cites"><span class="cite">SystemDesign.pdf · p.6</span><span class="cite">SRS.pdf · p.9</span></div><div class="statusline">8 chunks retrieved · grounded in CSE 4104 only</div></div>
    </div>'''
    suggest = '<div class="suggest"><span class="chip">Summarise Week 4</span><span class="chip">What is due this week?</span><span class="chip">List ER entities</span></div>'
    composer = '<div class="composer"><div class="input">Ask a question about this course...</div>%s</div>' % btn("Ask")
    return head + chat + suggest + composer


def admin(mobile):
    head = '<div class="page-head"><div><h2>Admin overview</h2><p>Read-only · aggregate data only</p></div>%s</div>' % badge("ADMIN")
    stats = '''<div class="%s">
      <div class="stat"><div class="stat-label">Accounts</div><div class="stat-value">128</div></div>
      <div class="stat"><div class="stat-label">Requests today</div><div class="stat-value">342</div></div>
      <div class="stat"><div class="stat-label">Tokens today</div><div class="stat-value">184k</div></div>
      <div class="stat"><div class="stat-label">Failures</div><div class="stat-value accent">3</div></div>
    </div>''' % ("m-stats" if mobile else "stats")
    chart = '''<div class="card"><div class="card-head"><b>Requests per day</b><span class="link">Last 7 days</span></div>
      <div class="chart">
        <div class="bar-col"><div class="bar" style="height:42%"></div><span>M</span></div>
        <div class="bar-col"><div class="bar" style="height:58%"></div><span>T</span></div>
        <div class="bar-col"><div class="bar" style="height:36%"></div><span>W</span></div>
        <div class="bar-col"><div class="bar" style="height:76%"></div><span>T</span></div>
        <div class="bar-col"><div class="bar" style="height:64%"></div><span>F</span></div>
        <div class="bar-col"><div class="bar" style="height:28%"></div><span>S</span></div>
        <div class="bar-col"><div class="bar" style="height:48%"></div><span>S</span></div>
      </div></div>'''
    rows = [("nafew@student.nub.ac.bd", "2 min ago"),
            ("rahman@student.nub.ac.bd", "1 hr ago"),
            ("karim@student.nub.ac.bd", "Yesterday")]
    table = '''<div class="card"><div class="card-head"><b>Registered accounts</b><span class="link">128 total</span></div>
      <table class="tbl"><tr><th>Email</th><th>Last active</th></tr>%s</table></div>''' % ''.join(
          '<tr><td>%s</td><td>%s</td></tr>' % r for r in rows)
    privacy = '<div class="privacy"><b>Student content is never visible here.</b> No document or chat text is exposed to an administrator.</div>'
    if mobile:
        return head + stats + chart + privacy + '<div class="gap"></div>' + table
    return head + stats + '<div class="cols">' + chart + table + '</div><div class="gap"></div>' + privacy


PAGE_FN = {"01-home": home, "02-register": register, "03-dashboard": dashboard,
           "04-profile": profile, "05-ai": ai_page, "06-admin": admin}
ACTIVE = {"01-home": "01-home", "02-register": "02-register", "03-dashboard": "03-dashboard",
          "04-profile": "04-profile", "05-ai": "05-ai", "06-admin": "06-admin"}


def navlinks(page):
    if page in ("01-home", "02-register"):
        return '<div class="navlinks"><span>Features</span><span>How it works</span><span>About</span></div>'
    return '<div class="navlinks"><span>Overview</span><span>My courses</span><span>Documents</span><span>Ask UniBuddy</span></div>'


def sidebar(active):
    items = [("home", "Dashboard", "03-dashboard"), ("book", "My courses", "courses"),
             ("doc", "Documents", "documents"), ("chat", "Ask UniBuddy", "05-ai"),
             ("user", "My profile", "04-profile"), ("gear", "Admin", "06-admin")]
    out = []
    for ico, label, key in items:
        cls = "side-link active" if key == active else "side-link"
        out.append('<div class="%s">%s<span>%s</span></div>' % (cls, icon(ico, 16), label))
    return '<div class="sidebar">%s</div>' % ''.join(out)


def bottom_nav(active):
    items = [("home", "Home", "01-home"), ("book", "Courses", "courses"),
             ("chat", "Ask AI", "05-ai"), ("user", "Profile", "04-profile")]
    out = []
    for ico, label, key in items:
        cls = "on" if key == active else ""
        out.append('<div class="%s">%s<span>%s</span></div>' % (cls, icon(ico, 18), label))
    return '<div class="m-bottom">%s</div>' % ''.join(out)


def render_app(page, style, mobile):
    body = PAGE_FN[page](mobile)
    if mobile:
        nav = "" if page in ("01-home", "02-register") else bottom_nav(ACTIVE[page])
        return ('<div class="app"><div class="status"><span>9:41</span><span>Battery full</span></div>'
                '<div class="m-topbar">%s<span class="avatar">NY</span></div>'
                '<div class="m-main">%s</div>%s</div>') % (brand(), body, nav)
    guest = page in ("01-home", "02-register")
    actions = (btn("Sign in", "ghost") + btn("Get started")) if guest else (
        '<div class="searchish">%s Search...</div><span class="icon-btn">%s</span><span class="avatar">NY</span>'
        % (icon("search", 15), icon("bell", 16)))
    head = '<div class="app"><div class="topbar">%s%s<div class="top-actions">%s</div></div>' % (
        brand(), navlinks(page), actions)
    if style["sidebar"] and not guest:
        return head + '<div class="body-row">' + sidebar(ACTIVE[page]) + '<div class="main">' + body + '</div></div></div>'
    return head + '<div class="body-row"><div class="main wide">' + body + '</div></div></div>'


CSS = r'''
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{background:#EEF1F5;color:#1A2233;font-family:"Segoe UI",Arial,sans-serif;overflow:hidden}
.sheet{padding:22px 34px 26px}
.sheet-head{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:15px;border-bottom:1px solid #D5DBE5;padding-bottom:10px}
.sheet-title{font-size:24px;font-weight:700;letter-spacing:-.4px}
.sheet-title span{font-size:12px;font-weight:600;color:#5E6878;background:#fff;border:1px solid #D5DBE5;padding:4px 9px;border-radius:999px;margin-left:10px;vertical-align:middle}
.sheet-meta{font-size:11px;color:#687283;text-align:right;line-height:1.5}
.grid{display:grid;grid-template-columns:repeat(2,780px);gap:20px 26px;justify-content:center}
.grid:not(.mobile) .concept:nth-child(5){grid-column:span 2}
.grid.mobile{grid-template-columns:repeat(5,330px);gap:0 15px}
.concept{display:flex;flex-direction:column;align-items:center}
.concept-label{width:100%;display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;padding:0 2px}
.concept-label b{font-size:14px}
.concept-label span{font-size:11px;color:#667180}
.concept-num{display:inline-flex;width:22px;height:22px;border-radius:5px;background:#263041;color:#fff;font-size:10px;align-items:center;justify-content:center;margin-right:7px}
.browser{width:780px;height:580px;border-radius:8px;overflow:hidden;border:1px solid #CBD3DF;background:#fff}
.browser-bar{height:30px;display:flex;align-items:center;gap:7px;padding:0 11px;background:#F7F8FA;border-bottom:1px solid #DFE4EB}
.dot{width:8px;height:8px;border-radius:50%;background:#E2E6EC}
.url{margin:auto;background:#fff;border:1px solid #E3E7EE;border-radius:4px;font-size:10px;color:#718096;padding:4px 32px}
.browser-body{height:549px;overflow:hidden}
.phone{width:330px;height:660px;border:7px solid #20242E;border-radius:34px;overflow:hidden;background:#20242E;position:relative}
.phone-screen{width:100%;height:100%;overflow:hidden;background:#fff;position:relative;border-radius:27px}
.notch{position:absolute;top:0;left:50%;transform:translateX(-50%);width:90px;height:16px;background:#20242E;border-radius:0 0 10px 10px;z-index:9}
.app{width:100%;height:100%;background:var(--page);color:var(--ink);font-family:"Segoe UI",Arial,sans-serif;display:flex;flex-direction:column;overflow:hidden;font-size:14px;line-height:1.45}
.topbar{height:52px;flex:0 0 52px;background:var(--nav);border-bottom:1px solid var(--line);display:flex;align-items:center;padding:0 18px;gap:12px}
.brand{display:flex;align-items:center;gap:8px;font-weight:700;font-size:16px;white-space:nowrap}
.logo{width:26px;height:26px;border-radius:var(--btn);background:var(--accent);color:#fff;display:grid;place-items:center;font-size:13px;font-weight:800}
.navlinks{display:flex;gap:16px;font-size:13px;color:var(--muted);margin-left:8px}
.top-actions{margin-left:auto;display:flex;align-items:center;gap:11px}
.searchish{display:flex;align-items:center;gap:7px;background:var(--surface2);border:1px solid var(--line);border-radius:var(--btn);padding:7px 10px;font-size:11px;color:var(--muted);width:200px}
.icon-btn{display:grid;place-items:center;color:var(--muted)}
.avatar{width:30px;height:30px;border-radius:50%;background:var(--tint);color:var(--accent);display:grid;place-items:center;font-weight:700;font-size:11px;border:1px solid var(--line)}
.body-row{display:flex;flex:1;min-height:0}
.sidebar{width:180px;flex:0 0 180px;background:var(--surface);border-right:1px solid var(--line);padding:14px 11px;display:flex;flex-direction:column;gap:5px}
.side-link{display:flex;align-items:center;gap:11px;padding:9px 10px;border-radius:var(--btn);font-size:13px;color:var(--muted)}
.side-link.active{background:var(--tint);color:var(--accent);font-weight:700}
.main{flex:1;min-width:0;overflow:hidden;padding:13px 18px}
.main.wide{padding:13px 24px}
h2{font-size:22px;margin:0;letter-spacing:-.3px}
p{margin:3px 0 0}
.sub{font-size:12px;color:var(--muted)}
.page-head{display:flex;justify-content:space-between;align-items:center}
.btn{display:inline-flex;align-items:center;justify-content:center;background:var(--accent);color:#fff;border:1px solid var(--accent);border-radius:var(--btn);padding:9px 15px;font-size:13px;font-weight:700;font-family:inherit;white-space:nowrap}
.btn.ghost{background:transparent;color:var(--accent);border:1px solid var(--line)}
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:13px}
.card-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;font-size:15px}
.link{font-size:11px;color:var(--accent);font-weight:700}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:13px 0}
.stat{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:11px 13px}
.stat-label{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.5px;font-weight:700}
.stat-value{font-size:25px;font-weight:700;margin-top:3px;line-height:1.1}
.stat-value.accent{color:var(--accent)}
.cols{display:grid;grid-template-columns:1.3fr 1fr;gap:12px}
.profile-cols{grid-template-columns:1.25fr .75fr}
.profile-cols .form-grid{grid-template-columns:1fr}
.profile-form{min-width:0}
.row{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}
.row:last-child{border-bottom:0}
.row-main{flex:1;min-width:0}
.row-title{font-size:14px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row-sub{font-size:11px;color:var(--muted);margin-top:2px}
.date{font-size:11px;color:var(--muted);white-space:nowrap}
.badge{display:inline-block;font-size:9px;font-weight:800;padding:4px 7px;border-radius:var(--btn);background:var(--tint);color:var(--accent);letter-spacing:.5px}
.side-stack{display:flex;flex-direction:column;gap:12px}
.tint-card{background:var(--tint);border-color:var(--line)}
.tint-card p{font-size:12px;color:var(--muted);margin:5px 0 10px}
.hero{display:grid;grid-template-columns:1.08fr .92fr;gap:20px;background:var(--tint);border:1px solid var(--line);border-radius:var(--radius);padding:24px}
.hero h1{font-size:32px;line-height:1.15;margin:8px 0;letter-spacing:-.6px}
.hero p{font-size:14px;line-height:1.6;max-width:390px}
.eyebrow{font-size:10px;letter-spacing:1.2px;font-weight:800;color:var(--accent)}
.hero-actions{display:flex;gap:9px;margin-top:16px}
.hero-meta{font-size:11px;color:var(--muted);margin-top:16px}
.qa-card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:16px;font-size:12px}
.qa-head{display:flex;justify-content:space-between;font-weight:700;font-size:12px;padding-bottom:9px;border-bottom:1px solid var(--line);margin-bottom:10px}
.qa-head span{font-weight:500;color:var(--muted);font-size:11px}
.qa-q{background:var(--tint);color:var(--accent);border-radius:var(--btn);padding:9px 11px;font-size:13px;margin-bottom:9px;font-weight:600}
.qa-a{background:var(--surface2);border-radius:var(--btn);padding:9px 11px;font-size:13px;line-height:1.5}
.qa-src{font-size:10px;color:var(--muted);margin-top:10px;border-top:1px solid var(--line);padding-top:8px}
.section-title{font-size:16px;font-weight:700;margin:18px 0 10px}
.feature-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.feature{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:13px;display:flex;gap:11px;align-items:flex-start}
.feature .ico{color:var(--accent);flex:0 0 auto;margin-top:2px}
.feature b{font-size:13px;display:block}
.feature p{font-size:12px;color:var(--muted);line-height:1.45;margin-top:3px}
.auth-wrap{display:grid;grid-template-columns:1fr 1fr;gap:34px;align-items:center;height:100%}
.auth-aside h2{font-size:28px;line-height:1.2;margin:12px 0 10px;max-width:330px}
.auth-aside>p{font-size:13px;color:var(--muted);line-height:1.6;max-width:330px}
.dark-eyebrow{color:var(--accent)}
.aside-list{margin:20px 0;display:flex;flex-direction:column;gap:12px}
.aside-list>div{display:flex;align-items:center;gap:10px;font-size:12px}
.bullet{width:7px;height:7px;border-radius:50%;background:var(--accent);flex:0 0 auto}
.auth-card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:18px 20px;width:100%;max-width:380px;margin:auto}
.auth-card h2{font-size:22px}
.auth-card .sub{margin-bottom:12px}
.field{margin-bottom:7px}
.field label{font-size:11px;font-weight:700;display:block;margin-bottom:5px}
.input{width:100%;border:1px solid var(--line);background:var(--surface2);color:var(--ink);border-radius:var(--btn);padding:7px 10px;font-size:12px;font-family:inherit}
.input.muted{color:var(--muted)}
.check{font-size:11px;color:var(--muted);display:flex;align-items:center;gap:8px;margin:8px 0 12px}
.box{width:15px;height:15px;border:1px solid var(--accent);border-radius:3px;flex:0 0 auto}
.auth-card .btn{width:100%}
.auth-foot{text-align:center;font-size:11px;color:var(--muted);margin-top:12px}
.profile-head{display:flex;gap:15px;align-items:center}
.big-avatar{width:50px;height:50px;border-radius:50%;background:var(--tint);color:var(--accent);font-size:18px;font-weight:800;display:grid;place-items:center;flex:0 0 auto;border:1px solid var(--line)}
.profile-head h2{font-size:21px}
.chip-row{display:flex;gap:7px;flex-wrap:wrap;margin-top:8px}
.chip{display:inline-flex;font-size:10px;padding:5px 10px;border-radius:999px;background:var(--tint);color:var(--accent);border:1px solid var(--line);font-weight:650}
.tabs{display:flex;gap:18px;border-bottom:1px solid var(--line);margin:10px 0 8px;font-size:12px}
.tab{padding-bottom:8px;color:var(--muted)}
.tab.active{color:var(--accent);border-bottom:2px solid var(--accent);font-weight:700}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}
.form-actions{display:flex;justify-content:flex-end;margin-top:2px}
.danger-line{font-size:10px;color:var(--muted);border-top:1px solid var(--line);margin-top:12px;padding-top:10px}
.chat{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:14px;height:240px;overflow:hidden;display:flex;flex-direction:column;gap:10px}
.m-main .chat{height:330px}
.bubble{max-width:82%;padding:11px 13px;border-radius:var(--radius);font-size:12px;line-height:1.5}
.bubble.user{background:var(--accent);color:#fff;align-self:flex-end}
.bubble.ai{background:var(--surface2);color:var(--ink);align-self:flex-start;border:1px solid var(--line)}
.cites{display:flex;gap:6px;margin-top:9px;flex-wrap:wrap}
.cite{font-size:10px;padding:5px 8px;border-radius:var(--btn);background:var(--tint);color:var(--accent);border:1px solid var(--line)}
.statusline{font-size:10px;color:var(--muted);margin-top:7px}
.suggest{display:flex;gap:7px;margin:10px 0;flex-wrap:wrap}
.composer{display:flex;gap:8px;align-items:center}
.composer .input{flex:1}
.chart{display:flex;align-items:flex-end;gap:9px;height:84px;padding-top:10px}
.bar-col{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end;font-size:10px;color:var(--muted)}
.bar{width:100%;background:var(--accent);border-radius:3px 3px 0 0}
.tbl{width:100%;border-collapse:collapse;font-size:11px}
.tbl th{text-align:left;color:var(--muted);font-weight:650;padding:7px 4px;border-bottom:1px solid var(--line)}
.tbl td{padding:7px 4px;border-bottom:1px solid var(--line)}
.privacy{background:var(--tint);border:1px solid var(--line);border-radius:var(--radius);padding:12px;font-size:11px;line-height:1.5}
.gap{height:10px}
.status{height:26px;display:flex;align-items:center;justify-content:space-between;padding:2px 20px 0;font-size:11px;font-weight:700;color:var(--ink)}
.m-topbar{height:48px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;background:var(--nav);border-bottom:1px solid var(--line)}
.m-main{padding:14px;height:calc(100% - 26px - 48px - 52px);overflow:hidden}
.m-bottom{height:52px;display:flex;align-items:center;justify-content:space-around;background:var(--surface);border-top:1px solid var(--line);color:var(--muted);font-size:9px}
.m-bottom>div{display:flex;flex-direction:column;align-items:center;gap:2px}
.m-bottom .on{color:var(--accent)}
.m-stats{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:12px 0}
.m-stats .stat{padding:10px 12px}
.m-stats .stat-value{font-size:21px}
.m-main .hero{display:block;padding:20px 18px}
.m-main .hero h1{font-size:27px}
.m-main .hero p{font-size:12px}
.m-main .qa-card{margin-top:12px}
.m-main .hero-meta{font-size:10px}
.feature-list{display:flex;flex-direction:column;gap:9px}
.m-auth{padding-top:6px}
'''


def style_css(style):
    return '[data-style="%s"]{%s}' % (style["slug"], ";".join(
        "%s:%s" % (k, v) for k, v in style["css"].items()))


def render_sheet(page, title, mobile):
    view = "Mobile" if mobile else "Desktop"
    concepts = []
    for i, style in enumerate(STYLES, 1):
        inner = render_app(page, style, mobile)
        if mobile:
            frame = '<div class="phone"><div class="notch"></div><div class="phone-screen">' + inner + '</div></div>'
        else:
            frame = ('<div class="browser"><div class="browser-bar"><span class="dot"></span>'
                     '<span class="dot"></span><span class="dot"></span>'
                     '<span class="url">app.unibuddy.edu / ' + page.split("-", 1)[1] +
                     '</span></div><div class="browser-body">' + inner + '</div></div>')
        concepts.append(
            '<section class="concept" data-style="%s"><div class="concept-label">'
            '<b><span class="concept-num">%d</span>%s</b><span>%s</span></div>%s</section>'
            % (style["slug"], i, style["name"], style["tag"], frame))
    return '''<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>UniBuddy %s - %s</title><style>%s\n%s</style></head>
<body class="sheet"><div class="sheet-head"><div class="sheet-title">UniBuddy · %s <span>%s · 5 clean options</span></div>
<div class="sheet-meta">CSE4104-7C-T09 · Week 5 UI/UX Design<br>Same screen, five clean directions</div></div>
<div class="%s">%s</div></body></html>''' % (
        title, view, CSS, ''.join(style_css(s) for s in STYLES), title, view,
        "grid mobile" if mobile else "grid", ''.join(concepts))


for key, title in PAGES:
    for mobile in (True, False):
        name = "%s_%s.html" % (key, "mobile" if mobile else "desktop")
        with open(os.path.join(SRC, name), "w", encoding="utf-8") as fh:
            fh.write(render_sheet(key, title, mobile))
        print("wrote", name)
print("done")
