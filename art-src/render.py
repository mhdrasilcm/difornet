"""Renders every art-src/*.html to public/art/*.webp (needs: pip install playwright pillow)."""
import pathlib, io
from playwright.sync_api import sync_playwright
from PIL import Image
here = pathlib.Path(__file__).parent
out = here.parent / "public" / "art"
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1600, "height": 1067})
    for f in sorted(here.glob("*.html")):
        pg.goto(f"file://{f}")
        pg.wait_for_timeout(300)
        Image.open(io.BytesIO(pg.screenshot())).convert("RGB").save(out / f"{f.stem}.webp", quality=84, method=6)
        print("rendered", f.stem)
    b.close()
