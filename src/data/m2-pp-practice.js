/* Neutral wording for practice mode and the spot test, so nothing gives the answer away. HANDOFF §11.
   x.pr = { t: neutral title, sc: neutral scenario, q: {index: neutral question}, a: {index: line put before the answer} }; img[i].p = the same picture without printed answers. */
{
  const ex = ' *(Example values added by us: the file gives none.)*';
  const R = {
    'dx-cxr': { t: 'Three chest X-rays', sc: '**X-ray 1:** a patient with haemoptysis and fever. **X-ray 2:** a patient with fever and a productive cough. **X-ray 3:** a written station. Read each film, then answer.', q: { 0: 'What does this film show, and what is your differential?', 1: 'Which specific test do you ask for, and which test is the gold standard?', 2: 'What is the treatment, and for how long?', 3: 'Diagnosis, commonest organism, tests and treatment?', 4: 'What does this film show? Give 3 differentials, the next step, and other tests.', 5: 'How do you score severity?' }, a: { 4: 'The film shows a **right pleural effusion**.' } },
    'dx-cxr-thoracic': { t: 'Two chest X-rays' },
    'dx-pft': { t: 'Lung function results', sc: 'You are given spirometry values and a flow-volume loop. Read the data, then give the diagnosis and the management.' },
    'sk-uws': { t: 'Name the device', sc: '**218:** a patient with a stab wound to the chest. **220:** a 25-year-old smoker with 2 days of breathlessness. Each is connected to this device.', q: { 2: 'Name each chamber (A, B and D).', 3: 'Where is the tube inserted? Name the borders 1 to 4.' } },
    'dx-arcus': { t: 'Eye picture' },
    'dx-ie': { t: 'Three pictures of skin and nails' },
    'dx-signs-hands': { t: 'Three pictures of hands', sc: '“Name the sign in the picture and list four causes.”' },
    'dx-mr-valve': { t: 'Cardiac surgery case' },
    'dx-pancreas': { t: 'Lab sheet', sc: 'You are given a lab sheet with **raised amylase and lipase**. Answer the questions.', q: { 0: 'Give 5 causes of these results.' } },
    'dx-jaundice-labs': { t: 'Oral lab station', sc: 'An oral lab station. **Total and direct bilirubin are raised.** Say what is abnormal, then give the differential and the management.' },
    'dx-axr': { t: 'Abdominal X-ray of a child', sc: 'A **3-year-old child** with abdominal pain. Describe the X-ray and give the diagnosis.' },
    'dx-rlq': { t: 'Abdominal pain case', sc: 'A case of **right lower abdominal pain**. Name 6 differentials, 3 laboratory findings, and 3 other tests to narrow the differential.' },
    'sk-suture': { t: 'Suturing: name what you see' },
    'sk-airway': { t: 'Airway station', sc: '**219:** airway management. **220:** an instrument: identify it, its indications, how to confirm it is in the right place, and the benefit of the cuff.' },
    'sk-lines': { t: 'Two procedures in the arm', q: { 0: 'Name the procedure. Indications and contraindications?', 1: 'Complications?', 3: 'Name the procedure. Indications, contraindications and complications?', 4: 'Which test do you do before it, and how?' } },
    'sk-oxygen': { t: 'Oxygen and monitoring', sc: 'Name the oxygen delivery devices with their flow and FiO₂, then answer questions on the device in the picture.', q: { 1: 'Name this device. What does it measure, and where do you put it?' }, a: { 1: 'A **pulse oximeter**.' } },
    'dx-stone': { t: 'Urology written station', sc: 'A written station with a **KUB X-ray**, a picture and a **CT**.', q: { 0: 'What is the condition in the diagram, and where is the pain?' }, a: { 0: 'A **stone in the ureter**.' } },
    'dx-haematuria': { t: 'Urology data station' },
    'dx-bladder-rupture': { t: 'Trauma pictures', sc: 'Label the pictures, then answer the questions.', q: { 0: 'What does this X-ray show, and what is the most likely cause?', 1: 'What is the condition in the drawing, and which cystogram goes with it?' }, a: { 0: 'A **fracture of the pelvic ring**.' } },
    'dx-torsion': { t: 'Four urology pictures', sc: 'Look at the four pictures, then answer the questions.' },
    'dx-retention': { t: 'Urology case with pictures', sc: 'A **73-year-old man** cannot pass urine. Answer the questions on each picture.', q: { 0: 'What does the picture show, and what will you ask in the history?', 4: 'Describe this endoscopic picture.' }, a: { 0: 'A **distended bladder**: acute urinary retention.' } },
    'dx-pd-tube': { t: 'Examine, then identify the tube', sc: 'Examine for **ascites only** (it was positive). Then identify the tube connected to the patient and answer the questions.' },
    'dx-renal-signs': { t: 'Four sign pictures', sc: 'Pictures from the nephrology examination: name each sign and what it suggests.', q: { 0: 'Name this nail sign. Which other nail signs do you look for, and what causes them?', 1: 'What is being tested? How do you do it, and what are the causes?', 3: 'Name the sign. How do you grade it?' }, a: { 1: '**Asterixis (flapping tremor).**' } },
    'sk-dipstick': { t: 'Test the urine sample' },
    'dx-hip-dislocation': { t: 'Pelvic X-ray after a car crash', sc: 'A driver after a **head-on car crash** (knee hit the dashboard). A pelvic X-ray is shown.' },
    'dx-rickets': { t: 'X-ray of a child’s wrist' },
    'sk-ortho': { t: 'Orthopaedic skill lab', q: { 0: 'Name what is being applied. Indications, contraindications, complications?', 1: 'Name the device. Indications and complications?', 2: 'Name what is being applied. Indications and complications?' } },
    'sk-ortho-instr': { t: 'Name the instrument or implant' },
    'dx-derm': { t: 'Two skin pictures', sc: '**Describe the two pictures.** Give the diagnosis, what you would ask in the history, where else you would look, the subtypes and the management.', q: { 0: 'Describe the lesions and give the diagnosis.', 2: 'Where else would you look?', 5: 'Describe the lesions, give the diagnosis. How do you manage it?' } },
    'dx-ent-ear': { t: 'Two ear pictures', sc: '**Picture 1 (220):** a child with ear symptoms. **Picture 2 (219):** a child with delayed development.', q: { 0: 'Mention 5 other symptoms you would ask about.', 1: 'Describe 3 findings and give the diagnosis.', 2: 'Give 3 lines of management.', 3: 'Give 2 complications.', 4: 'What is the condition, and what are the risk factors?', 5: 'Give 2 lines of management.' } },
    'dx-ent-nose': { t: 'Two nose pictures', sc: 'Answer the questions on each picture.' },
    'dx-ent-fb': { t: 'Chest X-rays of a child', sc: 'A child’s chest X-ray, **AP and lateral**. What is the diagnosis? Where? How do you manage it?' },
    'sk-ent-instr': { t: 'ENT instrument' },
    'dx-fundus': { t: 'Two fundus photos', sc: 'Two scenarios with fundus photographs. Describe each, give the diagnosis, then answer the questions.' },
    'dx-leukocoria': { t: 'Picture of a child’s eyes', sc: 'Look at the picture of a child’s eyes. Name the sign, then answer the questions.' },
    'dx-csf': { t: 'Lumbar puncture results', sc: 'You are given CSF results. Interpret them and name the likely organism.' },
    'dx-tft': { t: 'Endocrine blood results', sc: 'TSH **< 0.01 mIU/L** (0.4–4.0), free T4 **45 pmol/L** (10–22), free T3 **14 pmol/L** (3–7).' + ex, q: { 3: 'How is the commonest cause treated?' } },
    'dx-pth': { t: 'Endocrine blood results', sc: 'Calcium **2.95 mmol/L** (2.2–2.6), phosphate **0.7 mmol/L** (0.8–1.5), PTH **14 pmol/L** (1.6–6.9).' + ex, q: { 0: 'What is the diagnosis, and what causes it?' }, a: { 0: '**Primary hyperparathyroidism.**' } },
    'dx-abi': { t: 'Vascular test', sc: 'You are shown how a test is done, then given data to interpret.', q: { 2: 'What gives a falsely normal or high result?' } },
    'dx-breast-pics': { t: 'Breast pictures', sc: 'After the breast examination you are shown **two pictures**. Describe them, then give your differential and next steps. *The original pictures were not in the batch files.*' },
    'dx-burns': { t: 'Burn picture' }
  };
  const PIC = { 'sk-uws': [0, 1], 'dx-ent-nose': [1], 'dx-abi': [0, 1], 'dx-pft': [0], 'sk-suture': [2, 3, 5], 'sk-airway': [1], 'dx-breast-pics': [0] };
  for (const [id, r] of Object.entries(R)) { if (!OSCE.ppd[id]) console.warn('practice text: unknown item', id); else OSCE.ppd[id].pr = r; }
  for (const [id, xs] of Object.entries(PIC)) xs.forEach(i => { const m = OSCE.ppd[id].img[i]; m.p = m.src.replace('assets/pp/', 'assets/pp/p/'); });
  OSCE.ppd['sk-lines'].img.forEach(m => { m.palt = 'Drawing of a procedure'; }); OSCE.ppd['sk-ortho'].img[2].palt = 'Diagram of a procedure';
  OSCE.ppd['dx-stone'].img[1].palt = 'Diagram'; OSCE.ppd['sk-uws'].img[0].palt = 'Photo of a device'; OSCE.ppd['dx-breast-pics'].img[0].palt = 'Photo of a training model';
  OSCE.ppd['dx-breast-pics'].groups && (OSCE.ppd['dx-breast-pics'].groups[0].n = 'Picture');
}
