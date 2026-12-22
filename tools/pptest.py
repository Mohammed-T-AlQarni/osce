# Past-papers (data interpretation / skill lab) smoke test: list, item, reveal, practice, spot test. Dark + light.
import os as _os
_REPO=_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_SH=_os.path.join(_REPO,'.shots')+'/'; _os.makedirs(_SH,exist_ok=True)
_CHROME=_os.environ.get('CHROME','/usr/bin/google-chrome'); _LAUNCH=dict(args=['--no-sandbox'], **({'executable_path':_CHROME} if _os.path.exists(_CHROME) else {}))
from playwright.sync_api import sync_playwright
URL='file://'+_os.path.join(_REPO,'index.html')
fails=0
LEAK={'dx-cxr':['effusion','tb ','tubercul','pneumonia','consolidation'],'dx-cxr-thoracic':['emphysema','pneumothorax'],'dx-pft':['asthma','obstructive','restrictive'],'sk-uws':['underwater','chest drain','suction','pneumothorax','haemothorax'],'dx-arcus':['arcus'],'dx-ie':['endocarditis','osler','janeway','splinter'],'dx-signs-hands':['clubbing','erythema','rheumatoid'],'dx-pancreas':['pancrea'],'dx-jaundice-labs':['obstructive','jaundice','cancer'],'dx-axr':['obstruction','hernia'],'dx-rlq':['appendic'],'dx-haematuria':['cancer'],'dx-bladder-rupture':['rupture','fracture','road traffic'],'dx-torsion':['torsion'],'dx-retention':['retention','prostat','distended'],'dx-pd-tube':['peritoneal','dialysis','renal failure'],'dx-renal-signs':['leukonychia','lindsay','muehrcke','asterixis','oedema'],'dx-hip-dislocation':['dislocation','sciatic'],'dx-rickets':['rickets'],'dx-derm':['psoriasis','dermatitis'],'dx-ent-ear':['otitis','glue','effusion','aom','ome:'],'dx-ent-nose':['haematoma','turbinate'],'dx-ent-fb':['coin','swallowed','oesophag','bronch','foreign'],'dx-fundus':['papilloedema','retinopathy'],'dx-leukocoria':['leukocoria','retinoblastoma','white pupil'],'dx-tft':['graves','hyperthyroid'],'dx-pth':['parathyroid'],'dx-abi':['brachial','abi','abpi'],'sk-oxygen':['pulse oximeter'],'sk-ortho':['thomas','skin traction','collar','back-slab'],'sk-ent-instr':['speculum'],'sk-suture':['mattress'],'dx-stone':['stone','ureter']}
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
            # nothing on the practice page may name the diagnosis before the first answer
            txt=pg.evaluate("()=>document.body.innerText.toLowerCase()+' '+[...document.querySelectorAll('img')].map(i=>i.alt).join(' ').toLowerCase()")
            for w in LEAK.get(iid,[]):
                if w in txt: ok(False, f'{scheme}: practice {iid} gives away "{w}"')
            # walk: open every answer (each opens the next question), mark the first missed and the rest got
            for _ in range(20):
                nxt=pg.locator('.ppq button[data-act=ppans][aria-expanded=false]')
                if not nxt.count(): break
                nxt.first.click(); pg.wait_for_timeout(15)
            left=pg.locator('.pplock').count()
            if left: ok(False, f'{scheme}: {iid} still has {left} locked questions after every answer is open')
            for r in range(pg.locator('[data-act=pprev]').count()): pg.locator('[data-act=pprev]').first.click(); pg.wait_for_timeout(15)
            nans=pg.locator('.ppq .ans').count()
            pg.locator('[data-act=ppmark][data-v=n]').first.click(); pg.wait_for_timeout(30)
            if pg.locator('.ppq .ans').count()!=nans: ok(False, f'{scheme}: {iid} marking closed an answer')
            pg.click('[data-act=ppdone]'); pg.wait_for_timeout(60)
        ok(True, f'{scheme}: opened, practised and saved {len(items)} items')
        pg.screenshot(path=_SH+f'pp-item-{scheme}.png', full_page=True)
        pg.evaluate("()=>__OSCE_TEST.go('review',{})"); pg.wait_for_timeout(100)
        n0=pg.locator('[data-act=ppgot]').count(); ok(n0==len(items), f'{scheme}: missed past-paper questions reach Review ({n0})')
        pg.locator('[data-act=ppgot]').first.click(); pg.wait_for_timeout(50); ok(pg.locator('[data-act=ppgot]').count()==n0-1, f'{scheme}: "I have got this now" clears one'); pg.screenshot(path=_SH+f'pp-review-{scheme}.png')
        pg.evaluate("()=>__OSCE_TEST.go('progress',{})"); pg.wait_for_timeout(50); ok('Data interpretation'.lower() in pg.inner_text('main').lower(), f'{scheme}: progress shows past papers')
        pg.evaluate("()=>__OSCE_TEST.go('fixes',{})"); pg.wait_for_timeout(50); ok(pg.locator('.hint').count()>15, f'{scheme}: corrections page lists {pg.locator(".hint").count()}'); pg.screenshot(path=_SH+f'pp-fixes-{scheme}.png', full_page=True)
        pg.evaluate("()=>__OSCE_TEST.go('pplist',{rot:'resp',kind:'dx'})"); pg.wait_for_timeout(50); pg.click('[data-act=pprand]'); pg.wait_for_timeout(80); ok(pg.locator('#pptimer').count()==1, f'{scheme}: random practice opens straight in practice')
        pg.evaluate("()=>__OSCE_TEST.go('list',{rot:'cardio',kind:'hx'})"); pg.wait_for_timeout(50); ok(pg.locator('.came1').count()>=2, f'{scheme}: year labels in the station list'); pg.screenshot(path=_SH+f'came-list-{scheme}.png')
        pg.click('[data-act=openst][data-id=cv-hx-chestpain]'); pg.wait_for_timeout(80); pg.click('.came summary'); ok('217' in pg.inner_text('.came'), f'{scheme}: year label opens'); pg.screenshot(path=_SH+f'came-st-{scheme}.png')
        if pg.evaluate("OSCE.ppOrder.some(id=>(OSCE.ppd[id].img||[]).length||(OSCE.ppd[id].instr||[]).some(i=>i.img))"):
            pg.evaluate("()=>__OSCE_TEST.go('rot',{rot:'resp'})"); pg.wait_for_timeout(100); pg.click('[data-act=spot]'); pg.wait_for_timeout(100); pg.click('[data-act=spotshow]'); pg.click('[data-act=spotnext]')
            ok(pg.locator('.fig').count()>0, f'{scheme}: spot test shows a picture'); pg.screenshot(path=_SH+f'pp-spot-{scheme}.png')
        ok(not errs, f'{scheme}: no page errors {errs[:3]}')
print('FAILS', fails)
