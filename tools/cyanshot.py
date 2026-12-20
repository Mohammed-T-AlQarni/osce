# Screenshot of the cyan "Reema 223" markers in both themes: home legend + a new rotation + curriculum table.
import os as _os, sys
_REPO=_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_SH=_os.path.join(_REPO,'.shots')+'/'; _os.makedirs(_SH,exist_ok=True)
_CHROME=_os.environ.get('CHROME','/usr/bin/google-chrome'); _LAUNCH=dict(args=['--no-sandbox'], **({'executable_path':_CHROME} if _os.path.exists(_CHROME) else {}))
from playwright.sync_api import sync_playwright
URL='file://'+_os.path.join(_REPO,'index.html')
ROT=sys.argv[1] if len(sys.argv)>1 else 'derm'
with sync_playwright() as p:
    b=p.chromium.launch(**_LAUNCH)
    for scheme in ['dark','light']:
        pg=b.new_context(viewport={'width':1000,'height':1300},color_scheme=scheme).new_page()
        errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        pg.route('**/fonts.g*/**', lambda r: r.abort())
        pg.goto(URL); pg.wait_for_timeout(300); pg.fill('input[name=n]','Mo'); pg.click('button[type=submit]'); pg.wait_for_timeout(200)
        pg.screenshot(path=_SH+f'cyan-home-{scheme}.png', full_page=True)
        pg.click(f'[data-act=openrot][data-id={ROT}]'); pg.wait_for_timeout(200)
        pg.screenshot(path=_SH+f'cyan-rot-{scheme}.png')
        print(scheme,'errors',errs)
