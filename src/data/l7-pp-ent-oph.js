/* Past papers · ENT and ophthalmology (Q09). */
const L = OSCE.h223.L;
const P = (f, alt, from, spot) => ({ src: 'assets/pp/' + f + '.jpg', alt, credit: 'From ' + from, spot });
const CM = (file, path, alt, credit, license, spot) => ({ src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(file) + '?width=960', alt2: 'https://upload.wikimedia.org/wikipedia/commons/' + path, alt: alt + ' · Similar picture (not from the exam files)', credit, license, link: 'https://commons.wikimedia.org/wiki/File:' + file, spot });
const EOY = 'MED221 Drive · 220 End of Year OSCE stations';

OSCE.pp({
  id: 'dx-ent-ear', kind: 'dx', rot: 'ent', title: 'Ear pictures: acute otitis media and glue ear', sub: 'Symptoms, findings, which ear, management, complications',
  asked: ['220', '219'], from: ['MED221 · 220 End of Year OSCE stations (ENT pictures)', 'MED221 · 219 2nd semester OSCE stations (ENT pictures)'],
  scenario: '**220:** a child with ear symptoms and an otoscopy picture: 5 more symptoms to ask, describe 3 findings, which ear, diagnosis, 3 management steps, 2 complications. **219:** a child with **delayed development** and a picture of **otitis media with effusion**: risk factors and 2 management lines.',
  img: [P('ear-aom', 'Otoscopy photo of an eardrum', EOY, '**Acute (suppurative) otitis media:** red, **bulging** tympanic membrane, light reflex and landmarks lost.'), CM('Trommelfell_Paukenerguss.jpg', '3/38/Trommelfell_Paukenerguss.jpg', 'Otoscopy photo of an eardrum', 'B. Welleschik', 'CC BY-SA 3.0', '**Otitis media with effusion (glue ear):** dull, retracted drum with **fluid and air bubbles** behind it.')],
  describe: ['**Normal drum:** pearly grey, translucent, **light reflex anteroinferiorly**, handle of malleus visible.', '**AOM:** **red, bulging**, opaque, light reflex lost, malleus hidden; perforation with pus if it burst.', '**OME:** dull, **retracted**, amber or grey, **fluid level or bubbles**, no inflammation.', '**Which ear?** The handle of the malleus points **down and back** towards the umbo, and the **light reflex is antero-inferior**: at about **5 o’clock in a right ear**, **7 o’clock in a left ear**.'],
  qs: [
    { past: 1, q: 'AOM: mention 5 other symptoms you would ask about.', a: '**Ear pain** (tugging the ear in a baby), **fever**, **irritability and crying**, **poor feeding**, **vomiting**, reduced hearing, **ear discharge** (if perforated), a recent **cold**; also ask about vertigo, facial weakness, headache (complications).', ref: 'NICE NG91 Otitis media (acute): antimicrobial prescribing' },
    { past: 1, q: 'AOM: describe 3 findings and give the diagnosis.', a: '**Red (hyperaemic), bulging tympanic membrane, loss of the light reflex** and the handle of the malleus. Diagnosis: **acute suppurative otitis media**.', ref: '220 End of Year OSCE stations (MED221)' },
    { past: 1, q: 'AOM: give 3 lines of management.', a: L('**Analgesia and antipyretic** (paracetamol or ibuprofen), fluids.', '**Antibiotics if:** under 2 with both ears affected, **discharge (perforation)**, systemically unwell, or no improvement after 2–3 days: **amoxicillin** 5–7 days (co-amoxiclav second line); clarithromycin if allergic.', 'Otherwise watchful waiting (most settle in 3 days).', '**Myringotomy** for severe pain or complications.'), ref: 'NICE NG91 Otitis media (acute); AAP Clinical Practice Guideline: AOM (2013)' },
    { past: 1, q: 'AOM: give 2 complications.', a: '**Tympanic membrane perforation**, **acute mastoiditis**, **meningitis**, **brain abscess**, facial nerve palsy, labyrinthitis, venous sinus thrombosis, chronic suppurative otitis media, hearing loss.', ref: '220 End of Year OSCE stations (MED221)' },
    { past: 1, q: 'OME: what is it, and what are the risk factors?', a: L('**Otitis media with effusion (glue ear):** fluid in the middle ear **without signs of infection**; conductive hearing loss, so speech and learning delay.', '**Risk factors:** **adenoid hypertrophy**, **cleft palate**, **Down syndrome**, daycare, **passive smoking**, bottle feeding, allergic rhinitis, recurrent AOM.'), ref: 'NICE CG60 Otitis media with effusion in under 12s' },
    { past: 1, q: 'OME: give 2 lines of management.', a: L('**Watch for 3 months** (most resolve), hearing test (audiometry, tympanogram: flat type B).', 'Persistent bilateral OME with hearing loss (about 25–30 dB) or developmental impact: **myringotomy with ventilation tubes (grommets)**, or **hearing aids**.', '**Treat the cause**: adenoidectomy with grommets when there are adenoid symptoms or recurrence.', 'Not helpful: antibiotics, decongestants, antihistamines, steroids.'), ref: 'NICE CG60; AAO-HNS Clinical Practice Guideline: OME (2016)' }
  ],
  traps: ['An **adult with one-sided** glue ear needs a look at the **nasopharynx** (nasopharyngeal carcinoma).'],
  link: 'et-ex-ear', keys: 'acute otitis media AOM bulging tympanic membrane glue ear otitis media with effusion grommets adenoids cleft palate'
});

