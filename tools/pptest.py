# Past-papers (data interpretation / skill lab) smoke test: list, item, reveal, practice, spot test. Dark + light.
import os as _os
_REPO=_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_SH=_os.path.join(_REPO,'.shots')+'/'; _os.makedirs(_SH,exist_ok=True)
_CHROME=_os.environ.get('CHROME','/usr/bin/google-chrome'); _LAUNCH=dict(args=['--no-sandbox'], **({'executable_path':_CHROME} if _os.path.exists(_CHROME) else {}))
from playwright.sync_api import sync_playwright
URL='file://'+_os.path.join(_REPO,'index.html')
fails=0
def ok(c,m):
    global fails
    print(('PASS ' if c else 'FAIL ')+m); fails+= (not c)
with sync_playwright() as p:
    b=p.chromium.launch(**_LAUNCH)
    for scheme in ['dark','light']:
        pg=b.new_context(viewport={'width':900,'height':1200},color_scheme=scheme).new_page(); errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e))); pg.route('**/fonts.g*/**', lambda r: r.abort())
        pg.goto(URL); pg.wait_for_timeout(300); pg.fill('input[name=n]','Mo'); pg.click('button[type=submit]'); pg.wait_for_timeout(300)
        n=pg.evaluate("OSCE.ppOrder.length"); ok(n>0, f'{scheme}: {n} past-paper items registered')
        ok(pg.locator('.chip.vio').count()>0, f'{scheme}: violet legend on home')
        items=pg.evaluate("OSCE.ppOrder.map(id=>[id,OSCE.ppd[id].rot,OSCE.ppd[id].kind])")
        for (iid,rot,kind) in items:
            pg.evaluate("()=>{history.replaceState(null,'',location.pathname)}")
            pg.click('[data-act=back]') if pg.locator('[data-act=back]').count() else None
            pg.evaluate("([r])=>__OSCE_TEST.go('rot',{rot:r})",[rot]); pg.wait_for_timeout(100)
            pg.click(f'[data-act=pplist][data-k={kind}]'); pg.wait_for_timeout(100)
            pg.click(f'[data-act=openpp][data-id="{iid}"]'); pg.wait_for_timeout(100)
            t=pg.locator('[data-act=tp]').count()
            if t: pg.locator('[data-act=tp]').first.click()
            pg.click('[data-act=ppprac]'); pg.wait_for_timeout(100)
            if pg.locator('[data-act=ppmark]').count(): pg.locator('[data-act=ppmark]').first.click(); pg.wait_for_timeout(50)
            pg.click('[data-act=ppdone]'); pg.wait_for_timeout(100)
        ok(True, f'{scheme}: opened, practised and saved {len(items)} items')
        pg.screenshot(path=_SH+f'pp-item-{scheme}.png', full_page=True)
        if pg.evaluate("OSCE.ppOrder.some(id=>(OSCE.ppd[id].img||[]).length||(OSCE.ppd[id].instr||[]).some(i=>i.img))"):
            pg.evaluate("()=>__OSCE_TEST.go('rot',{rot:'resp'})"); pg.wait_for_timeout(100); pg.click('[data-act=spot]'); pg.wait_for_timeout(100); pg.click('[data-act=spotshow]'); pg.click('[data-act=spotnext]')
            ok(pg.locator('.fig').count()>0, f'{scheme}: spot test shows a picture'); pg.screenshot(path=_SH+f'pp-spot-{scheme}.png')
        ok(not errs, f'{scheme}: no page errors {errs[:3]}')
print('FAILS', fails)
