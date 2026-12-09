"""Writes the artwork sources (art-src/*.html). Render each page at 1600x1067 and save as
public/art/<name>.webp (see render.py). Names, dates and venues are sample placeholders."""
import math, random, pathlib

HERE = pathlib.Path(__file__).parent
BASE = """<!doctype html><html lang="en"><head><meta charset="utf-8"><title>%(name)s</title><style>
@font-face{font-family:"Inter";src:url("../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2") format("woff2");font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1600px;height:1067px;overflow:hidden}
body{position:relative;font-family:Inter,"Noto Sans Malayalam",FreeSans,sans-serif;background:%(bg)s;color:%(ink)s}
.abs{position:absolute}
h1{font-size:%(h1)spx;font-weight:650;line-height:.94;letter-spacing:-.045em}
.sub{font-size:44px;font-weight:500;letter-spacing:-.01em}
.count{display:flex;gap:18px}
.count i{font-style:normal;min-width:118px;padding:20px 24px;border-radius:22px;font-size:62px;font-weight:650;line-height:1;text-align:center;letter-spacing:-.03em}
.count small{display:block;margin-top:8px;font-size:21px;font-weight:500;letter-spacing:0;opacity:.7}
.btn{display:inline-block;padding:26px 48px;border-radius:999px;font-size:34px;font-weight:650}
%(css)s
</style></head><body>%(body)s</body></html>"""

def page(name, bg, ink, css, body, h1=170):
    (HERE / f"{name}.html").write_text(BASE % dict(name=name, bg=bg, ink=ink, css=css, body=body, h1=h1))

def petals(n, r, rx, ry, fill, rot=0, stroke="none"):
    out = []
    for i in range(n):
        a = rot + i * 360 / n
        out.append(f'<ellipse cx="0" cy="{-r}" rx="{rx}" ry="{ry}" fill="{fill}" stroke="{stroke}" stroke-width="3" transform="rotate({a:.2f})"/>')
    return "".join(out)

# 1. Muhurtham: kasavu borders and a nilavilakku lamp
cups = "".join(
    f'<path d="M{x-30} 292 Q{x} 350 {x+30} 292Z" fill="url(#gold)"/>'
    f'<path d="M{x} 214 C{x-24} 250 {x-18} 282 {x} 288 C{x+18} 282 {x+24} 250 {x} 214Z" fill="url(#flame)"/>'
    for x in (50, 125, 200, 275, 350)
)
lamp = f"""<svg class="abs" style="right:150px;top:150px" width="400" height="760" viewBox="0 0 400 700">
<defs><linearGradient id="gold" x1="0" x2="1"><stop offset="0" stop-color="#f6df9a"/><stop offset=".45" stop-color="#b98425"/><stop offset="1" stop-color="#efcf7a"/></linearGradient>
<radialGradient id="flame" cx=".5" cy=".8"><stop offset="0" stop-color="#fff6c2"/><stop offset=".5" stop-color="#ffb52e"/><stop offset="1" stop-color="#e2571d"/></radialGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#ffcf5a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf5a" stop-opacity="0"/></radialGradient></defs>
<circle cx="200" cy="270" r="260" fill="url(#glow)"/>
<path d="M90 690C90 640 140 618 200 618S310 640 310 690Z" fill="url(#gold)"/>
<rect x="188" y="340" width="24" height="290" fill="url(#gold)"/>
<ellipse cx="200" cy="420" rx="36" ry="13" fill="url(#gold)"/><ellipse cx="200" cy="500" rx="42" ry="15" fill="url(#gold)"/><ellipse cx="200" cy="575" rx="36" ry="13" fill="url(#gold)"/>
<path d="M14 300Q200 392 386 300L366 276Q200 356 34 276Z" fill="url(#gold)"/>
{cups}</svg>"""
page("muhurtham", "#f5ead2", "#6e1322", """
.kas{position:absolute;left:0;right:0;height:118px;background:linear-gradient(#dcae48,#b58728)}
.kas::before{content:"";position:absolute;inset:16px 0;background:repeating-linear-gradient(90deg,#6e1322 0 5px,transparent 5px 30px)}
.kas::after{content:"";position:absolute;left:0;right:0;top:50%;height:12px;margin-top:-6px;background:#f5ead2;opacity:.85}
.ml{font-size:78px;font-weight:700;color:#a3361f;margin-bottom:26px}
.count i{background:#6e1322;color:#f5ead2}
""", f"""<div class="kas" style="top:0"></div><div class="kas" style="bottom:0"></div>
<div class="abs" style="left:110px;top:176px"><p class="ml">ശുഭ വിവാഹം</p><h1>Anjali<br>&amp; Arun</h1>
<p class="sub" style="margin:34px 0 44px">Muhurtham, Sunday 10:30 am</p>
<div class="count"><i>12<small>days</small></i><i>06<small>hours</small></i><i>45<small>minutes</small></i></div></div>{lamp}""")

