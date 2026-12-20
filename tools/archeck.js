global.window=global;const fs=require('fs');const d=require('path').join(__dirname,'../src/data/');for(const f of fs.readdirSync(d).sort()){eval('{'+fs.readFileSync(d+f,'utf8')+'}')}
let bad=0;for(const [id,a] of Object.entries(OSCE._ar)){const m=OSCE.mocks[id];if(!m){console.log('NO MOCK',id);bad++;continue}const p=m.pt||{},ap=a.pt||{};
const chk=(n,e,x)=>{if(x&&(!e||e.length!==x.length)){console.log(id,n,e&&e.length,x.length);bad++}};chk('topics',p.topics,ap.topics);chk('vol',p.vol,ap.vol);chk('find',m.find,a.find);chk('viva',m.viva,a.viva);
for(const k in a.ck||{}) if(!m.check.find(c=>c.id===k)){console.log(id,'bad ck',k);bad++}
const C=OSCE._arc; for(const c of m.check){ if(c.mq) continue; const own=(a.ck||{})[c.id]||[]; if(!(own[0]||C[c.t])) {console.log(id,'untranslated ck t',c.id);bad++} if(c.why&&!(own[1]||C[c.why])){console.log(id,'untranslated why',c.id);bad++} }
for(const k of ['title','dx','model']) if(!a[k]){console.log(id,'missing',k);bad++}
if((m.qs||[]).some(x=>!(a.qs||{})[x.kind])){console.log(id,'missing qs');bad++}}
const n=Object.keys(OSCE._ar).length;console.log('translated',n,'/',OSCE.mockOrder.length,'issues',bad);
console.log('remaining:',OSCE.mockOrder.filter(i=>!OSCE._ar[i]).join(' '));
