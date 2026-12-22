/* OSCE Study — IAU 4th year. Static app engine. No network calls, no AI. */
{
const D = window.OSCE;
const APP_VER = D.version;
const KEY = 'iau-osce-study';
const SCHEMA = 1;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const now = () => Date.now();
const fdate = ts => new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
const ftime = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const I = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  chev: '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
  play: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>'
};

/* ---------------- storage ---------------- */
const Store = {
  ok: false, data: null, msg: '',
  fresh() { return { app: 'iau-osce', schema: SCHEMA, appVer: APP_VER, profiles: {}, current: null, prefs: { ar: false } }; },
  load() {
    let raw = null;
    try { localStorage.setItem(KEY + '-t', '1'); localStorage.removeItem(KEY + '-t'); this.ok = true; raw = localStorage.getItem(KEY); }
    catch (e) { this.ok = false; }
    let d = null;
    if (raw) { try { d = JSON.parse(raw); } catch (e) { d = null; } }
    if (raw && !d) { // corrupted: try previous copy
      try { const prev = localStorage.getItem(KEY + '-prev'); d = prev ? JSON.parse(prev) : null; this.msg = 'Recovered progress from the previous save.'; } catch (e) { d = null; }
      try { localStorage.setItem(KEY + '-corrupt-' + now(), raw); } catch (e) {}
    }
    if (!d || d.app !== 'iau-osce') d = this.fresh();
    d = migrate(d);
    if (this.ok && d.appVer !== APP_VER && raw) { // protect progress across app updates
      try { localStorage.setItem(KEY + '-before-' + APP_VER, raw); } catch (e) {}
      d.appVer = APP_VER;
    }
    this.data = d;
    if (this.ok) this.save(true);
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
  },
  save(silent) {
    if (!this.ok) return;
    try {
      const cur = localStorage.getItem(KEY);
      if (cur) localStorage.setItem(KEY + '-prev', cur);
      localStorage.setItem(KEY, JSON.stringify(this.data));
    } catch (e) { if (!silent) toast('Could not save progress on this device. Make a backup.'); }
  }
};
function migrate(d) {
  d.schema = d.schema || 1;
  d.profiles = d.profiles || {};
  d.prefs = Object.assign({ ar: false }, d.prefs || {});
  for (const p of Object.values(d.profiles)) normProfile(p);
  if (d.current && !d.profiles[d.current]) d.current = null;
  return d;
}
function normProfile(p) {
  p.lessons = p.lessons || {}; p.reh = p.reh || {}; p.attempts = p.attempts || []; p.missed = p.missed || {}; p.last = p.last || null; p.pp = p.pp || {}; p.created = p.created || now();
  return p;
}
const P = () => Store.data.profiles[Store.data.current];
let saveT = null;
const save = () => { clearTimeout(saveT); saveT = setTimeout(() => Store.save(), 250); };

/* ---------------- content helpers ---------------- */
const ST = id => D.st[id];
const ROT = id => D.rots.find(r => r.id === id);
const NEWC = (o) => o && o.n223 ? `<span class="chip cyan">${typeof LANG !== 'undefined' && LANG === 'ar' ? 'جديد · ملخص ريما 223' : 'NEW · Reema 223'}</span>` : '';
const NC = (o) => o && o.n223 ? ' n223' : '';
const figHtml = (imgs) => (imgs || []).map(f => `<figure class="fig"><img src="${esc(f.src)}" alt="${esc(f.alt || '')}" loading="lazy" referrerpolicy="no-referrer"${f.alt2 ? ` data-alt2="${esc(f.alt2)}"` : ''} onerror="if(this.dataset.alt2&&!this.dataset.tried){this.dataset.tried=1;this.src=this.dataset.alt2}else{this.closest('figure').style.display='none'}"><figcaption class="small muted">${f.alt ? esc(f.alt) + ' · ' : ''}${/wikimedia/.test(f.src) ? 'Image: ' : ''}${f.link ? `<a href="${esc(f.link)}" target="_blank" rel="noopener">${esc(f.credit || 'Wikimedia Commons')}</a>` : esc(f.credit || '')}${f.license ? ' · ' + esc(f.license) : ''}${/wikimedia/.test(f.src) ? ' · Wikimedia Commons' : ''}</figcaption></figure>`).join('');
/* Year labels: in which batches this History / Examination station came up (src/data/m1-past-years.js) */
const cameYears = id => (D.came[id] || []).map(e => e.y);
const cameChip = id => cameYears(id).length ? `<span class="chip yr came1">Came up in ${cameYears(id).join(', ')}</span>` : '';
const cameHtml = id => cameYears(id).length ? `<details class="came"><summary><span class="chip yr came1">Came up in ${cameYears(id).join(', ')}</span><span class="camebtn"><span class="c-show">See what was asked</span><span class="c-hide">Hide</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></span></summary><div>${D.came[id].map(e => `<div class="cl"><b>${esc(e.y)}</b><div>${esc(e.w)}<div class="small muted">${e.s.map(k => esc(D.cameSrc[k])).join(' · ')}</div></div></div>`).join('')}<p class="small muted">4th-year stations only, from the previous-year files we have.</p></div></details>` : '';
const stationsOf = (rot, kind) => D.order.map(ST).filter(s => s.rot === rot && (!kind || s.kind === kind));
const mocksOf = st => D.mockOrder.map(id => D.mocks[id]).filter(m => m.st === st);
const mocksOfRot = rot => D.mockOrder.map(id => D.mocks[id]).filter(m => ST(m.st) && ST(m.st).rot === rot);
const steps = s => s.steps || [];
const stepOf = (s, id) => steps(s).find(x => x.id === id);
const kindName = k => k === 'hx' ? 'History Taking' : 'Examination';
const caseTitle = m => m.title; // neutral by construction
const lessonDone = (p, id) => !!(p.lessons[id] && p.lessons[id].done);
const attemptsFor = (p, st) => p.attempts.filter(a => a.st === st);
const openMissed = p => Object.values(p.missed).filter(m => !m.cleared && D.mocks[m.mock] && ST(m.st));

/* ---------------- state & navigation ---------------- */
let S = { view: 'home' };
const stack = [];
function go(view, params = {}, push = true) {
  stopTimer();
  if (push && S.view) stack.push({ ...S });
  S = { view, ...params };
  remember();
  render(); window.scrollTo(0, params.y || 0);
}
function back(force) {
  if (S.view === 'mock' && S.mk && !['setup', 'debrief'].includes(S.mk.phase) && force !== true) {
    modal('Leave this mock station?', '<p>The attempt will not be recorded.</p>', [['Stay', null], ['Leave', () => back(true)]]); return;
  }
  stopTimer();
  const prev = stack.pop();
  S = prev || { view: 'home' };
  if (S.view === 'mock') S = { view: 'station', st: S.st, mode: 'mock', rot: ST(S.st).rot, kind: ST(S.st).kind };
  remember(); render();
}
function remember() {
  const p = P(); if (!p) return;
  if (['station', 'rot', 'list'].includes(S.view)) {
    p.last = { view: S.view, rot: S.rot, kind: S.kind, st: S.st, mode: S.mode || 'learn', step: S.step || null, ts: now() };
    save();
  }
}

/* ---------------- UI primitives ---------------- */
function toast(t) { const el = document.createElement('div'); el.className = 'toast fade'; el.textContent = t; document.body.appendChild(el); setTimeout(() => el.remove(), 2600); }
function modal(title, html, buttons) {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card fade" role="dialog" aria-modal="true"><h3 style="margin-top:4px">${esc(title)}</h3>${html}<div class="row" style="justify-content:flex-end;margin-top:14px">${buttons.map((b, i) => `<button class="btn ${i === buttons.length - 1 ? 'pri' : ''}" data-mi="${i}">${esc(b[0])}</button>`).join('')}</div></div>`;
  document.body.appendChild(m);
  m.addEventListener('click', e => { const b = e.target.closest('[data-mi]'); if (b) { const f = buttons[+b.dataset.mi][1]; const ok = f ? f(m) : true; if (ok !== false) m.remove(); } else if (e.target === m) m.remove(); });
  const inp = m.querySelector('input'); if (inp) setTimeout(() => inp.focus(), 50);
  return m;
}
function bar(title, crumb, extra = '') {
  const p = P();
  return `<header class="bar">${stack.length ? `<button class="iconbtn" data-act="back" aria-label="Back">${I.back}<span class="small">Back</span></button>` : ''}
  <h1>${crumb ? `<span class="crumb">${esc(crumb)}</span>` : ''}${esc(title)}</h1>${extra}
  ${S.view !== 'home' && p ? `<button class="iconbtn" data-act="home" aria-label="Home">${I.home}</button>` : ''}
  ${p ? `<button class="iconbtn" data-act="profiles" aria-label="Switch profile">${I.user}<span class="small">${esc(p.name.split(' ')[0])}</span></button>` : ''}</header>`;
}
const chipFor = (p, s) => {
  const out = [];
  if (lessonDone(p, s.id)) out.push('<span class="chip ok">Lesson completed</span>');
  else if (p.lessons[s.id] && Object.keys(p.lessons[s.id].seen || {}).length) out.push('<span class="chip">Lesson started</span>');
  if (p.reh[s.id]) out.push(`<span class="chip blue">Rehearsed ${p.reh[s.id].got}/${p.reh[s.id].total}</span>`);
  const at = attemptsFor(p, s.id);
  if (at.length) { const l = at[at.length - 1]; out.push(`<span class="chip ${l.pct >= 75 && !l.safety.length ? 'ok' : 'warn'}">Performed in mock · ${l.pct}%</span>`); }
  if (s.tag === 'supplement') out.push('<span class="chip pink">Supplementary</span>');
  return out.join('');
};

/* ---------------- recommendations ---------------- */
function recommend(p) {
  const at = p.attempts, last = at[at.length - 1];
  const anyLesson = Object.values(p.lessons).some(l => l.done);
  if (!at.length && !anyLesson) return { t: 'Start with the chest pain history', d: 'Cardiology / Cardiac Surgery. It teaches the conversation structure that every other history station reuses, and chest pain carries the most time-critical red flags.', act: 'openst', st: 'cv-hx-chestpain', mode: 'learn' };
  if (last) {
    const miss = openMissed(p).filter(m => m.att === last.id);
    if (miss.length) return { t: `Rehearse the ${miss.length} item${miss.length > 1 ? 's' : ''} you missed in your last mock`, d: `${caseTitle(D.mocks[last.mock])} · ${miss.slice(0, 3).map(m => m.t).join('; ')}${miss.length > 3 ? '…' : ''}`, act: 'rehmissed', st: last.st, att: last.id };
    const m = D.mocks[last.mock];
    const others = mocksOf(last.st).filter(x => x.id !== last.mock && !at.some(a => a.mock === x.id));
    if (others.length) return { t: 'Try a contrast case of the same station', d: `${caseTitle(others[0])} — similar opening, different reasoning.`, act: 'startmock', mock: others[0].id };
    const rotM = mocksOfRot(ST(m.st).rot).filter(x => !at.some(a => a.mock === x.id));
    if (rotM.length) return { t: 'Next mock in this rotation', d: caseTitle(rotM[0]), act: 'startmock', mock: rotM[0].id };
  }
  const notMocked = D.order.map(ST).find(s => lessonDone(p, s.id) && !attemptsFor(p, s.id).length && mocksOf(s.id).length);
  if (notMocked) return { t: `Perform “${notMocked.title}” in a mock`, d: 'You completed the lesson but have not demonstrated it yet. Lessons do not count as performed skills.', act: 'openst', st: notMocked.id, mode: 'mock' };
  const rot = p.last && p.last.rot || 'cardio';
  const next = stationsOf(rot).find(s => !lessonDone(p, s.id)) || D.order.map(ST).find(s => !lessonDone(p, s.id));
  if (next) return { t: `Learn: ${next.title}`, d: `${ROT(next.rot).name} · ${kindName(next.kind)}`, act: 'openst', st: next.id, mode: 'learn' };
  return { t: 'Review missed items', d: 'Everything is covered — keep your weak spots warm.', act: 'review' };
}

/* ---------------- views ---------------- */
function vProfiles() {
  const ps = Object.values(Store.data.profiles).sort((a, b) => a.created - b.created);
  return bar('Who is studying?') + `<main class="fade">
  <h2>Choose your profile</h2><p class="muted">Each student keeps a separate record on this device, even when you share one iPad.</p>
  <div class="list">${ps.map(p => `<button class="item" data-act="pickprofile" data-id="${p.id}"><span class="grow"><span class="t">${esc(p.name)}</span><span class="d" style="display:block">${Object.values(p.lessons).filter(l => l.done).length} lessons completed · ${p.attempts.length} mock attempts${p.id === Store.data.current ? ' · current' : ''}</span></span>${I.chev}</button>`).join('') || '<p class="muted">No profiles yet.</p>'}</div>
  <div class="card"><h3 style="margin-top:0">New profile</h3><form data-form="newprofile" class="row"><input type="text" name="n" maxlength="40" placeholder="Your name" autocomplete="off" required style="flex:1;min-width:200px"><button class="btn pri" type="submit">Create</button></form></div>
  <p class="small muted">${storageLine()}</p>
  ${ps.length ? '<button class="btn ghost" data-act="backup">Backup, restore & manage profiles</button>' : ''}</main>`;
}
const storageLine = () => Store.ok ? 'Progress is saved in this browser on this device only (local storage for this page) — it does not sync between iPads, so use Backup to move a profile.' : 'This view cannot save to device storage, so progress will be lost when you close it. Use Backup → Copy before leaving.';

function vHome() {
  const p = P(), r = recommend(p), miss = openMissed(p).concat(ppMiss(p));
  const last = p.last && p.last.st && ST(p.last.st);
  return bar('OSCE V2', '4th year · ' + p.name) + `<main class="fade">${whatsNew()}
  ${Store.msg ? `<div class="callout amb">${esc(Store.msg)}</div>` : ''}
  <h2>Hi ${esc(p.name.split(' ')[0])} — what now?</h2>
  <div class="grid3">
    <button class="big g" data-act="continue"><b>Continue studying</b><span>${last ? `Continue where I stopped: ${esc(last.title)} · ${esc({ learn: 'Learn', rehearse: 'Rehearse', mock: 'Mock' }[p.last.mode] || 'Learn')}` : esc(r.t)}</span></button>
    <button class="big" data-act="partner"><b>Practice with a partner</b><span>Blind mock station on one iPad: pass, play the patient, score, debrief.</span></button>
    <button class="big" data-act="review"><b>Review missed items</b><span>${miss.length ? `${miss.length} item${miss.length > 1 ? 's' : ''} waiting from your mocks and past papers` : 'Nothing missed yet — do a mock first'}</span></button>
  </div>
  <div class="card tint"><div class="small muted" style="font-weight:800">Recommended next</div><div style="font-size:20px;font-weight:800;margin:2px 0">${esc(r.t)}</div><div class="muted">${esc(r.d)}</div>
  <button class="btn pri" style="margin-top:10px" data-act="rec">Go</button></div>
  <h3>Rotations</h3><p class="small" style="margin-top:-4px"><span class="chip cyan">NEW · Reema 223</span> Cyan = new from Reema’s 223 checklists (Dec 2026)</p><p class="small" style="margin-top:-6px"><span class="chip vio">NEW · Past papers</span> Violet = data interpretation and skill labs from past papers, batches 214–223 (Dec 2026)</p>
  <div class="grid2">${D.rots.filter(rt => stationsOf(rt.id).length || ppOf(rt.id).length).map(rt => { const all = stationsOf(rt.id); const done = all.filter(s => lessonDone(p, s.id)).length; const perf = all.filter(s => attemptsFor(p, s.id).length).length; return `<button class="item" data-act="openrot" data-id="${rt.id}"><span class="grow"><span class="t">${esc(rt.name)}</span><span class="d" style="display:block">${stationsOf(rt.id, 'hx').length} history · ${stationsOf(rt.id, 'ex').length} examination · ${mocksOfRot(rt.id).length} cases</span><span class="badges">${rt.n223 ? NEWC(rt) : (all.some(s => s.n223) ? `<span class="chip cyan">${all.filter(s => s.n223).length} new · 223</span>` : '')}${ppOf(rt.id).length ? `<span class="chip vio">${ppOf(rt.id).length} new · past papers</span>` : ''}<span class="chip">${done}/${all.length} lessons</span><span class="chip">${perf} performed</span></span></span>${I.chev}</button>`; }).join('')}</div>
  <h3>Find a station</h3><input type="search" id="q" placeholder="Search e.g. knee, syncope, hematuria" data-input="search" autocomplete="off"><div id="qres" class="list" style="margin-top:8px"></div>
  <div class="row" style="margin-top:22px"><button class="btn" data-act="curr">Curriculum & sources</button><button class="btn" data-act="progress">My progress</button><button class="btn" data-act="backup">Backup & profiles</button></div>
  <p class="small muted" style="margin-top:14px">${storageLine()}</p><p class="small muted">Version ${esc(BUILD ? BUILD.replace('T', ' ').slice(0, 16) + ' UTC' : 'local')}</p></main>`;
}

