/* Past papers · picture sections. Each section = its pictures (img indices) + the questions about them (qs indices).
   n = what the student sees in practice and the spot test ("X-ray 1"); t = the answer label shown only in study mode.
   Questions not in any section are shown after the sections. Items not listed get one section with all pictures and questions. */
{
  const G = {
    'dx-cxr': [{ n: 'X-ray 1', t: 'Pulmonary TB', img: [0], q: [0, 1, 2] }, { n: 'X-ray 2', t: 'Lobar pneumonia', img: [1], q: [3, 5] }, { n: 'X-ray 3', t: 'Pleural effusion', img: [2], q: [4] }],
    'dx-cxr-thoracic': [{ n: 'X-ray A', t: 'Subcutaneous (surgical) emphysema', img: [0], q: [0] }, { n: 'X-ray B', t: 'Primary spontaneous pneumothorax', img: [1], q: [1, 2, 4] }],
    'dx-pft': [{ n: 'Flow-volume loops', t: 'Obstructive pattern: asthma', img: [0], q: [0, 1, 2] }],
    'sk-uws': [{ n: 'Picture 1', t: 'Underwater seal: the three chambers', img: [0], q: [0, 1, 2, 6, 7] }, { n: 'Picture 2', t: 'Triangle of safety', img: [1], q: [3] }],
    'dx-arcus': [{ n: 'Picture', t: 'Corneal arcus', img: [0], q: [0, 1, 2] }],
    'dx-ie': [{ n: 'Pictures 1–3', t: 'Osler nodes, splinter haemorrhages, Janeway lesion (infective endocarditis)', img: [0, 1, 2], q: [0, 1, 2, 3] }],
    'dx-signs-hands': [{ n: 'Picture 1', t: 'Finger clubbing', img: [0], q: [0, 3] }, { n: 'Picture 2', t: 'Palmar erythema', img: [1], q: [1] }, { n: 'Picture 3', t: 'Rheumatoid hands', img: [2], q: [2] }],
    'dx-axr': [{ n: 'X-ray', t: 'Small bowel obstruction (inguinal hernia)', img: [0], q: [0, 1, 2, 3] }],
    'sk-suture': [{ n: 'Pictures 1–4', t: 'Suture techniques: simple interrupted, continuous, vertical and horizontal mattress', img: [0, 1, 2, 3], q: [0, 2, 4] }, { n: 'Picture 5', t: 'Wound healing by intention', img: [4], q: [3] }, { n: 'Picture 6', t: 'Needle types', img: [5], q: [1] }],
    'sk-airway': [{ n: 'Pictures 1–4', t: 'Mask grip, airway sizing and jaw thrust', img: [0, 1, 2, 3], q: [3, 4, 5] }],
    'sk-lines': [{ n: 'Picture 1', t: 'Peripheral IV cannulation', img: [0], q: [0, 1, 2] }, { n: 'Picture 2', t: 'Radial arterial line', img: [1], q: [3, 4] }],
    'sk-oxygen': [{ n: 'Picture', t: 'Pulse oximeter', img: [0], q: [1, 2] }],
    'dx-stone': [{ n: 'X-ray and diagram', t: 'Ureteric stone (radiolucent on X-ray)', img: [0, 1], q: [0, 1, 2, 3, 4] }],
    'dx-bladder-rupture': [{ n: 'Picture 1', t: 'Pelvic fracture', img: [0], q: [0] }, { n: 'Pictures 2–4', t: 'Cystograms and diagram: extraperitoneal bladder rupture', img: [1, 2, 3], q: [1, 2, 3] }],
    'dx-torsion': [{ n: 'Pictures 1–4', t: 'Testicular torsion', img: [0], q: [0, 1, 2, 3, 4, 5] }],
    'dx-retention': [{ n: 'Picture 1', t: 'Distended bladder: acute urinary retention', img: [0], q: [0, 1, 2, 3, 5] }, { n: 'Picture 2', t: 'Cystoscopy: benign prostatic hyperplasia', img: [1], q: [4] }],
    'dx-renal-signs': [{ n: 'Picture 1', t: 'Leukonychia / half-and-half nails', img: [0], q: [0] }, { n: 'Picture 2', t: 'Testing for asterixis', img: [1], q: [1] }, { n: 'Picture 3', t: 'Pitting oedema of both legs', img: [2], q: [3] }],
    'sk-dipstick': [{ n: 'Pictures', t: 'Urine dipstick and colour chart', img: [0, 1], q: [0, 1, 2] }],
    'sk-testis-model': [{ n: 'Picture', t: 'Testicular examination model', img: [0], q: [0, 1] }],
    'dx-rickets': [{ n: 'X-ray', t: 'Rickets (wrist)', img: [0], q: [0, 1, 2, 3, 4] }],
    'sk-ortho': [{ n: 'Picture 1', t: 'Cervical collars (hard and soft)', img: [0], q: [] }, { n: 'Picture 2', t: 'Collar-and-cuff sling', img: [1], q: [] }, { n: 'Picture 3', t: 'Splint (back-slab)', img: [2], q: [2] }, { n: 'Picture 4', t: 'Skin traction', img: [3], q: [0] }, { n: 'Pictures 5–6', t: 'Thomas splint', img: [4, 5], q: [1] }],
    'dx-derm': [{ n: 'Picture 1', t: 'Chronic plaque psoriasis', img: [0], q: [0, 1, 2, 3, 4] }, { n: 'Picture 2', t: 'Atopic dermatitis', img: [1], q: [5] }],
    'dx-ent-ear': [{ n: 'Picture 1', t: 'Acute otitis media', img: [0], q: [0, 1, 2, 3] }, { n: 'Picture 2', t: 'Otitis media with effusion (glue ear)', img: [1], q: [4, 5] }],
    'dx-ent-nose': [{ n: 'Picture 1', t: 'Septal haematoma', img: [0], q: [0, 1, 2, 3] }, { n: 'Picture 2', t: 'Nasal endoscopy: septum, inferior turbinate, middle meatus', img: [1], q: [4] }],
    'dx-ent-fb': [{ n: 'X-rays (AP and lateral)', t: 'Swallowed coin in the oesophagus', img: [0, 1], q: [0, 1] }],
    'dx-fundus': [{ n: 'Photo 1', t: 'Bilateral papilloedema', img: [0], q: [0, 1, 2, 3] }, { n: 'Photo 2', t: 'Diabetic retinopathy', img: [1], q: [4, 5, 6] }],
    'dx-leukocoria': [{ n: 'Picture', t: 'Leukocoria: retinoblastoma', img: [0], q: [0, 1, 2, 3, 4, 5] }],
    'dx-abi': [{ n: 'Picture 1', t: 'How the ABI is measured', img: [0], q: [0, 3] }, { n: 'Picture 2', t: 'ABI interpretation table', img: [1], q: [1, 2, 4] }],
    'dx-breast-pics': [{ n: 'Picture', t: 'Breast inspection findings', img: [0], q: [0, 1, 2] }],
    'dx-burns': [{ n: 'Picture', t: 'Superficial partial-thickness scald', img: [0], q: [0, 1, 2, 3, 4, 5] }]
  };
  for (const id in G) { const x = OSCE.ppd[id]; if (x) x.groups = G[id]; else console.warn('groups for missing item', id); }
}
