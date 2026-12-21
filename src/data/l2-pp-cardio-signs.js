/* Past papers · Cardiology and clinical signs (Q04). */
const L = OSCE.h223.L;
const P = (f, alt, from, spot) => ({ src: 'assets/pp/' + f + '.jpg', alt, credit: 'From ' + from, spot });
const F214 = 'MED221 Drive · 214 2nd semester OSCE stations', F218 = 'MED221 Drive · 218 1st semester OSCE stations';

OSCE.pp({
  id: 'dx-arcus', kind: 'dx', rot: 'cardio', title: 'Corneal arcus', sub: 'Picture station: name the sign and its causes',
  asked: ['214', '215–219'], from: ['MED221 · 214 2nd semester OSCE stations', 'MED221 · 215–219 Medicine OSCE stations'],
  scenario: 'Name the sign shown in the picture and list its causes.',
  img: [P('arcus', 'Close-up photo of the eye', F214, '**Corneal arcus**: grey-white ring at the edge of the cornea. In a younger patient: check lipids (familial hypercholesterolaemia).')],
  describe: ['Say where it is: a grey-white ring at the **edge of the cornea**, with a clear zone between it and the limbus.', 'Say if it is complete or partial (usually starts above and below).', 'Look at the age: under 50 it suggests hyperlipidaemia.'],
  qs: [
    { past: 1, q: 'Name the sign.', a: '**Corneal arcus** (arcus senilis / arcus lipoides): lipid deposit in the peripheral cornea.', ref: 'Macleod’s Clinical Examination, 14th ed. — Cardiovascular system' },
    { past: 1, q: 'What are its causes?', a: 'Age (arcus senilis, common after 60, usually harmless). In a younger patient: **hypercholesterolaemia**, especially familial hypercholesterolaemia. Check a fasting lipid profile.', ref: 'Macleod’s Clinical Examination, 14th ed.' },
    { q: 'What other signs of hyperlipidaemia would you look for?', a: '**Xanthelasma** (yellow plaques on the eyelids) and **tendon xanthomata** (Achilles, extensor tendons of the hand: familial hypercholesterolaemia).', ref: 'Macleod’s Clinical Examination, 14th ed.' }
  ],
  traps: ['Do not confuse it with a **Kayser–Fleischer ring** (copper, brown-green, Wilson disease, at the limbus with no clear zone).'],
  keys: 'arcus senilis lipid cholesterol eye xanthelasma'
});

OSCE.pp({
  id: 'dx-ie', kind: 'dx', rot: 'cardio', title: 'Infective endocarditis: skin and nail signs', sub: 'Osler nodes, Janeway lesions, splinter haemorrhages',
  asked: ['218', '215–219'], from: ['MED221 · 218 1st semester OSCE stations (Fig. 1–3)', 'MED221 · 215–219 Medicine OSCE stations'],
  scenario: 'Three pictures. What do they indicate? Tell the lesions apart and give three risk factors.',
  img: [P('ie-osler', 'Finger pulp and sole of the foot', F218, '**Osler nodes**: tender red-purple nodules on the finger and toe pulps (immune complexes). Infective endocarditis.'),
    P('ie-splinter', 'Nail of a finger', F218, '**Splinter haemorrhages**: thin dark-red lines in the nail bed, along the nail. Non-specific; in endocarditis, often several.'),
    P('ie-janeway', 'Palm of the hand', F218, '**Janeway lesion**: painless flat red macule on the palm or sole (septic microemboli). Infective endocarditis.')],
  describe: ['**Osler nodes:** small, raised, **painful**, red-purple nodules on the **pulps** of fingers and toes. Cause: immune complex vasculitis.', '**Janeway lesions:** flat, **painless**, red macules on the **palms and soles** (thenar and hypothenar eminences). Cause: septic emboli.', '**Splinter haemorrhages:** linear dark-red streaks in the nail bed, parallel to the nail. Also from trauma (manual workers), so they are not specific.', 'Mnemonic: **O**sler = **O**uch (painful). Janeway = painless.'],
  qs: [
    { past: 1, q: 'What do these pictures indicate?', a: 'Peripheral (vascular and immunological) signs of **infective endocarditis**: Osler nodes, splinter haemorrhages and a Janeway lesion. Others: **Roth spots** (retina), clubbing (late), splenomegaly, microscopic haematuria.', ref: 'ESC Guidelines for the management of endocarditis (2023)' },
    { past: 1, q: 'How do you tell them apart?', a: 'By **pain and site**: **Osler nodes are painful, raised, on the finger or toe pulps** (immune). **Janeway lesions are painless, flat, on the palms and soles** (emboli). **Splinter haemorrhages are in the nail bed**.', ref: 'Macleod’s Clinical Examination, 14th ed.' },
    { past: 1, q: 'Give three risk factors for infective endocarditis.', a: L('**Prosthetic heart valve** or previous endocarditis.', '**Rheumatic or congenital heart disease** (and valve disease in older people).', '**Injecting drug use** (right-sided, tricuspid valve).', 'Poor dental hygiene and dental procedures; **intravascular devices** (pacemakers, lines); **haemodialysis**; diabetes and immunosuppression.'), ref: 'ESC Guidelines for the management of endocarditis (2023)' },
    { q: 'How do you confirm the diagnosis?', a: L('**Three sets of blood cultures** from separate sites **before antibiotics**.', '**Echocardiography:** transthoracic first, then **transoesophageal** (better for prosthetic valves, abscess).', 'Use the **Duke criteria** (2023 Duke–ISCVID or ESC 2023 version): major = positive cultures with typical organisms + evidence on imaging.'), ref: 'ESC Guidelines for the management of endocarditis (2023)' }
  ],
  traps: ['Splinter haemorrhages alone do not prove endocarditis.', 'Never start antibiotics before the blood cultures unless the patient is septic.'],
  link: 'cv-ex-cvs', keys: 'infective endocarditis Osler nodes Janeway lesions splinter haemorrhages Roth spots Duke criteria'
});