function vRot() {
  const rt = ROT(S.rot), p = P();
  const hx = stationsOf(rt.id, 'hx'), ex = stationsOf(rt.id, 'ex');
  return bar(rt.name, 'Rotation') + `<main class="fade"><h2>${esc(rt.name)} ${NEWC(rt)}</h2><p class="muted">${esc(rt.blurb || '')}</p>
  <div class="grid2">
   <button class="big g choice" data-act="openlist" data-k="hx" ${hx.length ? '' : 'disabled'}><b>History Taking</b><span>${hx.length ? hx.length + ' complaint-specific lessons' : 'No history stations in your sources for this rotation'}</span></button>
   <button class="big g choice" data-act="openlist" data-k="ex" ${ex.length ? '' : 'disabled'}><b>Examination</b><span>${ex.length} examinations & related skills</span></button>
   ${ppOf(rt.id, 'dx').length ? `<button class="big g choice vioc" data-act="pplist" data-k="dx"><b>Data interpretation</b><span>${ppOf(rt.id, 'dx').length} from past papers · pictures, X-rays, labs</span><span class="chip vio">NEW · Past papers</span></button>` : ''}
   ${ppOf(rt.id, 'sk').length ? `<button class="big g choice vioc" data-act="pplist" data-k="sk"><b>Skill lab</b><span>${ppOf(rt.id, 'sk').length} from past papers · procedures, instruments</span><span class="chip vio">NEW · Past papers</span></button>` : ''}
  </div>${ppOf(rt.id).some(x => (x.img || []).length || (x.instr || []).some(i => i.img)) ? `<p><button class="btn viob wide" data-act="spot" data-rot="${rt.id}"><b>Picture spot test for this rotation</b><span class="small">Each picture with all its exam questions</span></button></p>` : ''}
  <h3>Mock cases in this rotation</h3><div class="list">${mocksOfRot(rt.id).map(m => mockItem(m, p)).join('') || '<p class="muted">None yet.</p>'}</div></main>`;
}
function mockItem(m, p) {
  const at = p.attempts.filter(a => a.mock === m.id); const l = at[at.length - 1];
  return `<button class="item" data-act="startmock" data-id="${m.id}"><span class="grow"><span class="t">${esc(caseTitle(m))}</span><span class="d" style="display:block">${esc(kindName(ST(m.st).kind))} · ${ST(m.st).time || 8} min${l ? ` · last ${l.pct}% on ${fdate(l.ts)}` : ''}</span></span>${NEWC(m)}<span class="chip">${m.level === 2 ? 'Harder' : 'Core'}</span></button>`;
}
function vList() {
  const rt = ROT(S.rot), p = P(), list = stationsOf(rt.id, S.kind);
  return bar(kindName(S.kind), rt.name) + `<main class="fade"><h2>${esc(kindName(S.kind))}</h2>
  ${rt.focus && S.kind === 'hx' ? `<div class="callout blu">${fmt(rt.focus)}</div>` : ''}
  <div class="list">${list.map(s => `<button class="item" data-act="openst" data-id="${s.id}"><span class="grow"><span class="t">${esc(s.title)}</span><span class="d" style="display:block">${esc(s.sub || '')}</span><span class="badges">${cameChip(s.id)}${NEWC(s)}${chipFor(p, s)}</span></span>${I.chev}</button>`).join('')}</div></main>`;
}