OSCE.pp({
  id: 'dx-ent-nose', kind: 'dx', rot: 'ent', title: 'Nose pictures: septal haematoma and nasal endoscopy labels', sub: 'Causes, complications, drainage; name the structures',
  asked: ['219', '220'], from: ['MED221 · 219 2nd semester OSCE stations (bilateral septal haematoma)', 'MED221 · 220 End of Year OSCE stations (nasoscopy picture)'],
  scenario: '**219:** a picture of a **bilateral septal haematoma**: diagnosis, causes, one acute and one chronic complication, management. **220:** a **nasal endoscopy** picture with labels A, B and C: name them.',
  img: [CM('Nasal_Septal_Hematoma.jpg', '0/0e/Nasal_Septal_Hematoma.jpg', 'Photo of the nostrils from below', 'Afrodriguezg', 'CC BY-SA 4.0', '**Septal haematoma:** smooth, rounded, dark swelling of the septum blocking **both** nostrils.'), P('nasal-endoscopy-labels', 'Nasal endoscopy with labels', EOY, 'Nasal endoscopy (this version has the answers): **nasal septum, inferior (lower) turbinate, middle turbinate, and the meatus between them.**')],
  describe: ['**Septal haematoma:** **bilateral, smooth, rounded, fluctuant, red-purple swelling** of the septum, nasal obstruction after trauma.', '**Nasal endoscopy:** the **septum** is the midline wall; the **inferior turbinate** is the long structure along the floor on the lateral wall; the **middle turbinate** is above it; a **meatus** is the space under each turbinate (the **middle meatus** drains the maxillary, frontal and anterior ethmoid sinuses).'],
  qs: [
    { past: 1, q: 'What is the diagnosis?', a: '**Bilateral nasal septal haematoma**: blood collecting between the septal cartilage and its mucoperichondrium.', ref: '219 2nd semester OSCE stations (MED221)' },
    { past: 1, q: 'What are the causes?', a: 'Mainly **nasal trauma** (and after septal surgery); also bleeding disorders and anticoagulants. The 219 file also listed autoimmune and infectious causes (they relate more to septal perforation).', ref: 'Scott-Brown’s Otorhinolaryngology, 8th ed.' },
    { past: 1, q: 'Give one acute and one chronic complication.', a: '**Acute: septal abscess** (can spread: cavernous sinus thrombosis, meningitis). **Chronic: septal perforation** and **saddle-nose deformity** (cartilage dies because its blood supply comes from the perichondrium).', ref: '219 2nd semester OSCE stations (MED221)' },
    { past: 1, q: 'What is the management?', a: '**Urgent incision and drainage** (same day), then **nasal packing** or quilting sutures to stop it re-collecting, and **antibiotics**. Small haematomas: needle aspiration. Review in 24 hours.', ref: 'Scott-Brown’s Otorhinolaryngology, 8th ed.' },
    { past: 1, q: 'Name the labelled structures A, B and C (220).', a: 'The 220 answer: **A – nasal septum, B – inferior turbinate, C – middle meatus**.', ref: '220 End of Year OSCE stations (MED221)' }
  ],
  traps: ['Always look inside the nose after nasal trauma, especially in children: a missed septal haematoma can destroy the septum.'],
  link: 'et-ex-nose', keys: 'septal haematoma abscess perforation saddle nose incision drainage nasal endoscopy septum inferior turbinate middle meatus'
});

