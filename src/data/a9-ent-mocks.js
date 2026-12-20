/* ENT mock cases — fictional, written for practice. */
const H = (id, t, step, why, s) => ({ id, t, step, why, s: s ? 1 : 0 });
const EX = (steps) => [...OSCE.exOpen(), ...steps, ...OSCE.exClose()];
const EARCHK = () => EX([H('insp', 'Inspects pinna incl. behind the ear', 'insp', 'Scars, mastoiditis.'), H('palp', 'Palpates tragus/mastoid/nodes after asking about pain', 'palp', 'Otitis externa, mastoiditis.'), H('oto', 'Otoscopy technique (normal ear first, pinna up/back, hand braced)', 'oto', 'Safe, adequate view.', 1), H('wh', 'Whisper test with masking', 'whisper', 'Screens hearing.'), H('rinne', 'Rinne performed correctly', 'tf', 'Conductive vs sensorineural.'), H('weber', 'Weber performed and interpreted', 'tf', 'Lateralisation.')]);
OSCE.mock({ id: 'm-et-ear-1', st: 'et-ex-ear', title: 'Case 1 · 30-year-old man · blocked ear', level: 1,
  door: { setting: 'ENT clinic', who: 'Mr Majed, 30', task: 'Examine the ears and present your findings.', extra: 'The examiner will provide findings.' },
  dx: 'Left otitis media with effusion — conductive hearing loss', act: 'Seated.',
  find: [['Pinna / behind ear', 'Normal both sides; non-tender.'], ['Right otoscopy', 'Pearly grey TM, cone of light present.'], ['Left otoscopy', 'Dull, retracted TM, air–fluid level with bubbles, no light reflex.'], ['Whisper', 'Fails on left; normal right.'], ['Rinne', 'Left: bone > air (negative). Right: air > bone (positive).'], ['Weber', 'Lateralises to the left.']],
  check: EARCHK(),
  model: 'Normal pinnae. Left tympanic membrane is **dull and retracted with an air–fluid level**; right is normal. Left whisper test failed; **Rinne negative on the left, Weber lateralises to the left**. **Left conductive hearing loss from otitis media with effusion.** In an adult with unilateral effusion I would examine the postnasal space by nasendoscopy; audiometry and tympanometry (type B).',
  teach: '', viva: [] });
OSCE.mock({ id: 'm-et-ear-2', st: 'et-ex-ear', title: 'Case 2 · 52-year-old woman · hearing loss and tinnitus', level: 2,
  door: { setting: 'ENT clinic', who: 'Mrs Huda, 52', task: 'Examine the ears and present your findings.', extra: 'The examiner will provide findings.' },
  dx: 'Right unilateral sensorineural hearing loss — exclude vestibular schwannoma', act: 'Turns the left ear towards you.',
  find: [['Pinna / behind ear', 'Normal.'], ['Otoscopy', 'Both TMs normal.'], ['Whisper', 'Fails on right.'], ['Rinne', 'Positive both sides (air > bone).'], ['Weber', 'Lateralises to the left.'], ['Cranial nerves (if offered)', 'Reduced right corneal reflex.']],
  check: EARCHK(),
  model: 'Normal pinnae and tympanic membranes. Right whisper test failed; **Rinne positive bilaterally with Weber lateralising to the left** → **right sensorineural hearing loss**. With a reduced right corneal reflex, **a right vestibular schwannoma (cerebellopontine angle lesion) must be excluded** — MRI internal auditory meatus and pure-tone audiometry.',
  teach: 'Same otoscopy-normal start as many cases — Weber goes to the good ear in sensorineural loss.', viva: [] });
OSCE.mock({ id: 'm-et-nose-1', st: 'et-ex-nose', title: 'Case 1 · 40-year-old man · blocked nose and sore throats', level: 1,
  door: { setting: 'ENT clinic', who: 'Mr Faisal, 40', task: 'Examine the nose and throat and present your findings.', extra: 'The examiner will provide findings.' },
  dx: 'Bilateral nasal polyps with chronic tonsillitis', act: 'Mouth-breathing; nasal voice.',
  find: [['External nose', 'Straight; slight broadening of nasal bridge.'], ['Patency', 'Reduced bilaterally.'], ['Smell', 'Cannot identify coffee.'], ['Rhinoscopy', 'Bilateral pale grey glistening masses, insensate to probe; septum central.'], ['Mouth', 'Teeth and gums normal; no ulcers.'], ['Tonsils', 'Enlarged, cryptic with debris, symmetrical; uvula central.'], ['Neck', 'Small tender jugulodigastric nodes bilaterally.']],
  check: EX([H('ext', 'External nose from front/side/above', 'ext', 'Deformity.'), H('pat', 'Patency and smell', 'patency', 'Obstruction.'), H('spec', 'Speculum technique (blades vertical, not on septum)', 'spec', 'Safe rhinoscopy.', 1), H('mouth', 'Systematic oral inspection with gloves', 'mouth', 'Mucosal lesions.'), H('throat', 'Tonsils, uvula, pharynx', 'throat', 'Tonsillar pathology.'), H('bim', 'Mentions bimanual palpation', 'bimanual', 'Floor of mouth.'), H('neck', 'Cervical nodes', 'neck', 'Nodal disease.')]),
  model: 'Mr Faisal has **reduced bilateral nasal airflow and anosmia**, with **bilateral pale grey insensate nasal polyps** and a central septum. Both tonsils are **enlarged and cryptic** with tender jugulodigastric nodes; the oral cavity is otherwise normal. **Chronic rhinosinusitis with nasal polyps, and chronic tonsillitis.** Plan: nasendoscopy, ask about asthma/aspirin sensitivity, intranasal steroids, CT sinuses if surgery considered.',
  teach: '', viva: [] });
