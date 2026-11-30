# -*- coding: utf-8 -*-
"""Screenshot all 12 generated HTML sheets into PNG with headless Chrome."""
import os
import subprocess
import time

BASE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(BASE, "sources")
OUT = os.path.join(BASE, "png")
os.makedirs(OUT, exist_ok=True)
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

SIZES = {"mobile": (1800, 820), "desktop": (1680, 2010)}

files = sorted(f for f in os.listdir(SRC) if f.endswith(".html"))
for i, name in enumerate(files, 1):
    view = "mobile" if name.endswith("_mobile.html") else "desktop"
    width, height = SIZES[view]
    src = os.path.join(SRC, name).replace(os.sep, "/")
    url = "file:///" + src.replace(" ", "%20").replace("#", "%23")
    dest = os.path.join(OUT, name.replace(".html", ".png"))
    if os.path.exists(dest):
        os.remove(dest)
    profile = os.path.join(os.environ.get("TEMP", "."), "ui_shot_profile_%d" % i)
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
    size = os.path.getsize(dest) if os.path.exists(dest) else 0
    print("%2d/12 %-32s %s %5d KB" % (i, name, "%dx%d" % (width, height), size // 1024))
print("done")
