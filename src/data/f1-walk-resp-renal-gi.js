/* Added walkthrough content — Respiratory, Nephrology, GI: inspection by area + verified videos with say-lines. Videos checked 9 Dec 2026 via YouTube oEmbed. */
const T_O = 'Talley & O’Connor’s Clinical Examination (9th ed.); Macleod’s Clinical Examination (15th ed.)';
const GM = (guide) => `Geeky Medics OSCE guide: ${guide} (video chapters)`;
const GMc = 'Geeky Medics', RS = 'q6w3CClfhdk', AB = 'PYAnF6GJY2I';
const JVP_RULER = { y: 'HsG7wj5I6JI', l: 'JVP with a ruler — height above the sternal angle', ch: 'Medmastery', pt: 'Please lie back at 45 degrees and turn your head slightly to the left, keeping your neck relaxed.', ex: 'I’m measuring the vertical height of the internal jugular pulsation above the sternal angle with a ruler.', norm: 'The JVP is not raised — 2 cm above the sternal angle at 45°.', meas: 'Ruler **vertical** on the sternal angle; straight edge **horizontal** from the top of the pulsation. Say: “JVP **X cm above the sternal angle** at 45°.” Normal **≤ 3 cm** (≈ X + 5 cm H₂O from the right atrium). In renal patients a raised JVP suggests fluid overload; a low/invisible JVP with postural drop suggests depletion.', ref: 'Medmastery: Measuring the jugular venous pulse; Stanford Medicine 25: Neck vein examination; ' + T_O };

