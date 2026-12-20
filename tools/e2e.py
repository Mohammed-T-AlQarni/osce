import os as _os
_REPO=_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_SH=_os.path.join(_REPO,'.shots')+'/'; _os.makedirs(_SH,exist_ok=True)
_CHROME=_os.environ.get('CHROME','/usr/bin/google-chrome'); _LAUNCH=dict(args=['--no-sandbox'], **({'executable_path':_CHROME} if _os.path.exists(_CHROME) else {}))
import json, sys
from playwright.sync_api import sync_playwright
URL='file://'+_os.path.join(_REPO,'index.html'); SH=_SH
log=[]
def ok(c,msg):
    log.append(('PASS' if c else 'FAIL')+' '+msg); print(log[-1]); 
with sync_playwright() as p:
    b=p.chromium.launch(**_LAUNCH)
    ctx=b.new_context(viewport={'width':820,'height':1180},has_touch=True,is_mobile=True,device_scale_factor=1)
    pg=ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.route('**/fonts.g*/**', lambda r: r.abort())
    pg.goto(URL); pg.wait_for_timeout(400)
    c=lambda sel: (pg.click(sel), pg.wait_for_timeout(150))
    # profile A
    pg.fill('input[name=n]','Mohammed'); c('button[type=submit]')
    ok('Continue studying' in pg.inner_text('#app'),'home shows 3 actions')
    ok('Start with the chest pain history' in pg.inner_text('#app'),'new learner gets concrete recommendation')
    c('[data-act=openrot][data-id=cardio]'); ok(pg.is_visible('[data-act=openlist][data-k=hx]') and pg.is_visible('[data-act=openlist][data-k=ex]'),'rotation opens with History/Examination choices')
    pg.screenshot(path=SH+'01-rotation.png')
    c('[data-act=openlist][data-k=hx]'); c('[data-act=openst][data-id=cv-hx-chestpain]')
    # learn: open step, reveal arabic
    c('#st-site summary'); 
    c('#st-site [data-act=arq]'); ok(pg.locator('#st-site .arline[lang=ar]').count()>0,'Arabic question revealed (RTL)')
    ok(pg.eval_on_selector('#st-site .arline','e=>getComputedStyle(e).direction')=='rtl','Arabic renders right-to-left')
    pg.screenshot(path=SH+'02-learn-arabic.png')
    # sim
    c('[data-act=simpick][data-i="0"]'); ok('Strong choice' in pg.inner_text('#app'),'conversation sim gives feedback')
    c('[data-act=complete]'); pg.wait_for_timeout(400)
    ok(pg.evaluate("()=>{const d=JSON.parse(localStorage.getItem('iau-osce-study'));const p=d.profiles[d.current];return !!(p.lessons['cv-hx-chestpain']&&p.lessons['cv-hx-chestpain'].done)}"),'lesson completion saved')
    ok(pg.evaluate("()=>{const d=JSON.parse(localStorage.getItem('iau-osce-study'));const p=d.profiles[d.current];return p.attempts.length===0}"),'lesson does not count as mock performance')
    # rehearse
    c('[data-act=mode][data-m=rehearse]'); c('[data-act=hint]'); c('[data-act=reveal]'); c('[data-act=rate][data-v=g]'); ok('Card 2 of' in pg.inner_text('#app'),'rehearse cue→reveal→rate works')
    # mock partner blind
    c('[data-act=mode][data-m=mock]')
    body=pg.inner_text('#app'); ok('dissection' not in body.lower() and 'coronary' not in body.lower(),'mock list titles neutral (no diagnosis)')
    c('[data-act=startmock][data-id=m-cv-cp-1]'); c('[data-act=mkbegin]')
    ok('Pass the iPad to your partner' in pg.inner_text('#app'),'pass-the-iPad cover screen')
    c('[data-act=mkph][data-p=brief]'); ok('Acute coronary syndrome' in pg.inner_text('#app'),'partner brief shows private case')
    c('[data-act=mkph][data-p=cover2]'); c('[data-act=mkph][data-p=door]')
    t=pg.inner_text('#app'); ok('coronary' not in t.lower() and 'Task' in t,'candidate door view hides diagnosis/checklist')
    pg.screenshot(path=SH+'03-door.png')
    c('[data-act=mkgo]'); pg.wait_for_timeout(1200)
    ok(pg.is_visible('#timer'),'timer visible during station')
    pg.screenshot(path=SH+'04-partner-portrait.png')
    c('[data-act=mktab][data-v=score]')
    # score all done except 'pe' missed and 'drug' missed
    for el in pg.query_selector_all('[data-ck]'):
        cid=el.get_attribute('data-ck'); v='m' if cid in ('pe','drug') else 'd'
        el.query_selector(f'[data-act=sc][data-v={v}]').click()
    pg.wait_for_timeout(100); pg.screenshot(path=SH+'05-scoring.png')
    c('[data-act=mkfinish]'); t=pg.inner_text('#app')
    ok('Debrief' in t and 'safety omission' in t.lower(),'debrief shows score + safety omissions')
    ok('Screens PE risk' in t,'debrief lists missed item with why')
    pg.screenshot(path=SH+'06-debrief.png',full_page=True)
    # open review lesson from missed item
    pg.click('[data-act=gostepst][data-id=other]'); pg.wait_for_timeout(300)
    ok(pg.eval_on_selector('#st-other','e=>e.open'),'missed item opens its lesson step')
    # reload & resume
    pg.reload(); pg.wait_for_timeout(500)
    ok('Continue where I stopped' in pg.inner_text('#app'),'after reload, home offers Continue where I stopped')
    c('[data-act=continue]'); ok(pg.is_visible('#st-other') and pg.eval_on_selector('#st-other','e=>e.open'),'resume returns to the same station and step')
    # review missed
    c('[data-act=home]'); ok('2 items waiting' in pg.inner_text('#app'),'review missed count on home')
    ok('Rehearse the 2 items' in pg.inner_text('#app'),'recommendation after mock targets misses')
    # switch profile
    c('[data-act=profiles]'); pg.fill('input[name=n]','Nicholas'); c('button[type=submit]')
    t=pg.inner_text('#app'); ok('Nothing missed yet' in t and 'Start with the chest pain history' in t,'second profile is separate')
    st=pg.evaluate("()=>{const d=JSON.parse(localStorage.getItem('iau-osce-study'));return Object.values(d.profiles).map(p=>[p.name,p.attempts.length])}")
    ok(st==[['Mohammed',1],['Nicholas',0]] or sorted(st)==[['Mohammed',1],['Nicholas',0]],'attempts stored per profile '+str(st))
    # backup export/import
    c('[data-act=backup]'); pid=pg.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('iau-osce-study')).profiles).find(p=>p.name==='Mohammed').id")
    c(f'[data-act=exp][data-id="{pid}"]'); pg.wait_for_timeout(300)
    txt=pg.input_value('#exptext'); ok(json.loads(txt)['profiles'][0]['attempts'][0]['pct']>0,'export produces valid backup with attempts')
    # import on a fresh device
    ctx2=b.new_context(viewport={'width':1180,'height':820},has_touch=True); pg2=ctx2.new_page(); pg2.route('**/fonts.g*/**', lambda r: r.abort())
    pg2.on('pageerror',lambda e: errs.append('dev2 '+str(e)))
    pg2.goto(URL); pg2.wait_for_timeout(300); pg2.fill('input[name=n]','Nicholas'); pg2.click('button[type=submit]'); pg2.wait_for_timeout(150)
    pg2.click('[data-act=backup]'); pg2.fill('#imptext','{"app":"x"}'); pg2.click('[data-act=impcheck]'); ok('not accepted' in pg2.inner_text('#impres'),'invalid backup rejected')
    pg2.fill('#imptext',txt); pg2.click('[data-act=impcheck]'); pg2.wait_for_timeout(100); pg2.click('[data-act=impdo]'); pg2.wait_for_timeout(200)
    st2=pg2.evaluate("()=>{const d=JSON.parse(localStorage.getItem('iau-osce-study'));return Object.values(d.profiles).map(p=>[p.name,p.attempts.length])}")
    ok(sorted(st2)==[['Mohammed',1],['Nicholas',0]],'import adds profile without touching existing '+str(st2))
    pg2.fill('#imptext',txt); pg2.click('[data-act=impcheck]'); pg2.wait_for_timeout(100); pg2.click('[data-act=impdo]'); pg2.wait_for_timeout(200)
    st3=pg2.evaluate("()=>{const d=JSON.parse(localStorage.getItem('iau-osce-study'));return Object.values(d.profiles).map(p=>[p.name,p.attempts.length])}")
    ok(sorted(st3)==[['Mohammed',1],['Nicholas',0]],'re-import merges without duplicating attempts '+str(st3))
    # landscape partner two-pane
    pg2.evaluate("()=>{}"); 
    d=pg2.evaluate("()=>{const d=JSON.parse(localStorage.getItem('iau-osce-study'));return d}")
    pg2.click('[data-act=home]'); pg2.wait_for_timeout(100); pg2.click('[data-act=openrot][data-id=cardio]'); pg2.wait_for_timeout(100)
    pg2.click('[data-act=startmock][data-id=m-cv-ex-1]'); pg2.click('[data-act=mkbegin]'); pg2.click('[data-act=mkph][data-p=brief]'); pg2.click('[data-act=mkph][data-p=cover2]'); pg2.click('[data-act=mkph][data-p=door]'); pg2.click('[data-act=mkgo]'); pg2.wait_for_timeout(300)
    ok(pg2.is_visible('[data-pane=reply]') and pg2.is_visible('[data-pane=score]'),'landscape: replies and scoring side by side')
    pg2.screenshot(path=SH+'07-partner-landscape.png')
    # exam station learn view
    pg.click('[data-act=home]'); pg.wait_for_timeout(100); pg.click('[data-act=openrot][data-id=cardio]'); pg.click('[data-act=openlist][data-k=ex]'); pg.click('[data-act=openst][data-id=cv-ex-cvs]'); pg.wait_for_timeout(100)
    pg.click('#st-apex summary'); pg.wait_for_timeout(100); ok(pg.is_visible('#st-apex .do') and pg.is_visible('#st-apex .sayx'),'exam step separates DO and SAY')
    pg.screenshot(path=SH+'08-exam.png')
    # phone
    ctx3=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True); pg3=ctx3.new_page(); pg3.route('**/fonts.g*/**', lambda r: r.abort()); pg3.goto(URL); pg3.wait_for_timeout(200)
    pg3.fill('input[name=n]','Phone'); pg3.click('button[type=submit]'); pg3.wait_for_timeout(100); pg3.click('[data-act=rec]'); pg3.wait_for_timeout(200)
    ok(pg3.evaluate('document.documentElement.scrollWidth<=390'),'phone: no horizontal overflow')
    pg3.screenshot(path=SH+'09-phone.png')
    ok(not errs,'no page errors '+str(errs))
    b.close()
print('\n'.join(log).count('FAIL'),'failures')
