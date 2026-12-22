const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=require('path').join(__dirname,'../src/data');
const ctx={window:{},console};ctx.window=ctx;vm.createContext(ctx);
for(const f of fs.readdirSync(dir).sort()){ try{ vm.runInContext('{'+fs.readFileSync(path.join(dir,f),'utf8')+'\n}',ctx,{filename:f}); }catch(e){ console.log('ERR in',f,e.message); } }
const D=ctx.OSCE; let bad=0; const w=m=>{bad++;console.log('  !',m)};
const rots=new Set(D.rots.map(r=>r.id));
for(const id of D.order){const s=D.st[id]; if(!rots.has(s.rot))w(id+' bad rot'); const ids=new Set(); for(const st of s.steps||[]){ if(ids.has(st.id))w(id+' dup step '+st.id); ids.add(st.id);} 
  if(s.kind==='hx'){ if(!s.ddx)w(id+' no ddx'); if(!s.present)w(id+' no present'); (s.steps||[]).forEach(st=>(st.q||[]).forEach(q=>{ if(!q.ar)w(id+'/'+st.id+' missing ar: '+q.en.slice(0,40)); })); if(s.sim){ for(const [k,n] of Object.entries(s.sim.nodes)) n.ch.forEach(c=>{ if(c.go && !s.sim.nodes[c.go]) w(id+' sim bad go '+c.go); }); } }
  else { if(!s.present||!s.present.normal)w(id+' no normal present'); }
  if(!s.door||!s.intro)w(id+' no door/intro');}
for(const id of D.mockOrder){const m=D.mocks[id]; const s=D.st[m.st]; if(!s){w(id+' missing station '+m.st);continue;} const cid=new Set(); for(const c of m.check){ if(cid.has(c.id))w(id+' dup check '+c.id); cid.add(c.id); if(c.step && !(s.steps||[]).some(x=>x.id===c.step)) w(id+' check '+c.id+' bad step '+c.step);} if(!m.model)w(id+' no model'); if(!m.dx)w(id+' no dx'); if(/\b(MI|ACS|dissection|embolism|SVT|fibrillation|stenosis|regurgitation|failure)\b/i.test(m.title))w(id+' title may reveal dx: '+m.title);}
const built=D.inv.filter(x=>x.st&&D.st[x.st]).length, pend=D.inv.filter(x=>x.st&&!D.st[x.st]);
const byRot={}; for(const id of D.order){const s=D.st[id]; byRot[s.rot]=byRot[s.rot]||{hx:0,ex:0,m:0}; byRot[s.rot][s.kind]++;} for(const id of D.mockOrder){const s=D.st[D.mocks[id].st]; if(s) byRot[s.rot].m++;}
console.log('stations',D.order.length,'mocks',D.mockOrder.length,'inventory built',built,'pending',pend.length, 'issues',bad);
console.log(JSON.stringify(byRot));
if(process.argv[2]==='pending') console.log(pend.map(x=>x.st).join(' '));
// mandatory investigation + management questions on every mock
{ let miss=[]; for(const id of D.mockOrder){ const m=D.mocks[id]; const k=(m.qs||[]).map(x=>x.kind); if(!k.includes('ix')||!k.includes('mx')) miss.push(id); (m.qs||[]).forEach(x=>{ if(!x.ref) miss.push(id+' no ref '+x.kind); if(!x.q||!x.a) miss.push(id+' empty '+x.kind); }); }
  const extra=Object.keys(D._qs||{}).filter(id=>!D.mocks[id]); console.log('mandatory Qs: missing', miss.length, miss.slice(0,10).join(', '), '| unknown ids', extra.join(',')||'none'); }
// Past papers (dx/sk) items — HANDOFF §10
{ const fsx=require('fs'), root=require('path').join(__dirname,'..'); let n=0, iss=[];
  for(const id of D.ppOrder||[]){ const x=D.ppd[id]; n++;
    if(!rots.has(x.rot)) iss.push(id+' bad rot '+x.rot);
    if(!['dx','sk'].includes(x.kind)) iss.push(id+' bad kind');
    if(!(x.asked||[]).length && !(x.from||[]).length) iss.push(id+' no source (asked/from)');
    (x.qs||[]).forEach((q,i)=>{ if(!q.q||!q.a) iss.push(id+' q'+i+' missing q/a'); });
    const imgs=(x.img||[]).map(i=>i.src).concat((x.instr||[]).filter(i=>i.img).map(i=>i.img));
    imgs.forEach(src=>{ if(!/^https?:/.test(src) && !fsx.existsSync(require('path').join(root,src))) iss.push(id+' missing image '+src); });
    if(x.link && !D.st[x.link]) iss.push(id+' bad link '+x.link);
  }
  console.log('past-paper items', n, 'issues', iss.length, iss.slice(0,15).join(' | ')); }

// Labels and past years — HANDOFF §11
{ const iss=[]; let c=0, n=0, v=0;
  for(const [id,xs] of Object.entries(D.came||{})){ if(!D.st[id]) iss.push('came: no station '+id); xs.forEach(e=>{ c++; if(!/^2[12]\d$/.test(e.y)) iss.push(id+' bad year '+e.y); e.s.forEach(k=>{ if(!D.cameSrc[k]) iss.push(id+' bad source '+k); }); }); const ys=xs.map(e=>+e.y); if(ys.some((y,i)=>i&&y>=ys[i-1])) iss.push(id+' years not in order'); }
  for(const id of D.ppOrder){ const x=D.ppd[id], fsx=require('fs'), pth=require('path').join(__dirname,'..');
    (x.notes||[]).forEach(o=>{ n++; const m=/^(q|i|it|add|trap)(\d+)$/.exec(o.at)||[]; const arr={q:x.qs,i:x.img,it:x.instr,add:x.added,trap:x.traps}[m[1]]; if(!arr||!arr[+m[2]]) iss.push(id+' note at '+o.at); if(!['fix','src','gap'].includes(o.k)||!o.was||!o.now||!o.ref||(o.k==='src'&&!o.from)) iss.push(id+' note fields '+o.at); });
    (x.vids||[]).forEach(o=>{ v++; if(!/^[\w-]{11}$/.test(o.y)||!o.l||!o.ch||!['add','src'].includes(o.by)) iss.push(id+' video'); });
    (x.img||[]).forEach(o=>{ if(o.p&&!fsx.existsSync(require('path').join(pth,o.p))) iss.push(id+' missing '+o.p); });
    Object.keys((x.pr||{}).q||{}).concat(Object.keys((x.pr||{}).a||{})).forEach(k=>{ if(!x.qs[+k]) iss.push(id+' practice q'+k); });
    if(x.groups){ const g=x.groups.flatMap(g=>g.q); if(new Set(g).size!==g.length||g.some(k=>!x.qs[k])) iss.push(id+' groups q'); } }
  console.log('past-year labels', Object.keys(D.came).length, 'stations', c, 'entries | notes', n, '| videos', v, '| issues', iss.length, iss.slice(0,15).join(' | ')); }
