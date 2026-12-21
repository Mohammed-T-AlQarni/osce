/* Past papers · Cardiology signs (Q04 will complete this file). Seed item for the Q01 engine test. */
OSCE.pp({
  id: 'dx-arcus', kind: 'dx', rot: 'cardio', title: 'Corneal arcus', sub: 'Picture station: name the sign and its causes',
  asked: ['214', '215–219'], from: ['MED221 · 214 2nd semester OSCE stations', 'MED221 · 215–219 Medicine OSCE stations'],
  scenario: 'Name the sign shown in the picture and list its causes.',
  img: [],
  describe: ['Say where it is: a grey-white ring at the **edge of the cornea**, with a clear zone between it and the limbus.', 'Say if it is complete or partial (usually starts above and below).', 'Look at the age: under 50 it suggests hyperlipidaemia.'],
  qs: [
    { past: 1, q: 'Name the sign.', a: '**Corneal arcus** (arcus senilis / arcus lipoides): lipid deposit in the peripheral cornea.', ref: 'Macleod’s Clinical Examination, 14th ed. — Cardiovascular system' },
    { past: 1, q: 'What are its causes?', a: 'Age (arcus senilis, common after 60, usually harmless). In a younger patient: **hypercholesterolaemia**, especially familial hypercholesterolaemia. Check a fasting lipid profile.', ref: 'Macleod’s Clinical Examination, 14th ed.' }
  ],
  traps: ['Do not confuse it with a **Kayser–Fleischer ring** (copper, brown-green, Wilson disease, at the limbus with no clear zone).'],
  keys: 'arcus senilis lipid cholesterol eye'
});