/* ----- station ----- */
function vStation() {
  const s = ST(S.st), rt = ROT(s.rot), p = P();
  S.mode = S.mode || 'learn'; S.lv = S.lv || 'full';
  const ar = Store.data.prefs.ar;
  const sb = `<div class="sbar"><div class="seg" role="group" aria-label="Mode">${[['learn', 'Learn'], ['rehearse', 'Rehearse'], ['mock', 'Mock OSCE']].map(([k, l]) => `<button aria-pressed="${S.mode === k}" data-act="mode" data-m="${k}">${l}</button>`).join('')}</div>
   ${S.mode === 'learn' ? `<div class="seg" role="group" aria-label="View">${[['full', 'Walkthrough'], ['rapid', 'Rapid checklist']].map(([k, l]) => `<button aria-pressed="${S.lv === k}" data-act="lv" data-v="${k}">${l}</button>`).join('')}</div>` : ''}
   ${s.kind === 'hx' && S.mode !== 'mock' ? `<button class="iconbtn" data-act="ar" aria-pressed="${ar}" style="${ar ? 'background:var(--pink2)' : ''}"><span lang="ar">عربي</span></button>` : ''}</div>`;
  let body = '';
  if (S.mode === 'learn') body = S.lv === 'rapid' ? rapid(s) : (s.kind === 'hx' ? learnHx(s, p) : learnEx(s, p));
  else if (S.mode === 'rehearse') body = rehearse(s, p);
  else body = mockList(s, p);
  return bar(s.title, `${rt.name} › ${kindName(s.kind)}`) + sb + `<main class="fade">${body}</main>`;
}
function srcLine(s) {
  return `<p class="small muted">Source: ${s.src.map(esc).join(' · ')}${s.tag === 'supplement' ? ' · <b>Supplementary teaching</b> (not in your supplied sources)' : ''}</p>`;
}
function head(s) {
  return `<h2>${esc(s.title)} ${NEWC(s)}</h2>${cameHtml(s.id)}${srcLine(s)}
  <div class="card tint"><div class="small" style="font-weight:800">Typical door instruction</div><div class="door" style="font-size:18px">${fmt(s.door)}</div><div class="small muted" style="margin-top:6px">${s.time || 8} minutes · ${esc(s.kind === 'hx' ? 'history station' : 'examination station')}</div></div>
  <p>${fmt(s.intro)}</p>
  ${s.focus ? `<div class="callout blu"><b>How this station's focus differs</b>${fmt(s.focus)}</div>` : ''}
  ${s.terms && s.terms.length ? `<details class="x"><summary>Unfamiliar terms (${s.terms.length})</summary><div><dl>${s.terms.map(([t, d]) => `<dt><b>${esc(t)}</b></dt><dd style="margin:0 0 8px">${fmt(d)}</dd>`).join('')}</dl></div></details>` : ''}`;
}
function qHtml(q, si, qi) {
  const ar = Store.data.prefs.ar, key = `${si}.${qi}`;
  const show = ar || (S.arOpen && S.arOpen[key]);
  return `<div class="q${NC(q)}"><div><span class="say">${fmt(q.en)}</span>${q.p === 1 ? '<span class="prio p1">Priority</span>' : ''}${q.ar ? `<button class="arbtn" data-act="arq" data-k="${key}" aria-label="Show Arabic wording" lang="ar">ع</button>` : ''}</div>
  ${q.ar && show ? `<div class="arline" lang="ar">${esc(q.ar)}</div>` : ''}
  ${q.why ? `<div class="why">${fmt(q.why)}</div>` : ''}</div>`;
}
function stepBadge(p, s, st) { const seen = p.lessons[s.id] && p.lessons[s.id].seen && p.lessons[s.id].seen[st.id]; return seen ? '<span class="chip ok" style="font-size:12px">seen</span>' : ''; }
function learnHx(s, p) {
  S.open = S.open || {};
  return head(s) + simBlock(s) + `<h3>Step by step — what to say, and why</h3>
  <p class="small muted">Tap a step. <span class="prio p1">Priority</span> marks questions to keep when time is short. Tap <span lang="ar">ع</span> for Saudi Arabic patient wording.</p>
  ${steps(s).map((st, i) => `<details class="step${S.step === st.id ? ' hl' : ''}${NC(st)}" id="st-${st.id}" ${S.open[st.id] || S.step === st.id ? 'open' : ''} data-step="${st.id}"><summary><span class="n">${i + 1}</span><span class="tt">${esc(st.t)}</span>${stepBadge(p, s, st)}${I.chev}</summary><div class="body">
   ${st.note ? `<p>${fmt(st.note)}</p>` : ''}${figHtml(st.img)}
   ${(st.q || []).map((q, qi) => qHtml(q, i, qi)).join('')}
   ${(st.br || []).map(b => `<div class="branch"><div class="pt">${fmt(b.pt)}</div><div class="nx">${fmt(b.nx)}</div></div>`).join('')}
  </div></details>`).join('')}
  ${ddx(s)}${tail(s)}`;
}
function ddx(s) {
  if (!s.ddx) return '';
  return `<h3>Leading differentials — what separates them</h3><div class="scroll"><table class="stack"><thead><tr><th>Diagnosis</th><th>Points towards it</th><th>Distinguishing / against</th></tr></thead><tbody>${s.ddx.map(r => `<tr><td><b>${esc(r.dx)}</b>${r.urg ? ' <span class="safe">Urgent</span>' : ''}</td><td>${fmt(r.for)}</td><td>${fmt(r.vs)}</td></tr>`).join('')}</tbody></table></div>
  ${s.unstable ? `<div class="callout red"><b>If the patient looks unstable — say this</b>${fmt(s.unstable)}</div>` : ''}
  ${s.short ? `<div class="callout amb"><b>Short on time? Keep these</b><ol style="margin:4px 0 0;padding-left:20px">${s.short.map(x => `<li>${fmt(x)}</li>`).join('')}</ol></div>` : ''}`;
}
function tail(s) {
  return `${s.worked ? `<h3>Worked example — the finished history</h3><div class="card">${fmt(s.worked)}</div>` : ''}
  ${presentBlock(s)}
  ${s.viva && s.viva.length ? `<h3>Likely examiner questions</h3>${s.viva.map(([q, a]) => `<details class="x"><summary>${esc(q)}</summary><div>${fmt(a)}</div></details>`).join('')}` : ''}
  ${s.omit && s.omit.length ? `<h3>Common omissions</h3><ul>${s.omit.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>` : ''}
  ${s.notes && s.notes.length ? `<h3>Guidance notes</h3>${s.notes.map(n => `<div class="callout blu"><b>${esc(n.t)}</b>${fmt(n.d)}</div>`).join('')}` : ''}
  <div class="card" style="text-align:center">${lessonDone(P(), s.id) ? `<p><span class="chip ok">Lesson completed ${fdate(P().lessons[s.id].done)}</span></p><p class="small muted">Completing a lesson is not the same as performing it. Do a mock to record the skill.</p><button class="btn pri" data-act="mode" data-m="mock">Perform it in a mock</button>` : `<p>Finished reading? Mark it complete, then rehearse from memory.</p><button class="btn pri" data-act="complete">Mark lesson complete</button> <button class="btn" data-act="mode" data-m="rehearse">Rehearse now</button>`}</div>`;
}
function presentBlock(s) {
  const pr = s.present; if (!pr) return '';
  const blocks = typeof pr === 'string' ? [['Model presentation (about 30 seconds)', pr]] : [['Normal findings — model presentation', pr.normal], ['Abnormal example — model presentation', pr.abn]];
  return `<h3>Present to the examiner</h3><div class="card"><p class="small muted">Practise aloud first, then reveal the model.</p><div class="row"><button class="btn" data-act="t30">${I.play} 30-second practice timer</button><span class="timer" id="t30">0:30</span></div>
  ${blocks.filter(b => b[1]).map(([t, x], i) => `<details class="x"><summary>Reveal: ${esc(t)}</summary><div>${fmt(x)}</div></details>`).join('')}</div>`;
}
function simBlock(s) {
  const sim = s.sim; if (!sim) return '';
  S.sim = S.sim || {}; const st = S.sim[s.id] || (S.sim[s.id] = { node: sim.start, log: [], picked: null });
  const node = sim.nodes[st.node];
  let h = `<h3>Practice the conversation</h3><div class="card"><p class="small muted">Read the patient's words, choose your next question, and see how the answer changes your reasoning.</p>`;
  h += st.log.map(l => `<div class="bubble pt">${fmt(l.pt)}</div><div class="bubble me">${fmt(l.q)}</div><div class="bubble fb">${fmt(l.fb)}</div>`).join('');
  if (node) {
    h += `<div class="bubble pt">${fmt(node.pt)}</div>`;
    if (st.picked != null) {
      const c = node.ch[st.picked];
      h += `<div class="bubble me">${fmt(c.q)}</div><div class="bubble fb"><b>${c.ok === 2 ? 'Strong choice.' : c.ok === 1 ? 'Reasonable, but not the best next question.' : 'Not now.'}</b> ${fmt(c.fb)}</div>
      <div class="row">${c.ok === 0 ? `<button class="btn" data-act="simretry">Choose again</button>` : ''}<button class="btn pri" data-act="simnext">${c.go ? 'Continue' : 'Finish'}</button></div>`;
    } else h += `<div class="optlist">${node.ch.map((c, i) => `<button class="btn" data-act="simpick" data-i="${i}">${fmt(c.q)}</button>`).join('')}</div>`;
  } else {
    h += `<div class="callout grn"><b>Reasoning wrap-up</b>${fmt(sim.end)}</div><button class="btn" data-act="simreset">Restart conversation</button>`;
  }
  return h + '</div>';
}
/* ---- added content: inspection by area + verified technique videos ---- */
const ytUrl = (v) => `https://www.youtube.com/watch?v=${v.y}${v.t ? '&t=' + v.t + 's' : ''}`;
const mmss = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
function addedHtml(st) {
  let h = '';
  if (st.insp) {
    const o = st.insp;
    h += `<div class="addbox"><div class="addlab">Added · with reference</div><h5>Inspection by area — in the order you look</h5>
    ${o.areas.map((a, i) => `<div class="area"><div class="areat">${i + 1}. ${esc(a.a)}</div><ul>${a.look.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>${a.say ? `<div class="sayn"><span class="lab">SAY if normal</span><div>${fmt(a.say)}</div></div>` : ''}</div>`).join('')}
    ${o.sum ? `<div class="sumbox"><b>Exam-ready summary</b><div>${fmt(o.sum)}</div></div>` : ''}
    <p class="small muted ref"><b>Reference:</b> ${fmt(o.ref)}</p></div>`;
  }
  for (const v of (st.vids || [])) {
    h += `<div class="addbox vbox"><div class="addlab">Added · verified video</div>
    <div class="vt">${I.play} <b>${esc(v.l)}</b>${v.t ? ` <span class="chip">from ${mmss(v.t)}</span>` : ''}<div class="small muted">${esc(v.ch)} · YouTube · link checked ${esc(v.chk || '9 Dec 2026')}</div></div>
    <div class="vplayer"><button class="btn" data-act="vplay" data-y="${esc(v.y)}" data-t="${v.t || 0}">${I.play} Play here</button></div>
    <a class="vid" href="${esc(ytUrl(v))}" target="_blank" rel="noopener">Open video ↗</a>
    <div class="vsay">${v.pt ? `<div class="sayx"><span class="lab">To the patient</span><div>${fmt(v.pt)}</div></div>` : ''}${v.ex ? `<div class="sayx exr"><span class="lab">To the examiner</span><div>${fmt(v.ex)}</div></div>` : ''}${v.norm ? `<div class="sayx nrm"><span class="lab">Report if normal</span><div>${fmt(v.norm)}</div></div>` : ''}${v.meas ? `<div class="sayx msr"><span class="lab">How to report the measurement</span><div>${fmt(v.meas)}</div></div>` : ''}</div>
    ${v.ref ? `<p class="small muted ref"><b>Reference:</b> ${fmt(v.ref)}</p>` : ''}</div>`;
  }
  return h;
}
function learnEx(s, p) {
  S.open = S.open || {};
  let ph = '';
  return head(s) + `${s.equip ? `<div class="grid2"><div class="card"><h4 style="margin-top:0">Equipment</h4><ul style="margin:0;padding-left:20px">${s.equip.map(x => `<li>${fmt(x)}</li>`).join('')}</ul></div><div class="card"><h4 style="margin-top:0">Position & exposure</h4>${fmt(s.position || '')}</div></div>` : ''}
  <h3>Bedside walkthrough — in performing order</h3><p class="small muted"><span class="chip blue">DO</span> = what your hands do · <span class="chip pink">SAY</span> = words to the patient or examiner. Tap a step for coaching.</p>
  ${steps(s).map((st, i) => { const h = st.ph && st.ph !== ph ? `<h4 style="color:var(--rose)">${esc(st.ph)}</h4>` : ''; ph = st.ph || ph; return h + `<details class="step${S.step === st.id ? ' hl' : ''}${NC(st)}" id="st-${st.id}" ${S.open[st.id] || S.step === st.id ? 'open' : ''} data-step="${st.id}"><summary><span class="n">${i + 1}</span><span class="tt">${esc(st.t)}</span>${stepBadge(p, s, st)}${I.chev}</summary><div class="body">
    ${figHtml(st.img)}${st.do ? `<div class="do"><span class="lab">DO</span><div>${fmt(st.do)}</div></div>` : ''}
    ${st.say ? `<div class="sayx"><span class="lab">SAY</span><div>${fmt(st.say)}</div></div>` : ''}
    ${(st.look || st.normal || st.abn || st.err || st.stop || st.vid) ? `<dl class="coach">
      ${st.look ? `<dt>Look / feel / listen for</dt><dd>${fmt(st.look)}</dd>` : ''}
      ${st.normal ? `<dt>Normal</dt><dd>${fmt(st.normal)}</dd>` : ''}
      ${st.abn ? `<dt>Abnormal — what it suggests</dt><dd>${fmt(st.abn)}</dd>` : ''}
      ${st.err ? `<dt>Common error → correction</dt><dd>${fmt(st.err)}</dd>` : ''}
      ${st.stop ? `<dt>Precautions / stop if</dt><dd>${fmt(st.stop)}</dd>` : ''}
      ${(st.vid ? [].concat(st.vid) : []).map(v => `<dd><a class="vid" href="${esc(v.u)}" target="_blank" rel="noopener">${I.play} Watch: ${esc(v.l)}</a> <span class="small muted">${esc(v.s || '')}</span></dd>`).join('')}
    </dl>` : ''}${addedHtml(st)}</div></details>`; }).join('')}
  ${s.practice ? `<h3>Practice interpretation</h3>${s.practice.map((x, i) => `<div class="card"><div class="small muted" style="font-weight:800">Simulated finding ${i + 1} — written for practice</div><p>${fmt(x.q)}</p><details class="x"><summary>Reveal model answer</summary><div>${fmt(x.a)}</div></details></div>`).join('')}` : ''}
  ${tail(s)}`;
}
function rapid(s) {
  if (s.kind === 'hx') return `<h2>${esc(s.title)} — rapid checklist</h2>${cameHtml(s.id)}<ol class="rapid">${steps(s).map(st => `<li class="${NC(st).trim()}"><b>${esc(st.t)}</b>${st.k ? ` — ${fmt(st.k)}` : `<ul>${(st.q || []).filter(q => q.p === 1 || (st.q || []).length <= 3).map(q => `<li>${fmt(q.en)}</li>`).join('')}</ul>`}</li>`).join('')}</ol>
   ${s.ddx ? `<h3>Differentials</h3><ul>${s.ddx.map(r => `<li><b>${esc(r.dx)}</b>: ${fmt(r.for)}</li>`).join('')}</ul>` : ''}${s.short ? `<h3>If short on time</h3><ol>${s.short.map(x => `<li>${fmt(x)}</li>`).join('')}</ol>` : ''}`;
  let ph = '';
  return `<h2>${esc(s.title)} — rapid checklist</h2>${cameHtml(s.id)}<ol class="rapid">${steps(s).map(st => { const h = st.ph && st.ph !== ph ? `<li class="ph">${esc(st.ph)}</li>` : ''; ph = st.ph || ph; return h + `<li class="${NC(st).trim()}"><b>${esc(st.t)}</b>${st.k ? ` — ${fmt(st.k)}` : ''}</li>`; }).join('')}</ol>
  ${s.present && s.present.normal ? `<h3>Normal presentation</h3><p>${fmt(s.present.normal)}</p>` : ''}`;
}

/* ----- rehearse ----- */
function rehearse(s, p) {
  if (!S.rh || S.rh.st !== s.id) {
    const ids = S.rhOnly && S.rhOnly.length ? S.rhOnly : steps(s).map(x => x.id);
    S.rh = { st: s.id, ids, i: 0, rev: false, hint: false, res: {} };
  }
  const r = S.rh;
  if (r.i >= r.ids.length) {
    const got = r.ids.filter(id => r.res[id] === 'g').length, part = r.ids.filter(id => r.res[id] === 'p').length;
    const missed = r.ids.filter(id => r.res[id] !== 'g');
    if (!r.saved) { p.reh[s.id] = { ts: now(), got, part, total: r.ids.length, missed }; r.saved = true; save(); }
    return `<h2>Rehearsal done</h2><div class="card"><div class="score">${got}/${r.ids.length}</div><p class="muted">recalled fully · ${part} partly</p>
    ${missed.length ? `<h4>Work on these</h4><ul>${missed.map(id => `<li><a href="#" data-act="gostep" data-id="${id}">${esc(stepOf(s, id).t)}</a></li>`).join('')}</ul><button class="btn pri" data-act="rhagain" data-only="1">Rehearse just these ${missed.length}</button>` : '<p>Everything recalled. Now perform it in a mock to record the skill.</p>'}
    <button class="btn" data-act="rhagain">Run all steps again</button> <button class="btn" data-act="mode" data-m="mock">Go to Mock OSCE</button></div>
    ${checklistCard(s)}`;
  }
  const st = stepOf(s, r.ids[r.i]);
  const idx = steps(s).indexOf(st) + 1;
  const cue = st.cue || (s.kind === 'hx' ? `Next: “${st.t}”. Say your questions aloud.` : `Next: “${st.t}”. Do it and say it aloud.`);
  const ar = Store.data.prefs.ar;
  const reveal = s.kind === 'hx' ? `${(st.q || []).map(q => `<div class="q"><span class="say">${fmt(q.en)}</span>${q.p === 1 ? '<span class="prio p1">Priority</span>' : ''}${ar && q.ar ? `<div class="arline" lang="ar">${esc(q.ar)}</div>` : ''}</div>`).join('')}${(st.br || []).slice(0, 2).map(b => `<div class="branch"><div class="pt">${fmt(b.pt)}</div><div class="nx">${fmt(b.nx)}</div></div>`).join('')}`
    : `${st.do ? `<div class="do"><span class="lab">DO</span><div>${fmt(st.do)}</div></div>` : ''}${st.say ? `<div class="sayx"><span class="lab">SAY</span><div>${fmt(st.say)}</div></div>` : ''}${st.look ? `<p class="small"><b>Looking for:</b> ${fmt(st.look)}</p>` : ''}`;
  const hint = st.hint || (s.kind === 'hx' ? (st.q || []).map(q => q.en.split(' ').slice(0, 3).join(' ') + '…').slice(0, 4).join(' · ') : (st.ph ? st.ph + ' — ' : '') + (st.k || ''));
  return `<div class="row" style="justify-content:space-between"><span class="small muted">Card ${r.i + 1} of ${r.ids.length}${S.rhOnly ? ' · missed items only' : ''} · step ${idx}</span><button class="btn ghost" data-act="lv2" data-v="rapid">Full checklist</button></div>
  <div class="progress"><i style="width:${(r.i / r.ids.length) * 100}%"></i></div>
  <div class="card flash"><div class="small muted" style="font-weight:800">${esc(st.ph || (s.kind === 'hx' ? 'History' : 'Examination'))}</div><div class="cue">${fmt(cue)}</div>
  ${r.hint ? `<div class="callout amb"><b>Hint</b>${fmt(hint)}</div>` : ''}
  ${r.rev ? `<div class="fade">${reveal}</div><p class="small muted">How did you do?</p><div class="rate"><button class="btn" data-act="rate" data-v="m">Missed</button><button class="btn" data-act="rate" data-v="p">Partly</button><button class="btn pri" data-act="rate" data-v="g">Got it</button></div>`
      : `<div class="row"><button class="btn" data-act="hint">Hint</button><button class="btn pri" data-act="reveal" style="flex:1">Reveal expected ${s.kind === 'hx' ? 'questions' : 'action'}</button></div>`}
  </div>`;
}
function checklistCard(s) { return `<details class="x"><summary>Compact full checklist</summary><div>${rapid(s)}</div></details>`; }

/* ----- mock list (inside station) ----- */
function mockList(s, p) {
  const ms = mocksOf(s.id);
  return `<h2>Mock OSCE</h2><p class="muted">Case titles are neutral so the diagnosis stays hidden. The candidate sees only the door instructions and a timer.</p>
  <div class="list">${ms.map(m => mockItem(m, p)).join('') || '<p class="muted">No mock case written for this station yet.</p>'}</div>
  ${attemptsFor(p, s.id).length ? `<h3>Your attempts</h3><div class="list">${attemptsFor(p, s.id).slice().reverse().map(a => attemptItem(a)).join('')}</div>` : ''}`;
}
const attemptItem = a => `<button class="item" data-act="openatt" data-id="${a.id}"><span class="grow"><span class="t">${esc(caseTitle(D.mocks[a.mock]) || a.mock)}</span><span class="d" style="display:block">${fdate(a.ts)} · ${a.mode === 'partner' ? 'with partner' + (a.examiner ? ' (' + esc(a.examiner) + ')' : '') : 'solo'} · ${a.safety.length ? a.safety.length + ' safety omission(s)' : 'no safety omissions'}</span></span><span class="chip ${a.pct >= 75 && !a.safety.length ? 'ok' : 'warn'}">${a.pct}%</span></button>`;

/* ---------------- mock flow ---------------- */
let timerH = null;
function stopTimer() { if (timerH) { clearInterval(timerH); timerH = null; } document.body.classList.remove('focus'); }
function startTick() {
  if (timerH) clearInterval(timerH);
  const upd = () => { const k = S.mk; if (!k || !k.t0) return; const left = k.secs - (now() - k.t0) / 1000; const el = $('#timer'); if (el) { el.textContent = left >= 0 ? ftime(left) : '+' + ftime(-left); el.className = 'timer' + (left < 0 ? ' over' : left < 60 ? ' low' : ''); } };
  upd(); timerH = setInterval(upd, 500);
}
function startMock(id) {
  const m = D.mocks[id]; const s = ST(m.st);
  go('mock', { st: s.id, mk: { id, phase: 'setup', mode: 'partner', secs: (s.time || 8) * 60, cand: Store.data.current, scores: {}, flags: {}, rev: {}, t0: null } });
}
/* ---- Study with Partner: English / العربية ---- */
let LANG = 'en';
const UIAR = {
  'Mock setup': 'إعداد المحطة', 'Candidate': 'المتقدّم', 'The attempt is saved under this profile.': 'تُحفظ المحاولة في هذا الملف الشخصي.',
  'How are you practising?': 'كيف ستتدرّب؟', 'With a partner': 'مع زميل', 'Solo': 'بمفردك',
  'Your partner reads a private brief, plays the patient (or supplies findings), and scores you while you perform aloud.': 'يقرأ زميلك ملخص الحالة السرّي، ويؤدي دور المريض (أو يعطيك نتائج الفحص)، ويقيّمك وأنت تؤدي المحطة بصوت مسموع.',
  'You see the door instructions; patient answers or findings are revealed only when you tap them. You score yourself at the end.': 'ترى تعليمات الباب فقط؛ ولا تظهر إجابات المريض أو نتائج الفحص إلا عند الضغط عليها. وتقيّم نفسك في النهاية.',
  'Station time': 'وقت المحطة', '−1 min': '−١ دقيقة', '+1 min': '+١ دقيقة',
  'Start — partner reads first': 'ابدأ — الزميل يقرأ أولاً', 'Start solo station': 'ابدأ المحطة بمفردك',
  'Pass the iPad': 'مرّر الآيباد', 'Candidate: look away': 'المتقدّم: لا تنظر إلى الشاشة', 'Pass the iPad to your partner': 'مرّر الآيباد إلى زميلك',
  'Partner: you will see the private patient brief and the scoring checklist. {n} should not see this screen.': 'الزميل: سترى ملخص المريض السرّي وقائمة التقييم. يجب ألا يرى {n} هذه الشاشة.',
  "I'm the partner — show the brief": 'أنا الزميل — اعرض الملخص', 'Partner brief (private)': 'ملخص الزميل (سرّي)',
  'Private — candidate must not see': 'سرّي — يجب ألا يراه المتقدّم', 'Read the brief, then pass the iPad back so the candidate can read the door instructions.': 'اقرأ الملخص، ثم أعد الآيباد ليقرأ المتقدّم تعليمات الباب.',
  "I've read it — pass to candidate": 'قرأته — مرّره للمتقدّم', 'Pass the iPad to {n}': 'مرّر الآيباد إلى {n}',
  'Candidate: you will see only the door instructions and the timer.': 'المتقدّم: سترى تعليمات الباب والمؤقّت فقط.', "I'm {n} — show door instructions": 'أنا {n} — اعرض تعليمات الباب',
  'Start the clock and pass the iPad to the examiner': 'شغّل المؤقّت ومرّر الآيباد إلى الممتحن', 'Start the clock': 'شغّل المؤقّت',
  'Examiner': 'الممتحن', 'Solo station': 'محطة فردية', 'Finish — score myself': 'إنهاء — قيّم نفسي', 'Self-score': 'التقييم الذاتي',
  'Score yourself honestly': 'قيّم نفسك بصدق', 'Mark what you actually said or did aloud, not what you knew.': 'ضع علامة على ما قلته أو فعلته فعلاً بصوت مسموع، لا على ما كنت تعرفه.',
  'See debrief': 'اعرض المراجعة', 'Debrief': 'المراجعة',
  'Investigations': 'الفحوصات', 'Management': 'العلاج والخطة', 'Model answer': 'الإجابة النموذجية', 'Reference:': 'المرجع:',
  'Setting': 'المكان', 'Patient': 'المريض', 'Task': 'المهمة', 'Time': 'الوقت', 'minutes': 'دقائق', 'Note': 'ملاحظة', 'At the end': 'في النهاية',
  'The examiner will ask one question on investigations and one on management — leave time for them.': 'سيسأل الممتحن سؤالاً عن الفحوصات وسؤالاً عن العلاج — اترك لهما وقتاً.',
  'Diagnosis / case (private)': 'التشخيص / الحالة (سرّي)', 'How to play it:': 'طريقة تمثيل الدور:',
  'Opening line (say this when asked how you are / what brings you)': 'الجملة الافتتاحية (قلها عندما يُسأل المريض عن حاله أو سبب حضوره)',
  'Volunteer freely': 'اذكرها من نفسك', 'Answer only if asked': 'أجب فقط إذا سُئلت', 'Relevant negatives (answer "no")': 'نفي مهم (أجب بـ«لا»)',
  'Ideas, concerns, expectations': 'أفكار المريض ومخاوفه وتوقعاته', 'Findings to supply when the candidate performs each step': 'النتائج التي تعطيها عندما يؤدي المتقدّم كل خطوة',
  'Mandatory questions — ask both before time runs out': 'أسئلة إلزامية — اطرح الاثنين قبل انتهاء الوقت',
  'Preview the scoring checklist ({n} items)': 'معاينة قائمة التقييم ({n} بنود)', 'Safety': 'سلامة', 'tap': 'اضغط',
  'Find a reply (e.g. smoking, radiation)': 'ابحث عن إجابة (مثلاً: تدخين، انتشار الألم)', 'Say "no" to:': 'أجب بـ«لا» عن:', 'ICE:': 'الأفكار والمخاوف والتوقعات:', 'Volunteer:': 'يذكرها من نفسه:',
  'Findings & replies': 'النتائج والإجابات', 'Patient replies': 'إجابات المريض', 'Score': 'التقييم',
  'Findings to give & patient replies': 'النتائج التي تعطيها وإجابات المريض', 'Score while they perform': 'قيّم أثناء الأداء',
  'Ask before time ends (mandatory)': 'اسأل قبل انتهاء الوقت (إلزامي)',
  'Ask after the candidate presents. If their diagnosis differs, ask the question for their diagnosis first, then reveal.': 'اسأل بعد أن يعرض المتقدّم الحالة. إذا اختلف تشخيصه، اسأله أولاً عن تشخيصه هو، ثم اكشف الإجابة.',
  'End station & debrief': 'إنهاء المحطة والمراجعة',
  'Findings — tap after you perform each step': 'النتائج — اضغط بعد أداء كل خطوة', 'Patient — ask aloud, then tap to reveal the reply': 'المريض — اسأل بصوت مسموع، ثم اضغط لإظهار الإجابة',
  'Other questions (patient answers "no")': 'أسئلة أخرى (يجيب المريض بـ«لا»)', 'Mandatory questions': 'الأسئلة الإلزامية',
  '— open only after you have presented your findings and diagnosis': '— افتحها فقط بعد أن تعرض نتائجك وتشخيصك', 'Answer each aloud, then reveal the model answer.': 'أجب عن كل سؤال بصوت مسموع، ثم اكشف الإجابة النموذجية.',
  "Done = 1 · Partial = ½ · Missed = 0. Tap ⚑ to flag an important safety omission. Practice scoring only — not your faculty's mark scheme.": 'تم = ١ · جزئي = ½ · لم يتم = ٠. اضغط ⚑ لتسجيل إغفال مهم يتعلق بالسلامة. هذا تقييم للتدريب فقط — وليس سلّم درجات الكلية.',
  'Mandatory question': 'سؤال إلزامي', 'Done': 'تم', 'Partial': 'جزئي', 'Missed': 'لم يتم', 'Flag safety omission': 'سجّل إغفالاً يتعلق بالسلامة',
  'Investigations question: ': 'سؤال الفحوصات: ', 'Management question: ': 'سؤال العلاج: ',
  '{n} items are unscored': '{n} بنود بلا تقييم', '1 item is unscored': 'بند واحد بلا تقييم',
  '<p>Unscored items will count as <b>Missed</b>. Go back to score them, or finish now.</p>': '<p>البنود غير المقيّمة ستُحسب <b>لم يتم</b>. ارجع لتقييمها أو أنهِ الآن.</p>',
  'Go back': 'رجوع', 'Finish': 'إنهاء', 'Attempt not found.': 'لم يتم العثور على المحاولة.',
  'Debrief — {n}': 'المراجعة — {n}', 'practice score': 'درجة التدريب', 'done': 'تم', 'partial': 'جزئي', 'missed': 'لم يتم', 'used': 'مستخدَمة',
  'Rule: Done 1, Partial ½, Missed 0, divided by {n} items. Safety omissions are reported separately and are never offset by a high score.': 'القاعدة: تم ١، جزئي ½، لم يتم ٠، مقسومة على {n} بنداً. إغفالات السلامة تُذكر منفصلة ولا تعوّضها الدرجة العالية.',
  'important safety omission': 'إغفال مهم يتعلق بالسلامة', 'important safety omissions': 'إغفالات مهمة تتعلق بالسلامة', 'No safety omissions': 'لا توجد إغفالات تتعلق بالسلامة',
  'The case': 'الحالة', 'What was missed — and why it mattered here': 'ما الذي فاتك — ولماذا كان مهماً هنا', 'Open lesson: ': 'افتح الدرس: ',
  'Rehearse the missed items now': 'راجع البنود الفائتة الآن', 'Nothing missed. Excellent — try the contrast case next.': 'لم يفتك شيء. ممتاز — جرّب الحالة المقابلة بعدها.',
  'Model presentation': 'العرض النموذجي', 'Investigations & management': 'الفحوصات والعلاج', 'Examiner follow-up questions': 'أسئلة المتابعة من الممتحن',
  'Full case brief': 'ملخص الحالة كاملاً', 'Swap roles · new case': 'تبادلا الأدوار · حالة جديدة', 'Add partner profile to swap roles': 'أضف ملف الزميل لتبادل الأدوار',
  'Fresh case': 'حالة جديدة', 'Image for this station': 'الصورة الخاصة بهذه المحطة', 'Language': 'اللغة', 'Not yet translated — shown in English.': 'لم تُترجم بعد — تظهر بالإنجليزية.'
};
const T = (s, n) => { let x = LANG === 'ar' ? (UIAR[s] ?? s) : s; return n == null ? x : x.split('{n}').join(n); };
const ARD = () => (D._ar || {});
function loc(m) {
  if (LANG !== 'ar' || !m) return m;
  const a = ARD()[m.id]; const C = D._arc || {};
  const pick = (ar, en) => (ar == null || ar === '') ? en : ar;
  const ck = c => { const x = (a && a.ck && a.ck[c.id]) || C[c.t] || null; const own = (a && a.ck && a.ck[c.id]) || []; let t = own[0] || (C[c.t] ? C[c.t][0] : c.t), why = own[1] || (C[c.why] ? C[c.why][0] : c.why);
    if (c.mq && a && a.qs && a.qs[c.mq]) t = T(c.mq === 'ix' ? 'Investigations question: ' : 'Management question: ') + a.qs[c.mq][0];
    if (c.mq && !x) why = C['__mqwhy'] ? C['__mqwhy'][0] : why;
    return { ...c, t, why }; };
  if (!a) return { ...m, check: m.check.map(ck), _untr: true };
  const pt = m.pt || {}, ap = a.pt || {};
  const pairs = (en, ar) => en ? en.map((p, i) => (ar && ar[i]) ? [pick(ar[i][0], p[0]), pick(ar[i][1], p[1]), ...p.slice(2)] : p) : en;
  return { ...m, title: pick(a.title, m.title), dx: pick(a.dx, m.dx), act: pick(a.act, m.act),
    door: { ...m.door, ...(a.door || {}) },
    pt: { ...pt, open: pick(ap.open, pt.open), vol: pt.vol ? pt.vol.map((x, i) => pick((ap.vol || [])[i], x)) : pt.vol, topics: pairs(pt.topics, ap.topics), neg: ap.neg || pt.neg, ice: pick(ap.ice, pt.ice) },
    find: pairs(m.find, a.find), check: m.check.map(ck), model: pick(a.model, m.model), teach: pick(a.teach, m.teach),
    qs: (m.qs || []).map(x => (a.qs && a.qs[x.kind]) ? { ...x, q: a.qs[x.kind][0], a: a.qs[x.kind][1] || x.a } : x),
    viva: pairs(m.viva, a.viva) };
}
const langSeg = () => `<div class="seg langseg" role="group" aria-label="Language"><button aria-pressed="${LANG === 'en'}" data-act="mklang" data-v="en" lang="en">English</button><button aria-pressed="${LANG === 'ar'}" data-act="mklang" data-v="ar" lang="ar">العربية</button></div>`;
const wrapLang = (html) => LANG === 'ar' ? html.replace('<span class="small">Back</span>', '<span class="small">رجوع</span>').replace('<h1>', '<h1 dir="rtl" lang="ar">').replace(/<main( |>)/, '<main dir="rtl" lang="ar" class="ar"$1').replace('class="ar" class="', 'class="ar ') : html;

function vMock() {
  LANG = Store.data.prefs.mklang || 'en';
  try { return wrapLang(vMockInner()); } finally { LANG = 'en'; }
}
function vMockInner() {
  const k = S.mk, m = loc(D.mocks[k.id]), s = ST(m.st), cand = Store.data.profiles[k.cand];
  const ph = k.phase;
  const focus = ['door', 'run', 'solo'].includes(ph);
  document.body.classList.toggle('focus', focus);
  const tb = (k.t0 ? `<span class="timer" id="timer">${ftime(k.secs)}</span>` : '') + langSeg();
  const LS = langSeg();
  const untr = m._untr ? `<p class="small muted">${T('Not yet translated — shown in English.')}</p>` : '';
  if (ph === 'setup') {
    const others = Object.values(Store.data.profiles);
    return bar(T('Mock setup'), caseTitle(m), LS) + `<main class="fade"><h2>${esc(caseTitle(m))} ${NEWC(m)}</h2>${untr}
    <div class="card"><h4 style="margin-top:0">${T('Candidate')}</h4><select data-input="cand">${others.map(o => `<option value="${o.id}" ${o.id === k.cand ? 'selected' : ''}>${esc(o.name)}</option>`).join('')}</select><p class="small muted">${T('The attempt is saved under this profile.')}</p>
    <h4>${T('How are you practising?')}</h4><div class="seg">${[['partner', 'With a partner'], ['solo', 'Solo']].map(([v, l]) => `<button aria-pressed="${k.mode === v}" data-act="mkmode" data-v="${v}">${T(l)}</button>`).join('')}</div>
    <p class="small muted">${k.mode === 'partner' ? T('Your partner reads a private brief, plays the patient (or supplies findings), and scores you while you perform aloud.') : T('You see the door instructions; patient answers or findings are revealed only when you tap them. You score yourself at the end.')}</p>
    <h4>${T('Station time')}</h4><div class="row"><button class="btn" data-act="mktime" data-d="-60">${T('−1 min')}</button><span class="timer" dir="ltr">${ftime(k.secs)}</span><button class="btn" data-act="mktime" data-d="60">${T('+1 min')}</button></div></div>
    <button class="btn pri wide" data-act="mkbegin">${k.mode === 'partner' ? T('Start — partner reads first') : T('Start solo station')}</button></main>`;
  }
  if (ph === 'cover1') return bar(T('Pass the iPad'), '', LS) + `<main><div class="cover fade"><div class="small muted" style="font-weight:800">${T('Candidate: look away')}</div><div class="who">${T('Pass the iPad to your partner')}</div><p>${T('Partner: you will see the private patient brief and the scoring checklist. {n} should not see this screen.', esc(cand.name))}</p><button class="btn pri" data-act="mkph" data-p="brief">${T("I'm the partner — show the brief")}</button></div></main>`;
  if (ph === 'brief') return bar(T('Partner brief (private)'), caseTitle(m), LS) + `<main class="fade">${untr}<div class="callout amb"><b>${T('Private — candidate must not see')}</b>${T('Read the brief, then pass the iPad back so the candidate can read the door instructions.')}</div>${briefHtml(m, s, true)}<button class="btn pri wide" data-act="mkph" data-p="cover2">${T("I've read it — pass to candidate")}</button></main>`;
  if (ph === 'cover2') return bar(T('Pass the iPad'), '', LS) + `<main><div class="cover fade"><div class="who">${T('Pass the iPad to {n}', esc(cand.name))}</div><p>${T('Candidate: you will see only the door instructions and the timer.')}</p><button class="btn pri" data-act="mkph" data-p="door">${T("I'm {n} — show door instructions", esc(cand.name.split(' ')[0]))}</button></div></main>`;
  if (ph === 'door') return bar(T('Candidate'), caseTitle(m), tb) + `<main class="fade">${doorHtml(m, s)}
    ${k.mode === 'partner' ? `<button class="btn pri wide" data-act="mkgo">${T('Start the clock and pass the iPad to the examiner')}</button>` : `<button class="btn pri wide" data-act="mkgo">${T('Start the clock')}</button>`}</main>`;
  if (ph === 'run') return bar(T('Examiner'), caseTitle(m), tb) + `<main class="fade">${runHtml(m, s, true)}</main>`;
  if (ph === 'solo') return bar(T('Solo station'), caseTitle(m), tb) + `<main class="fade">${doorHtml(m, s, true)}${soloReveal(m, s)}<button class="btn pri wide" data-act="mkph" data-p="self">${T('Finish — score myself')}</button></main>`;
  if (ph === 'self') return bar(T('Self-score'), caseTitle(m), tb) + `<main class="fade"><h2>${T('Score yourself honestly')}</h2><p class="muted">${T('Mark what you actually said or did aloud, not what you knew.')}</p>${checkHtml(m)}<button class="btn pri wide" data-act="mkfinish">${T('See debrief')}</button></main>`;
  if (ph === 'debrief') return bar(T('Debrief'), caseTitle(m), LS) + `<main class="fade">${debriefHtml(m, s, k.att)}</main>`;
  return '';
}
function qsHtml(m, open) {
  return (m.qs || []).map(x => `<div class="mqbox"><div class="small" style="font-weight:800;color:var(--rose)">${T(x.kind === 'ix' ? 'Investigations' : 'Management')}</div><div style="font-weight:700;margin:2px 0 6px">${fmt(x.q)}</div><details class="x"${open ? ' open' : ''}><summary>${T('Model answer')}</summary><div>${fmt(x.a)}${x.ref ? `<p class="small muted" style="margin-top:8px" dir="ltr" lang="en"><b>Reference:</b> ${fmt(x.ref)}</p>` : ''}</div></details></div>`).join('');
}
function doorHtml(m, s, compact) {
  const d = m.door;
  return `${m.img && m.img.length ? `<div class="card"><div class="small muted" style="font-weight:800">${T('Image for this station')}</div>${figHtml(m.img)}</div>` : ''}<div class="card door"><span class="lab">${T('Setting')}</span>${fmt(d.setting)}<span class="lab">${T('Patient')}</span>${fmt(d.who || '')}<span class="lab">${T('Task')}</span>${fmt(d.task)}<span class="lab">${T('Time')}</span>${ftime(S.mk.secs)} ${T('minutes')}${d.extra ? `<span class="lab">${T('Note')}</span>${fmt(d.extra)}` : ''}${m.qs && m.qs.length ? `<span class="lab">${T('At the end')}</span>${T('The examiner will ask one question on investigations and one on management — leave time for them.')}` : ''}</div>`;
}
function briefHtml(m, s, withCheck) {
  const pt = m.pt || {};
  return `${m.img && m.img.length ? `<div class="card">${figHtml(m.img)}</div>` : ''}<div class="card"><div class="small muted" style="font-weight:800">${T('Diagnosis / case (private)')}</div><div style="font-size:19px;font-weight:800">${esc(m.dx)}</div>${m.act ? `<p class="small"><b>${T('How to play it:')}</b> ${fmt(m.act)}</p>` : ''}</div>
  ${pt.open ? `<div class="card"><h4 style="margin-top:0">${T('Opening line (say this when asked how you are / what brings you)')}</h4><div class="bubble pt" style="font-size:19px">${fmt(pt.open)}</div>${pt.vol && pt.vol.length ? `<h4>${T('Volunteer freely')}</h4><ul>${pt.vol.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>` : ''}</div>` : ''}
  ${pt.topics && pt.topics.length ? `<div class="card"><h4 style="margin-top:0">${T('Answer only if asked')}</h4>${topicsHtml(pt.topics, true)}</div>` : ''}
  ${pt.neg && pt.neg.length ? `<div class="card"><h4 style="margin-top:0">${T('Relevant negatives (answer "no")')}</h4><p>${pt.neg.map(esc).join(' · ')}</p></div>` : ''}
  ${pt.ice ? `<div class="card"><h4 style="margin-top:0">${T('Ideas, concerns, expectations')}</h4><p>${fmt(pt.ice)}</p></div>` : ''}
  ${m.find && m.find.length ? `<div class="card"><h4 style="margin-top:0">${T('Findings to supply when the candidate performs each step')}</h4>${topicsHtml(m.find, true)}</div>` : ''}
  ${withCheck && m.qs && m.qs.length ? `<div class="card"><h4 style="margin-top:0">${T('Mandatory questions — ask both before time runs out')}</h4>${qsHtml(m, false)}</div>` : ''}
  ${withCheck ? `<details class="x"><summary>${T('Preview the scoring checklist ({n} items)', m.check.length)}</summary><div><ol>${m.check.map(c => `<li>${fmt(c.t)}${c.s ? `<span class="safe">${T('Safety')}</span>` : ''}</li>`).join('')}</ol></div></details>` : ''}`;
}
function topicsHtml(list, open) { return list.map(([t, a, im], i) => `<div class="topic"><button data-act="tp" aria-expanded="${!!open}">${esc(t)}<span class="muted small">${open ? '' : T('tap')}</span></button><div class="ans ${open ? '' : 'hide'}">${fmt(a)}${figHtml(im)}</div></div>`).join(''); }
function runHtml(m, s) {
  const pt = m.pt || {};
  const replies = `${pt.open ? `<div class="bubble pt">${fmt(pt.open)}</div>` : ''}<input type="search" placeholder="${esc(T('Find a reply (e.g. smoking, radiation)'))}" data-input="tpfind" style="margin:6px 0">
   <div id="tplist">${pt.topics ? topicsHtml(pt.topics, false) : ''}${m.find ? topicsHtml(m.find, false) : ''}</div>
   ${pt.neg && pt.neg.length ? `<p class="small"><b>${T('Say "no" to:')}</b> ${pt.neg.map(esc).join(' · ')}</p>` : ''}${pt.ice ? `<p class="small"><b>${T('ICE:')}</b> ${fmt(pt.ice)}</p>` : ''}${pt.vol && pt.vol.length ? `<p class="small"><b>${T('Volunteer:')}</b> ${pt.vol.map(esc).join(' · ')}</p>` : ''}`;
  S.mk.tab = S.mk.tab || 'reply';
  return `<div class="seg tabsonly" style="margin-bottom:10px">${[['reply', m.find ? 'Findings & replies' : 'Patient replies'], ['score', 'Score']].map(([v, l]) => `<button aria-pressed="${S.mk.tab === v}" data-act="mktab" data-v="${v}">${T(l)}</button>`).join('')}</div>
  <div class="mockwrap two"><div class="pane" data-pane="reply"><h4 style="margin-top:0">${T(m.find ? 'Findings to give & patient replies' : 'Patient replies')} <span class="small muted">(${esc(m.dx)})</span></h4>${replies}</div>
  <div class="pane" data-pane="score"><h4 style="margin-top:0">${T('Score while they perform')}</h4>${m.qs && m.qs.length ? `<div class="card mq"><h4 style="margin-top:0">${T('Ask before time ends (mandatory)')}</h4><p class="small muted">${T('Ask after the candidate presents. If their diagnosis differs, ask the question for their diagnosis first, then reveal.')}</p>${qsHtml(m, false)}</div>` : ''}${checkHtml(m)}<button class="btn pri wide" data-act="mkfinish">${T('End station & debrief')}</button></div></div>`;
}
function soloReveal(m) {
  const pt = m.pt || {};
  return `<div class="card"><h4 style="margin-top:0">${T(m.find ? 'Findings — tap after you perform each step' : 'Patient — ask aloud, then tap to reveal the reply')}</h4>
  ${pt.open ? `<div class="bubble pt">${fmt(pt.open)}</div>` : ''}${pt.topics ? topicsHtml(pt.topics, false) : ''}${m.find ? topicsHtml(m.find, false) : ''}
  ${pt.neg && pt.neg.length ? `<details class="x"><summary>${T('Other questions (patient answers "no")')}</summary><div>${pt.neg.map(esc).join(' · ')}</div></details>` : ''}${pt.ice ? `<details class="x"><summary>${T('Ideas, concerns, expectations')}</summary><div>${fmt(pt.ice)}</div></details>` : ''}</div>
  ${m.qs && m.qs.length ? `<details class="x card"><summary><b>${T('Mandatory questions')}</b> ${T('— open only after you have presented your findings and diagnosis')}</summary><div><p class="small muted">${T('Answer each aloud, then reveal the model answer.')}</p>${qsHtml(m, false)}</div></details>` : ''}`;
}
function checkHtml(m) {
  const k = S.mk;
  return `<p class="small muted">${T("Done = 1 · Partial = ½ · Missed = 0. Tap ⚑ to flag an important safety omission. Practice scoring only — not your faculty's mark scheme.")}</p>` + m.check.map(c => `<div class="ck${NC(c)}" data-ck="${c.id}"><div class="ckt">${c.mq ? `<span class="chip" style="margin-inline-end:6px">${T('Mandatory question')}</span>` : ''}${fmt(c.t)}${c.s ? `<span class="safe">${T('Safety')}</span>` : ''}</div>
   <div class="bt"><button class="d" data-act="sc" data-v="d" aria-pressed="${k.scores[c.id] === 'd'}">${T('Done')}</button><button class="p" data-act="sc" data-v="p" aria-pressed="${k.scores[c.id] === 'p'}">${T('Partial')}</button><button class="m" data-act="sc" data-v="m" aria-pressed="${k.scores[c.id] === 'm'}">${T('Missed')}</button><button class="f" data-act="flag" aria-pressed="${!!k.flags[c.id]}" aria-label="${esc(T('Flag safety omission'))}">⚑</button></div></div>`).join('');
}
function finishMock() {
  const k = S.mk, m = D.mocks[k.id];
  const uns = m.check.filter(c => !k.scores[c.id]);
  const doit = () => {
    uns.forEach(c => k.scores[c.id] = 'm');
    const pts = m.check.reduce((a, c) => a + ({ d: 1, p: .5, m: 0 }[k.scores[c.id]]), 0);
    const pct = Math.round(pts / m.check.length * 100);
    const safety = m.check.filter(c => k.flags[c.id] || (c.s && k.scores[c.id] !== 'd')).map(c => c.id);
    const cand = Store.data.profiles[k.cand];
    const examiner = k.mode === 'partner' ? (Object.values(Store.data.profiles).find(x => x.id !== k.cand) || {}).name : '';
    const a = { id: uid('a'), mock: m.id, st: m.st, ts: now(), mode: k.mode, examiner: examiner || '', dur: k.t0 ? Math.round((now() - k.t0) / 1000) : 0, scores: { ...k.scores }, flags: Object.keys(k.flags).filter(x => k.flags[x]), pct, safety };
    cand.attempts.push(a);
    // missed-item ledger: add misses, clear items now done
    for (const c of m.check) {
      const key = m.id + '::' + c.id;
      if (k.scores[c.id] === 'd') { if (cand.missed[key] && !cand.missed[key].cleared) { cand.missed[key].cleared = now(); } }
      else { const prev = cand.missed[key]; cand.missed[key] = { mock: m.id, item: c.id, st: m.st, step: c.step || null, t: c.t, att: a.id, n: (prev ? prev.n : 0) + 1, last: now(), cleared: false, partial: k.scores[c.id] === 'p', safety: safety.includes(c.id) }; }
    }
    save();
    k.att = a.id; k.phase = 'debrief'; stopTimer(); render(); window.scrollTo(0, 0);
  };
  if (uns.length) { LANG = Store.data.prefs.mklang || 'en'; const mm = modal(uns.length > 1 ? T('{n} items are unscored', uns.length) : T('1 item is unscored'), T('<p>Unscored items will count as <b>Missed</b>. Go back to score them, or finish now.</p>'), [[T('Go back'), null], [T('Finish'), doit]]); if (LANG === 'ar') mm.setAttribute('dir', 'rtl'); LANG = 'en'; }
  else doit();
}
function findAttempt(id) { for (const p of Object.values(Store.data.profiles)) { const a = p.attempts.find(x => x.id === id); if (a) return [a, p]; } return [null, null]; }
function debriefHtml(m, s, attId) {
  const [a, owner] = findAttempt(attId); if (!a) return `<p>${T('Attempt not found.')}</p>`;
  const miss = m.check.filter(c => a.scores[c.id] !== 'd');
  const safe = m.check.filter(c => a.safety.includes(c.id));
  const g = { d: 0, p: 0, m: 0 }; m.check.forEach(c => g[a.scores[c.id] || 'm']++);
  return `<h2>${T('Debrief — {n}', esc(owner.name))}</h2>
  <div class="grid2"><div class="card"><div class="score" dir="ltr">${a.pct}%</div><p class="muted">${T('practice score')} · ${g.d} ${T('done')} · ${g.p} ${T('partial')} · ${g.m} ${T('missed')}${a.dur ? ` · ${ftime(a.dur)} ${T('used')}` : ''}</p><p class="small muted">${T('Rule: Done 1, Partial ½, Missed 0, divided by {n} items. Safety omissions are reported separately and are never offset by a high score.', m.check.length)}</p></div>
  <div class="card" style="background:${safe.length ? 'var(--badbg)' : 'var(--okbg)'}"><h4 style="margin-top:0">${safe.length ? `⚑ ${safe.length} ${T(safe.length > 1 ? 'important safety omissions' : 'important safety omission')}` : T('No safety omissions')}</h4>${safe.map(c => `<p><b>${fmt(c.t)}</b><br><span class="small">${fmt(c.why || '')}</span></p>`).join('')}</div></div>
  <div class="card"><div class="small muted" style="font-weight:800">${T('The case')}</div><div style="font-size:20px;font-weight:800">${esc(m.dx)}</div>${m.teach ? `<p>${fmt(m.teach)}</p>` : ''}</div>
  <h3>${T('What was missed — and why it mattered here')}</h3>
  ${miss.length ? miss.map(c => `<div class="card"><div class="row" style="justify-content:space-between"><b>${fmt(c.t)}</b><span class="chip ${a.scores[c.id] === 'p' ? 'warn' : 'bad'}">${T(a.scores[c.id] === 'p' ? 'Partial' : 'Missed')}</span></div><p class="small">${fmt(c.why || '')}</p>${c.step && stepOf(s, c.step) ? `<button class="btn" data-act="gostepst" data-st="${s.id}" data-id="${c.step}">${T('Open lesson: ')}<span lang="en" dir="ltr">${esc(stepOf(s, c.step).t)}</span></button>` : ''}</div>`).join('') + `<button class="btn pri wide" data-act="rehatt" data-id="${a.id}">${T('Rehearse the missed items now')}</button>` : `<p>${T('Nothing missed. Excellent — try the contrast case next.')}</p>`}
  <h3>${T('Model presentation')}</h3><div class="card">${fmt(m.model)}</div>
  ${m.qs && m.qs.length ? `<h3>${T('Investigations & management')}</h3><div class="card">${qsHtml(m, true)}</div>` : ''}
  ${m.viva && m.viva.length ? `<h3>${T('Examiner follow-up questions')}</h3>${m.viva.map(([q, x]) => `<details class="x"><summary>${esc(q)}</summary><div>${fmt(x)}</div></details>`).join('')}` : ''}
  <details class="x"><summary>${T('Full case brief')}</summary><div>${briefHtml(m, s, false)}</div></details>
  <div class="row" style="margin-top:16px">${Object.keys(Store.data.profiles).length > 1 ? `<button class="btn pri" data-act="swap">${T('Swap roles · new case')}</button>` : `<button class="btn pri" data-act="addpartner">${T('Add partner profile to swap roles')}</button>`}<button class="btn" data-act="fresh">${T('Fresh case')}</button><button class="btn" data-act="home">${T('Done')}</button></div>`;
}

/* ---------------- review, progress, curriculum, backup ---------------- */
function vReview() {
  const p = P(), miss = openMissed(p);
  const by = {}; miss.forEach(x => (by[x.st] = by[x.st] || []).push(x));
  return bar('Review missed items', p.name) + `<main class="fade"><h2>Review missed items</h2><p class="muted">Items you missed or only partly did in mocks. An item clears itself when you score Done on it in a later mock, or you can clear it yourself.</p>
  ${ppMissHtml(p)}
  ${Object.keys(by).length ? Object.entries(by).map(([st, xs]) => `<div class="card"><div class="row" style="justify-content:space-between"><h4 style="margin:0">${esc(ST(st).title)} <span class="small muted">· ${esc(ROT(ST(st).rot).name)}</span></h4><button class="btn pri" data-act="rehst" data-st="${st}">Rehearse these</button></div>
   ${xs.map(x => { const c = D.mocks[x.mock].check.find(c => c.id === x.item) || {}; return `<div style="border-top:1px solid var(--line);padding:10px 0"><b>${fmt(x.t)}</b> ${x.safety ? '<span class="safe">Safety</span>' : ''} <span class="chip">${x.partial ? 'partial' : 'missed'} ×${x.n}</span><div class="small muted">${esc(caseTitle(D.mocks[x.mock]))} · ${fdate(x.last)}</div><div class="small">${fmt(c.why || '')}</div><div class="row" style="margin-top:6px">${x.step && stepOf(ST(st), x.step) ? `<button class="btn" data-act="gostepst" data-st="${st}" data-id="${x.step}">Open lesson step</button>` : ''}<button class="btn ghost" data-act="clearmiss" data-k="${x.mock}::${x.item}">I've got this now</button></div></div>`; }).join('')}</div>`).join('') : ppMiss(p).length ? '' : '<div class="card"><p>No open missed items.</p><button class="btn pri" data-act="partner">Do a mock</button></div>'}</main>`;
}
function vProgress() {
  const p = P();
  return bar('My progress', p.name) + `<main class="fade"><h2>${esc(p.name)} — progress</h2><p class="muted">“Lesson completed” and “performed in a mock” are tracked separately: opening a lesson never counts as a demonstrated skill.</p>
  <div class="scroll"><table><thead><tr><th>Rotation</th><th>Lessons completed</th><th>Rehearsed</th><th>Performed in mock</th><th>Mock attempts</th></tr></thead><tbody>${D.rots.map(r => { const all = stationsOf(r.id); return `<tr><td><b>${esc(r.name)}</b></td><td>${all.filter(s => lessonDone(p, s.id)).length}/${all.length}</td><td>${all.filter(s => p.reh[s.id]).length}</td><td>${all.filter(s => attemptsFor(p, s.id).length).length}/${all.length}</td><td>${p.attempts.filter(a => ST(a.st) && ST(a.st).rot === r.id).length}</td></tr>`; }).join('')}</tbody></table></div>
  <h3>Past papers: data interpretation and skill lab</h3><div class="scroll"><table><thead><tr><th>Rotation</th><th>Practised</th><th>Last score</th><th>Still missed</th></tr></thead><tbody>${D.rots.filter(r => ppOf(r.id).length).map(r => { const xs = ppOf(r.id), d = xs.map(x => (p.pp || {})[x.id]).filter(Boolean), n = d.reduce((a, b) => a + b.n, 0); return `<tr><td><b>${esc(r.name)}</b></td><td>${d.length}/${xs.length}</td><td>${n ? `${d.reduce((a, b) => a + b.ok, 0)}/${n}` : '—'}</td><td>${ppMiss(p).filter(m => m.x.rot === r.id).length || '—'}</td></tr>`; }).join('')}</tbody></table></div>
  <h3>Recent mock attempts</h3><div class="list">${p.attempts.slice(-20).reverse().map(attemptItem).join('') || '<p class="muted">None yet.</p>'}</div></main>`;
}
function vCurr() {
  const typeOf = s => s.tag === 'supplement' ? 'Supplementary' : 'Source-based';
  const byRot = D.rots.map(r => {
    const inv = D.inv.filter(x => x.rot === r.id);
    return `<h3>${esc(r.name)}</h3><div class="scroll"><table><thead><tr><th>Source topic</th><th>Where</th><th>Lesson</th><th>Type</th></tr></thead><tbody>${inv.map(x => { const s = x.st && ST(x.st); return `<tr class="${x.n223 ? 'n223' : ''}"><td>${esc(x.topic)} ${NEWC(x)}</td><td class="small">${esc(x.where)}</td><td>${s ? `<a href="#" data-act="openst" data-id="${s.id}">${esc(s.title)}</a>` : (x.st ? '<span class="chip warn">Pending</span>' : '<span class="small muted">' + esc(x.note || 'Merged') + '</span>')}</td><td class="small">${s ? typeOf(s) : ''}</td></tr>`; }).join('')}
    ${stationsOf(r.id).filter(s => s.tag === 'supplement').map(s => `<tr><td><i>Not in sources</i></td><td class="small">—</td><td><a href="#" data-act="openst" data-id="${s.id}">${esc(s.title)}</a></td><td class="small">Supplementary</td></tr>`).join('')}</tbody></table></div>
    <p class="small muted">${mocksOfRot(r.id).length} practice cases written for this app (fictional patients; not from your sources).</p>`;
  }).join('');
  const pend = D.inv.filter(x => x.st && !ST(x.st)).concat(D.pending);
  const notes = D.order.map(ST).flatMap(s => (s.notes || []).map(n => ({ s, n })));
  return bar('Curriculum & sources') + `<main class="fade"><h2>Curriculum & sources</h2>
  <p>Sources: <b>4th year OSCE summary Updated – Med 220</b> (PDF, 326 pages) and <b>Nicholas's Drive summaries</b> (12 Talley-based PDFs). <span class="chip">Source-based</span> lessons follow those documents; <span class="chip pink">Supplementary</span> lessons fill gaps; every mock case is a fictional case written for practice. No official marks, exam frequencies or faculty preferences are claimed anywhere.</p>
  <div class="card" style="background:${pend.length ? 'var(--warnbg)' : 'var(--okbg)'}"><h4 style="margin-top:0">Sources still pending (${pend.length})</h4>${pend.length ? `<ul>${pend.map(x => `<li>${esc(x.topic)} — ${esc(x.where)}${x.why ? ' (' + esc(x.why) + ')' : ''}</li>`).join('')}</ul>` : '<p>None — every inventoried source topic has a lesson.</p>'}</div>
  ${byRot}
  ${notes.length ? `<h3>Guidance notes: where sources differ from current practice</h3>${notes.map(({ s, n }) => `<div class="callout blu"><b>${esc(n.t)} <span class="small muted">· ${esc(s.title)}</span></b>${fmt(n.d)}</div>`).join('')}` : ''}</main>`;
}
function vBackup() {
  const ps = Object.values(Store.data.profiles);
  return bar('Backup & profiles') + `<main class="fade"><h2>Backup, restore & profiles</h2><p>${storageLine()}</p>
  <div class="card"><h3 style="margin-top:0">Profiles on this device</h3><div class="list">${ps.map(p => `<div class="item" style="cursor:default"><span class="grow"><span class="t">${esc(p.name)}</span><span class="d" style="display:block">${p.attempts.length} attempts · ${Object.values(p.lessons).filter(l => l.done).length} lessons · created ${fdate(p.created)}</span></span><button class="btn" data-act="exp" data-id="${p.id}">Back up</button><button class="btn ghost" data-act="ren" data-id="${p.id}">Rename</button><button class="btn ghost" data-act="del" data-id="${p.id}">Delete</button></div>`).join('')}</div>
  <div class="row" style="margin-top:10px"><button class="btn pri" data-act="exp" data-id="*">Back up all profiles</button><button class="btn" data-act="profiles">Switch / add profile</button></div></div>
  <div class="card"><h3 style="margin-top:0">Restore or move a profile</h3><p class="small muted">Choose a backup file or paste the backup text. Existing progress is never deleted: matching profiles are merged (attempts are added, nothing removed), and a safety copy of this device's data is kept so you can undo.</p>
  <input type="file" accept=".json,application/json,text/plain" data-input="impfile"><p class="small muted" style="margin:8px 0">or paste:</p><textarea id="imptext" placeholder='{"app":"iau-osce",…}'></textarea><button class="btn blue" data-act="impcheck" style="margin-top:8px">Check backup</button><div id="impres"></div>
  ${(() => { try { return localStorage.getItem(KEY + '-preimport') ? '<button class="btn ghost" data-act="undoimp" style="margin-top:8px">Undo last import</button>' : ''; } catch (e) { return ''; } })()}</div>
  <div id="expout"></div></main>`;
}

/* ---------------- import / export ---------------- */
function exportObj(id) { const ps = id === '*' ? Object.values(Store.data.profiles) : [Store.data.profiles[id]]; return { app: 'iau-osce', schema: SCHEMA, appVer: APP_VER, exported: new Date().toISOString(), profiles: JSON.parse(JSON.stringify(ps)) }; }
async function doExport(id) {
  const obj = exportObj(id), txt = JSON.stringify(obj);
  const name = `osce-backup-${id === '*' ? 'all' : Store.data.profiles[id].name.replace(/\W+/g, '-')}-${new Date().toISOString().slice(0, 10)}.json`;
  let saved = false;
  try { const dl = window.claude && await window.claude.use('downloads'); if (dl) { await dl.save({ filename: name, data: txt }); saved = true; toast('Backup file saved'); } } catch (e) { }
  if (!saved && !window.claude) { try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); saved = true; } catch (e) { } }
  $('#expout').innerHTML = `<div class="card"><h3 style="margin-top:0">Backup ready</h3><p class="small">${saved ? 'A file was offered for download. ' : ''}You can also copy this text and keep it in Notes or send it to yourself, then paste it on the other device under Restore.</p><textarea readonly id="exptext">${esc(txt)}</textarea><button class="btn pri" data-act="copyexp" style="margin-top:8px">Copy backup text</button></div>`;
  $('#expout').scrollIntoView({ behavior: 'smooth' });
}
function validate(o) {
  const errs = [];
  if (!o || typeof o !== 'object') return ['Not a backup object.'];
  if (o.app !== 'iau-osce') errs.push('This is not an OSCE Study backup.');
  if (typeof o.schema !== 'number' || o.schema > SCHEMA) errs.push('Backup is from a newer app version; update first.');
  if (!Array.isArray(o.profiles) || !o.profiles.length) errs.push('No profiles inside.');
  (o.profiles || []).forEach((p, i) => {
    if (!p || typeof p.id !== 'string' || typeof p.name !== 'string' || !p.name.trim()) errs.push(`Profile ${i + 1} has no id/name.`);
    if (p && p.attempts && !Array.isArray(p.attempts)) errs.push(`Profile ${i + 1}: attempts damaged.`);
    (p && p.attempts || []).forEach(a => { if (!a || typeof a.id !== 'string' || typeof a.mock !== 'string' || typeof a.ts !== 'number' || typeof a.scores !== 'object') errs.push(`Profile ${p.name}: an attempt is damaged.`); });
    ['lessons', 'reh', 'missed'].forEach(k => { if (p && p[k] && (typeof p[k] !== 'object' || Array.isArray(p[k]))) errs.push(`Profile ${p.name}: ${k} damaged.`); });
  });
  return [...new Set(errs)];
}
let pendingImport = null;
function checkImport(txt) {
  let o; try { o = JSON.parse(txt.trim()); } catch (e) { $('#impres').innerHTML = '<div class="callout red"><b>Not valid backup text</b>Check that you copied the whole backup.</div>'; return; }
  const errs = validate(o);
  if (errs.length) { $('#impres').innerHTML = `<div class="callout red"><b>Backup not accepted</b>${errs.map(esc).join('<br>')}</div>`; return; }
  pendingImport = o;
  $('#impres').innerHTML = `<div class="card"><h4 style="margin-top:0">Backup looks valid (${esc(o.exported || '')})</h4>${o.profiles.map((p, i) => { const ex = Store.data.profiles[p.id]; return `<div style="border-top:1px solid var(--line);padding:8px 0"><b>${esc(p.name)}</b> — ${(p.attempts || []).length} attempts, ${Object.values(p.lessons || {}).filter(l => l.done).length} lessons<br><select data-impsel="${i}">${ex ? `<option value="merge">Merge into “${esc(ex.name)}” on this device (keeps everything)</option><option value="copy">Import as a separate copy</option>` : '<option value="add">Add as new profile</option>'}<option value="skip">Skip</option></select></div>`; }).join('')}<button class="btn pri" data-act="impdo" style="margin-top:10px">Import</button></div>`;
}
function doImport() {
  const o = pendingImport; if (!o) return;
  try { localStorage.setItem(KEY + '-preimport', JSON.stringify(Store.data)); } catch (e) { }
  let n = 0;
  o.profiles.forEach((p, i) => {
    const sel = ($(`[data-impsel="${i}"]`) || {}).value || 'add';
    if (sel === 'skip') return;
    const inc = normProfile(JSON.parse(JSON.stringify(p)));
    if (sel === 'merge') mergeProfile(Store.data.profiles[p.id], inc);
    else { if (sel === 'copy' || Store.data.profiles[inc.id]) { inc.id = uid('p'); inc.name += ' (imported)'; } Store.data.profiles[inc.id] = inc; }
    n++;
  });
  if (!Store.data.current) Store.data.current = Object.keys(Store.data.profiles)[0];
  Store.save(); pendingImport = null; toast(`Imported ${n} profile${n === 1 ? '' : 's'}`); render();
}
function mergeProfile(a, b) {
  const ids = new Set(a.attempts.map(x => x.id)); b.attempts.forEach(x => { if (!ids.has(x.id)) a.attempts.push(x); }); a.attempts.sort((x, y) => x.ts - y.ts);
  for (const [k, v] of Object.entries(b.lessons)) { const c = a.lessons[k]; if (!c) a.lessons[k] = v; else { c.seen = Object.assign({}, v.seen, c.seen); if (v.done && (!c.done || v.done < c.done)) c.done = v.done; } }
  for (const [k, v] of Object.entries(b.reh)) if (!a.reh[k] || a.reh[k].ts < v.ts) a.reh[k] = v;
  for (const [k, v] of Object.entries(b.missed)) if (!a.missed[k] || (a.missed[k].last || 0) < (v.last || 0)) a.missed[k] = v;
  a.pp = a.pp || {}; for (const [k, v] of Object.entries(b.pp || {})) if (!a.pp[k] || (a.pp[k].ts || 0) < (v.ts || 0)) a.pp[k] = v;
  if (b.last && (!a.last || a.last.ts < b.last.ts)) a.last = b.last;
}