OSCE.pp({
  id: 'dx-ent-fb', kind: 'dx', rot: 'ent', title: 'Foreign body on X-ray: swallowed or inhaled', sub: 'AP and lateral films; where is it; how to remove it',
  asked: ['220', '219'], from: ['MED221 · 220 End of Year OSCE stations (ENT)', 'MED221 · 219 2nd semester OSCE stations (ENT)'],
  scenario: 'A child’s chest X-ray, **AP and lateral**. What is the diagnosis? Where? How do you manage it? (220: an ingested coin in the oesophagus. 219: an inhaled foreign body in the right main bronchus.)',
  img: [P('fb-ap', 'Chest X-ray of a child (AP)', EOY, '**Round radio-opaque foreign body (coin) in the upper oesophagus**: seen **face-on (round)** on the AP film.'), P('fb-lat', 'Lateral chest X-ray of the same child', EOY, 'Lateral film: the coin is seen **edge-on**, **behind the trachea**: it is in the **oesophagus**.')],
  describe: ['**Coin in the oesophagus:** a **round disc on the AP** film and a **thin line (edge-on) on the lateral**, behind the trachea. Commonest site: the **cricopharyngeus** (upper oesophagus).', 'A coin in the trachea would be edge-on on the AP (the cartilage rings are open at the back).', '**Button battery:** a **double ring (halo)** on AP and a **step** on the lateral: **emergency**.', '**Inhaled object:** often radiolucent (peanut): look for **air trapping (hyperinflation) on the affected side**, best on an **expiratory** film, or collapse; usually the **right main bronchus** (wider, shorter, more vertical).'],
  qs: [
    { past: 1, q: 'What is the diagnosis, and where is it? (220)', a: '**Foreign body ingestion: a coin in the oesophagus** (upper oesophagus).', ref: '220 End of Year OSCE stations (MED221)' },
    { past: 1, q: 'How do you manage it? (220)', a: '**Removal by oesophagoscopy** (rigid or flexible), within 24 hours; **urgently** if drooling, unable to swallow, breathing problems, or a **button battery** (within 2 hours) or magnets.', ref: 'ESGE Guideline: removal of foreign bodies in the upper GI tract (2016)' },
    { past: 1, q: 'Inhaled foreign body: where does it usually go, and how is it removed? (219)', a: 'The **right main bronchus** (wider, shorter and more vertical). Remove with **rigid bronchoscopy** and forceps under general anaesthesia.', ref: '219 2nd semester OSCE stations (MED221)' },
    { q: 'What symptoms suggest an inhaled foreign body?', a: 'A **choking episode** followed by **cough, wheeze (often one-sided), reduced breath sounds** on one side, stridor; later recurrent pneumonia in the same lobe.', ref: 'Scott-Brown’s Otorhinolaryngology, 8th ed.' }
  ],
  traps: ['A normal chest X-ray does **not** exclude an inhaled foreign body: most are radiolucent.'],
  keys: 'foreign body coin oesophagus inhaled right main bronchus rigid bronchoscopy oesophagoscopy button battery'
});

OSCE.pp({
  id: 'sk-ent-instr', kind: 'sk', rot: 'ent', title: 'ENT instruments: nasal speculum, otoscope, tuning fork', sub: 'Name, use, what you can see',
  asked: ['220'], from: ['MED221 · 220 End of Year OSCE stations (ENT)', 'B3 ENT history and examination checklist, MED221'],
  scenario: 'A picture of an instrument. Name it. What is it used for? Which part of the nose do you see with it?',
  img: [],
  instr: [{ img: 'assets/pp/nasal-speculum.jpg', credit: 'From ' + EOY, name: 'Thudichum nasal speculum', uses: 'Opens the nostril for **anterior rhinoscopy**: to see the septum (deviation, perforation, haematoma, **Little’s area**), the mucosa, the **inferior turbinate** and the front of the middle turbinate, polyps, foreign bodies, and for procedures (cautery, packing, removing a foreign body). Hold it in the left hand, **blades up and down**, never pressing on the septum.', note: 'The 220 answer: it shows the **anterior** part of the nose. The back of the nose needs an endoscope.' },
    { name: 'Otoscope', uses: 'Examine the ear canal and tympanic membrane. Use the largest comfortable speculum; adult: pull the pinna **up and back**, child: **down and back**; rest your hand on the patient’s cheek.' },
    { name: 'Tuning fork (512 Hz)', uses: '**Rinne and Weber tests** to tell conductive from sensorineural hearing loss. Conductive: Rinne negative (bone > air) and Weber to the **affected** ear. Sensorineural: Rinne positive and Weber to the **better** ear.' }],
  qs: [
    { past: 1, q: 'Name the instrument.', a: '**Nasal speculum** (Thudichum).', ref: '220 End of Year OSCE stations (MED221)' },
    { past: 1, q: 'What is it used for?', a: 'To **open the nostril** and examine the nose: septal deviation, haematoma or perforation, bleeding point, polyps, **foreign body removal**, and procedures such as cautery or packing.', ref: '220 End of Year OSCE stations (MED221)' },
    { past: 1, q: 'Which part of the nose do you see with it?', a: 'The **anterior** part: vestibule, front of the septum (**Little’s area**), inferior turbinate.', ref: '220 End of Year OSCE stations (MED221)' }
  ],
  link: 'et-ex-nose', keys: 'nasal speculum Thudichum anterior rhinoscopy otoscope tuning fork Rinne Weber ENT instruments'
});