# 2. Nikah: emerald with an eight-point star lattice
page("nikah", "#0b5a45", "#f3ead2", """
.pat{position:absolute;right:0;top:0;width:820px;height:1067px;opacity:.7}
.fade{position:absolute;right:0;top:0;width:820px;height:1067px;background:linear-gradient(90deg,#0b5a45 0,rgba(11,90,69,0) 55%)}
.count i{background:#e2b857;color:#0b3d30}
""", """<svg class="pat" viewBox="0 0 820 1067"><defs><pattern id="p" width="130" height="130" patternUnits="userSpaceOnUse">
<rect x="25" y="25" width="80" height="80" fill="none" stroke="#e2b857" stroke-width="3"/>
<rect x="25" y="25" width="80" height="80" fill="none" stroke="#e2b857" stroke-width="3" transform="rotate(45 65 65)"/>
<circle cx="65" cy="65" r="9" fill="#e2b857"/></pattern></defs><rect width="820" height="1067" fill="url(#p)"/></svg><div class="fade"></div>
<svg class="abs" style="left:110px;top:130px" width="150" height="150" viewBox="-75 -75 150 150"><circle r="64" fill="#e2b857"/><circle cx="24" r="55" fill="#0b5a45"/><polygon points="34,-4 40,-20 46,-4 62,-4 49,6 54,22 40,12 26,22 31,6 18,-4" fill="#e2b857" transform="translate(6 0)"/></svg>
<div class="abs" style="left:110px;top:330px"><h1>Fathima<br>&amp; Rahim</h1>
<p class="sub" style="margin:34px 0 44px;color:#e2b857">Nikah, 4:00 pm. Reception to follow.</p>
<div class="count"><i>12<small>days</small></i><i>06<small>hours</small></i><i>45<small>minutes</small></i></div></div>""")

# 3. Church wedding: stained glass arch
page("church", "#f1eee6", "#1f3f73", """
.sub{color:#4b5d80}
.count i{background:#1f3f73;color:#f1eee6}
""", """<svg class="abs" style="right:150px;top:110px" width="560" height="860" viewBox="0 0 560 860"><defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27508f"/><stop offset=".55" stop-color="#5d8fd0"/><stop offset="1" stop-color="#f3d79a"/></linearGradient></defs>
<path d="M10 850V290A270 270 0 0 1 550 290V850Z" fill="url(#sky)" stroke="#1f3f73" stroke-width="20"/>
<g stroke="#f1eee6" stroke-width="10" fill="none"><path d="M186 850V300M374 850V300M10 560H550M10 400H550"/><circle cx="280" cy="250" r="110"/><path d="M280 140V360M170 250H390M202 172L358 328M358 172L202 328"/></g>
<g fill="#f1eee6"><rect x="268" y="430" width="24" height="170"/><rect x="226" y="472" width="108" height="24"/></g></svg>
<div class="abs" style="left:110px;top:210px"><h1>Anna<br>&amp; Joseph</h1>
<p class="sub" style="margin:34px 0 44px">Wedding mass, 11:00 am</p>
<div class="count"><i>12<small>days</small></i><i>06<small>hours</small></i><i>45<small>minutes</small></i></div></div>""")

# 4. Engagement: rings and a jasmine garland
page("engagement", "#b30f12", "#fbeedd", """
.sub{color:#ffd9a8}
""", """<svg class="abs" style="left:0;top:0" width="1600" height="1067" viewBox="0 0 1600 1067">
<path d="M-40 930Q800 780 1640 930" stroke="#fbeedd" stroke-width="26" stroke-linecap="round" stroke-dasharray="0 44" fill="none"/>
<path d="M-40 990Q800 840 1640 990" stroke="#ffd9a8" stroke-width="18" stroke-linecap="round" stroke-dasharray="0 38" fill="none"/>
<g fill="none" stroke="#f0c75e" stroke-width="26"><circle cx="1090" cy="470" r="170"/><circle cx="1280" cy="500" r="170"/></g>
<polygon points="1090,248 1126,214 1054,214" fill="#fff"/><polygon points="1054,214 1126,214 1112,190 1068,190" fill="#dff1ff"/></svg>
<div class="abs" style="left:110px;top:210px"><h1>Save<br>the date</h1>
<p class="sub" style="margin:34px 0 0">Engagement, 6:00 pm. Both families.</p></div>""", h1=190)

# 5. Birthday: balloons and confetti
random.seed(7)
conf = "".join(
    f'<rect x="{random.randint(760,1540)}" y="{random.randint(40,1000)}" width="{random.randint(18,34)}" height="{random.randint(10,18)}" fill="{random.choice(["#cf0a09","#e9b806","#1c7234","#f4f1ea"])}" transform="rotate({random.randint(0,180)} 0 0)" opacity=".9"/>'
    for _ in range(46))
