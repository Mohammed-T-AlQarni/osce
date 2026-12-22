/* Correction labels and our own additions on the past-paper items. HANDOFF §11.
   note = { at: 'q<i>' | 'i<i>' | 'it<i>' | 'add<i>' | 'trap<i>', k: 'fix' (our mistake) | 'src' (mistake in the previous-year file) | 'gap' (the file gave no answer; ours), was, now, ref }.
   vids = { y, l, ch, by: 'add' (we added it) | 'src' (linked in the batch file), from }. Titles checked on 22 Dec 2026. */
{
  const X = id => OSCE.ppd[id], N = (id, ...ns) => { X(id).notes = (X(id).notes || []).concat(ns); }, V = (id, ...vs) => { X(id).vids = vs; };

  /* ---- 1. Our mistakes ---- */
  X('dx-cxr').img[2].spot = '**Large right pleural effusion**: dense opacity of the right lower zone with a meniscus, loss of the right costophrenic angle and hemidiaphragm.';
  N('dx-cxr', { at: 'i2', k: 'fix', was: 'Left pleural effusion.', now: 'Right pleural effusion.', why: 'The 215 file only says “pleural effusion”. We wrote the wrong side.', ref: 'The film itself; 215 OSCE stations (MED221); BTS Guideline for pleural disease (2023)' });

  N('dx-ent-fb', { at: 'i0', k: 'fix', was: 'The AP film was shown upside down.', now: 'Turned the right way up: the R marker is on the left of the picture and the heart points to the right of the picture.', why: 'It was turned wrongly when we took it out of the 220 file.', ref: '220 End of Year OSCE stations (MED221)' });

  X('dx-renal-signs').img[0].spot = '**Muehrcke’s lines**: pairs of white bands across the nail that do not move as the nail grows and fade when you press: **low albumin** (nephrotic syndrome, liver disease, malnutrition).';
  X('dx-renal-signs').groups[0].t = 'Muehrcke’s lines (low albumin)';
  X('dx-renal-signs').qs[0].a = '• **This picture: Muehrcke’s lines**: paired white bands across the nail, from **low albumin** (nephrotic syndrome).\n' + X('dx-renal-signs').qs[0].a;
  X('dx-renal-signs').qs[0].ref += '; Muehrcke RC, BMJ 1956;1:1327';
  N('dx-renal-signs', { at: 'q0', k: 'fix', was: 'Half-and-half (Lindsay) nails or leukonychia.', now: 'Muehrcke’s lines (two white bands across each nail).', why: 'The picture is from the 222 checklist, but the wrong name was ours.', ref: 'Muehrcke RC. The finger-nails in chronic hypoalbuminaemia. BMJ 1956;1:1327' });

  X('dx-bladder-rupture').img[2].spot = '**Cystogram B: intraperitoneal rupture.** Contrast has spread above the bladder, between the loops of bowel.';
  X('dx-bladder-rupture').groups[1].t = 'A and drawing: extraperitoneal rupture. B: intraperitoneal rupture';
  X('dx-bladder-rupture').qs[1].a += ' **Cystogram B** is the other choice: contrast around the bowel loops above the bladder fits an **intraperitoneal** rupture.';
  N('dx-bladder-rupture', { at: 'q1', k: 'gap', was: 'The page said “decide” for Cystogram B and never gave the answer.', now: 'Cystogram B fits an intraperitoneal rupture.', why: 'The 214 file shows both films and only names the station’s diagnosis (extraperitoneal). This is our reading of B.', ref: 'EAU Guidelines on Urological Trauma' });

  { const it = X('sk-ortho-instr').instr, fix = it.find(i => /^External fixator/.test(i.name)), dcp = it.find(i => /^Dynamic compression/.test(i.name)), kw = it.find(i => /^Kirschner/.test(i.name));
    fix.img = 'assets/pp/ortho-15.jpg'; dcp.img = 'assets/pp/ortho-11.jpg'; kw.img = 'assets/pp/ortho-14k.jpg'; dcp.credit = kw.credit = fix.credit;
    N('sk-ortho-instr', { at: 'it' + it.indexOf(fix), k: 'fix', was: 'The photo showed a plate on the bone.', now: 'The photo shows the external fixator: pins joined by a bar outside the bone.', why: 'We put the wrong photo here. The 221 file has it right.', ref: 'Orthopaedic skills lab (MED221)' },
      { at: 'it' + it.indexOf(dcp), k: 'fix', was: 'No photo.', now: 'The plate photo from the 221 file, which we had put on the external fixator.', ref: 'Orthopaedic skills lab (MED221)' },
      { at: 'it' + it.indexOf(kw), k: 'fix', was: 'No photo.', now: 'The photo from the K-wire row of the 221 file.', ref: 'Orthopaedic skills lab (MED221)' }); }

  { const x = X('dx-ent-ear'); x.qs.push({ past: 1, q: 'Is it the right or the left ear?', a: 'The 220 file asks this but **gives no answer**, and in this picture the landmarks are lost, so we cannot say for sure. In the exam, use the landmarks: the **handle of the malleus points down and back**, and the **light reflex** is antero-inferior, at about **5 o’clock in a right ear** and **7 o’clock in a left ear**.', ref: '220 End of Year OSCE stations (MED221); Scott-Brown’s Otorhinolaryngology, 8th ed.' });
    x.groups[0].q.push(x.qs.length - 1); 
    N('dx-ent-ear', { at: 'q' + (x.qs.length - 1), k: 'gap', was: 'This question was missing from the page.', now: 'Added, with how to tell the side. The side of this picture stays unknown.', why: 'The 220 file asks it without an answer.', ref: '220 End of Year OSCE stations (MED221)' }); }

  /* ---- 2. Mistakes in the previous-year files ---- */
  N('dx-rlq', { at: 'q1', k: 'src', was: 'High white cells, “monocytes”, ESR.', now: 'High white cells with neutrophilia, and CRP.', from: '215 OSCE stations (MED221)', ref: 'WSES Jerusalem guidelines: acute appendicitis (2020)' });
  N('sk-ng', { at: 'q0', k: 'src', was: 'Push air in and listen over the stomach (“whoosh” test) to confirm the position.', now: 'pH of the aspirate 1–5.5, or a chest X-ray. The whoosh test is not safe.', from: 'Nasogastric tube skills lab (MED221)', ref: 'NHS Improvement Patient Safety Alert (2016)' });
  N('sk-la', { at: 'add0', k: 'src', was: 'Lidocaine “only blocks pain, not sensation”.', now: 'It blocks all sensory fibres, pain first. Pressure may still be felt.', from: 'Local anaesthesia skills lab (MED221)', ref: 'BNF' });
  N('sk-preop', { at: 'q1', k: 'src', was: 'Milk at 11 am, so surgery at 4 pm.', now: '3 pm after breast milk (4 hours), 5 pm after formula (6 hours).', from: 'Preoperative assessment summary (MED223)', ref: 'ASA Practice guidelines for preoperative fasting (2023)' },
    { at: 'q4', k: 'src', was: 'Dantrolene 1.5 g/kg/h.', now: 'Dantrolene 2.5 mg/kg IV, then 1 mg/kg repeats.', from: 'Preoperative assessment summary (MED223)', ref: 'Association of Anaesthetists: Malignant hyperthermia (2020)' },
    { at: 'add0', k: 'src', was: 'Stop the contraceptive pill 3 months before surgery.', now: 'Stop an oestrogen-containing pill 4 weeks before.', from: 'Preoperative assessment summary (MED223)', ref: 'NICE NG89' });
  N('sk-breast-biopsy', { at: 'add0', k: 'src', was: 'Microcalcification on the mammogram: next step MRI.', now: 'Next step: stereotactic (mammogram-guided) biopsy.', from: '220 End of Year OSCE stations (MED221)', why: 'If your examiner follows the old station, MRI was the expected answer.', ref: 'ACR BI-RADS Atlas, 5th ed.; NICE NG101' });
  N('sk-ortho-instr', { at: 'q1', k: 'src', was: 'Milwaukee brace above T4, Boston brace below T4.', now: 'The dividing level in textbooks is about T7.', from: 'Orthopaedic skills lab (MED221)', ref: 'Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed.' });
  N('dx-stone', { at: 'q4', k: 'src', was: 'Antispasmodics, painkillers and “good hydration”.', now: 'NSAID first. Antispasmodics do not help, and extra fluid does not push the stone out.', from: '215 OSCE stations (MED221)', ref: 'NICE NG118' });
  N('dx-mr-valve', { at: 'q0', k: 'src', was: 'Treat by valve replacement.', now: 'Repair if a durable repair is possible, replacement if not.', from: '218 1st semester OSCE stations (MED221)', why: 'More an older answer than a wrong one: for a rheumatic valve, replacement is still common.', ref: 'ESC/EACTS Guidelines for valvular heart disease (2021)' });
  { const t = X('dx-cxr').traps, i = t.findIndex(l => /IgA/.test(l));
    if (i >= 0) { t[i] = 'For **asthma**, ask for FeNO or blood eosinophils, spirometry with reversibility, and a peak flow diary.';
      N('dx-cxr', { at: 'trap' + i, k: 'src', was: 'Asthma tests: PFT, X-ray, CBC, serum IgA.', now: 'IgA is not an asthma test (IgE was probably meant). CBC is useful only for the eosinophil count.', from: '215 OSCE stations (MED221)', ref: 'BTS/NICE/SIGN Asthma guideline NG245 (2024)' }); } }

  /* ---- 3. Skill-lab videos ---- */
  const GM = 'Geeky Medics';
  V('sk-uws', { y: 'ZDOzdodWLeY', l: 'Chest drains and suction: how a three-chamber drain works', ch: 'Alfred ICU', by: 'add' });
  V('sk-la', { y: 'lUVqKAMasDg', l: 'Infiltration of local anaesthetic', ch: 'TeachMeSurgery', by: 'src', from: 'Local anaesthesia skills lab (MED221)' });
  V('sk-suture', { y: '67sPSqOw-7g', l: 'How to suture: the interrupted suture', ch: 'Dr Gill', by: 'add' });
  V('sk-ng', { y: 'WZvIw0SnYrE', l: 'Nasogastric tube insertion', ch: GM, by: 'src', from: 'Nasogastric tube skills lab (MED221)' });
  V('sk-airway', { y: '7NNe_Qje3yg', l: 'Head tilt and jaw thrust', ch: GM, by: 'src', from: 'Anaesthesia skills lab (MED221)' }, { y: 'cF2PZ5NpcLA', l: 'Oropharyngeal airway', ch: GM, by: 'src', from: 'Anaesthesia skills lab (MED221)' }, { y: '_hri0MCSFYM', l: 'Nasopharyngeal airway', ch: GM, by: 'src', from: 'Anaesthesia skills lab (MED221)' });
  V('sk-lines', { y: 'vE99rZ7JT3Q', l: 'Intravenous cannulation', ch: GM, by: 'src', from: 'Anaesthesia skills lab (MED221)' }, { y: 'RAD5zsPNk7g', l: 'Allen’s test', ch: 'Houston Methodist DeBakey', by: 'add' });
  V('sk-oxygen', { y: '1BZXEL7a0TA', l: 'Oxygen delivery devices and their flow rates', ch: 'Level Up RN', by: 'add' });
  V('sk-dipstick', { y: 'Kg-8D7_3R3w', l: 'Urinalysis: urine dipstick test', ch: GM, by: 'src', from: 'Urology skill lab (MED222)' });
  V('sk-catheter', { y: 'hKiakPX6AdQ', l: 'Male catheterisation', ch: GM, by: 'add' }, { y: 'fGCwMWod3BM', l: 'Female catheterisation', ch: GM, by: 'add' });
  V('sk-testis-model', { y: 'KzOEc7X6RQw', l: 'Testicular examination', ch: GM, by: 'add' });
  V('sk-ortho', { y: 'StWrwmulMh4', l: 'Applying a Thomas splint', ch: 'EMbeds', by: 'src', from: 'Orthopaedic skills lab (MED221)' }, { y: '7BEZTVqUBe0', l: 'Thomas splint and skin traction', ch: 'Kinetec', by: 'add' });
  V('sk-ent-instr', { y: 'UvOcBxhdIVc', l: 'Otoscopy and tuning-fork tests', ch: GM, by: 'add' });
  V('sk-glucometer', { y: 'AyDHP9puCag', l: 'Blood glucose measurement', ch: GM, by: 'add' });
  V('sk-breast-biopsy', { y: '-PYKLe4R3tU', l: 'Ultrasound-guided core-needle breast biopsy', ch: 'Oncolex', by: 'add' });
}
