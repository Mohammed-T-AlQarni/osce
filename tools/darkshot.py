import os as _os
_REPO=_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_SH=_os.path.join(_REPO,'.shots')+'/'; _os.makedirs(_SH,exist_ok=True)
_CHROME=_os.environ.get('CHROME','/usr/bin/google-chrome'); _LAUNCH=dict(args=['--no-sandbox'], **({'executable_path':_CHROME} if _os.path.exists(_CHROME) else {}))
from playwright.sync_api import sync_playwright
URL='file://'+_os.path.join(_REPO,'index.html'); SH=_SH
with sync_playwright() as p:
    b=p.chromium.launch(**_LAUNCH)
    for scheme in ['dark','light']:
        pg=b.new_context(viewport={'width':1100,'height':1400},color_scheme=scheme).new_page()
        pg.route('**/fonts.g*/**', lambda r: r.abort())
        pg.goto(URL); pg.wait_for_timeout(300); pg.fill('input[name=n]','Mo'); pg.click('button[type=submit]'); pg.wait_for_timeout(200)
        pg.click('[data-act=openrot][data-id=renal]'); pg.click('[data-act=openlist][data-k=ex]'); pg.click('[data-act=openst][data-id=rn-ex-renal]'); pg.wait_for_timeout(200)
        pg.click('#st-face summary'); pg.wait_for_timeout(200)
        el=pg.locator('#st-face'); el.screenshot(path=SH+f'theme-{scheme}.png')
    print('ok')