OSCE.pp({
  id: 'dx-signs-hands', kind: 'dx', rot: 'cardio', title: 'Hand signs: clubbing, palmar erythema, rheumatoid hand', sub: 'Name the sign and list 4 causes',
  asked: ['214', '215–219'], from: ['MED221 · 214 2nd semester OSCE stations', 'MED221 · 215–219 Medicine OSCE stations'],
  scenario: '“Name the sign in the picture and list four causes.” The three past pictures were finger clubbing, palmar erythema and rheumatoid hands.',
  img: [P('sign-clubbing', 'Photo of the fingers', F214, '**Finger clubbing**: loss of the angle between nail and nail fold, increased curvature, bulbous fingertips.'),
    P('sign-palmar-erythema', 'Photo of the palm', F214, '**Palmar erythema**: redness of the thenar and hypothenar eminences.'),
    P('sign-ra-hand', 'Photo of both hands', F214, '**Rheumatoid hands**: ulnar deviation at the MCP joints, swan-neck and boutonnière deformities, swollen MCP and PIP joints, muscle wasting.')],
  describe: ['**Clubbing:** look from the side: loss of the nail-fold angle; **Schamroth’s window** is lost when the two index nails are placed back to back; fluctuant nail bed; bulbous fingertip.', '**Palmar erythema:** redness of the thenar and hypothenar eminences, sparing the centre of the palm.', '**Rheumatoid hand:** symmetrical swelling of MCP and PIP joints (DIP joints spared), ulnar deviation, swan-neck, boutonnière, Z-thumb, wasting of small muscles, rheumatoid nodules at the elbow.'],
  qs: [
    { past: 1, q: 'Picture 1: name the sign and list 4 causes.', a: L('**Finger clubbing.**', '**Lung:** lung cancer, bronchiectasis, cystic fibrosis, lung abscess or empyema, idiopathic pulmonary fibrosis.', '**Heart:** infective endocarditis, cyanotic congenital heart disease.', '**Gut and liver:** inflammatory bowel disease, cirrhosis, coeliac disease.', '**Others:** Graves disease (thyroid acropachy), familial.'), ref: 'Macleod’s Clinical Examination, 14th ed.; Talley & O’Connor’s Clinical Examination, 9th ed.' },
    { past: 1, q: 'Picture 2: name the sign and list 4 causes.', a: L('**Palmar erythema.**', '**Liver cirrhosis** (chronic liver disease), **pregnancy**, **thyrotoxicosis**, **rheumatoid arthritis**, **polycythaemia**, oestrogen therapy (oral contraceptive pill).'), ref: 'Macleod’s Clinical Examination, 14th ed.' },
    { past: 1, q: 'Picture 3: name the deformities.', a: L('**Rheumatoid arthritis hand:**', '**Ulnar deviation of the fingers** at the MCP joints.', '**Swan-neck deformity** (PIP hyperextension, DIP flexion).', '**Boutonnière deformity** (PIP flexion, DIP hyperextension).', '**Z-shaped thumb.**', '**Radial deviation of the wrist**, volar subluxation at the MCP joints, wasting of the small hand muscles.'), ref: 'Talley & O’Connor’s Clinical Examination, 9th ed. — The rheumatological examination' },
    { q: 'Which lung diseases do not cause clubbing?', a: '**COPD and asthma** do not cause clubbing. Clubbing in a COPD patient suggests a new problem such as **lung cancer** or bronchiectasis.', ref: 'Macleod’s Clinical Examination, 14th ed.' }
  ],
  traps: ['Rheumatoid arthritis spares the **DIP** joints; DIP involvement suggests osteoarthritis (Heberden’s nodes) or psoriatic arthritis.'],
  link: 'mk-ex-hand', keys: 'clubbing palmar erythema rheumatoid hand swan neck boutonniere ulnar deviation Z thumb signs'
});