/* ---------------- render ---------------- */
const app = $('#app');

/* ---------- Past papers: data interpretation (dx) + skill lab (sk). HANDOFF §10 ---------- */
const PPI = id => D.ppd[id];
const ppOf = (rot, kind) => D.ppOrder.map(PPI).filter(x => x.rot === rot && (!kind || x.kind === kind));
const PPKIND = k => k === 'dx' ? 'Data interpretation' : 'Skill lab';
const VIOC = '<span class="chip vio">NEW · Past papers</span>';
const askedChips = x => (x.asked || []).map(a => `<span class="chip yr">${esc(a)}</span>`).join(' ');
let ppTimer = null;
function ppItem(x) {
  const r = (P().pp || {})[x.id];
  return `<button class="item" data-act="openpp" data-id="${x.id}"><span class="grow"><span class="t">${esc(x.title)}</span><span class="d" style="display:block">${esc(PPKIND(x.kind))}${r ? ` · last practice ${r.ok}/${r.n} on ${fdate(r.ts)}` : ''}</span>${x.asked && x.asked.length ? `<span class="badges">${askedChips(x)}</span>` : ''}</span>${VIOC}</button>`;
}
function vPPList() {
  const rt = ROT(S.rot), list = ppOf(rt.id, S.kind);
  return bar(PPKIND(S.kind), rt.name) + `<main class="fade"><h2>${esc(PPKIND(S.kind))} ${VIOC}</h2>
  <p class="muted">${S.kind === 'dx' ? 'Pictures, X-rays and results shown in past OSCEs, with the questions asked.' : 'Procedures and instruments from past OSCEs and the skill labs.'} Every item says which batches it came from.</p>
  <p><button class="btn viob wide" data-act="pprand"><b>Practice one at random</b><span class="small">You will not see its name or diagnosis first</span></button></p>
  <div class="list">${list.map(ppItem).join('') || '<p class="muted">None yet.</p>'}</div></main>`;
}
/* Labels: whose mistake a correction fixes, and what we added ourselves. HANDOFF §11 */
const NK = { fix: ['Fixed: our mistake', 'Our mistake, not the batch file’s.'], src: ['Fixed: error in the batch file', 'The mistake is in the previous-year file'], gap: ['Answer added by us', 'The previous-year file gives no answer. This one is ours.'] };
const ADDC = '<span class="chip addc">Added by us</span>';
const noteHtml = n => `<details class="hint h-${n.k}"><summary>${NK[n.k][0]}</summary><div><div><b>Before:</b> ${esc(n.was)}</div><div><b>Now:</b> ${esc(n.now)}</div>${n.why ? `<div>${esc(n.why)}</div>` : ''}<div class="small muted">${esc(NK[n.k][1])}${n.from ? `: ${esc(n.from)}.` : ''}${n.ref ? ` Ref: ${esc(n.ref)}` : ''}</div></div></details>`;
const notesAt = (x, at) => (x.notes || []).filter(n => n.at === at).map(noteHtml).join('');
const ppFigs = (x, idx) => idx.map(i => figHtml([x.img[i]]) + (/Similar picture/.test(x.img[i].alt || '') ? `<div>${ADDC}</div>` : '') + notesAt(x, 'i' + i)).join('');
/* Neutral views for practice and the spot test (src/data/m2-pp-practice.js): no titles, captions or printed answers */
const blind = im => ({ src: im.p || im.src, alt2: im.p ? '' : im.alt2, alt: im.palt || (im.alt || '').replace(/ \((labelled|arrows?)[^)]*\)/, ''), credit: 'credit in the study view' });
const prQ = (x, i) => (x.pr && x.pr.q && x.pr.q[i]) || x.qs[i].q;
const prA = (x, i) => (x.pr && x.pr.a && x.pr.a[i] ? x.pr.a[i] + '\n' : '') + x.qs[i].a;
const prT = x => (x.pr && x.pr.t) || x.title;
const ppAns = (x, i, prac) => `${fmt(prac ? prA(x, i) : x.qs[i].a)}${x.qs[i].ref ? `<div class="small muted" style="margin-top:6px">Ref: ${fmt(x.qs[i].ref)}</div>` : ''}${notesAt(x, 'q' + i)}`;
const MOREC = '<span class="chip addc">Added by us · could also be asked</span> ';
/* Past-paper questions: each in its own violet box. Sections (x.groups) put each picture with its own questions. */
const ppQBox = (x, i) => `<div class="ppqb${x.qs[i].past ? '' : ' more'}"><div class="topic"><button data-act="tp" aria-expanded="false"><span>${x.qs[i].past ? '' : MOREC}${fmt(x.qs[i].q)}</span><span class="muted small">tap</span></button><div class="ans hide">${ppAns(x, i)}</div></div></div>`;
const ppOrd = (x, idx) => idx.filter(i => x.qs[i] && x.qs[i].past).concat(idx.filter(i => x.qs[i] && !x.qs[i].past));
const ppQList = (x, idx) => ppOrd(x, idx).map(i => ppQBox(x, i)).join('');
/* One question at a time: the next one opens after this one is answered (its wording can give this answer away). */
function ppChain(x, idx, st, marks) {
  let locked = false;
  return idx.map((i, k) => {
    if (locked) return `<button class="pplock" data-act="ppunlock" data-i="${i}">Question ${k + 1} <span class="small">opens after question ${k}, or tap to open it now</span></button>`;
    const open = !!st.open[i], q = x.qs[i]; if (!open && !(marks && marks[i])) locked = !(k + 1 < idx.length && st.un[idx[k + 1]]);
    return `<div class="ppq ppqb${q.past ? '' : ' more'}"><div class="t">${q.past ? '' : MOREC}${idx.length > 1 ? k + 1 + '. ' : ''}${fmt(prQ(x, i))}</div><div class="row" style="margin-top:6px"><button class="btn sm" data-act="ppans" data-i="${i}" aria-expanded="${open}">${open ? 'Hide answer' : 'Show answer'}</button></div>${open ? `<div class="ans">${ppAns(x, i, true)}</div>` : ''}
      ${marks ? `<div class="row" style="margin-top:6px"><button class="btn sm${marks[i] === 'y' ? ' pri' : ''}" data-act="ppmark" data-i="${i}" data-v="y">✓ Got it</button><button class="btn sm${marks[i] === 'n' ? ' warnb' : ''}" data-act="ppmark" data-i="${i}" data-v="n">✗ Missed</button></div>` : ''}</div>`;
  }).join('');
}
function ppGroups(x) {
  if (!(x.img || []).length) return [];
  return x.groups || [{ n: x.img.length > 1 ? 'Pictures' : 'Picture', t: x.title, img: x.img.map((_, i) => i), q: (x.qs || []).map((_, i) => i) }];
}
const ppReveal = (x, g) => `<div class="card tint ppwhat"><div class="small muted" style="font-weight:800">What it shows</div><div style="font-weight:800;font-size:18px">${esc(g.t)}</div>${g.img.map(i => `${x.img[i].p ? figHtml([x.img[i]]) : ''}${x.img[i].spot ? `<div style="margin-top:4px">${fmt(x.img[i].spot)}</div>` : ''}${notesAt(x, 'i' + i)}`).join('')}</div>`;
function ppQs(x) {
  const qs = x.qs || [], gs = ppGroups(x), used = new Set(gs.flatMap(g => g.q));
  let h = gs.map(g => `<div class="ppgrp"><div class="pplab">${esc(g.n)} <span class="ppans">· ${esc(g.t)}</span></div>${ppFigs(x, g.img)}${g.q.length ? `<div class="small muted" style="font-weight:800;margin-top:6px">Questions on ${esc(g.n.toLowerCase())}</div>${ppQList(x, g.q)}` : ''}</div>`).join('');
  const rest = qs.map((_, i) => i).filter(i => !used.has(i)), past = rest.filter(i => qs[i].past), more = rest.filter(i => !qs[i].past);
  if (past.length) h += `<h3>${gs.length ? 'Other questions asked in past papers' : 'Questions asked in past papers'}</h3>${ppQList(x, past)}`;
  if (more.length) h += `<h3>Could also be asked</h3><p class="small muted">Not from the past papers: likely follow-up questions, written by us.</p>${ppQList(x, more)}`;
  return h;
}
function ppPracQs(x) {
  const st = S.ppPrac, gs = ppGroups(x), used = new Set(gs.flatMap(g => g.q)), done = i => st.open[i] || st.marks[i];
  const parts = gs.map((g, k) => { const idx = g.q.filter(i => x.qs[i] && x.qs[i].past), fin = idx.length ? idx.every(done) : st.rev[k];
    return `<div class="ppgrp"><div class="pplab">${esc(g.n)}</div>${figHtml(g.img.map(i => blind(x.img[i])))}${idx.length ? ppChain(x, idx, st, st.marks) : (fin ? '' : `<p>Say what it is.</p><button class="btn sm" data-act="pprev" data-g="${k}">Reveal what it is</button>`)}${fin ? ppReveal(x, g) : ''}</div>`; });
  const rest = x.qs.map((_, i) => i).filter(i => !used.has(i) && x.qs[i].past), gdone = gs.every(g => g.q.filter(i => x.qs[i] && x.qs[i].past).every(done));
  return parts.join('') + (rest.length ? `<h3>${gs.length ? 'Other questions' : 'Questions'}</h3>${gdone || st.un.rest ? ppChain(x, rest, st, st.marks) : `<button class="pplock" data-act="ppunlock" data-i="rest">${rest.length} more <span class="small">open after the picture questions, or tap to open now</span></button>`}` : '');
}
/* Missed past-paper questions feed Review and Progress */
const ppMiss = p => Object.entries(p.pp || {}).flatMap(([id, r]) => { const x = D.ppd[id]; return x ? (r.miss || []).filter(i => x.qs[i]).map(i => ({ x, i, ts: r.ts })) : []; });
function ppMissHtml(p) {
  const by = {}; ppMiss(p).forEach(m => (by[m.x.id] = by[m.x.id] || []).push(m));
  return Object.keys(by).length ? `<h3>From past papers</h3>${Object.values(by).map(ms => `<div class="card"><div class="row" style="justify-content:space-between"><h4 style="margin:0">${esc(ms[0].x.title)} <span class="small muted">· ${esc(ROT(ms[0].x.rot).name)}</span></h4><button class="btn pri" data-act="ppagain" data-id="${ms[0].x.id}">Practice again</button></div>${ms.map(m => `${ppQBox(m.x, m.i)}<button class="btn ghost" data-act="ppgot" data-id="${m.x.id}" data-i="${m.i}">I've got this now</button>`).join('')}</div>`).join('')}<h3>From mocks</h3>` : '';
}
const ppVids = x => (x.vids || []).length ? `<h3>Watch it done</h3>${x.vids.map(v => `<div class="addbox vbox"><div class="row" style="align-items:center">${v.by === 'add' ? ADDC : '<span class="chip vio">Linked in the batch file</span>'}<b>${esc(v.l)}</b></div><div class="small muted">${esc(v.ch)} · YouTube${v.from ? ` · from ${esc(v.from)}` : ''} · checked 22 Dec 2026</div>
  <div class="vplayer"><button class="btn" data-act="vplay" data-y="${esc(v.y)}" data-t="0">${I.play} Play here</button></div><a class="vid" href="https://www.youtube.com/watch?v=${esc(v.y)}" target="_blank" rel="noopener">Open video ↗</a></div>`).join('')}` : '';
