import os as _os
_REPO=_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_SH=_os.path.join(_REPO,'.shots')+'/'; _os.makedirs(_SH,exist_ok=True)
_CHROME=_os.environ.get('CHROME','/usr/bin/google-chrome'); _LAUNCH=dict(args=['--no-sandbox'], **({'executable_path':_CHROME} if _os.path.exists(_CHROME) else {}))
from playwright.sync_api import sync_playwright
URL='file://'+_os.path.join(_REPO,'index.html'); SH=_SH
with sync_playwright() as p:
    b=p.chromium.launch(**_LAUNCH)
    ctx=b.new_context(viewport={'width':820,'height':1180},has_touch=True,is_mobile=True); pg=ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e))); pg.route('**/fonts.g*/**', lambda r: r.abort()); pg.route('**/youtube*/**', lambda r: r.fulfill(body='<html>yt</html>'))
    pg.goto(URL); pg.wait_for_timeout(300); pg.fill('input[name=n]','T'); pg.click('button[type=submit]'); pg.wait_for_timeout(200)
    pg.click('[data-act=openrot][data-id=renal]'); pg.click('[data-act=openlist][data-k=ex]'); pg.click('[data-act=openst][data-id=rn-ex-renal]'); pg.wait_for_timeout(200)
    pg.click('#st-face summary'); pg.wait_for_timeout(150)
    a=pg.locator('#st-face a.vid').first
    print('href', a.get_attribute('href'), 'target', a.get_attribute('target'))
    with ctx.expect_page() as np: a.click()
    print('new tab url', np.value.url)
    pg.locator('#st-face [data-act=vplay]').first.click(); pg.wait_for_timeout(300)
    print('iframe src', pg.locator('#st-face iframe').first.get_attribute('src'))
    print('Open link still visible', pg.locator('#st-face a.vid').first.is_visible())
    # arabic brief screenshot
    pg.evaluate("()=>{__OSCE_TEST.Store.data.prefs.mklang='ar';const m=__OSCE_TEST.D.mocks['m-rn-hae-2'];__OSCE_TEST.go('mock',{st:m.st,mk:{id:m.id,phase:'brief',mode:'partner',secs:480,cand:__OSCE_TEST.Store.data.current,scores:{},flags:{},rev:{},t0:null}})}")
    pg.wait_for_timeout(200); pg.screenshot(path=SH+'ar-brief2.png')
    print('errors',errs)
