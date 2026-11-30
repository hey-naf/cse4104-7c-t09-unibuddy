# -*- coding: utf-8 -*-
"""Export the six final UniBuddy screens in the selected theme (4 - Slate and Teal)."""
import os
import subprocess
import time

import generate_clean as g

BASE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(BASE, "sources-final")
OUT = os.path.join(BASE, "png-final")
os.makedirs(SRC, exist_ok=True)
os.makedirs(OUT, exist_ok=True)

# Keep only the selected design system.
g.STYLES = [s for s in g.STYLES if s["slug"] == "c4"]
assert len(g.STYLES) == 1

# One mockup per sheet instead of five.
g.CSS = g.CSS.replace(
    ".grid{display:grid;grid-template-columns:repeat(2,780px);gap:20px 26px;justify-content:center}",
    ".grid{display:grid;grid-template-columns:repeat(1,780px);gap:20px 26px;justify-content:center}")
g.CSS = g.CSS.replace(
    ".grid.mobile{grid-template-columns:repeat(5,330px);gap:0 15px}",
    ".grid.mobile{grid-template-columns:repeat(1,330px);gap:0 15px}")

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
SIZES = {"mobile": (430, 800), "desktop": (880, 720)}

for i, (key, title) in enumerate(g.PAGES, 1):
    for mobile in (True, False):
        view = "mobile" if mobile else "desktop"
        html = g.render_sheet(key, title, mobile)
        html = html.replace("Same screen, five clean directions",
                            "Final selection: Slate and Teal")
        html = html.replace("5 clean options", "Selected theme")
        src_name = "final-%s_%s.html" % (key, view)
        src_path = os.path.join(SRC, src_name)
        with open(src_path, "w", encoding="utf-8") as fh:
            fh.write(html)
        dest = os.path.join(OUT, "%s_%s.png" % (key, view))
        if os.path.exists(dest):
            os.remove(dest)
        url = "file:///" + src_path.replace(os.sep, "/").replace(" ", "%20")
        profile = os.path.join(os.environ.get("TEMP", "."), "final_shot_profile_%d_%s" % (i, view))
        width, height = SIZES[view]
        cmd = [CHROME, "--headless=new", "--disable-gpu", "--no-sandbox",
               "--hide-scrollbars", "--force-device-scale-factor=1",
               "--virtual-time-budget=1200", "--user-data-dir=" + profile,
               "--window-size=%d,%d" % (width, height),
               "--screenshot=" + dest, url]
        subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=60)
        for _ in range(40):
            if os.path.exists(dest) and os.path.getsize(dest) > 10000:
                break
            time.sleep(0.25)
        print("%s_%s.png" % (key, view), os.path.getsize(dest) if os.path.exists(dest) else 0)
print("done")