const ppWhose = `<details class="x"><summary>What is from past papers and what is ours?</summary><div><ul><li><span class="chip vio">Solid violet box</span> a question asked in a past paper or practised in a batch skill lab. The model answers are written by us from the reference under each one, unless it says “the past answer”.</li><li>${ADDC} our work, not from any previous year.</li><li><span class="chip hk-fix">Fixed: our mistake</span> we had it wrong. Tap to see what changed.</li><li><span class="chip hk-src">Fixed: error in the batch file</span> the previous-year file had it wrong.</li></ul><button class="btn sm" data-act="fixes">See every correction</button></div></details>`;
function vFixes() {
  const row = (x, n) => `<div class="cl"><div><a href="#" data-act="openpp" data-id="${x.id}"><b>${esc(x.title)}</b></a>${noteHtml(n).replace('<details', '<details open')}</div></div>`;
  const all = D.ppOrder.map(PPI).flatMap(x => (x.notes || []).map(n => [x, n]));
  return bar('Corrections', 'What changed, and whose mistake it was') + `<main class="fade"><h2>Corrections</h2>${[['fix', 'Our mistakes'], ['gap', 'Answers missing from the batch files'], ['src', 'Errors in the previous-year files']].map(([k, t]) => { const xs = all.filter(([, n]) => n.k === k); return xs.length ? `<h3>${t} (${xs.length})</h3><div class="card">${xs.map(a => row(...a)).join('')}</div>` : ''; }).join('')}</main>`;
}
function whatsNew() {
  const st = D.order.map(ST).filter(s => s.n223).length, mk = D.mockOrder.filter(id => D.mocks[id].n223).length, pp = D.ppOrder.length;
  return `<div class="card whatsnew"><div style="font-weight:800;font-size:18px">What’s new in OSCE V2 (Dec 2026)</div><ul>
  <li><span class="chip cyan">NEW · Reema 223</span> ${st} new lessons and ${mk} new mock cases from Reema’s 223 checklists, 4 new rotations (Dermatology, Anaesthesia, Plastic Surgery, Breast Surgery), in English and Arabic.</li>
  ${pp ? `<li><span class="chip vio">NEW · Past papers</span> <b>Data interpretation</b> and <b>Skill lab</b> pages in each rotation: ${pp} items from batches 214–223 with the batch pictures and the questions asked, plus a <b>picture spot test</b> in each rotation.</li>` : ''}
  <li><span class="chip yr">Came up in…</span> ${Object.keys(D.came).length} history and examination stations now show the batches they came up in. Tap to see what was asked.</li></ul><button class="btn sm" data-act="fixes">Corrections: what we fixed</button></div>`;
}
function vPP() {
  const x = PPI(S.pp); if (!x) return bar('Not found') + '<main><p>This item is not in the app.</p></main>';
  const prac = S.ppPrac, r = (P().pp || {})[x.id], lst = a => `<ul>${a.map(l => `<li>${fmt(l)}</li>`).join('')}</ul>`;
  if (prac) setTimeout(() => { clearInterval(ppTimer); const upd = () => { const el = $('#pptimer'); if (!el || !S.ppPrac) return clearInterval(ppTimer); const left = 360 - (now() - S.ppPrac.t0) / 1000; el.textContent = left >= 0 ? ftime(left) : '+' + ftime(-left); el.className = 'timer' + (left < 0 ? ' over' : left < 60 ? ' low' : ''); }; upd(); ppTimer = setInterval(upd, 500); }, 0);
  const instr = (x.instr || []).length ? `<h3>${prac ? 'Name each instrument' : 'Instruments'}</h3><div class="instr">${x.instr.map((it, k) => `<div class="card icard">${figHtml(it.img ? [{ src: it.img, alt: '', credit: it.credit || '' }] : [])}<div class="topic"><button data-act="tp" aria-expanded="false">${it.img ? 'What is this?' : esc(it.name)}<span class="muted small">tap</span></button><div class="ans hide"><b>${esc(it.name)}</b>${it.uses ? `<div><b>Uses:</b> ${fmt(it.uses)}</div>` : ''}${it.ci ? `<div><b>Contraindications:</b> ${fmt(it.ci)}</div>` : ''}${it.comp ? `<div><b>Complications:</b> ${fmt(it.comp)}</div>` : ''}${it.note ? `<div>${fmt(it.note)}</div>` : ''}${notesAt(x, 'it' + k)}</div></div></div>`).join('')}</div>` : '';
  const body = prac
    ? `<div class="card tint"><div class="row" style="justify-content:space-between;align-items:center"><b>Practice · 6 minutes</b><span id="pptimer" class="timer">6:00</span></div><p class="small muted" style="margin:6px 0 0">Answer each question aloud, then show the answer and mark yourself. The next question opens after each answer.</p></div>
      ${x.scenario ? `<div class="card door">${fmt((x.pr && x.pr.sc) || x.scenario)}</div>` : ''}${ppPracQs(x)}${instr}
      <div class="row" style="margin-top:14px"><button class="btn pri" data-act="ppdone">Finish and save</button><button class="btn" data-act="ppstudy">Back to study view</button></div>`
    : `${x.scenario ? `<div class="card door"><div class="small muted" style="font-weight:800">Scenario as given</div>${fmt(x.scenario)}</div>` : ''}
      ${(x.describe || []).length ? `<h3>How to ${x.kind === 'dx' ? 'describe and interpret it' : 'do it'}</h3>${lst(x.describe)}` : ''}
      ${ppGroups(x).length ? '<h3>Pictures and their questions</h3>' : ''}${ppQs(x)}
      ${(x.steps || []).length ? `<h3>Steps</h3><ol class="rapid">${x.steps.map(st => `<li><b>${fmt(st.t)}</b>${st.k ? ` — ${fmt(st.k)}` : ''}</li>`).join('')}</ol>` : ''}
      ${ppVids(x)}
      ${instr}
      ${(x.added || []).map((a, k) => `<div class="addvio"><div class="addlab">${ADDC} ${a.t ? esc(a.t) : ''}</div>${fmt(a.body)}${a.ref ? `<div class="small muted" style="margin-top:4px">Ref: ${fmt(a.ref)}</div>` : ''}${notesAt(x, 'add' + k)}</div>`).join('')}
      ${(x.traps || []).length ? `<h3>Traps</h3><ul>${x.traps.map((l, k) => `<li>${fmt(l)}${notesAt(x, 'trap' + k)}</li>`).join('')}</ul>` : ''}
      ${x.link && ST(x.link) ? `<p><button class="btn" data-act="openst" data-id="${x.link}">Open the related station: ${esc(ST(x.link).title)}</button></p>` : ''}
      <div class="row" style="margin-top:14px"><button class="btn pri" data-act="ppprac">Practice this (6-minute timer)</button><button class="btn" data-act="pprand">Another one at random</button></div>
      ${ppWhose}`;
  if (prac) return bar(prT(x), `${ROT(x.rot).name} › ${PPKIND(x.kind)}`) + `<main class="fade"><h2>${esc(prT(x))}</h2>${body}</main>`;
  return bar(x.title, `${ROT(x.rot).name} › ${PPKIND(x.kind)}`) + `<main class="fade"><h2>${esc(x.title)} ${VIOC}</h2>
  ${x.sub ? `<p class="muted">${fmt(x.sub)}</p>` : ''}
  <div class="small" style="margin:-4px 0 6px">${x.asked && x.asked.length ? `<b>Asked in:</b> ${askedChips(x)}` : ''}</div>
  ${(x.from || []).length ? `<div class="small muted"><b>From:</b> ${x.from.map(esc).join(' · ')}</div>` : ''}
  ${r ? `<div class="small muted">Last practice: ${r.ok}/${r.n} on ${fdate(r.ts)}</div>` : ''}
  ${body}</main>`;
}
function spotDeck(rot) {
  const deck = [];
  for (const x of D.ppOrder.map(PPI)) {
    if (rot && x.rot !== rot) continue;
    ppGroups(x).forEach(g => deck.push({ g, imgs: g.img.map(i => x.img[i]), n: g.n, t: g.t, q: ppOrd(x, g.q), qs: [], title: x.title, id: x.id }));
    (x.instr || []).forEach((i, k) => i.img && deck.push({ it: k, imgs: [{ src: i.img, credit: i.credit || '' }], n: 'Instrument', t: i.name, spot: [], qs: [{ past: 1, q: 'Name it. What is it used for?' + (i.ci ? ' Contraindications?' : '') + (i.comp ? ' Complications?' : ''), a: '**' + i.name + '**' + (i.uses ? '\n**Uses:** ' + i.uses : '') + (i.ci ? '\n**Contraindications:** ' + i.ci : '') + (i.comp ? '\n**Complications:** ' + i.comp : '') + (i.note ? '\n' + i.note : '') }], title: x.title, id: x.id }));
  }
  for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  return deck;
}
function vSpot() {
  const k = S.spot, c = k.deck[k.i];
  const x = PPI(c.id), its = c.g ? null : x.instr[c.it];
  const what = c.g ? ppReveal(x, c.g) : `<div class="card tint ppwhat"><div style="font-weight:800;font-size:19px">${esc(c.t)}</div>${c.qs.map(q => fmt(q.a.replace(/^\*\*[^\n]*\*\*\n/, ''))).join('')}${notesAt(x, 'it' + c.it)}</div>`;
  return bar('Picture spot test', k.rot ? ROT(k.rot).name : 'All rotations') + `<main class="fade"><div class="small muted">${k.i + 1} of ${k.deck.length} · answer aloud, then check</div>
  <div class="ppgrp"><div class="pplab">${esc(c.n)}</div>${figHtml(c.imgs.map(blind))}</div>
  ${c.g && c.q.length ? `<h3>Questions</h3>${ppChain(x, c.q, k)}` : `<p>${its ? c.qs.map(q => fmt(q.q)).join('') : 'Say what it is, then reveal.'}</p>`}
  ${k.show ? `${what}<button class="btn sm" style="margin-top:8px" data-act="openpp" data-id="${c.id}">Open the full item: ${esc(c.title)}</button>` : `<button class="btn pri wide" data-act="spotshow" style="margin-top:10px">Reveal what it is</button>`}
  <div class="row" style="margin-top:10px"><button class="btn wide" data-act="spotnext">Next picture</button></div></main>`;
}