def balloon(cx, cy, c1, c2, rx=130, ry=160):
    return (f'<defs><radialGradient id="b{cx}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></radialGradient></defs>'
            f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="url(#b{cx})"/><polygon points="{cx-14},{cy+ry-6} {cx+14},{cy+ry-6} {cx},{cy+ry+22}" fill="{c2}"/>'
            f'<path d="M{cx} {cy+ry+22}C{cx-40} {cy+ry+140} {cx+40} {cy+ry+220} {cx-6} {cy+ry+330}" stroke="#f4f1ea" stroke-width="3" fill="none" opacity=".7"/>'
            f'<ellipse cx="{cx-48}" cy="{cy-60}" rx="26" ry="42" fill="#fff" opacity=".28" transform="rotate(25 {cx-48} {cy-60})"/>')
page("birthday", "#16151f", "#f4f1ea", """
.btn{background:#e9b806;color:#1a1822}
""", f"""<svg class="abs" style="left:0;top:0" width="1600" height="1067" viewBox="0 0 1600 1067">{conf}
{balloon(1180,330,"#ff6a5e","#a50d12")}{balloon(1010,470,"#ffe27a","#c99600",110,138)}{balloon(1360,520,"#58c783","#136b33",115,142)}</svg>
<p class="abs" style="left:96px;top:40px;font-size:430px;font-weight:700;letter-spacing:-.07em;line-height:1;color:#e9b806">5</p>
<div class="abs" style="left:110px;top:470px"><p class="sub" style="font-size:50px;margin-bottom:10px;color:#e9b806">ജന്മദിനാശംസകൾ</p><h1 style="font-size:138px">Meera<br>turns five</h1>
<p class="sub" style="margin:26px 0 34px">Party on Saturday, 4:00 pm</p><span class="btn">RSVP</span></div>""")

# 6. Gift: wrapped box with a bow
page("gift", "#e9b806", "#1a1822", """
.btn{background:#1a1822;color:#e9b806}
""", """<svg class="abs" style="right:120px;top:150px" width="720" height="800" viewBox="0 0 720 800">
<path d="M360 250C250 90 120 140 190 240C240 300 330 280 360 250Z" fill="#cf0a09"/><path d="M360 250C470 90 600 140 530 240C480 300 390 280 360 250Z" fill="#a50808"/>
<rect x="80" y="260" width="560" height="120" rx="14" fill="#2b2833"/><rect x="110" y="380" width="500" height="380" rx="10" fill="#1a1822"/>
<rect x="318" y="260" width="84" height="500" fill="#cf0a09"/><rect x="80" y="296" width="560" height="26" fill="#cf0a09" opacity=".0"/>
<ellipse cx="360" cy="262" rx="48" ry="40" fill="#e0231f"/></svg>
<div class="abs" style="left:110px;top:230px"><p class="sub" style="margin-bottom:26px">From Arun, with love</p><h1 style="font-size:190px">Open<br>your gift</h1>
<p class="sub" style="margin:36px 0 44px;max-width:700px;font-weight:500">Twelve years, one link. Tap to see what is inside.</p><span class="btn">Tap to open</span></div>""", h1=190)

# 7. Onam: pookalam flower carpet
pook = ("".join([petals(28, 300, 26, 64, "#f4f1ea"), petals(24, 238, 30, 54, "#c8201f", rot=7), petals(18, 178, 30, 48, "#f08a24"),
                 petals(12, 118, 26, 40, "#f4c20d", rot=15), petals(8, 62, 20, 30, "#f4f1ea")]) +
        '<circle r="30" fill="#7a1010"/>')
page("onam", "#1c7234", "#f6eed7", """
.sub{color:#ffe08a}
""", f"""<svg class="abs" style="right:70px;top:100px" width="880" height="880" viewBox="-380 -380 760 760"><circle r="372" fill="#145a28"/>{pook}</svg>
<div class="abs" style="left:110px;top:150px"><p class="sub" style="font-size:60px;margin-bottom:24px;color:#ffe08a">ഓണാശംസകൾ</p><h1 style="font-size:200px">Happy<br>Onam</h1>
<p class="sub" style="margin-top:40px">A message for you</p></div>""", h1=200)

