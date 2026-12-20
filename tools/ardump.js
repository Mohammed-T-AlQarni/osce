// usage: node ardump.js <rot-prefix e.g. m-cv-> -> prints compact translatable content
global.window=global;const fs=require('fs');const dir=require('path').join(__dirname,'../src/data/');
for(const f of fs.readdirSync(dir).sort()){eval('{'+fs.readFileSync(dir+f,'utf8')+'}')}
const pre=process.argv[2], C=OSCE._arc;
for(const id of OSCE.mockOrder.filter(i=>i.startsWith(pre))){const m=OSCE.mocks[id],p=m.pt||{};
 const o={id,title:m.title,door:m.door,dx:m.dx,act:m.act,open:p.open,vol:p.vol,topics:p.topics,neg:p.neg,ice:p.ice,find:m.find,
  ck:Object.fromEntries(m.check.filter(c=>!c.mq).map(c=>[c.id,[C[c.t]?'=':c.t, C[c.why]?'=':c.why]]).filter(([k,v])=>!(v[0]=='='&&v[1]=='='))),
  model:m.model,teach:m.teach,qs:Object.fromEntries((m.qs||[]).map(x=>[x.kind,[x.q,x.a]])),viva:m.viva};
 for(const k in o) if(o[k]==null||(Array.isArray(o[k])&&!o[k].length)) delete o[k];
 console.log(JSON.stringify(o));}
