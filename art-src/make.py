"""Writes the artwork sources (art-src/*.html) in the site's light palette. Render with render.py.
Names, dates and messages are sample placeholders."""
import pathlib
HERE = pathlib.Path(__file__).parent
BASE = """<!doctype html><html lang="en"><head><meta charset="utf-8"><title>@@NAME@@</title><style>
@font-face{font-family:"Inter";src:url("../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2") format("woff2");font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1600px;height:1067px;overflow:hidden}
body{position:relative;font-family:Inter,"Noto Sans Malayalam",FreeSans,sans-serif;background:#fcf5eb;color:#1c1e21}
.abs{position:absolute}
.phone{position:absolute;width:470px;height:930px;border-radius:70px;background:#fff;border:4px solid #111b21;overflow:hidden}
.phone::before{content:"";position:absolute;left:50%;top:22px;width:150px;height:34px;margin-left:-75px;border-radius:20px;background:#111b21}
.b{position:absolute;max-width:460px;padding:20px 26px;border-radius:12px 12px 12px 3px;background:#fff;font-size:32px;line-height:1.28;border:2px solid rgba(17,27,33,.08)}
.b.out{background:#d9fdd3;border-radius:12px 12px 3px 12px;border-color:transparent}
.b small{display:block;margin-top:8px;text-align:right;font-size:20px;color:#5e5e5e}
.pill{display:inline-block;padding:20px 40px;border-radius:999px;font-size:30px;font-weight:700}
.green{background:#25d366;color:#111b21}
@@CSS@@
</style></head><body>@@BODY@@</body></html>"""
def page(name, css, body):
    (HERE / f"{name}.html").write_text(BASE.replace("@@NAME@@", name).replace("@@CSS@@", css).replace("@@BODY@@", body))

# bookings app
rows = "".join(
    f'<div class="row" style="top:{300+i*122}px"><i></i><div><b>{n}</b><span>{t}</span></div><em>{s}</em></div>'
    for i,(n,t,s) in enumerate([("Haircut","Saturday, 10:00 am","Confirmed"),("Colour","Saturday, 11:30 am","Confirmed"),("Trim","Saturday, 2:00 pm","Pending"),("Facial","Saturday, 4:00 pm","Confirmed")]))
page("app", """
.row{position:absolute;left:36px;right:36px;height:102px;border-radius:24px;background:#f0f4f9;display:flex;align-items:center;gap:20px;padding:0 24px}
.row i{flex:none;width:52px;height:52px;border-radius:50%;background:#1c1e21}
.row b{display:block;font-size:30px}.row span{font-size:22px;color:#5e5e5e}.row em{margin-left:auto;font-style:normal;font-size:20px;font-weight:700;padding:8px 16px;border-radius:999px;background:#fff}
.fab{position:absolute;right:40px;bottom:44px;width:96px;height:96px;border-radius:50%;background:#25d366;color:#111b21;font-size:64px;display:flex;align-items:center;justify-content:center;font-weight:400}
""", f"""<div class="phone" style="left:900px;top:70px"><p class="abs" style="left:36px;top:110px;font-size:62px;font-weight:700">Today</p><p class="abs" style="left:36px;top:196px;font-size:26px;color:#5e5e5e">4 bookings</p>{rows}<div class="fab">+</div></div>
<div class="b" style="left:150px;top:260px">A new booking request from the website<small>10:42</small></div>
<div class="b out" style="left:260px;top:520px">We will confirm it in the app<small>10:43</small></div>""")

# celebrations: an invitation on a phone, shared in a chat
page("celebrations", """
.p{position:absolute;left:0;right:0;text-align:center}
.cnt{position:absolute;left:34px;right:34px;top:560px;display:flex;gap:14px;justify-content:center}
.cnt i{font-style:normal;padding:16px 20px;border-radius:18px;background:#f0f4f9;font-size:38px;font-weight:700;text-align:center}
.cnt small{display:block;font-size:16px;font-weight:400;color:#5e5e5e}
""", """<div class="phone" style="left:880px;top:70px"><p class="p" style="top:150px;font-size:34px;font-weight:700;color:#5e5e5e">ശുഭ വിവാഹം</p>
<p class="p" style="top:230px;font-size:84px;line-height:1;font-weight:700">Anjali<br>&amp; Arun</p>
<p class="p" style="top:440px;font-size:28px;color:#5e5e5e">Muhurtham, Sunday 10:30 am</p>
<div class="cnt"><i>12<small>days</small></i><i>06<small>hours</small></i><i>45<small>min</small></i></div>
<span class="pill green abs" style="left:90px;right:90px;top:740px;text-align:center">Open map</span></div>
<div class="b" style="left:140px;top:240px">Here is our invitation. Please share it with the family<small>09:15</small></div>
<div class="b out" style="left:230px;top:560px">Opens straight from WhatsApp<small>09:16</small></div>""")

# games: a pad and a challenge
page("games", "", """<svg class="abs" style="left:0;top:0" width="1600" height="1067" viewBox="0 0 1600 1067">
<g transform="translate(520 250)"><path d="M150 0H710Q840 0 880 150L950 400Q990 560 880 580Q810 585 760 520L690 420H170L100 520Q50 585 -20 580Q-130 560 -90 400L-20 150Q20 0 150 0Z" transform="translate(40 30)" fill="#1c1e21"/>
<rect x="110" y="170" width="210" height="62" rx="18" fill="#fcf5eb"/><rect x="184" y="96" width="62" height="210" rx="18" fill="#fcf5eb"/>
<circle cx="700" cy="170" r="46" fill="#fcf5eb"/><circle cx="790" cy="250" r="46" fill="#f0f4f9"/><circle cx="610" cy="250" r="46" fill="#f0f4f9"/><circle cx="700" cy="330" r="46" fill="#fcf5eb"/>
<rect x="380" y="232" width="90" height="24" rx="12" fill="#5e5e5e"/><rect x="500" y="232" width="90" height="24" rx="12" fill="#5e5e5e"/></g></svg>
<div class="b" style="left:150px;top:150px">I beat your score<small>16:20</small></div>
<div class="b out" style="left:1020px;top:130px">No chance. Play again?<small>16:21</small></div>""")
print("sources written")
