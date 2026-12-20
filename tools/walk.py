import os as _os
_REPO=_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_SH=_os.path.join(_REPO,'.shots')+'/'; _os.makedirs(_SH,exist_ok=True)
_CHROME=_os.environ.get('CHROME','/usr/bin/google-chrome'); _LAUNCH=dict(args=['--no-sandbox'], **({'executable_path':_CHROME} if _os.path.exists(_CHROME) else {}))
from playwright.sync_api import sync_playwright
URL='file://'+_os.path.join(_REPO,'index.html'); SH=_SH
with sync_playwright() as p:
    b=p.chromium.launch(**_LAUNCH)
    pg=b.new_context(viewport={'width':820,'height':1180},has_touch=True,is_mobile=True).new_page(); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e))); pg.route('**/fonts.g*/**', lambda r: r.abort())
    pg.goto(URL); pg.wait_for_timeout(300)
    pg.fill('input[name=n]','T'); pg.click('button[type=submit]'); pg.wait_for_timeout(200)
    for st,step in [('rn-ex-renal','ballot'),('mk-ex-hand','dorsal'),('cv-ex-jvp','measure')]:
        pg.evaluate(f"()=>__OSCE_TEST.go('#/st/{st}')") if False else None
        pg.click(f'[data-act=openrot][data-id={ {"rn":"renal","mk":"msk","cv":"cardio"}[st[:2]] }]'); pg.wait_for_timeout(100)
        pg.click('[data-act=openlist][data-k=ex]'); pg.wait_for_timeout(100)
        pg.click(f'[data-act=openst][data-id={st}]'); pg.wait_for_timeout(200)
        pg.click(f'#st-{step} summary'); pg.wait_for_timeout(200)
        el=pg.locator(f'#st-{step}'); el.scroll_into_view_if_needed(); el.screenshot(path=SH+f'walk-{st}-{step}.png')
        print(st, step, pg.locator(f'#st-{step} .addbox').count(), 'boxes')
        pg.click('[data-act=home]') if pg.locator('[data-act=home]').count() else pg.go_back(); pg.wait_for_timeout(200)
    print('errors',errs)