/* ---------- Respiratory ---------- */
OSCE.insp('rs-ex-resp', 'gen', { areas: [
  { a: 'Surroundings', look: ['Oxygen (device and flow rate), nebulisers, inhalers, spacers', 'Sputum pot (colour, blood), peak-flow meter, chest drain', 'Cigarettes, nicotine patches'], say: 'No oxygen, inhalers or sputum pot around the bed.' },
  { a: 'Breathing', look: ['**Respiratory rate** (count 30 s while “taking the pulse”)', 'Accessory muscle use, tripod position, pursed-lip breathing', 'Audible wheeze, stridor or cough; ability to speak in full sentences'], say: 'The patient is comfortable at rest, speaking in full sentences, with a respiratory rate of 14 and no accessory muscle use.' },
  { a: 'Patient overall', look: ['Colour: central cyanosis', 'Cachexia (malignancy, COPD), obesity', 'Cushingoid features (long-term steroids)'], say: 'Pink, well nourished, not cushingoid.' }
], sum: 'The patient is comfortable at rest, speaking in full sentences with a respiratory rate of 14, no accessory muscle use, cyanosis or cachexia, and no oxygen, inhalers or sputum pot at the bedside.', ref: T_O });
OSCE.insp('rs-ex-resp', 'hands', { areas: [
  { a: 'Nails', look: ['**Clubbing** — loss of the nail-fold angle, Schamroth window (lung cancer, bronchiectasis, ILD, CF, empyema; **not** COPD alone)', 'Nicotine staining of nails'], say: 'No clubbing; Schamroth’s window is preserved.' },
  { a: 'Skin and fingers', look: ['**Tar staining** of fingers', 'Peripheral cyanosis', 'Thin skin, bruising (inhaled/oral steroids)', 'Small-muscle wasting of the hand (Pancoast tumour, T1)'], say: 'No tar staining, cyanosis, bruising or wasting.' },
  { a: 'Tremor and flap', look: ['**Fine tremor** (β-agonists)', '**CO₂ retention flap** — wrists cocked back for 30 s', 'Warm, bounding pulse (CO₂ retention)'], say: 'No tremor or flap.' },
  { a: 'Palms and joints', look: ['Palmar pallor', 'Rheumatoid hand changes (RA-ILD)', 'Hypertrophic pulmonary osteoarthropathy — tender wrists'], say: 'Palms are normal; no joint changes.' }
], sum: 'The hands are warm and well perfused with no clubbing, tar staining, cyanosis, tremor, CO₂ retention flap, wasting or joint changes.', ref: T_O + '; ' + GM('Respiratory examination') });
OSCE.insp('rs-ex-resp', 'face', { areas: [
  { a: 'Eyes', look: ['Conjunctival pallor', '**Horner syndrome** — ptosis + miosis (Pancoast tumour)'], say: 'No pallor; pupils equal, no ptosis.' },
  { a: 'Mouth and lips', look: ['**Central cyanosis** under the tongue', 'Pursed-lip breathing', 'Oral candidiasis (inhaled steroids)'], say: 'No central cyanosis or oral thrush.' },
  { a: 'Face', look: ['Plethora and facial swelling (SVC obstruction)', 'Cushingoid moon face'], say: 'No plethora or facial swelling.' }
], sum: 'No conjunctival pallor, Horner syndrome, central cyanosis, oral candidiasis or signs of SVC obstruction.', ref: T_O });
OSCE.insp('rs-ex-resp', 'insp', { areas: [
  { a: 'Shape', look: ['**Hyperexpansion / barrel chest** (COPD)', 'Pectus excavatum/carinatum; kyphoscoliosis'], say: 'Normal chest shape.' },
  { a: 'Movement', look: ['Symmetry — reduced movement on one side points to the abnormal side', 'Intercostal recession, paradoxical movement'], say: 'Chest movement is symmetrical.' },
  { a: 'Scars and marks (front, sides — lift arms, back)', look: ['Thoracotomy (lobectomy/pneumonectomy), VATS port scars', '**Chest-drain scars** in the mid-axillary line', 'Radiotherapy tattoos, prominent veins (SVCO)'], say: 'No scars, drain sites, tattoos or dilated veins, including under the arms and on the back.' }
], sum: 'The chest is normal in shape with symmetrical movement and no scars, chest-drain marks, radiotherapy tattoos or dilated veins, front, sides or back.', ref: T_O });
OSCE.vids('rs-ex-resp', 'neck', [{ y: RS, t: 175, l: 'Trachea (and JVP from 2:00)', ch: GMc, pt: 'This may feel a little uncomfortable — I’m going to feel your windpipe at the bottom of your neck.', ex: 'Middle finger in the suprasternal notch, comparing the gap either side.', norm: 'The trachea is central.', meas: 'If deviated, report the **direction** (to the right/left) — pushed away by tension or effusion; pulled towards by collapse or fibrosis.', ref: GM('Respiratory examination') }]);
OSCE.vids('rs-ex-resp', 'apex', [{ y: RS, t: 198, l: 'Chest expansion', ch: GMc, pt: 'Breathe out fully… now take a deep breath in.', ex: 'Hands on the lower chest, thumbs meeting in the midline, watching the thumbs move apart.', norm: 'Chest expansion is symmetrical, about 5 cm.', meas: 'Report **symmetry** and, if measured, thumb separation in cm (normal ≥ 5 cm).', ref: GM('Respiratory examination') }]);
OSCE.vids('rs-ex-resp', 'perc', [
  { y: RS, t: 209, l: 'Anterior percussion', ch: GMc, pt: 'I’m going to tap on your chest — it shouldn’t hurt.', ex: 'Comparing side to side, including the supraclavicular areas, clavicles and axillae.', norm: 'Resonant percussion note throughout, symmetrical.', meas: 'Describe **note** (resonant / dull / stony dull / hyper-resonant) and **location** (e.g., “stony dull at the right base up to the 7th rib posteriorly”).', ref: GM('Respiratory examination') },
  { y: RS, t: 402, l: 'Posterior percussion', ch: GMc, pt: 'Please cross your arms over your chest and lean forward slightly.', ex: 'Crossing the arms moves the scapulae out of the way.', norm: 'Resonant posteriorly to the level of the 10th rib on both sides.', ref: GM('Respiratory examination') }
]);
OSCE.vids('rs-ex-resp', 'ausc', [
  { y: RS, t: 234, l: 'Auscultation', ch: GMc, pt: 'Take deep breaths in and out through your mouth for me.', ex: 'Listening with the diaphragm side to side at each level, front, axillae and back.', norm: 'Vesicular breath sounds bilaterally with no added sounds.', ref: GM('Respiratory examination') },
  { y: RS, t: 299, l: 'Vocal resonance', ch: GMc, pt: 'Each time I put the stethoscope on, please say “ninety-nine”.', ex: 'Increased over consolidation; reduced over effusion or pneumothorax.', norm: 'Vocal resonance is normal and symmetrical.', ref: GM('Respiratory examination') }
]);
OSCE.vids('rs-ex-sounds', 'tech', [{ y: RS, t: 234, l: 'Auscultation technique', ch: GMc, pt: 'Deep breaths in and out through the mouth, please.', ex: 'Diaphragm on bare skin, one full breath at each point, side to side.', norm: 'Vesicular breath sounds throughout with no added sounds.', ref: GM('Respiratory examination') }]);
OSCE.vids('rs-ex-sounds', 'voice', [{ y: RS, t: 299, l: 'Vocal resonance', ch: GMc, pt: 'Say “ninety-nine” each time I listen.', norm: 'Vocal resonance is normal and equal on both sides.', ref: GM('Respiratory examination') }]);