function render() {
  if (!P() && S.view !== 'backup') S.view = 'profiles';
  const v = { home: vHome, profiles: vProfiles, rot: vRot, list: vList, station: vStation, mock: vMock, review: vReview, progress: vProgress, curr: vCurr, backup: vBackup, att: vAtt, pplist: vPPList, pp: vPP, spot: vSpot, fixes: vFixes }[S.view] || vHome;
  if (S.view !== 'mock') document.body.classList.remove('focus');
  app.innerHTML = (Store.ok ? '' : '<div class="banner">Progress cannot be saved in this view. Use Backup before closing.</div>') + v();
  if (S.view === 'mock' && S.mk && S.mk.t0) startTick();
  if (S.view === 'mock' && S.mk && S.mk.phase === 'run') applyTab();
}
function vAtt() { const [a] = findAttempt(S.att); if (!a) return bar('Attempt') + '<main>Not found</main>'; const m = D.mocks[a.mock]; if (!m) return bar('Attempt') + '<main><p>This case is no longer in the app, but the attempt is kept.</p></main>'; S.mk = { att: a.id }; LANG = Store.data.prefs.mklang || 'en'; try { const lm = loc(m); return wrapLang(bar(T('Debrief'), caseTitle(lm), langSeg()) + `<main class="fade">${debriefHtml(lm, ST(m.st), a.id).replace(/<div class="row" style="margin-top:16px">[\s\S]*$/, '')}</main>`); } finally { LANG = 'en'; } }
function applyTab() { const wide = matchMedia('(min-width:1000px) and (orientation:landscape)').matches; $$('[data-pane]').forEach(el => el.classList.toggle('hide', !wide && el.dataset.pane !== S.mk.tab)); }
addEventListener('resize', () => { if (S.view === 'mock' && S.mk && S.mk.phase === 'run') applyTab(); });

