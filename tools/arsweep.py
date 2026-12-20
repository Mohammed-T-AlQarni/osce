import os as _os
_REPO=_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_SH=_os.path.join(_REPO,'.shots')+'/'; _os.makedirs(_SH,exist_ok=True)
_CHROME=_os.environ.get('CHROME','/usr/bin/google-chrome'); _LAUNCH=dict(args=['--no-sandbox'], **({'executable_path':_CHROME} if _os.path.exists(_CHROME) else {}))
from playwright.sync_api import sync_playwright
import re
URL='file://'+_os.path.join(_REPO,'index.html')
with sync_playwright() as p:
    b=p.chromium.launch(**_LAUNCH)
    ctx=b.new_context(viewport={'width':820,'height':1180},has_touch=True,is_mobile=True); pg=ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e))); pg.route('**/fonts.g*/**', lambda r: r.abort())
    pg.goto(URL); pg.wait_for_timeout(300); pg.fill('input[name=n]','T'); pg.click('button[type=submit]'); pg.wait_for_timeout(200)
    pg.evaluate("()=>{__OSCE_TEST.Store.data.prefs.mklang='ar'}")
    ids=pg.evaluate("()=>__OSCE_TEST.D.mockOrder")
    bad=[]; latin=0
    for i in ids:
        for ph in ['setup','brief','door','run','solo','self']:
            pg.evaluate(f"()=>{{const D=__OSCE_TEST.D;const m=D.mocks['{i}'];__OSCE_TEST.go('mock',{{st:m.st,mk:{{id:'{i}',phase:'{ph}',mode:'partner',secs:480,cand:__OSCE_TEST.Store.data.current,scores:{{}},flags:{{}},rev:{{}},t0:{'Date.now()' if ph in ('run','solo','self') else 'null'}}}}})}}")
            t=pg.inner_text('main'); d=pg.get_attribute('main','dir')
            if d!='rtl' or 'لم تُترجم' in t: bad.append((i,ph))
            # count long Latin-only sentences (signs of untranslated text)
            for line in t.split('\n'):
                if len(line)>60 and not re.search('[؀-ۿ]',line): latin+=1; 
    print('mocks',len(ids),'bad',bad[:5],len(bad),'long latin-only lines',latin,'errors',errs[:3])