OSCE.pp({
  id: 'dx-mr-valve', kind: 'dx', rot: 'cardio', title: 'Severe mitral regurgitation in a young man: valve surgery', sub: 'Mechanical or biological valve?',
  asked: ['218'], from: ['MED221 · 218 1st semester OSCE stations (cardiac surgery data station)', 'Cardiac Surgery OSCE checklist, MED222'],
  scenario: 'A **35-year-old man** has **severe mitral regurgitation**. How will you treat him? What types of valve are there, with their advantages and disadvantages? What causes MR? Which valve is best for him?',
  img: [],
  describe: ['Find the cause of MR first (it decides whether the valve can be repaired).', 'Compare valve types on three points: **durability, anticoagulation, and the patient’s age and plans** (pregnancy, bleeding risk, wish to avoid warfarin).'],
  qs: [
    { past: 1, q: 'How will you treat him?', a: 'Symptomatic severe MR, or LV dysfunction or dilatation, needs **surgery**. The 218 answer was **valve replacement**. Current guidelines prefer **mitral valve repair** when a durable repair is possible (especially degenerative MR); **replacement** when it is not (often in rheumatic valves). Medical treatment (diuretics, ACE inhibitor, beta-blocker) treats symptoms but does not fix the valve.', ref: 'ESC/EACTS Guidelines for valvular heart disease (2021)' },
    { past: 1, q: 'What types of prosthetic valve are there?', a: '**Mechanical** (bileaflet, tilting disc) and **biological (bioprosthetic: porcine or bovine tissue)**.', ref: 'ESC/EACTS Guidelines for valvular heart disease (2021)' },
    { past: 1, q: 'Advantages and disadvantages of each?', a: L('**Mechanical: lasts for life** (very durable), but needs **lifelong warfarin** (INR monitoring, bleeding risk), warfarin is harmful in pregnancy, and the valve clicks.', '**Biological: no lifelong anticoagulation** (about 3 months), but it **degenerates** (10–15 years, faster in the young), so a **reoperation** is likely.'), ref: 'ESC/EACTS Guidelines for valvular heart disease (2021)' },
    { past: 1, q: 'What are the causes of MR?', a: L('**Primary (the valve itself):** **rheumatic heart disease** (commonest in our region), **mitral valve prolapse** (degenerative, myxomatous), **infective endocarditis**, congenital cleft, connective tissue disease (Marfan).', '**Secondary (the ventricle):** ischaemic heart disease, dilated cardiomyopathy.', '**Acute:** papillary muscle rupture after MI, chordal rupture, endocarditis.'), ref: 'ESC/EACTS Guidelines for valvular heart disease (2021)' },
    { past: 1, q: 'Which valve is best for this patient?', a: 'The 218 answer: **mechanical**, because he is young and it is **more durable**, avoiding a second operation. ESC 2021 favours a mechanical valve in the mitral position under about **65 years** if there is no contraindication to anticoagulation and the patient agrees. A woman planning pregnancy might choose a biological valve.', ref: 'ESC/EACTS Guidelines for valvular heart disease (2021)' }
  ],
  added: [{ t: 'Repair before replacement', body: 'For degenerative MR (prolapse), **repair** beats replacement: better survival and no prosthesis. Rheumatic valves are harder to repair, which is why replacement is common in Saudi patients.', ref: 'ESC/EACTS Guidelines for valvular heart disease (2021)' }],
  traps: ['DOACs are **not** used for mechanical valves: warfarin only.'],
  link: 'cv-ex-cvs', keys: 'mitral regurgitation valve replacement repair mechanical bioprosthetic warfarin rheumatic'
});