/* ---------- Nephrology ---------- */
OSCE.insp('rn-ex-renal', 'gen', { areas: [
  { a: 'Surroundings', look: ['**Dialysis equipment**, catheter bag (urine colour/volume), fluid-balance chart', 'Fluid restriction sign, phosphate binders, EPO'], say: 'No dialysis equipment, catheter or fluid restriction around the bed.' },
  { a: 'Patient overall', look: ['**Uraemic tinge** (sallow, yellow-brown), pallor (anaemia of CKD)', 'Hydration: dry mucosa, or fluid overload (breathless, oedematous)', 'Kussmaul breathing (metabolic acidosis)', 'Cushingoid (post-transplant steroids); gum hypertrophy (ciclosporin)'], say: 'The patient looks well, with no pallor or uraemic tinge, and appears euvolaemic.' },
  { a: 'Clues to cause', look: ['Insulin pen/finger-prick marks (diabetes)', 'Butterfly rash (SLE); polycystic kidneys (palpable flanks)'], say: 'No obvious clues to an underlying cause.' }
], sum: 'The patient looks well and euvolaemic with no pallor, uraemic tinge or Kussmaul breathing, and there is no dialysis equipment, catheter or fluid restriction at the bedside.', ref: T_O + '; Oxford Handbook of Clinical Medicine (11th ed.) — renal examination' });
OSCE.insp('rn-ex-renal', 'hands', { areas: [
  { a: 'Nails', look: ['**Leuconychia** (hypoalbuminaemia, nephrotic syndrome)', '**Muehrcke lines** (paired white bands — hypoalbuminaemia)', '**Half-and-half (Lindsay) nails** — CKD', 'Splinter haemorrhages (vasculitis, endocarditis)'], say: 'Nails are normal — no leuconychia, half-and-half nails or splinters.' },
  { a: 'Skin', look: ['Pallor, bruising, **scratch marks** (uraemic pruritus)', 'Vasculitic rash, digital infarcts'], say: 'No pallor, bruising or excoriations.' },
  { a: 'Arms — fistula', look: ['**AV fistula**: scar at the wrist/elbow, aneurysmal vein, needling marks', 'Palpate for a **thrill**; auscultate for a continuous **bruit**', 'Check distal perfusion (steal)'], say: 'There is no AV fistula in either arm.' },
  { a: 'Flap', look: ['**Uraemic flap** (asterixis) with wrists dorsiflexed'], say: 'No flap.' }
], sum: 'The nails and skin are normal, with no leuconychia, half-and-half nails, scratch marks or bruising, no AV fistula in either arm, and no uraemic flap.', ref: T_O });
OSCE.insp('rn-ex-renal', 'face', { areas: [
  { a: 'Eyes', look: ['Conjunctival pallor', 'Band keratopathy (hypercalcaemia)', 'Periorbital oedema (nephrotic)'], say: 'No pallor or periorbital oedema.' },
  { a: 'Mouth', look: ['Dry mucosa (dehydration)', '**Gum hypertrophy** (ciclosporin)', 'Uraemic fetor'], say: 'Mucous membranes are moist; no gum hypertrophy.' },
  { a: 'Neck', look: ['**JVP** — see the ruler video below', 'Tunnelled dialysis line or scars (internal jugular)', 'Parathyroidectomy scar'], say: 'The JVP is not raised; no lines or scars in the neck.' }
], sum: 'No pallor, periorbital oedema, dry mucosa or gum hypertrophy; the JVP is not raised and there are no dialysis lines or parathyroidectomy scar in the neck.', ref: T_O });
OSCE.vids('rn-ex-renal', 'face', [JVP_RULER]);
OSCE.insp('rn-ex-renal', 'abdo-insp', { areas: [
  { a: 'Scars', look: ['**Iliac fossa (“hockey-stick”) scar** → transplanted kidney', 'Nephrectomy (loin) scar', '**PD catheter** or its scars near the umbilicus'], say: 'No scars, transplant or dialysis catheter.' },
  { a: 'Shape', look: ['Distension — ascites; bilateral flank fullness (polycystic kidneys)'], say: 'The abdomen is flat and symmetrical.' },
  { a: 'Skin', look: ['Bruising from heparin/insulin injections'], say: 'No bruising.' }
], sum: 'The abdomen is flat and symmetrical with no scars (including the iliac fossae and loins), no peritoneal dialysis catheter and no bruising.', ref: T_O });
OSCE.vids('rn-ex-renal', 'ballot', [
  { y: '2cIO0A9Yr1E', l: 'Balloting the kidneys (bimanual)', ch: 'Top Hat Tutorials', pt: 'I’m going to put one hand under your back and press gently on your tummy with the other. Take a deep breath in for me.', ex: 'Posterior hand in the renal angle, anterior hand in the flank; flicking up with the back hand on deep inspiration and feeling for the kidney against the front hand.', norm: 'The kidneys are not ballotable.', meas: 'If ballotable, say which side, whether **bilateral** (polycystic disease), and that you can **get above it** and it **moves with respiration** — distinguishing kidney from spleen.', ref: 'Top Hat Tutorials: Balloting the kidneys; ' + T_O },
  { y: 'O_Iwwegw-ek', l: 'How to ballot the kidneys (alternative demonstration)', ch: 'Doctor O’Donovan', pt: 'Take a big breath in… and out.', norm: 'Neither kidney is ballotable.', ref: 'Doctor O’Donovan: How to ballot the kidneys' }
]);
OSCE.vids('rn-ex-renal', 'perc', [
  { y: 'gY30zcQYcj8', l: 'Shifting dullness for ascites', ch: 'André Mansoor', pt: 'I’m going to tap across your tummy. In a moment I’ll ask you to roll onto your side towards me and stay there for a few seconds.', ex: 'Percussing from the umbilicus to the flank; where it becomes dull I keep my finger there, roll the patient away, wait about 30 seconds and re-percuss.', norm: 'The abdomen is resonant to the flanks; there is no shifting dullness.', meas: 'Positive if the **dull flank becomes resonant after rolling** — report: “Shifting dullness present, suggesting moderate ascites.”', ref: 'André Mansoor: Shifting dullness to detect ascites; ' + T_O },
  { y: 'Eog7addNRwc', l: 'Ascites: shifting dullness and fluid thrill', ch: 'Top Hat Tutorials', pt: 'Could you place the edge of your hand firmly down the middle of your tummy for me?', ex: 'Fluid thrill (tense ascites): the patient’s hand stops transmission through the fat; I flick one flank and feel the other.', norm: 'No fluid thrill.', ref: 'Top Hat Tutorials: Assessment for abdominal ascites' },
  { y: AB, t: 390, l: 'Shifting dullness within the full abdominal exam', ch: GMc, pt: 'Please roll towards me and stay there.', norm: 'No shifting dullness.', ref: GM('Abdominal examination') }
]);
OSCE.vids('rn-ex-renal', 'ausc', [{ y: AB, t: 415, l: 'Abdominal auscultation (renal bruits)', ch: GMc, pt: 'I’m going to listen to your tummy now — please keep still and breathe normally.', ex: 'Listening 2–3 cm above and lateral to the umbilicus on each side for renal bruits; over a transplant kidney too.', norm: 'Bowel sounds present; no renal or aortic bruits.', ref: GM('Abdominal examination') }]);
OSCE.vids('rn-ex-renal', 'legs', [{ y: 'rqdQV2M60ec', t: 434, l: 'Sacral and pedal oedema', ch: GMc, pt: 'I’m going to press on your ankles and lower back — let me know if it’s sore.', ex: 'Pressing for about 10 seconds and noting the highest level of pitting.', norm: 'No sacral or ankle oedema.', meas: 'Report **level** of pitting (ankle / mid-shin / knee / thigh / sacrum).', ref: GM('Cardiovascular examination') }]);