OSCE.pp({
  id: 'dx-fundus', kind: 'dx', rot: 'ophth', title: 'Fundus photos: papilloedema and diabetic retinopathy', sub: 'Describe, diagnose, causes, investigations, treatment',
  asked: ['220'], from: ['MED221 · 220 End of Year OSCE stations (ophthalmology pictures)'],
  scenario: 'Two scenarios with fundus photographs. **First:** describe, diagnose, give causes, investigations and treatment. **Second:** describe, diagnose, investigations, and which test evaluates the macula.',
  img: [P('fundus-papilloedema', 'Fundus photos of both eyes', EOY, '**Bilateral papilloedema:** swollen, hyperaemic optic discs with blurred margins and engorged veins.'), P('fundus-dr', 'Fundus photo of one eye', EOY, '**Diabetic retinopathy:** dot and blot haemorrhages, microaneurysms and yellow **hard exudates** near the macula.')],
  describe: ['**Optic disc:** colour, margins, cup, swelling. **Vessels:** calibre, venous engorgement, A-V nicking. **Retina:** haemorrhages, exudates, cotton-wool spots, new vessels. **Macula.**', '**Papilloedema:** **bilateral** disc swelling, **blurred margins**, hyperaemia, **venous engorgement**, loss of spontaneous venous pulsation, peripapillary flame haemorrhages; vision is often normal early.', '**Diabetic retinopathy:** **microaneurysms**, **dot-blot haemorrhages**, **hard exudates**, cotton-wool spots, venous beading, IRMA; **new vessels** = proliferative.'],
  qs: [
    { past: 1, q: 'Describe photo 1 and give the diagnosis.', a: 'Fundus photographs of both eyes showing **bilateral optic disc swelling with hyperaemia, blurred margins and venous congestion**: **papilloedema** (disc swelling from **raised intracranial pressure**).', ref: '220 End of Year OSCE stations (MED221)' },
    { past: 1, q: 'What are the causes?', a: L('**Raised intracranial pressure:** **idiopathic intracranial hypertension** (young, overweight woman), **brain tumour**, haemorrhage, **cerebral venous sinus thrombosis**, hydrocephalus, meningitis or abscess.', '**Malignant hypertension** (grade 4 hypertensive retinopathy) also causes bilateral disc swelling.', 'Other disc swelling (not true papilloedema): optic neuritis, ischaemic optic neuropathy, **diabetic papillopathy**.'), ref: 'IIH UK consensus guideline (2018)' },
    { past: 1, q: 'What investigations would you do?', a: L('**Blood pressure** (malignant hypertension), glucose.', '**Urgent brain imaging: MRI with MR venography** (CT first if not available): mass, hydrocephalus, venous thrombosis.', '**Lumbar puncture** with **opening pressure** (> 25 cm H₂O in IIH) **only after imaging** excludes a mass.', '**Eye examination:** visual acuity, colour vision, **visual fields** (enlarged blind spot), pupils, eye movements (VI nerve palsy), OCT of the discs.'), ref: 'IIH UK consensus guideline (2018)' },
    { past: 1, q: 'What is the treatment (IIH)?', a: '**Weight loss**, **acetazolamide**; headache treatment. **Sight-threatening:** CSF shunt (lumbo-peritoneal or ventriculo-peritoneal), optic nerve sheath fenestration, venous sinus stenting. Treat other causes directly (tumour, thrombosis).', ref: 'IIH UK consensus guideline (2018)' },
    { past: 1, q: 'Describe photo 2 and give the diagnosis.', a: '**Microaneurysms, dot and blot haemorrhages and hard exudates** near the macula: **diabetic retinopathy** with possible **maculopathy**.', ref: '220 End of Year OSCE stations (MED221)' },
    { past: 1, q: 'Which test evaluates the macula?', a: '**Optical coherence tomography (OCT)**: shows **diabetic macular oedema** (retinal thickening). Fluorescein angiography shows leakage and ischaemia.', ref: 'Royal College of Ophthalmologists: Diabetic Retinopathy Guidelines' },
    { q: 'How is diabetic retinopathy treated?', a: '**Control glucose, blood pressure and lipids**; stop smoking; annual screening. **Macular oedema:** intravitreal **anti-VEGF** injections. **Proliferative:** **pan-retinal laser photocoagulation** (or anti-VEGF); vitrectomy for vitreous haemorrhage or traction.', ref: 'Royal College of Ophthalmologists: Diabetic Retinopathy Guidelines; ADA Standards of Care in Diabetes (2025)' }
  ],
  link: 'op-ex-eye', keys: 'fundus papilloedema IIH raised intracranial pressure diabetic retinopathy microaneurysms hard exudates OCT macular oedema'
});

