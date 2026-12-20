import os as _os
_REPO=_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_SH=_os.path.join(_REPO,'.shots')+'/'; _os.makedirs(_SH,exist_ok=True)
_CHROME=_os.environ.get('CHROME','/usr/bin/google-chrome'); _LAUNCH=dict(args=['--no-sandbox'], **({'executable_path':_CHROME} if _os.path.exists(_CHROME) else {}))
import asyncio, json
from playwright.async_api import async_playwright
URL='file://'+_os.path.join(_REPO,'index.html')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**_LAUNCH)
    pg=await b.new_page(viewport={'width':820,'height':1180})
    errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort()); await pg.route('**/fonts.gstatic.com/**',lambda r:r.abort())
    await pg.goto(URL); await pg.evaluate("localStorage.clear()"); await pg.reload()
    await pg.fill('input', 'Tester'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(300)
    res=await pg.evaluate("""() => {
      const T=window.__OSCE_TEST, D=T.D, out={bad:[], n:0, m:0};
      const modes=['learn','rehearse','mock'];
      for(const id of D.order){ const s=D.st[id];
        for(const mode of modes){ for(const lv of (mode==='learn'?['full','rapid']:['full'])){
          try{ T.go('station',{st:id,mode,lv,rot:s.rot,kind:s.kind}); const h=document.querySelector('main').innerText.length; if(h<200) out.bad.push(id+':'+mode+':'+lv+' short '+h);}catch(e){out.bad.push(id+':'+mode+':'+lv+' '+e.message)} out.n++; } } }
      const cur=T.Store.data.current;
      for(const mid of D.mockOrder){ const m=D.mocks[mid], s=D.st[m.st];
        for(const ph of ['setup','cover1','brief','cover2','door','run','solo','self']){
          try{ T.go('mock',{st:s.id,mk:{id:mid,phase:ph,mode:ph==='solo'?'solo':'partner',secs:480,cand:cur,scores:{},flags:{},rev:{},t0:null}});
            const t=document.body.innerText; if(t.length<80) out.bad.push(mid+':'+ph+' short');
            if(['door','cover1','cover2'].includes(ph) && m.dx && t.includes(m.dx)) out.bad.push(mid+':'+ph+' leaks dx');
          }catch(e){out.bad.push(mid+':'+ph+' '+e.message)} out.m++; }
        // titles in nav must not leak dx words
        if(m.title.toLowerCase().includes((m.dx||'').toLowerCase().split(' ')[0]) && (m.dx||'').length>3) out.bad.push(mid+' title may leak: '+m.title);
      }
      T.go('home'); return out; }""")
    print('station views', res['n'], 'mock phases', res['m']); print('problems', len(res['bad'])); [print(' ',x) for x in res['bad'] if ' short' not in x]
    # one full scored mock per rotation to debrief
    print('page errors', errs[:10]); await b.close()
asyncio.run(main())
