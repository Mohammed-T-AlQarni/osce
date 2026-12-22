/* Content registry. Content files call OSCE.rot / OSCE.station / OSCE.mock / OSCE.source.
   IDs are permanent: never rename a station, step, mock or checklist id once published —
   saved progress refers to them. Add new items with new ids instead. */
window.OSCE = {
  version: '1.0.0',
  rots: [], st: {}, order: [], mocks: {}, mockOrder: [], inv: [], pending: [], notes: [],
  rot(o) { this.rots.push(o); },
  station(o) { if (this.st[o.id]) console.warn('dup station', o.id); this.st[o.id] = o; this.order.push(o.id); },
  mock(o) { if (this.mocks[o.id]) console.warn('dup mock', o.id); this.mocks[o.id] = o; this.mockOrder.push(o.id); },
  source(arr) { this.inv.push(...arr); },
  /* Past-papers update (Dec 2026): data interpretation (kind 'dx') and skill lab (kind 'sk') items. See HANDOFF §10.3. */
  ppd: {}, ppOrder: [], came: {}, cameSrc: {},
  pp(o) { if (this.ppd[o.id]) console.warn('dup pp', o.id); o.pp = 1; this.ppd[o.id] = o; this.ppOrder.push(o.id); },
  /* Mandatory examiner questions: one on investigations (ix) and one on management (mx) per mock.
     {from: n} promotes the mock's existing viva question n instead of adding a new one. */
  _insp: [], _vids: [],
  /* Added walkthrough content (inspection by area; verified technique videos with say-lines). */
  insp(st, step, o) { this._insp.push([st, step, o]); },
  vids(st, step, arr) { this._vids.push([st, step, arr]); },
  _ar: {}, _arc: {},
  /* Arabic for Study-with-Partner: per-mock overlay, and shared strings keyed by the exact English text. */
  ar(id, o) { this._ar[id] = Object.assign(this._ar[id] || {}, o); },
  arc(o) { Object.assign(this._arc, o); },
  _qs: {},
  qs(id, o) { if (this._qs[id]) console.warn('dup qs', id); this._qs[id] = o; },
  finalize() {
    const findStep = (st, step) => { const s = this.st[st]; if (!s) { console.warn('no station', st); return null; } const x = s.steps.find(z => z.id === step); if (!x) console.warn('no step', st, step); return x; };
    for (const [st, step, o] of this._insp) { const x = findStep(st, step); if (x) x.insp = o; }
    for (const [st, step, arr] of this._vids) { const x = findStep(st, step); if (x) x.vids = (x.vids || []).concat(arr); }
    for (const id of this.mockOrder) {
      const m = this.mocks[id], o = this._qs[id], s = this.st[m.st]; if (!o || !s) continue;
      const used = new Set(); m.qs = [];
      for (const kind of ['ix', 'mx']) {
        let x = o[kind]; if (!x) continue;
        if (typeof x.from === 'number') { const v = (m.viva || [])[x.from]; if (!v) { console.warn('bad from', id, kind); continue; } used.add(x.from); x = { q: v[0], a: v[1] + (x.add ? '\n' + x.add : ''), ref: x.ref }; }
        m.qs.push({ kind, q: x.q, a: x.a, ref: x.ref || '' });
        m.check.push({ id: 'q-' + kind, mq: kind, t: (kind === 'ix' ? 'Investigations question: ' : 'Management question: ') + x.q, step: s.kind === 'hx' ? 'close' : 'end', why: 'Mandatory examiner question — ' + (kind === 'ix' ? 'a plan of investigations, with what you expect to find, is expected after every station.' : 'a safe, prioritised management plan is expected after every station.') });
      }
      if (used.size) m.viva = (m.viva || []).filter((_, i) => !used.has(i));
    }
  },
  /* shared exam opening step (WIPPPPER: wash, introduce, privacy, permission, position, pain, expose, right side) */
  prep(sys, pos, expose, extra) {
    return { id: 'prep', ph: 'Prepare (WIPPPPER)', t: 'Wash, introduce, privacy, permission, position, expose', k: 'Hand hygiene, introduce, confirm ID, explain, consent, ask about pain, chaperone if intimate, ' + pos + ', expose ' + expose + '.',
      do: 'Stand on the **patient’s right**. Wash your hands. Close the curtains. ' + pos + '. Expose ' + expose + ', keeping the patient covered as much as possible (keep a female patient’s chest covered except when you must see or listen).' + (extra ? ' ' + extra : ''),
      say: '“Hello, I’m [name], a medical student. Could you confirm your full name and date of birth? I’d like to examine your ' + sys + ' — it involves looking, feeling and some movements. Is that okay? Do you have any pain anywhere? Please tell me straight away if anything hurts.”',
      err: 'Starting without asking about pain, or over-exposing for too long. Expose, examine, re-cover.' };
  },
  /* standard checklist opening/closing items for exam mocks */
  exOpen(step) { return [{ id: 'wipper', t: 'Hand hygiene, introduces, confirms ID, explains and gains consent, asks about pain', step: step || 'prep', why: 'Consent and pain check are expected before touching any patient.' }, { id: 'expose', t: 'Positions and exposes appropriately, maintaining dignity', step: step || 'prep', why: 'Wrong position or exposure makes signs impossible to elicit and embarrasses the patient.' }]; },
  exClose(step) { return [{ id: 'close', t: 'Thanks patient, covers, washes hands, states completion steps', step: step || 'end', why: 'Completing the examination and dignity are marked in every station.' }, { id: 'present', t: 'Presents findings systematically then gives an interpretation', step: step || 'end', why: 'Describe first, then synthesise — that is what the examiner scores.' }]; },
  hxOpen() { return [{ id: 'intro', t: 'Introduces self, confirms identity, gains consent', step: 'open', why: 'Professional opening and correct patient.' }, { id: 'openq', t: 'Open question; lets the patient speak', step: 'open', why: 'The patient’s own words carry diagnostic clues.' }]; },
  hxClose(extra) { return [{ id: 'ice', t: 'Explores ideas, concerns and expectations', step: 'ice', why: 'Patient-centred care and hidden agendas are scored.' }, { id: 'sum', t: 'Summarises, closes, presents a reasoned differential', step: 'close', why: 'Synthesis, not a list of questions, is what passes.' }].concat(extra || []); }
};
