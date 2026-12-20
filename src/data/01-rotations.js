/* Rotations (names follow the PDF section headings and IAU rotation naming) and the source inventory.
   inventory: every topic found in the PDF body/contents and Nicholas's Drive folder → lesson id.
   If a lesson id is not yet built, the Curriculum view lists it as Pending automatically. */
OSCE.rot({ id: 'cardio', name: 'Cardiology / Cardiac Surgery', blurb: 'PDF “Cardiovascular system” (pp. 4–21) plus the Talley CVS and JVP summaries from the Drive folder.',
  focus: '**Cardiology focus:** in chest pain, breathlessness, palpitations and syncope, the examiner wants to see you rule in or out the dangerous cardiac causes first (ACS, aortic dissection, arrhythmia, heart failure, outflow obstruction) and gather cardiovascular risk factors.' });
OSCE.rot({ id: 'vasc', name: 'Vascular Surgery', blurb: 'PDF “Vascular Surgery” (pp. 22–43) and leg-ulcer pages (pp. 163–166), plus the Talley arterial-pulse and DVT summaries.' });
OSCE.rot({ id: 'resp', name: 'Respiratory Medicine / Thoracic Surgery', blurb: 'PDF “Respiratory system” (pp. 43–65): cough, haemoptysis, breathlessness, respiratory examination, breath sounds and chest tubes.',
  focus: '**Respiratory focus:** the same breathlessness or chest pain is approached through airway, parenchyma, pleura and pulmonary vessels — infection, asthma/COPD, pneumothorax, PE, malignancy and TB exposure, smoking pack-years and occupation.' });
OSCE.rot({ id: 'renal', name: 'Nephrology / Urology', blurb: 'PDF “Renal system” (pp. 65–87): incontinence, haematuria, dysuria, renal examination and genitourinary imaging. Added from Reema 223: change in urine volume, lower-limb oedema and AV fistula examination.' });
OSCE.rot({ id: 'msk', name: 'Rheumatology / Orthopaedics', blurb: 'PDF “Musculoskeletal system” (pp. 87–124) plus the Talley rheumatology, hand and knee summaries.' });
OSCE.rot({ id: 'git', name: 'Gastroenterology / General Surgery', blurb: 'PDF “GIT system” (pp. 125–153) and NGT skill (pp. 249–253), plus the Talley abdominal summary.' });
OSCE.rot({ id: 'endo', name: 'Endocrinology & Diabetes', blurb: 'PDF “Endocrine” (pp. 167–180) and “Diabetes Mellitus” (pp. 181–192), plus the thyroid summary.' });
OSCE.rot({ id: 'hemonc', name: 'Hematology / Oncology', blurb: 'PDF “Hematology” (pp. 219–233) and “Oncology” (pp. 234–247), plus the lymph-node and neck-mass summaries.' });
OSCE.rot({ id: 'neuro', name: 'Neurology / Neurosurgery', blurb: 'PDF “Neurosurgery” (pp. 255–274), “Neurology” (pp. 275–291) and “Cranial nerves” (pp. 292–297).' });
OSCE.rot({ id: 'ent', name: 'ENT', blurb: 'PDF “ENT” (pp. 193–211): examination. Reema 223 (Block 3+4 pp. 22–23) adds the ENT history. Exam format: describe the image → history → examination → diagnosis → management.' });
OSCE.rot({ id: 'ophth', name: 'Ophthalmology', blurb: 'PDF “Ophthalmology” (pp. 302–314).' });
OSCE.rot({ id: 'id', name: 'Infectious Diseases', blurb: 'PDF “Infectious Diseases (ID)” (pp. 212–216).' });
OSCE.rot({ id: 'psych', name: 'Psychiatry — Cognition (MSE)', blurb: 'PDF “MSE” (pp. 298–301): cognitive examination (MMSE). No psychiatric history station is in your sources.' });

