/* Cardiology mock cases — fictional patients written for practice. Titles are neutral by design. */
const CP_CORE = (extra = []) => [
  { id: 'intro', t: 'Introduces self, confirms name/age, gains consent', step: 'open', why: 'Professional opening and patient identification are expected in every station.' },
  { id: 'open', t: 'Opens with an open question and lets the patient talk', step: 'open', why: 'The patient’s own words (“heavy”, “tearing”, “sharp”) carry diagnostic weight.' },
  { id: 'site', t: 'Asks site and radiation (arm/jaw AND back)', step: 'site', why: 'Radiation separates ischaemia (arm/jaw) from dissection (back).' },
  { id: 'onset', t: 'Asks onset (sudden/gradual) and circumstance (rest/exertion)', step: 'onset', why: 'Rest vs exertion and sudden vs gradual onset are the biggest discriminators between the differentials here.' },
  { id: 'char', t: 'Asks character in an open way', step: 'character', why: 'Heavy vs sharp vs tearing vs burning points to different organs.' },
  { id: 'exac', t: 'Asks aggravating/relieving: exertion, breathing, posture, GTN/antacids', step: 'exac', why: 'Pleuritic and positional features distinguish pericarditis/PE from ischaemia.' },
  { id: 'dur', t: 'Asks duration/timing and severity', step: 'sev', why: 'Duration over 20 minutes at rest makes ACS likely; severity gives a baseline.' },
  { id: 'assoc', t: 'Asks sweating/nausea, breathlessness, palpitations, syncope', step: 'assoc', why: 'Associated features change urgency.' },
  { id: 'pe', t: 'Screens PE risk (immobility, travel, surgery, leg swelling, haemoptysis)', step: 'other', why: 'PE is a must-not-miss differential for chest pain.' },
  { id: 'rf', t: 'Asks cardiovascular risk factors (DM, HTN, lipids, previous IHD)', step: 'pmh', why: 'Risk factors set the pre-test probability of coronary disease.' },
  { id: 'drug', t: 'Asks medications including anticoagulants, and allergies', step: 'drugs', why: 'Anticoagulants/allergies change emergency treatment.', s: 1 },
  { id: 'fh', t: 'Asks family history of premature heart disease with age', step: 'fh', why: 'Premature CAD needs the relative’s age to count.' },
  { id: 'smoke', t: 'Asks smoking and quantifies (pack-years)', step: 'sh', why: 'Smoking is the main modifiable risk factor.' },
  { id: 'ice', t: 'Explores ideas, concerns, expectations', step: 'ice', why: 'Patients with chest pain are often frightened; addressing it is part of safe care.' },
  ...extra,
  { id: 'sum', t: 'Summarises and presents a logical differential', step: 'close', why: 'Examiners assess synthesis, not just question lists.' }
];
OSCE.mock({
  id: 'm-cv-cp-1', st: 'cv-hx-chestpain', title: 'Case 1 · 58-year-old man · chest discomfort', level: 1,
  door: { setting: 'Emergency Department, King Fahd Hospital of the University', who: 'Mr Khalid Al-Harbi, 58', task: 'Take a focused history from this patient with chest pain. You will then present your findings and differential to the examiner.' },
  dx: 'Acute coronary syndrome (likely NSTEMI / anterior MI) with preceding unstable angina',
  act: 'Sit slightly hunched, hand on chest, worried. Answer briefly; you are uncomfortable. Ask once: “Is it my heart?”',
  pt: {
    open: 'I’ve had a pain in my chest for about an hour. It’s very uncomfortable.',
    vol: ['The pain is in the middle of the chest.', 'If asked how you are: sweaty and a bit sick.'],
    topics: [
      ['Site', 'Middle of the chest (makes a fist over the sternum).'],
      ['Radiation', 'Into the left arm and up to the jaw. Not to the back.'],
      ['Onset / what doing', 'Started an hour ago while sitting watching TV; came on over a few minutes.'],
      ['Character', 'Heavy, like a weight pressing on the chest.'],
      ['Duration / constant?', 'Constant since it started; not going away.'],
      ['Severity', '8 out of 10. Not improving.'],
      ['Worse / better', 'Nothing makes it better. Breathing and position make no difference. Has no GTN spray.'],
      ['Previous episodes', 'For 2 weeks, brief tightness climbing stairs to the office, gone in 5 minutes with rest. Never at rest before.'],
      ['Sweating / nausea', 'Yes, sweating a lot and feel sick; not vomited.'],
      ['Breathlessness', 'A little short of breath. Can lie flat normally; no night waking.'],
      ['Palpitations / fainting', 'No.'],
      ['PMH', 'Type 2 diabetes for 10 years; high blood pressure; high cholesterol. Never had a heart attack. No operations.'],
      ['Medications', 'Metformin 1 g twice daily, amlodipine 10 mg. Stopped atorvastatin 6 months ago (“muscle aches”). No blood thinners.'],
      ['Allergies', 'None known.'],
      ['Family history', 'Father died of a heart attack at 52. Mother has diabetes.'],
      ['Smoking', '20 cigarettes a day since age 28 (30 years). Occasional shisha.'],
      ['Alcohol / drugs', 'No.'],
      ['Work / home', 'Accountant, drives to work. Married, 4 children. Very little exercise.']
    ],
    neg: ['tearing pain', 'back pain', 'cough', 'fever', 'coughing blood', 'leg swelling', 'recent travel or surgery', 'heartburn', 'recent viral illness', 'trauma'],
    ice: 'Idea: “I think it’s my heart.” Concern: father died of a heart attack at 52. Expectation: wants to know if he will be OK and whether he needs an operation.'
  },
  check: CP_CORE([{ id: 'prior', t: 'Identifies the recent change from exertional to rest pain', step: 'onset', why: 'Crescendo angina progressing to rest pain is the classic ACS story.' },
    { id: 'urgent', t: 'Verbalises urgency: ECG within 10 min / call for help', step: 'close', s: 1, why: 'Ongoing ischaemic pain is time-critical; delay increases myocardial loss.' }]),
  model: 'Mr Khalid is a 58-year-old diabetic smoker with one hour of central, heavy chest pain at rest, radiating to the left arm and jaw, with sweating and nausea, preceded by two weeks of exertional chest tightness. He has hypertension, untreated hypercholesterolaemia, a 30 pack-year history and a father who died of MI at 52. No features of dissection or PE. **Leading diagnosis: acute coronary syndrome.** Differentials: aortic dissection, PE. I would perform an ECG within 10 minutes, send troponin, and manage per ACS protocol.',
  teach: 'Rest pain after a fortnight of exertional angina = unstable coronary disease until proven otherwise. The statin stopped six months ago is a modifiable risk worth mentioning.',
  viva: [['What would you expect on ECG?', 'Possibly ST elevation (STEMI) or ST depression/T-wave inversion (NSTEMI/UA); a normal ECG does not exclude ACS — repeat ECGs and serial troponin.'], ['What secondary prevention would he need?', 'Antiplatelets as advised, high-intensity statin, ACE inhibitor, beta-blocker, smoking cessation, diabetes and BP optimisation, cardiac rehabilitation.']]
});
OSCE.mock({
  id: 'm-cv-cp-2', st: 'cv-hx-chestpain', title: 'Case 2 · 24-year-old man · chest discomfort', level: 2,
  door: { setting: 'Emergency Department', who: 'Mr Faisal Al-Qahtani, 24', task: 'Take a history from this young man with chest pain and present your differential.' },
  dx: 'Acute pericarditis (post-viral)',
  act: 'Sit leaning forward. When lying back is mentioned, wince. Calm but tired.',
  pt: {
    open: 'My chest has been hurting since yesterday, and it’s worse when I lie down.',
    vol: ['It hurts more when lying flat.'],
    topics: [
      ['Site', 'Centre of the chest, a bit to the left.'],
      ['Radiation', 'Sometimes to the top of the left shoulder (trapezius ridge). Not to the arm or jaw.'],
      ['Onset', 'Started yesterday evening, gradually, while resting.'],
      ['Character', 'Sharp, stabbing.'],
      ['Duration', 'Constant for about 20 hours, with sharper moments.'],
      ['Severity', '6 out of 10.'],
      ['Worse', 'Lying flat, deep breaths, coughing.'],
      ['Better', 'Sitting up and leaning forward. Paracetamol helped a little.'],
      ['Recent illness', 'Sore throat, runny nose and fever about 10 days ago; better now.'],
      ['Breathlessness', 'Only because breathing in hurts.'],
      ['Fever now', 'Felt warm last night.'],
      ['PMH', 'Healthy. No previous heart problems.'],
      ['Medications', 'Paracetamol only. No allergies.'],
      ['Family history', 'No heart disease or sudden death.'],
      ['Smoking / drugs', 'Smokes 5 a day for 3 years (about 0.75 pack-years). No cocaine or other drugs (answer only if asked kindly).'],
      ['Work', 'University student, plays football.']
    ],
    neg: ['sweating', 'vomiting', 'palpitations', 'fainting', 'leg swelling', 'recent travel', 'surgery', 'coughing blood', 'heartburn', 'trauma', 'tearing pain'],
    ice: 'Idea: “Maybe I pulled a muscle playing football?” Concern: exams next week. Expectation: painkillers and to go home.'
  },
  check: CP_CORE([{ id: 'viral', t: 'Asks about recent viral illness', step: 'other', why: 'The viral prodrome is the key clue to pericarditis/myocarditis.' },
    { id: 'pos', t: 'Identifies positional (lying flat/leaning forward) and pleuritic pattern', step: 'exac', why: 'This pattern separates pericarditis from ACS.' },
    { id: 'cocaine', t: 'Asks about recreational drugs non-judgementally', step: 'drugs', why: 'Cocaine-induced ischaemia is a key cause of chest pain in young men.' }]),
  model: 'Mr Faisal is a 24-year-old student with 20 hours of sharp central chest pain, worse lying flat and on inspiration, relieved by sitting forward, radiating to the left trapezius ridge, ten days after an upper respiratory infection, with low-grade fever. No exertional features, sweating, syncope or PE risk factors. **Most likely acute pericarditis.** Differentials: myocarditis, pneumothorax, PE, musculoskeletal pain. I would examine for a pericardial rub and arrange an ECG (saddle-shaped ST elevation, PR depression), troponin, inflammatory markers and an echocardiogram for effusion.',
  teach: 'A similar opening to Case 1 (chest pain at rest) but sharp, positional pain after a virus in a young man changes the diagnosis and urgency.',
  viva: [['What ECG changes are typical?', 'Widespread concave (saddle) ST elevation with PR depression; may evolve to T-wave inversion.'], ['What complication must you exclude?', 'Pericardial effusion/tamponade (hypotension, raised JVP, muffled heart sounds, pulsus paradoxus) and myocarditis (raised troponin, heart failure).']]
});
OSCE.mock({
  id: 'm-cv-cp-3', st: 'cv-hx-chestpain', title: 'Case 3 · 63-year-old man · chest discomfort', level: 2,
  door: { setting: 'Emergency Department resuscitation bay', who: 'Mr Saeed Al-Dossary, 63', task: 'Take a focused history and present your findings. Say what you would do if the patient deteriorates.' },
  dx: 'Acute aortic dissection (type A suspected)',
  act: 'Very distressed, restless, holding back between shoulder blades. If the candidate is slow, say “Doctor, it’s really bad.”',
  pt: {
    open: 'Doctor, a terrible pain hit me suddenly in my chest and back!',
    vol: ['The pain started suddenly and is the worst ever.'],
    topics: [
      ['Site', 'Front of the chest and right through to the back between the shoulder blades.'],
      ['Onset', 'Thirty minutes ago, lifting a heavy box; worst pain at the very start, like being struck.'],
      ['Character', 'Tearing, ripping.'],
      ['Radiation', 'Moving down the back toward the lower back.'],
      ['Severity', '10 out of 10.'],
      ['Better / worse', 'Nothing helps. Not related to breathing or position.'],
      ['Associated', 'Felt faint briefly when it started. Sweaty. Left arm feels a little weak and tingly.'],
      ['Breathlessness', 'No.'],
      ['PMH', 'High blood pressure for 15 years, poorly controlled. No diabetes.'],
      ['Medications', 'Prescribed amlodipine and losartan but often forgets them. No blood thinners. No allergies.'],
      ['Family history', 'Brother had an “aorta operation” at 60.'],
      ['Smoking', '30 pack-years (15 a day for 40 years).'],
      ['Other', 'No recent travel, surgery, leg swelling. No cough.']
    ],
    neg: ['cough', 'fever', 'coughing blood', 'leg swelling', 'recent travel', 'heartburn', 'viral illness', 'previous heart attack'],
    ice: 'Concern: “Am I going to die?” Expectation: strong painkiller now.'
  },
  check: CP_CORE([{ id: 'tear', t: 'Recognises sudden tearing pain radiating to the back as possible dissection', step: 'character', s: 1, why: 'Giving antiplatelets/anticoagulants for presumed ACS in dissection can be fatal.' },
    { id: 'neuro', t: 'Asks about syncope and limb weakness/numbness', step: 'assoc', why: 'Branch-vessel involvement (carotid/subclavian) causes neurological signs.' },
    { id: 'help', t: 'Verbalises: call for help, ABCDE, BP in both arms, urgent CT aortogram, avoid antithrombotics until excluded', step: 'close', s: 1, why: 'This is a surgical emergency (type A) with high mortality per hour.' }]),
  model: 'Mr Saeed is a 63-year-old man with poorly controlled hypertension and a family history of aortic surgery, presenting with sudden-onset, maximal, tearing chest pain radiating through to the back and moving downward, with transient presyncope and left arm paraesthesia. **This is aortic dissection until proven otherwise.** I would call for senior help, ABCDE, measure BP in both arms, check pulses, analgesia, BP control per protocol, urgent CT aortogram and involve cardiothoracic/vascular surgery. I would withhold antiplatelets/anticoagulants until dissection is excluded.',
  teach: 'Same “chest pain” opening as Case 1 — but sudden maximal tearing pain to the back with neurological symptoms in a hypertensive patient changes management completely.',
  viva: [['Stanford classification?', 'Type A involves the ascending aorta (surgical emergency); type B is distal to the left subclavian (often medical management unless complicated).'], ['Examination findings?', 'BP difference > 20 mmHg between arms, pulse deficits, early diastolic murmur of AR, neurological deficit, signs of tamponade.']]
});