/* ---------- Abdominal (GI) ---------- */
OSCE.insp('gi-ex-abdo', 'gen', { areas: [
  { a: 'Surroundings', look: ['NG tube, stoma bags, drains, catheter', 'Vomit bowl, IV fluids, nutrition feeds'], say: 'No tubes, drains or stoma bags around the bed.' },
  { a: 'Patient overall', look: ['**Jaundice**, pallor', 'Cachexia; obesity', 'Lying still (peritonitis) vs writhing (colic)', 'Confusion (hepatic encephalopathy)'], say: 'The patient is comfortable at rest, not jaundiced or pale, and well nourished.' }
], sum: 'The patient is comfortable at rest, alert, not jaundiced, pale or cachectic, with no tubes, drains or stoma bags at the bedside.', ref: T_O });
OSCE.insp('gi-ex-abdo', 'hands', { areas: [
  { a: 'Nails', look: ['**Clubbing** (IBD, cirrhosis, coeliac)', '**Leuconychia** (hypoalbuminaemia)', '**Koilonychia** (iron deficiency)'], say: 'No clubbing, leuconychia or koilonychia.' },
  { a: 'Palms and skin', look: ['**Palmar erythema** (chronic liver disease)', '**Dupuytren’s contracture** (alcohol)', 'Palmar crease pallor', 'Bruising, scratch marks (cholestasis)'], say: 'No palmar erythema, Dupuytren’s, pallor or bruising.' },
  { a: 'Flap and arms', look: ['**Asterixis** — hepatic flap', 'Spider naevi on the arms/upper chest', 'Needle-track marks'], say: 'No flap; no spider naevi or needle marks.' }
], sum: 'There is no clubbing, leuconychia, koilonychia, palmar erythema, Dupuytren’s contracture, asterixis, spider naevi or scratch marks.', ref: T_O });
OSCE.vids('gi-ex-abdo', 'hands', [{ y: AB, t: 80, l: 'Asterixis (liver flap)', ch: GMc, pt: 'Hold your arms straight out in front of you, cock your hands back like you’re stopping traffic, and hold that for 30 seconds.', ex: 'Watching for a coarse, irregular flapping of the hands.', norm: 'There is no asterixis.', ref: GM('Abdominal examination') }]);
OSCE.insp('gi-ex-abdo', 'face', { areas: [
  { a: 'Eyes', look: ['**Scleral icterus** (ask to look down, pull up the upper lid)', 'Conjunctival pallor', 'Xanthelasma (PBC); Kayser–Fleischer rings (Wilson)'], say: 'No scleral icterus or pallor.' },
  { a: 'Mouth', look: ['Angular cheilitis, glossitis (iron/B12 deficiency)', 'Aphthous ulcers (IBD, coeliac)', 'Hydration; fetor hepaticus'], say: 'No angular cheilitis, glossitis or ulcers; mucosa is moist.' },
  { a: 'Neck and chest', look: ['**Virchow’s node** (left supraclavicular — gastric cancer)', 'Parotid enlargement (alcohol)', '**Spider naevi** (> 5 significant), **gynaecomastia**, loss of body hair'], say: 'No lymphadenopathy, spider naevi or gynaecomastia.' }
], sum: 'No jaundice, pallor, oral signs, supraclavicular lymphadenopathy, parotid enlargement, spider naevi or gynaecomastia.', ref: T_O });
OSCE.insp('gi-ex-abdo', 'insp', { areas: [
  { a: 'Shape (look across at the level of the bed)', look: ['Distension — the 5 Fs: fat, fluid, faeces, flatus, fetus', 'Visible masses, peristalsis (obstruction), pulsation (AAA)'], say: 'The abdomen is not distended, with no visible masses, peristalsis or pulsation.' },
  { a: 'Scars and stomas', look: ['Midline laparotomy, Kocher, Lanz/gridiron, laparoscopic port scars', 'Stoma (ileostomy RIF, spouted; colostomy LIF, flush)'], say: 'No scars or stomas.' },
  { a: 'Skin and veins', look: ['**Caput medusae** (portal hypertension)', 'Striae, bruising (Grey Turner/Cullen — pancreatitis)'], say: 'No dilated veins or bruising.' },
  { a: 'Hernial orifices (cough)', look: ['Cough impulse at the groin, umbilicus and incisions'], say: 'No hernias on coughing.' }
], sum: 'The abdomen is flat and moves with respiration, with no scars, stomas, distension, visible masses, pulsation, dilated veins or hernias on coughing.', ref: T_O + '; ' + GM('Abdominal examination') });
OSCE.vids('gi-ex-abdo', 'palp', [{ y: AB, t: 214, l: 'Light and deep palpation', ch: GMc, pt: 'I’m going to press on your tummy. Is there any pain anywhere? I’ll start away from any sore area — just tell me if anything hurts.', ex: 'Kneeling at bed level, palpating all nine regions lightly then deeply, watching the patient’s face.', norm: 'The abdomen is soft and non-tender with no guarding or masses.', ref: GM('Abdominal examination') }]);
OSCE.vids('gi-ex-abdo', 'liver', [{ y: 'y6ncm72-4Ak', t: 215, l: 'Palpating the liver from the RIF', ch: GMc, pt: 'Take deep breaths in and out for me.', ex: 'Starting in the right iliac fossa, moving up a finger-breadth with each breath, feeling for the edge with the radial border of my index finger.', norm: 'The liver is not palpable; percussion span is normal.', meas: 'If palpable, report **distance below the costal margin in cm** (or finger-breadths) in the mid-clavicular line, and **edge** (smooth/irregular), **consistency**, **tenderness**, **pulsatility**.', ref: GM('Lymphoreticular examination') }]);
OSCE.vids('gi-ex-abdo', 'spleen', [{ y: 'y6ncm72-4Ak', t: 232, l: 'Palpating the spleen', ch: GMc, pt: 'Deep breath in for me… and out.', ex: 'From the right iliac fossa diagonally towards the left costal margin; if not felt, I roll the patient onto the right side.', norm: 'The spleen is not palpable.', meas: 'If palpable, report **cm below the left costal margin** towards the RIF, a **notch**, and that I **can’t get above it**.', ref: GM('Lymphoreticular examination') }]);
OSCE.vids('gi-ex-abdo', 'kid', [{ y: '2cIO0A9Yr1E', l: 'Balloting the kidneys', ch: 'Top Hat Tutorials', pt: 'One hand under your back, one on your tummy — deep breath in.', norm: 'The kidneys are not ballotable; the aorta is not expansile.', ref: 'Top Hat Tutorials: Balloting the kidneys' }]);
OSCE.vids('gi-ex-abdo', 'asc', [
  { y: AB, t: 336, l: 'Percussion of liver, spleen and bladder', ch: GMc, pt: 'I’m going to tap on your tummy now.', norm: 'Liver span normal; no splenic or bladder dullness.', meas: 'Liver span: percuss down the mid-clavicular line from the chest and up from the RIF — report span in **cm** (normal ≈ 6–12 cm in the mid-clavicular line).', ref: GM('Abdominal examination') },
  { y: 'gY30zcQYcj8', l: 'Shifting dullness', ch: 'André Mansoor', pt: 'Please roll onto your side towards me and stay there for a few seconds.', norm: 'No shifting dullness.', ref: 'André Mansoor: Shifting dullness to detect ascites' }
]);
OSCE.vids('gi-ex-abdo', 'ausc', [{ y: AB, t: 415, l: 'Auscultation: bowel sounds and bruits', ch: GMc, pt: 'I’m going to listen to your tummy now.', ex: 'Bowel sounds below the umbilicus (up to 1–2 minutes if absent), then aortic and renal bruits.', norm: 'Normal bowel sounds; no bruits.', ref: GM('Abdominal examination') }]);
OSCE.vids('gi-ex-dre', 'insert', [{ y: 'JXQrhIaEN4E', l: 'Rectal examination (PR)', ch: GMc, pt: 'You’ll feel my finger now — it may feel cold and a bit uncomfortable. Tell me if you want me to stop.', ex: 'Chaperone present; finger inserted gently, rotating 360°, then anteriorly for the prostate.', norm: 'Normal anal tone, no masses, smooth non-tender prostate of normal size with a palpable median sulcus; normal-coloured stool on the glove with no blood or mucus.', ref: GM('Rectal examination') }]);
OSCE.insp('gi-ex-dre', 'insp', { areas: [
  { a: 'Perianal skin', look: ['Excoriation, skin tags, warts, rash'], say: 'Perianal skin is normal.' },
  { a: 'Anal margin', look: ['**Fissure** (usually posterior midline), fistula opening, abscess', 'External haemorrhoids'], say: 'No fissures, fistulae or haemorrhoids.' },
  { a: 'On bearing down', look: ['Prolapsing haemorrhoids or rectal prolapse'], say: 'No prolapse on straining.' }
], sum: 'The perianal skin is normal, with no fissures, fistulae, skin tags, haemorrhoids or prolapse on straining.', ref: T_O + '; ' + GM('Rectal examination') });
