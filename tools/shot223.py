# Screenshots of new Reema 223 stations in dark mode: rotation list, a history lesson, an exam lesson, and an Arabic case brief.
# Usage: python3 tools/shot223.py <rot> <hx-station> <ex-station> <exam-step-ids,comma> <mock-id>
import os as _os, sys
_REPO=_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_SH=_os.path.join(_REPO,'.shots')+'/'; _os.makedirs(_SH,exist_ok=True)
_CHROME=_os.environ.get('CHROME','/usr/bin/google-chrome'); _LAUNCH=dict(args=['--no-sandbox'], **({'executable_path':_CHROME} if _os.path.exists(_CHROME) else {}))
from playwright.sync_api import sync_playwright
URL='file://'+_os.path.join(_REPO,'index.html')
rot,hx,ex,st,mk=(sys.argv[1:]+['renal','rn-hx-volume','rn-ex-avf','insp,palp','m-rn-avf-2'][len(sys.argv)-1:])[:5]
with sync_playwright() as p:
    b=p.chromium.launch(**_LAUNCH)
    pg=b.new_context(viewport={'width':820,'height':1180},color_scheme='dark').new_page()
    errs=[]; pg.on('pageerror',lambda e: errs.append(str(e))); pg.route('**/fonts.g*/**', lambda r: r.abort())
    pg.goto(URL); pg.wait_for_timeout(300); pg.fill('input[name=n]','Mo'); pg.click('button[type=submit]'); pg.wait_for_timeout(2600)
    shot=lambda n,full=True: pg.screenshot(path=_SH+'n-'+n+'.png',full_page=full)
    pg.click(f'[data-act=openrot][data-id={rot}]'); pg.wait_for_timeout(150); shot('rot')
    go=lambda s,k: (pg.evaluate("([s,r,k])=>__OSCE_TEST.go('station',{st:s,mode:'learn',lv:'walk',rot:r,kind:k})",[s,rot,k]), pg.wait_for_timeout(200))
    go(hx,'hx'); shot('hx')
    go(ex,'ex')
    for s in st.split(','): pg.click(f'#st-{s} summary')
    pg.wait_for_timeout(200); shot('ex')
    for s in st.split(','): pg.locator(f'#st-{s}').screenshot(path=_SH+f'n-step-{s}.png')
    sid=pg.evaluate("(m)=>OSCE.mocks[m].st",mk)
    pg.evaluate("([s,m])=>__OSCE_TEST.go('mock',{st:s,mk:{id:m,phase:'setup',mode:'partner',secs:480,cand:__OSCE_TEST.Store.data.current,scores:{},flags:{},rev:{},t0:null}})",[sid,mk]); pg.wait_for_timeout(150)
    pg.click('[data-act=mklang][data-v=ar]'); pg.wait_for_timeout(100); pg.click('[data-act=mkbegin]'); pg.wait_for_timeout(100); pg.click('[data-act=mkph][data-p=brief]'); pg.wait_for_timeout(150); shot('ar-brief')
    print('errors',errs,'| horizontal overflow px:',pg.evaluate("()=>document.documentElement.scrollWidth-innerWidth"))