# 8. Business site: a real screenshot in a browser window
page("business", "#16151f", "#f4f1ea", """
.win{position:absolute;left:210px;top:120px;width:1180px;height:830px;border-radius:30px;background:#fff;overflow:hidden;transform:rotate(-2.2deg);box-shadow:0 50px 90px rgba(0,0,0,.55)}
.bar{height:62px;background:#ece9e2;display:flex;align-items:center;gap:12px;padding:0 26px}
.bar i{width:16px;height:16px;border-radius:50%}
.win img{display:block;width:100%;height:768px;object-fit:cover;object-position:top;mix-blend-mode:multiply}
""", """<div class="win"><div class="bar"><i style="background:#cf0a09"></i><i style="background:#e9b806"></i><i style="background:#1c7234"></i></div><img src="../public/projects/sulthan-flooring.png" alt=""></div>""")

# 9. App: a booking tool on a phone, with a weekly chart
bars = "".join(f'<rect x="{40+i*92}" y="{420-h}" width="60" height="{h}" rx="14" fill="{c}"/>' for i,(h,c) in enumerate([(150,"#e9b806"),(240,"#e9b806"),(190,"#e9b806"),(330,"#cf0a09"),(270,"#e9b806"),(120,"#1c7234")]))
rows = "".join(f'<rect x="36" y="{250+i*118}" width="368" height="98" rx="22" fill="#26242f"/><circle cx="84" cy="{299+i*118}" r="24" fill="{c}"/><rect x="128" y="{280+i*118}" width="150" height="16" rx="8" fill="#f4f1ea" opacity=".85"/><rect x="128" y="{308+i*118}" width="96" height="12" rx="6" fill="#f4f1ea" opacity=".35"/><rect x="326" y="{284+i*118}" width="60" height="30" rx="15" fill="#e9b806"/>' for i,c in enumerate(["#e9b806","#1c7234","#cf0a09","#e9b806"]))
page("app", "#1d1b27", "#f4f1ea", "", f"""<svg class="abs" style="left:120px;top:210px" width="640" height="500" viewBox="0 0 640 500"><g>{bars}</g><path d="M20 440H600" stroke="#f4f1ea" stroke-opacity=".25" stroke-width="3"/></svg>
<p class="abs sub" style="left:130px;top:150px;font-size:54px;font-weight:650">Bookings</p>
<svg class="abs" style="right:200px;top:70px;transform:rotate(3deg)" width="480" height="930" viewBox="0 0 440 880"><rect x="2" y="2" width="436" height="876" rx="64" fill="#0f0e15" stroke="#4a4757" stroke-width="4"/>
<rect x="150" y="26" width="140" height="30" rx="15" fill="#2b2833"/><text x="36" y="150" fill="#f4f1ea" font-size="48" font-weight="650" font-family="Inter">Today</text><text x="36" y="196" fill="#f4f1ea" fill-opacity=".5" font-size="24" font-family="Inter">4 bookings</text>{rows}
<circle cx="360" cy="800" r="44" fill="#e9b806"/><path d="M360 778V822M338 800H382" stroke="#16151f" stroke-width="7" stroke-linecap="round"/></svg>""")

# 10. Games: the studio's own games, with a pad and a pixel sky
random.seed(11)
stars = "".join(f'<rect x="{random.randint(40,1560)}" y="{random.randint(30,1030)}" width="{w}" height="{w}" fill="#f4f1ea" opacity="{random.choice([.25,.4,.7])}"/>' for w in [random.choice([6,6,10,14]) for _ in range(60)])
page("games", "#14131c", "#f4f1ea", """
.btn{background:#e9b806;color:#1a1822}
""", f"""<svg class="abs" style="left:0;top:0" width="1600" height="1067" viewBox="0 0 1600 1067">{stars}
<g transform="translate(830 280) scale(0.78)"><path d="M120 0H640Q760 0 790 130L850 330Q880 460 790 470Q730 475 690 420L620 330H140L70 420Q30 475 -30 470Q-120 460 -90 330L-30 130Q0 0 120 0Z" transform="translate(40 30)" fill="#2b2833" stroke="#4a4757" stroke-width="6"/>
<rect x="100" y="150" width="190" height="56" rx="14" fill="#0f0e15"/><rect x="167" y="83" width="56" height="190" rx="14" fill="#0f0e15"/>
<circle cx="640" cy="150" r="42" fill="#e9b806"/><circle cx="716" cy="214" r="42" fill="#cf0a09"/><circle cx="564" cy="214" r="42" fill="#1c7234"/><circle cx="640" cy="278" r="42" fill="#f4f1ea"/>
<rect x="330" y="200" width="80" height="22" rx="11" fill="#0f0e15"/><rect x="440" y="200" width="80" height="22" rx="11" fill="#0f0e15"/></g></svg>
<div class="abs" style="left:110px;top:230px"><p class="sub" style="margin-bottom:26px;color:#e9b806">Made by us, for us</p><h1 style="font-size:150px">Play in<br>the browser</h1>
<p class="sub" style="margin:36px 0 44px;max-width:560px">Small games, no sign-up.</p><span class="btn">Play now</span></div>""", h1=170)
print("sources written")