/* ---------------- actions ---------------- */
function markSeen(stId, stepId) { const p = P(); const l = p.lessons[stId] || (p.lessons[stId] = { seen: {}, done: null }); l.seen = l.seen || {}; if (!l.seen[stepId]) { l.seen[stepId] = now(); save(); } }
/* Re-render without moving the page, keeping any instrument card that is open */
function ppRe() { const y = scrollY, op = $$('.icard .ans').map(e => !e.classList.contains('hide')); render(); $$('.icard .ans').forEach((e, i) => { if (op[i]) { e.classList.remove('hide'); const b = e.previousElementSibling; b.setAttribute('aria-expanded', 'true'); const l = b.querySelector('.muted'); if (l) l.textContent = ''; } }); scrollTo(0, y); }
function openStation(id, mode, step) { S.rh = null; S.rhOnly = null; go('station', { st: id, mode: mode || 'learn', step: step || null, rot: ST(id).rot, kind: ST(id).kind, open: step ? { [step]: true } : {} }); if (step) setTimeout(() => { const el = $('#st-' + step); if (el) el.scrollIntoView({ block: 'start' }); }, 30); }
const A = {
  back: () => back(), home: () => { stack.length = 0; go('home', {}, false); },
  profiles: () => go('profiles'), backup: () => go('backup'), curr: () => go('curr'), progress: () => go('progress'), review: () => go('review'),
  pickprofile: d => { Store.data.current = d.id; save(); stack.length = 0; go('home', {}, false); },
  openrot: d => go('rot', { rot: d.id }),
  openlist: d => go('list', { rot: S.rot, kind: d.k }),
  pplist: d => go('pplist', { rot: S.rot, kind: d.k }),
  openpp: d => { S.ppPrac = null; go('pp', { pp: d.id, rot: PPI(d.id).rot, kind: PPI(d.id).kind }); },
  ppprac: () => { S.ppPrac = { t0: now(), marks: {}, open: {}, un: {}, rev: {} }; render(); window.scrollTo(0, 0); },
  pprand: () => { const p = P(), cur = S.pp, all = ppOf(S.rot, S.kind); let xs = all.filter(x => x.id !== cur && !p.pp[x.id]); if (!xs.length) xs = all.filter(x => x.id !== cur); if (!xs.length) xs = all; if (!xs.length) return; const x = xs[Math.floor(Math.random() * xs.length)], push = S.view !== 'pp'; go('pp', { pp: x.id, rot: x.rot, kind: x.kind, ppPrac: { t0: now(), marks: {}, open: {}, un: {}, rev: {} } }, push); },
  ppagain: d => { const x = PPI(d.id); go('pp', { pp: x.id, rot: x.rot, kind: x.kind, ppPrac: { t0: now(), marks: {}, open: {}, un: {}, rev: {} } }); },
  ppgot: d => { const p = P(), r = p.pp[d.id]; if (r) r.miss = (r.miss || []).filter(i => i !== +d.i); save(); const y = scrollY; render(); scrollTo(0, y); },
  fixes: () => go('fixes'),
  ppstudy: () => { clearInterval(ppTimer); S.ppPrac = null; render(); window.scrollTo(0, 0); },
  ppans: d => { const st = S.view === 'spot' ? S.spot : S.ppPrac; st.open[d.i] = !st.open[d.i]; if (st.open[d.i]) st.un[d.i] = 1; ppRe(); },
  ppunlock: d => { const st = S.view === 'spot' ? S.spot : S.ppPrac; st.un[d.i] = 1; ppRe(); },
  pprev: d => { S.ppPrac.rev[d.g] = 1; ppRe(); },
  ppmark: d => { S.ppPrac.marks[d.i] = d.v; ppRe(); },
  ppdone: () => { const x = PPI(S.pp), m = S.ppPrac.marks, n = (x.qs || []).filter(q => q.past).length, ks = Object.keys(m); if (!ks.length) { toast('Mark at least one question first: Got it or Missed'); return; } const ok = ks.filter(i => m[i] === 'y').length, p = P(); p.pp[x.id] = { ts: now(), ok, n, miss: ks.filter(i => m[i] === 'n').map(Number) }; save(); clearInterval(ppTimer); S.ppPrac = null; toast(`Saved: ${ok}/${n}`); render(); window.scrollTo(0, 0); },
  spot: d => { const deck = spotDeck(d.rot); if (!deck.length) { toast('No pictures yet'); return; } go('spot', { spot: { deck, i: 0, show: false, open: {}, un: {}, rot: d.rot || null } }); },
  spotshow: () => { S.spot.show = true; ppRe(); },
  spotnext: () => { S.spot.i = (S.spot.i + 1) % S.spot.deck.length; S.spot.show = false; S.spot.open = {}; S.spot.un = {}; render(); window.scrollTo(0, 0); },
  openst: d => openStation(d.id, d.mode),
  continue: () => { const p = P(), l = p.last; if (l && l.st && ST(l.st)) openStation(l.st, l.mode === 'mock' ? 'mock' : l.mode, l.step); else A.rec(); },
  rec: () => { const r = recommend(P()); if (r.act === 'openst') openStation(r.st, r.mode); else if (r.act === 'startmock') startMock(r.mock); else if (r.act === 'rehmissed') A.rehatt({ id: r.att }); else go('review'); },
  partner: () => { const p = P(); const r = recommend(p); let sugg = r.act === 'startmock' ? D.mocks[r.mock] : null; if (!sugg) { const last = p.last && p.last.st; const ms = last ? mocksOf(last) : []; sugg = (ms.length ? ms : D.mockOrder.map(i => D.mocks[i])).find(m => !p.attempts.some(a => a.mock === m.id)) || D.mocks[D.mockOrder[0]]; } pickMockModal(sugg); },
  mode: d => { S.mode = d.m; S.rh = null; S.rhOnly = null; remember(); render(); window.scrollTo(0, 0); },
  lv: d => { S.lv = d.v; render(); }, lv2: d => { S.mode = 'learn'; S.lv = 'rapid'; render(); },
  ar: () => { Store.data.prefs.ar = !Store.data.prefs.ar; save(); render(); },
  arq: d => { S.arOpen = S.arOpen || {}; S.arOpen[d.k] = !S.arOpen[d.k]; const y = scrollY; render(); scrollTo(0, y); },
  complete: () => { const p = P(); const l = p.lessons[S.st] || (p.lessons[S.st] = { seen: {}, done: null }); l.done = now(); save(); toast('Lesson marked complete'); render(); },
  t30: () => { let t = 30; const el = $('#t30'); clearInterval(window.__t30); el.textContent = '0:30'; window.__t30 = setInterval(() => { t--; if (el.isConnected) el.textContent = ftime(t); if (t <= 0) { clearInterval(window.__t30); if (el.isConnected) { el.textContent = 'Time!'; el.classList.add('over'); } } }, 1000); },
  simpick: d => { S.sim[S.st].picked = +d.i; const y = scrollY; render(); scrollTo(0, y); },
  simretry: () => { S.sim[S.st].picked = null; render(); },
  simnext: () => { const s = ST(S.st), st = S.sim[S.st], node = s.sim.nodes[st.node], c = node.ch[st.picked]; st.log.push({ pt: node.pt, q: c.q, fb: c.fb }); st.node = c.go || null; st.picked = null; const y = scrollY; render(); scrollTo(0, y); },
  simreset: () => { delete S.sim[S.st]; render(); },
  hint: () => { S.rh.hint = true; render(); }, reveal: () => { S.rh.rev = true; render(); },
  rate: d => { const r = S.rh; r.res[r.ids[r.i]] = d.v; markSeen(S.st, r.ids[r.i]); r.i++; r.rev = false; r.hint = false; render(); window.scrollTo(0, 0); },
  rhagain: d => { const miss = d.only ? S.rh.ids.filter(id => S.rh.res[id] !== 'g') : null; S.rhOnly = miss; S.rh = null; render(); },
  gostep: d => { S.mode = 'learn'; S.lv = 'full'; S.step = d.id; S.open = { [d.id]: true }; render(); setTimeout(() => { const el = $('#st-' + d.id); el && el.scrollIntoView(); }, 30); },
  gostepst: d => openStation(d.st, 'learn', d.id),
  rehatt: d => { const [a] = findAttempt(d.id); const m = D.mocks[a.mock]; const ids = [...new Set(m.check.filter(c => a.scores[c.id] !== 'd' && c.step).map(c => c.step))].filter(id => stepOf(ST(m.st), id)); stopTimer(); stack.length = 0; S = { view: 'home' }; go('station', { st: m.st, mode: 'rehearse', rot: ST(m.st).rot, kind: ST(m.st).kind }); S.rhOnly = ids.length ? ids : null; S.rh = null; render(); },
  rehst: d => { const p = P(); const ids = [...new Set(openMissed(p).filter(x => x.st === d.st && x.step).map(x => x.step))].filter(id => stepOf(ST(d.st), id)); go('station', { st: d.st, mode: 'rehearse', rot: ST(d.st).rot, kind: ST(d.st).kind }); S.rhOnly = ids.length ? ids : null; S.rh = null; render(); },
  clearmiss: d => { const p = P(); if (p.missed[d.k]) p.missed[d.k].cleared = now(); save(); render(); },
  startmock: d => startMock(d.id || d.mock),
  openatt: d => go('att', { att: d.id }),
  mklang: d => { Store.data.prefs.mklang = d.v; save(); const y = scrollY; render(); window.scrollTo(0, y); },
  mkmode: d => { S.mk.mode = d.v; render(); },
  mktime: d => { S.mk.secs = Math.max(60, Math.min(30 * 60, S.mk.secs + +d.d)); render(); },
  mkbegin: () => { S.mk.phase = S.mk.mode === 'partner' ? 'cover1' : 'door'; render(); window.scrollTo(0, 0); },
  mkph: d => { S.mk.phase = d.p; render(); window.scrollTo(0, 0); },
  mkgo: () => { S.mk.t0 = now(); S.mk.phase = S.mk.mode === 'partner' ? 'run' : 'solo'; render(); window.scrollTo(0, 0); },
  mktab: d => { S.mk.tab = d.v; $$('.tabsonly button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === d.v)); applyTab(); },
  vplay: (d, el) => { const box = el.closest('.vplayer'); if (!box) return; box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(d.y)}?start=${parseInt(d.t, 10) || 0}&rel=0&playsinline=1&autoplay=1" title="Technique video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`; },
  tp: (d, el) => { const ans = el.nextElementSibling; const open = ans.classList.toggle('hide') === false; el.setAttribute('aria-expanded', open); const lab = el.querySelector('.muted'); if (lab) lab.textContent = open ? '' : 'tap'; },
  sc: (d, el) => { const id = el.closest('[data-ck]').dataset.ck; S.mk.scores[id] = d.v; el.parentElement.querySelectorAll('.d,.p,.m').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === d.v)); },
  flag: (d, el) => { const id = el.closest('[data-ck]').dataset.ck; S.mk.flags[id] = !S.mk.flags[id]; el.setAttribute('aria-pressed', !!S.mk.flags[id]); },
  mkfinish: finishMock,
  swap: () => { const k = S.mk; const other = Object.keys(Store.data.profiles).find(id => id !== k.cand); Store.data.current = other; save(); const m = D.mocks[k.id]; const next = nextCase(m, other); toast(`Now ${Store.data.profiles[other].name} is the candidate`); stack.length = 0; S = { view: 'home' }; startMock(next.id); },
  fresh: () => { const k = S.mk; const m = D.mocks[k.id]; const next = nextCase(m, k.cand, true); stack.length = 0; S = { view: 'home' }; startMock(next.id); },
  addpartner: () => go('profiles'),
  exp: d => doExport(d.id), copyexp: () => { const t = $('#exptext'); t.select(); (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => toast('Copied'), () => { document.execCommand && document.execCommand('copy'); toast('Selected — copy it'); }); },
  impcheck: () => checkImport($('#imptext').value), impdo: doImport,
  undoimp: () => modal('Undo last import?', '<p>This device will return to exactly how it was before the last import.</p>', [['Cancel', null], ['Undo import', () => { try { const t = localStorage.getItem(KEY + '-preimport'); Store.data = migrate(JSON.parse(t)); localStorage.removeItem(KEY + '-preimport'); Store.save(); toast('Import undone'); render(); } catch (e) { toast('Could not undo'); } }]]),
  ren: d => { const p = Store.data.profiles[d.id]; modal('Rename profile', `<input type="text" id="rn" value="${esc(p.name)}" maxlength="40">`, [['Cancel', null], ['Save', m => { const v = m.querySelector('#rn').value.trim(); if (!v) return false; p.name = v; save(); render(); }]]); },
  del: d => { const p = Store.data.profiles[d.id]; modal(`Delete ${p.name}?`, `<p>This permanently removes ${p.attempts.length} attempts from this device. Back up first if unsure. Type the name to confirm.</p><input type="text" id="dn" autocomplete="off">`, [['Cancel', null], ['Delete', m => { if (m.querySelector('#dn').value.trim() !== p.name) { toast('Name did not match'); return false; } delete Store.data.profiles[d.id]; if (Store.data.current === d.id) Store.data.current = Object.keys(Store.data.profiles)[0] || null; Store.save(); render(); }]]); },
  pickcase: d => { document.querySelector('.modal') && document.querySelector('.modal').remove(); startMock(d.id); }
};
function nextCase(m, pid, sameStation) {
  const p = Store.data.profiles[pid]; const tried = new Set(p.attempts.map(a => a.mock));
  const pool = sameStation ? mocksOf(m.st) : mocksOfRot(ST(m.st).rot);
  return pool.find(x => x.id !== m.id && !tried.has(x.id)) || pool.find(x => x.id !== m.id) || mocksOfRot(ST(m.st).rot).find(x => x.id !== m.id) || m;
}
function pickMockModal(sugg) {
  const p = P();
  const html = `<p class="small muted">Case titles are neutral. Pick one, or take the suggestion.</p>${sugg ? `<button class="btn pri wide" data-act="pickcase" data-id="${sugg.id}">Suggested: ${esc(caseTitle(sugg))}</button>` : ''}
  <div style="max-height:50vh;overflow:auto;margin-top:10px">${D.rots.map(r => { const ms = mocksOfRot(r.id); return ms.length ? `<h4>${esc(r.name)}</h4>${ms.map(m => `<button class="item" style="margin:6px 0" data-act="pickcase" data-id="${m.id}"><span class="grow"><span class="t" style="font-size:16px">${esc(caseTitle(m))} ${NEWC(m)}</span><span class="d" style="display:block">${esc(kindName(ST(m.st).kind))}${p.attempts.some(a => a.mock === m.id) ? ' · done before' : ''}</span></span></button>`).join('')}` : ''; }).join('')}</div>`;
  modal('Practice with a partner', html, [['Close', null]]);
}

document.addEventListener('click', e => {
  const a = e.target.closest('[data-act]'); if (!a) return;
  if (a.tagName === 'A') e.preventDefault();
  const f = A[a.dataset.act]; if (f) { e.preventDefault(); f(a.dataset, a); }
});
document.addEventListener('toggle', e => {
  const d = e.target; if (!d.matches || !d.matches('details.step')) return;
  S.open = S.open || {}; S.open[d.dataset.step] = d.open;
  if (d.open) { markSeen(S.st, d.dataset.step); S.step = d.dataset.step; remember(); }
}, true);
document.addEventListener('submit', e => {
  const f = e.target; if (f.dataset.form === 'newprofile') { e.preventDefault(); const n = f.n.value.trim(); if (!n) return; const id = uid('p'); Store.data.profiles[id] = normProfile({ id, name: n, created: now() }); Store.data.current = id; Store.save(); stack.length = 0; toast(`Profile created for ${n}`); go('home', {}, false); }
});
document.addEventListener('input', e => {
  const t = e.target, k = t.dataset.input;
  if (k === 'search') { const q0 = t.value.trim().toLowerCase(); const pr = q0.length < 2 ? [] : D.ppOrder.map(PPI).filter(x => (x.title + ' ' + (x.sub || '') + ' ' + ROT(x.rot).name + ' ' + (x.keys || '')).toLowerCase().includes(q0)).slice(0, 6); setTimeout(() => { const el = $('#qres'); if (el && pr.length) el.insertAdjacentHTML('beforeend', pr.map(ppItem).join('')); }, 0); }
  if (k === 'search') { const q = t.value.trim().toLowerCase(); const r = q.length < 2 ? [] : D.order.map(ST).filter(s => (s.title + ' ' + (s.sub || '') + ' ' + ROT(s.rot).name + ' ' + (s.keys || '')).toLowerCase().includes(q)).slice(0, 12); $('#qres').innerHTML = r.map(s => `<button class="item" data-act="openst" data-id="${s.id}"><span class="grow"><span class="t">${esc(s.title)}</span><span class="d" style="display:block">${esc(ROT(s.rot).name)} · ${kindName(s.kind)}</span></span></button>`).join(''); }
  if (k === 'tpfind') { const q = t.value.toLowerCase(); $$('#tplist .topic').forEach(el => el.classList.toggle('hide', !!q && !el.textContent.toLowerCase().includes(q))); }
});
document.addEventListener('change', e => {
  const t = e.target, k = t.dataset.input;
  if (k === 'cand') { S.mk.cand = t.value; }
  if (k === 'impfile' && t.files[0]) { const r = new FileReader(); r.onload = () => { $('#imptext').value = r.result; checkImport(r.result); }; r.readAsText(t.files[0]); }
});

/* ---------------- update check (hosted copies only) ---------------- */
const BUILD = window.OSCE_BUILD || '';
let updAsked = false;
async function checkUpdate() {
  if (!BUILD || updAsked || !/^https?:/.test(location.protocol)) return;
  try {
    const r = await fetch(location.pathname + '?check=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return;
    const m = (await r.text()).match(/name="osce-build" content="([^"]+)"/);
    if (!m || m[1] === BUILD) return;
    if (S.view === 'mock' && S.mk && ['door', 'run', 'solo'].includes(S.mk.phase)) return; // never interrupt a running station
    updAsked = true;
    modal('Update available', '<p>A newer version of the study site is ready. Your progress is saved on this device and is kept.</p>', [['Later', null], ['Update now', () => { try { Store.save(); } catch (e) {} location.replace(location.pathname + '?v=' + encodeURIComponent(m[1])); }]]);
  } catch (e) { /* offline or not hosted — ignore */ }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkUpdate(); });
setTimeout(checkUpdate, 1500);

/* ---------------- boot ---------------- */
Store.load();
window.__OSCE_TEST = { Store, D, S: () => S, go, render };
S = { view: P() ? 'home' : 'profiles' };
render();
if (P() && P().last && P().last.st && ST(P().last.st)) setTimeout(() => toast('Tip: “Continue studying” returns you to where you stopped'), 600);
}