OSCE.pp({
  id: 'dx-leukocoria', kind: 'dx', rot: 'ophth', title: 'Leukocoria: retinoblastoma', sub: 'Sign, causes, genetics, investigations, treatment',
  asked: ['219'], from: ['MED221 · 219 2nd semester OSCE stations (ophthalmology picture)'],
  scenario: 'A picture of a child with a **white pupil**. Name the sign, give 5 causes, the provisional diagnosis, its cause, whether it is malignant, complications, investigations, treatment and follow-up. *The batch picture was not in the files; this is a similar one.*',
  img: [CM('Rb_whiteeye.PNG', 'd/d8/Rb_whiteeye.PNG', 'Photo of a child’s eyes', 'J Morley-Smith', 'Public domain', '**Leukocoria:** a white pupillary reflex in one eye (normal red reflex in the other): **retinoblastoma** until proven otherwise.')],
  describe: ['Compare the **red reflex** in both eyes: one eye white instead of red = **leukocoria**. Often first seen in a **flash photograph**.', 'Also look for a **squint** (strabismus) and a red, painful eye.'],
  qs: [
    { past: 1, q: 'Name the sign.', a: '**Leukocoria** (white pupillary reflex).', ref: '219 2nd semester OSCE stations (MED221)' },
    { past: 1, q: 'Give 5 causes.', a: '**Retinoblastoma**, **congenital cataract**, **Coats disease**, **retinopathy of prematurity**, **persistent fetal vasculature**, **retinal detachment**, toxocariasis, coloboma, vitreous haemorrhage.', ref: 'Kanski’s Clinical Ophthalmology, 9th ed.' },
    { past: 1, q: 'What is your provisional diagnosis, and what causes it?', a: '**Retinoblastoma**: a malignant tumour of the retina in young children (most under 5). Cause: mutations of **both copies of the RB1 tumour suppressor gene** (chromosome **13q14**). About **40% are heritable** (germline mutation: often bilateral, younger, family history); about 60% are non-heritable (one eye).', ref: 'Kanski’s Clinical Ophthalmology, 9th ed.' },
    { past: 1, q: 'Is it malignant? What are its complications?', a: '**Malignant.** Spreads along the **optic nerve to the brain**, into the orbit, and by blood to **bone and bone marrow**; loss of the eye or vision; in heritable cases **second cancers** later (osteosarcoma, soft-tissue sarcoma, melanoma).', ref: 'Kanski’s Clinical Ophthalmology, 9th ed.' },
    { past: 1, q: 'Which investigations?', a: '**Urgent ophthalmology referral**; dilated **fundus examination under anaesthesia**, **ocular ultrasound** (mass with **calcification**), **MRI of the orbits and brain** (optic nerve, pineal gland). **Avoid CT** (radiation raises second-cancer risk in RB1 carriers). **RB1 genetic testing** and screening of siblings.', ref: 'Kanski’s Clinical Ophthalmology, 9th ed.; NICE NG12 (urgent referral for absent red reflex)' },
    { past: 1, q: 'How is it treated, and how is it followed up?', a: L('**Small tumours:** laser or cryotherapy, plaque radiotherapy.', '**Larger:** **chemotherapy** (intravenous or intra-arterial) with focal treatment.', '**Advanced, blind eye:** **enucleation** (removal of the eye).', 'External beam radiotherapy is avoided where possible.', '**Follow-up:** examinations under anaesthesia **every few weeks** during treatment (the 219 file: 4–6 weeks), then less often; **lifelong** review for second cancers; genetic counselling for the family.'), ref: 'Kanski’s Clinical Ophthalmology, 9th ed.' }
  ],
  traps: ['A white pupil in a child is an **urgent** referral.'],
  link: 'op-ex-eye', keys: 'leukocoria white pupil retinoblastoma RB1 red reflex enucleation congenital cataract Coats'
});