const PDF = 'PDF';
OSCE.source([
  // Cardiology
  { rot: 'cardio', topic: 'Chest pain history (SOCRATES, DDx table)', where: 'PDF pp. 5–7', st: 'cv-hx-chestpain' },
  { rot: 'cardio', topic: 'Dyspnea history (cardiac DDx: MI/angina/LHF, PE, asthma, pneumothorax…)', where: 'PDF pp. 7–10', st: 'cv-hx-dyspnea' },
  { rot: 'cardio', topic: 'Palpitation history', where: 'PDF pp. 10–12', st: 'cv-hx-palp' },
  { rot: 'cardio', topic: 'Syncope history (pre-ictal/during/post-ictal, DDx)', where: 'PDF pp. 13–15', st: 'cv-hx-syncope' },
  { rot: 'cardio', topic: 'CVS examination (WIPPPPER, figures 1–14)', where: 'PDF pp. 16–21; Drive: Cardiovascular_Examination_Talley_OSCE copy.pdf', st: 'cv-ex-cvs' },
  { rot: 'cardio', topic: 'JVP, abdominojugular reflux, Kussmaul sign', where: 'PDF p. 18; Drive: Jugular_Venous_Pressure_Examination_Talley_OSCE copy.pdf', st: 'cv-ex-jvp' },
  { rot: 'cardio', topic: 'Pulse examination (rate, rhythm, synchronisation, character)', where: 'PDF pp. 323–324', st: 'cv-ex-pulse' },
  // Vascular
  { rot: 'vasc', topic: 'Leg pain history (claudication, rest pain)', where: 'PDF pp. 23–25', st: 'vs-hx-legpain' },
  { rot: 'vasc', topic: 'Ulcer history (when, where, how; DDx)', where: 'PDF pp. 26–28; pp. 163–164', st: 'vs-hx-ulcer' },
  { rot: 'vasc', topic: 'Arterial examination (Buerger, ABPI, bruits)', where: 'PDF pp. 29–31; Drive: Focused_Lower_Limb_Arterial_Pulse_Assessment_Talley_OSCE copy.pdf', st: 'vs-ex-arterial' },
  { rot: 'vasc', topic: 'DVT & venous examination (Trendelenburg, Perthes)', where: 'PDF pp. 32–35; Drive: Lower_Limb_DVT_Examination_Talley_OSCE copy.pdf', st: 'vs-ex-venous' },
  { rot: 'vasc', topic: 'Diabetic foot examination (neuro, vascular, footwear)', where: 'PDF pp. 36–43', st: 'vs-ex-dfoot' },
  { rot: 'vasc', topic: 'Leg ulcer examination (site, size, edge, base)', where: 'PDF pp. 165–166', st: 'vs-ex-ulcer' },
  // Respiratory
  { rot: 'resp', topic: 'Cough & sputum history', where: 'PDF pp. 45–47', st: 'rs-hx-cough' },
  { rot: 'resp', topic: 'Haemoptysis history', where: 'PDF pp. 48–50', st: 'rs-hx-hemoptysis' },
  { rot: 'resp', topic: 'Dyspnea & chest pain (respiratory) history', where: 'PDF pp. 52–54', st: 'rs-hx-dyspnea' },
  { rot: 'resp', topic: 'Respiratory examination; important diseases table', where: 'PDF pp. 55–61; Drive: Respiratory_Examination_Talley_OSCE copy.pdf', st: 'rs-ex-resp' },
  { rot: 'resp', topic: 'Breath sounds, added and extra-pulmonary sounds', where: 'PDF pp. 57–62', st: 'rs-ex-sounds' },
  { rot: 'resp', topic: 'Chest tubes (Q&A, three-chamber system)', where: 'PDF pp. 63–65', st: 'rs-ex-chesttube' },
  // Renal
  { rot: 'renal', topic: 'Urinary incontinence history', where: 'PDF pp. 66–68', st: 'rn-hx-incont' },
  { rot: 'renal', topic: 'Gross haematuria history (incl. urine volume, risk factors)', where: 'PDF pp. 68–74', st: 'rn-hx-hematuria' },
  { rot: 'renal', topic: 'Dysuria history (incl. perineal/prostatic pain)', where: 'PDF pp. 69–74', st: 'rn-hx-dysuria' },
  { rot: 'renal', topic: 'Renal examination (nails, ballot, bruits)', where: 'PDF pp. 75–78', st: 'rn-ex-renal' },
  { rot: 'renal', topic: 'Genitourinary imaging (IVU, US, CT KUB, angiography, MCUG)', where: 'PDF pp. 79–87', st: 'rn-ex-imaging' },
  // MSK
  { rot: 'msk', topic: 'Rheumatology history (joint pain, DDx RA/OA/gout…)', where: 'PDF pp. 89–94', st: 'mk-hx-joint' },
  { rot: 'msk', topic: 'Rheumatological screen (modified GALS, Look-Feel-Move-Measure)', where: 'Drive: Rheumatological_Musculoskeletal_Examination_Talley_OSCE copy.pdf', st: 'mk-ex-gals' },
  { rot: 'msk', topic: 'Shoulder examination (rotator cuff, impingement, instability)', where: 'PDF pp. 95–99', st: 'mk-ex-shoulder' },
  { rot: 'msk', topic: 'Elbow examination', where: 'PDF pp. 100–102', st: 'mk-ex-elbow' },
  { rot: 'msk', topic: 'Hand & wrist examination', where: 'PDF pp. 103–107; Drive: Focused_Hand_and_Wrist_Examination_Talley_OSCE copy.pdf', st: 'mk-ex-hand' },
  { rot: 'msk', topic: 'Hip examination', where: 'PDF pp. 108–110', st: 'mk-ex-hip' },
  { rot: 'msk', topic: 'Knee examination', where: 'PDF pp. 111–115; Drive: Focused_Knee_Examination_Talley_OSCE copy.pdf', st: 'mk-ex-knee' },
  { rot: 'msk', topic: 'Ankle & foot examination', where: 'PDF pp. 116–119', st: 'mk-ex-ankle' },
  { rot: 'msk', topic: 'Spine / back examination', where: 'PDF pp. 120–124', st: 'mk-ex-spine' },
  // GIT
  { rot: 'git', topic: 'Abdominal pain history (+ jaundice symptoms, DDx tables)', where: 'PDF pp. 127–132', st: 'gi-hx-abdpain' },
  { rot: 'git', topic: 'GI bleeding history (haematemesis/melena, UGIB causes)', where: 'PDF pp. 133–136', st: 'gi-hx-bleed' },
  { rot: 'git', topic: 'Diarrhoea history', where: 'PDF pp. 137–139', st: 'gi-hx-diarrhea' },
  { rot: 'git', topic: 'Constipation history', where: 'PDF pp. 140–142', st: 'gi-hx-constip' },
  { rot: 'git', topic: 'Dysphagia history', where: 'PDF pp. 143–146', st: 'gi-hx-dysphagia' },
  { rot: 'git', topic: 'GIT (abdominal) examination', where: 'PDF pp. 147–151; Drive: Gastrointestinal_Abdominal_Examination_Talley_OSCE copy.pdf', st: 'gi-ex-abdo' },
  { rot: 'git', topic: 'Digital ano-rectal examination', where: 'PDF pp. 152–153', st: 'gi-ex-dre' },
  { rot: 'git', topic: 'Nasogastric tube insertion (skill lab)', where: 'PDF pp. 249–253', st: 'gi-ex-ngt' },
  // Endocrine
  { rot: 'endo', topic: 'Polyuria (diabetic) history', where: 'PDF pp. 169–171; p. 182', st: 'en-hx-polyuria' },
  { rot: 'endo', topic: 'Thyroid nodule history', where: 'PDF pp. 172–174', st: 'en-hx-thyroid' },
  { rot: 'endo', topic: 'Diabetes follow-up history, complications, management (CRAPRIOP), drugs', where: 'PDF pp. 182, 185–192', st: 'en-hx-dmfu' },
  { rot: 'endo', topic: 'Thyroid examination (Pemberton sign, lymph nodes)', where: 'PDF pp. 175–180; Drive: Thyroid_Examination_OSCE.pdf', st: 'en-ex-thyroid' },
  { rot: 'endo', topic: 'Diabetes examination (incl. foot)', where: 'PDF pp. 183–184, 188–190', st: 'en-ex-dm' },
  // Haem/Onc
  { rot: 'hemonc', topic: 'Fatigue history (anaemia)', where: 'PDF pp. 221–223', st: 'ho-hx-fatigue' },
  { rot: 'hemonc', topic: 'Easy bruising / bleeding history', where: 'PDF pp. 224–227', st: 'ho-hx-bruise' },
  { rot: 'hemonc', topic: 'Lump / neck swelling history (lymphoma DDx)', where: 'PDF pp. 236–240', st: 'ho-hx-neck' },
  { rot: 'hemonc', topic: 'Hematology examination (liver, spleen, nodes, bones)', where: 'PDF pp. 228–233', st: 'ho-ex-hem' },
  { rot: 'hemonc', topic: 'Oncology lump & lymph-node examination', where: 'PDF pp. 241–247; Drive: Lymph_Nodes_Examination_OSCE.pdf; Focused_Neck_Mass_Oncology_Examination_Talley_OSCE.pdf', st: 'ho-ex-lump' },
  // Neuro
  { rot: 'neuro', topic: 'Back pain history (neurology/neurosurgery; red flags, TUNA FISH)', where: 'PDF pp. 257–261', st: 'nr-hx-back' },
  { rot: 'neuro', topic: 'Weakness history', where: 'PDF pp. 277–280', st: 'nr-hx-weak' },
  { rot: 'neuro', topic: 'Headache history', where: 'PDF pp. 281–284', st: 'nr-hx-headache' },
  { rot: 'neuro', topic: 'Seizure history', where: 'PDF pp. 285–289', st: 'nr-hx-seizure' },
  { rot: 'neuro', topic: 'Upper limb neurological examination', where: 'PDF pp. 262–267', st: 'nr-ex-ul' },
  { rot: 'neuro', topic: 'Lower limb neurological examination (gait, Romberg)', where: 'PDF pp. 268–274', st: 'nr-ex-ll' },
  { rot: 'neuro', topic: 'Cranial nerves examination', where: 'PDF pp. 293–297', st: 'nr-ex-cn' },
  { rot: 'neuro', topic: 'Speech & language examination (aphasia)', where: 'PDF pp. 290–291', st: 'nr-ex-speech' },
  // ENT
  { rot: 'ent', topic: 'Ear examination, otoscopy, tuning forks, Hallpike', where: 'PDF pp. 195–197, 200–202', st: 'et-ex-ear' },
  { rot: 'ent', topic: 'Nose, oral cavity, throat & neck examination', where: 'PDF pp. 198–199', st: 'et-ex-nose' },
  // Ophthalmology
  { rot: 'ophth', topic: 'Red eye history', where: 'PDF pp. 304–306, 310', st: 'op-hx-redeye' },
  { rot: 'ophth', topic: 'Visual disturbance history', where: 'PDF pp. 307–310', st: 'op-hx-vision' },
  { rot: 'ophth', topic: 'Ophthalmology examination (acuity, fields, pupils, fundoscopy, IOP)', where: 'PDF pp. 311–314', st: 'op-ex-eye' },
  // ID
  { rot: 'id', topic: 'Fever history', where: 'PDF pp. 214–216', st: 'id-hx-fever' },
  // Psych
  { rot: 'psych', topic: 'Mini-mental state examination (cognition)', where: 'PDF pp. 299–301', st: 'ps-ex-mmse' },
  // merged / no separate lesson
  { rot: 'cardio', topic: 'Clinical figures (clubbing, xanthoma, Janeway, Osler…)', where: 'PDF pp. 19–21', note: 'Merged into CVS examination (described in words)' },
  { rot: 'renal', topic: 'Urine volume, perineal pain, menstrual & sexual history', where: 'PDF pp. 70–72', note: 'Merged into haematuria & dysuria lessons' },
  { rot: 'endo', topic: 'DM interview from Year 1 clinical skills (p. 182)', where: 'PDF p. 182', note: 'Merged into polyuria & DM follow-up lessons' }
]);
