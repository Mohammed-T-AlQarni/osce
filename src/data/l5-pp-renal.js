/* Past papers · Urology and nephrology (Q07). */
const L = OSCE.h223.L;
const P = (f, alt, from, spot) => ({ src: 'assets/pp/' + f + '.jpg', alt, credit: 'From ' + from, spot });
const F214 = 'MED221 Drive · 214 2nd semester OSCE stations', F215 = 'MED221 Drive · 215 OSCE stations', EOY = 'MED221 Drive · 220 End of Year OSCE stations', UC = 'Urology OSCE checklist, MED222';

OSCE.pp({
  id: 'dx-stone', kind: 'dx', rot: 'renal', title: 'Kidney and ureteric stone', sub: 'Pain, X-ray, CT and first management',
  asked: ['215', '216', '221'], from: ['MED221 · 215 OSCE stations (urology, written)', 'Urology OSCE checklist, MED222 (past stations 216, 215)'],
  scenario: 'A written station with a **KUB X-ray** and a **CT**. Where is the pain? Why is no stone seen on the X-ray? What does the CT show? What causes the pain? What is the initial management?',
  img: [P('kub-xray', 'Abdominal X-ray (KUB)', F215, '**KUB X-ray with no obvious radio-opaque stone**: a uric acid stone is radiolucent; CT is needed.'), P('ureter-stone-diagram', 'Diagram of a ureter', F215, '**Stone impacted in the ureter**, with dilatation above it (hydroureter).')],
  describe: ['**KUB X-ray:** follow the course of the ureters: transverse processes of the lumbar vertebrae → sacroiliac joints → ischial spines → bladder. Look for a radio-opaque density.', '**Non-contrast CT KUB:** the stone (bright, any type), **hydroureter and hydronephrosis** above it, perinephric stranding.', 'Common sites of impaction: **pelviureteric junction, pelvic brim (crossing the iliac vessels), vesicoureteric junction**.'],
  qs: [
    { past: 1, q: 'Where is the pain?', a: '**Colicky loin pain** at the renal angle, **radiating along the ureter to the groin**, and to the **scrotum or labia majora**. Restless patient, nausea, haematuria. (Stone at the vesicoureteric junction: frequency, urgency, pain at the tip of the penis.)', ref: '215 OSCE stations (MED221); EAU Guidelines on Urolithiasis' },
    { past: 1, q: 'How do you explain the absence of a stone on the X-ray?', a: '**Uric acid stones are radiolucent** (also indinavir and xanthine stones). Small stones, stones over bone (sacrum, transverse processes) and bowel gas can also hide them. **About 90% of stones are radio-opaque** (calcium oxalate and phosphate).', ref: 'EAU Guidelines on Urolithiasis' },
    { past: 1, q: 'What does the CT show?', a: '**A stone obstructing the left ureter, with hydroureteronephrosis above it.** Non-contrast CT KUB is the **test of choice** (sensitive for all stone types and size). Use ultrasound first in pregnancy and children.', ref: 'NICE NG118 Renal and ureteric stones' },
    { past: 1, q: 'What causes the pain?', a: 'Obstruction raises pressure in the ureter and renal pelvis: **stretching of the collecting system and renal capsule**, and **spasm** of the ureteric smooth muscle (prostaglandin-mediated). That is why NSAIDs work best.', ref: 'Bailey & Love’s Short Practice of Surgery, 28th ed. — The kidneys and ureters' },
    { past: 1, q: 'What is the initial management?', a: L('**Analgesia: NSAID first** (e.g. diclofenac IM/PR or IV ibuprofen); IV paracetamol; opioids if NSAIDs are contraindicated. Antispasmodics (hyoscine) do not help.', 'Normal fluid intake (no forced fluids).', '**Stone ≤ 5–10 mm, distal ureter:** watchful waiting ± **tamsulosin** (medical expulsive therapy).', '**Infection with obstruction (fever) or a single kidney, AKI, or uncontrolled pain:** **urgent decompression** (stent or nephrostomy) + antibiotics.', 'Larger stones: **ESWL, ureteroscopy**, PCNL for large kidney stones.'), ref: 'NICE NG118 Renal and ureteric stones; EAU Guidelines on Urolithiasis' }
  ],
  added: [{ t: 'Preventing recurrence', body: 'Drink enough to pass **2–2.5 L of urine a day**, less salt, normal calcium intake, less animal protein; analyse the stone; check calcium and urate. Stones are common in Saudi Arabia because of heat and dehydration.', ref: 'NICE NG118; EAU Guidelines on Urolithiasis' }],
  link: 'rn-hx-uropain', keys: 'renal colic ureteric stone KUB CT radiolucent uric acid hydronephrosis tamsulosin NSAID'
});

OSCE.pp({
  id: 'dx-haematuria', kind: 'dx', rot: 'renal', title: 'Painless visible haematuria', sub: 'Bladder cancer until proven otherwise',
  asked: ['216'], from: ['Urology OSCE checklist, MED222 (past station 216: stones and painless haematuria)'],
  scenario: 'A data station: an older man with **painless visible haematuria**. What is the most worrying cause, and how do you investigate?',
  img: [],
  describe: ['Ask: visible or not, painless or painful, when in the stream (start = urethra, end = bladder neck, throughout = bladder or above), clots, smoking, occupation (dyes, rubber), schistosomiasis, anticoagulants.'],
  qs: [
    { past: 1, q: 'What is the most likely and most important diagnosis?', a: '**Bladder cancer (urothelial carcinoma) until proven otherwise**, especially in a smoker over 45. Others: kidney cancer, upper tract urothelial cancer, prostate cancer, stones, infection, BPH, glomerulonephritis (with protein, casts, hypertension).', ref: 'NICE NG12 Suspected cancer: recognition and referral' },
    { past: 1, q: 'How do you investigate?', a: L('**Urinalysis and culture** (exclude infection), **U&E/eGFR**, CBC, clotting, PSA (men, after counselling).', '**Flexible cystoscopy**: sees the bladder.', '**CT urogram**: kidneys and ureters (upper tract).', '**Urine cytology** (adjunct).', 'Suspicious lesion: **TURBT** (transurethral resection) for diagnosis and staging.'), ref: 'NICE NG12; NICE NG2 Bladder cancer: diagnosis and management' },
    { q: 'Risk factors for bladder cancer?', a: '**Smoking** (the main one), **aromatic amines** (dye, rubber, leather industries), age, male sex, **cyclophosphamide**, pelvic radiotherapy, **schistosomiasis** (squamous cell carcinoma), long-term catheters.', ref: 'NICE NG2 Bladder cancer' }
  ],
  traps: ['Do not stop at “UTI” in a man over 45 with visible haematuria: treat, then still investigate.', 'Anticoagulants do not explain haematuria: investigate anyway.'],
  link: 'rn-hx-hematuria', keys: 'painless haematuria bladder cancer cystoscopy CT urogram cytology smoking'
});

OSCE.pp({
  id: 'dx-bladder-rupture', kind: 'dx', rot: 'renal', title: 'Bladder rupture after a pelvic fracture', sub: 'Pelvic X-ray and cystogram: extraperitoneal vs intraperitoneal',
  asked: ['214', '215'], from: ['MED221 · 214 2nd semester OSCE stations (urology pictures, male)', 'MED221 · 215 OSCE stations (female interpretation)'],
  scenario: 'Label the pictures, then answer: what is the most likely cause? Which cystogram goes with this condition? Can it cause an acute abdomen? (Past answers: **road traffic accident; extraperitoneal rupture; no**.)',
  img: [P('pelvis-fracture', 'Pelvic X-ray (arrows added)', F214, '**Pelvic X-ray: fractures of the pelvic ring (pubic rami)**, the usual cause of extraperitoneal bladder rupture.'),
    P('cystogram-a', 'Cystogram A', F214, '**Cystogram A: flame-shaped contrast leaking around the bladder base, confined to the pelvis: extraperitoneal rupture** (the 214 answer).'),
    P('cystogram-b', 'Cystogram B', F214, '**Cystogram B** from the same station. Decide: does leaked contrast stay in the pelvis around the bladder (extraperitoneal), or outline bowel loops and the paracolic gutters (intraperitoneal)?'),
    P('bladder-rupture-diagram', 'Drawing of the bladder', F214, '**Extraperitoneal bladder rupture** (the tear is below the peritoneal reflection).')],
  describe: ['**Pelvic X-ray:** fractures of the pubic rami, diastasis of the symphysis, sacroiliac joint disruption.', '**Extraperitoneal rupture:** contrast leaks into the perivesical space in **flame-shaped streaks**, staying in the pelvis.', '**Intraperitoneal rupture:** contrast **outlines loops of bowel** and fills the paracolic gutters (dome rupture after a blow to a full bladder).', 'Modern test: **CT cystogram** (retrograde filling with at least 350 mL of contrast).'],
  qs: [
    { past: 1, q: 'What is the most likely cause?', a: '**Blunt trauma, especially a road traffic accident with a pelvic fracture** (extraperitoneal). A blow to the lower abdomen with a full bladder (seat belt, assault, alcohol) → intraperitoneal. Also iatrogenic (surgery, TURBT).', ref: 'EAU Guidelines on Urological Trauma' },
    { past: 1, q: 'Which cystogram goes with this condition?', a: 'The one with **flame-shaped extravasation confined to the pelvis**: **extraperitoneal rupture** (Cystogram A in the 214 file).', ref: '214 2nd semester OSCE stations (MED221)' },
    { past: 1, q: 'Can this condition cause an acute abdomen?', a: 'The past answer: **No**. Extraperitoneal urine stays outside the peritoneum. **Intraperitoneal** rupture leaks urine into the peritoneal cavity and **can** cause peritonitis (and a rise in creatinine from reabsorbed urine).', ref: '215 OSCE stations (MED221)' },
    { q: 'How do you treat each type?', a: L('**Extraperitoneal:** usually **urethral catheter drainage for 10–14 days**, then a cystogram. Surgery if the bladder neck is involved, bone fragments are in the bladder, or a laparotomy is being done anyway.', '**Intraperitoneal:** **surgical repair** (laparotomy or laparoscopy).', '**Blood at the meatus:** suspect **urethral injury** → retrograde urethrogram before any catheter; suprapubic catheter if injured.'), ref: 'EAU Guidelines on Urological Trauma' }
  ],
  traps: ['Never pass a urethral catheter blindly when there is **blood at the meatus** after a pelvic fracture.'],
  keys: 'bladder rupture extraperitoneal intraperitoneal cystogram pelvic fracture flame shaped trauma urethral injury'
});

OSCE.pp({
  id: 'dx-torsion', kind: 'dx', rot: 'renal', title: 'Testicular torsion', sub: 'Label four pictures, then timing and surgery',
  asked: ['214', '221'], from: ['MED221 · 214 2nd semester OSCE stations (urology pictures, female)', 'Urology OSCE checklist, MED222 (past station 214)'],
  scenario: 'Four pictures (Doppler, scrotum, testis at surgery). What do you see in picture 1? What is the diagnosis? How fast would you treat it? What would you do in picture 3? How would you manage picture 4?',
  img: [P('torsion-set', 'Four pictures: ultrasound, scrotum and two operative photos', F214, '**Testicular torsion:** (1) **Doppler: no blood flow** in the testis; (2) swollen red hemiscrotum; (3) dark testis at exploration; (4) twisted cord and a dead (black) testis.')],
  describe: ['**Picture 1 (Doppler):** loss of colour flow in the testis = no blood supply.', '**Clinically:** sudden severe testicular pain in a teenager, vomiting, **high-riding testis with a horizontal lie**, **absent cremasteric reflex**, elevating the testis does not relieve pain (negative Prehn sign).', 'Anatomy: the **bell-clapper deformity** (testis hangs freely in the tunica vaginalis), usually on **both** sides.'],
  qs: [
    { past: 1, q: 'What do you see in picture 1?', a: '**Loss of vascularity (no flow) in the testis** on colour Doppler.', ref: '214 2nd semester OSCE stations (MED221)' },
    { past: 1, q: 'What is the most probable diagnosis?', a: '**Testicular torsion.**', ref: '214 2nd semester OSCE stations (MED221)' },
    { past: 1, q: 'How fast would you treat it?', a: '**Immediately.** It is a surgical emergency: salvage is over **90% within 6 hours** and falls sharply after that. **Do not delay surgery for an ultrasound** if the clinical picture is typical.', ref: 'EAU Guidelines on Paediatric Urology; BAUS guidance' },
    { past: 1, q: 'What would you do in picture 3?', a: 'The past answer: **detorsion of the affected testis and bilateral orchidopexy** (fix both testes, because the bell-clapper anomaly is usually on both sides). Wrap it in warm swabs and wait to see colour return.', ref: '214 2nd semester OSCE stations (MED221)' },
    { past: 1, q: 'How would you manage picture 4?', a: 'The testis is dead (black, no colour return): **orchidectomy of the affected testis and contralateral orchidopexy**.', ref: '214 2nd semester OSCE stations (MED221)' },
    { q: 'What is the differential diagnosis of an acute scrotum?', a: '**Torsion of a testicular appendage** (blue dot sign), **epididymo-orchitis** (gradual, fever, urinary symptoms, Prehn sign positive), trauma, incarcerated hernia, tumour with bleeding, Henoch–Schönlein purpura.', ref: 'EAU Guidelines on Paediatric Urology' }
  ],
  link: 'rn-ex-genital', keys: 'testicular torsion Doppler no flow orchidopexy orchidectomy bell clapper acute scrotum'
});

OSCE.pp({
  id: 'dx-retention', kind: 'dx', rot: 'renal', title: 'Acute urinary retention', sub: 'History, causes, catheter, cystoscopy picture',
  asked: ['220'], from: ['MED221 · 220 End of Year OSCE stations (urology: history + pictures)', 'Urology OSCE checklist, MED222 (past station 220)'],
  scenario: 'A **73-year-old man with acute urinary retention**. What will you ask in the history? Give 4 causes and one non-obstructive cause. A picture of a distended bladder. First-line management and its contraindications? Then a **cystoscopy picture**: describe it.',
  img: [P('distended-bladder', 'Photo of the lower abdomen', EOY, '**Suprapubic swelling: distended bladder** (painful, dull to percussion, cannot get below it).'), P('cystoscopy-bph', 'Endoscopic view', EOY, '**Cystoscopy: enlarged lateral prostatic lobes compressing the prostatic urethra: benign prostatic hyperplasia.**')],
  describe: ['**Bladder on examination:** smooth suprapubic mass arising from the pelvis, **cannot get below it**, **dull to percussion**, tender in acute retention.', '**Cystoscopy:** two large lobes meeting in the midline, narrowing the prostatic urethra = BPH (“kissing lobes”).'],
  qs: [
    { past: 1, q: 'What important points will you ask in the history?', a: L('**Lower urinary tract symptoms** before: hesitancy, weak stream, dribbling, nocturia, frequency.', '**Triggers:** **constipation**, **drugs** (anticholinergics, opioids, antihistamines, decongestants), alcohol, recent anaesthetic or surgery, infection, immobility.', '**Haematuria**, weight loss, bone pain (cancer), previous **stricture**, trauma or instrumentation.', '**Neurological:** back pain, leg weakness, saddle numbness (**cauda equina**), diabetes, MS, stroke.'), ref: '220 End of Year OSCE stations (MED221)' },
    { past: 1, q: 'Give 4 causes, and one cause without obstruction.', a: L('**Obstructive:** **BPH** (commonest), **urethral stricture**, **clot retention**, prostate cancer, stone, constipation, phimosis.', '**Non-obstructive: neurogenic bladder** (spinal cord injury, cauda equina, diabetes, MS), drugs, post-operative.'), ref: 'NICE CG97 Lower urinary tract symptoms in men' },
    { past: 1, q: 'What is the first-line management, and its contraindications?', a: L('**Urethral (Foley) catheter**: record the **residual volume** (> 1 L suggests chronic retention; watch for post-obstructive diuresis).', '**Contraindications:** suspected **urethral trauma** (blood at the meatus, pelvic fracture), known **stricture** or failed attempts, severe urethral infection.', 'If contraindicated: **suprapubic catheter**.'), ref: 'Urology OSCE checklist (MED222)' },
    { past: 1, q: 'What else would you do for the prostate and the bladder?', a: '**DRE** (size, nodules) and **ultrasound** (bladder volume, hydronephrosis); U&E (renal function), urinalysis, PSA later (not just after catheterisation). Bladder: **cystoscopy** and cystography. Neurogenic bladder: **urodynamic studies**.', ref: '220 End of Year OSCE stations (MED221)' },
    { past: 1, q: 'Describe the cystoscopy picture.', a: '**Enlarged prostatic lobes compressing the urethra: benign prostatic hyperplasia.**', ref: '220 End of Year OSCE stations (MED221)' },
    { q: 'What next after the catheter?', a: 'Start an **alpha-blocker (tamsulosin)** for 2–3 days, then a **trial without catheter**. If it fails or retention recurs: **TURP** (or other prostate surgery).', ref: 'NICE CG97; EAU Guidelines on Male LUTS' }
  ],
  link: 'rn-ex-uro', keys: 'acute urinary retention BPH catheter suprapubic stricture neurogenic cystoscopy tamsulosin TWOC'
});

OSCE.pp({
  id: 'dx-pd-tube', kind: 'dx', rot: 'renal', title: 'Renal failure examination: identify the tube', sub: 'Ascites, peritoneal dialysis catheter, CKD causes, dialysis indications',
  asked: ['214', '215–219'], from: ['MED221 · 214 2nd semester OSCE stations (renal failure examination)', 'MED221 · 215–219 Medicine OSCE stations'],
  scenario: 'Examine for **ascites only** (it was positive). **Identify the tube** connected to the patient. What other systems would you examine? Mention 4 causes of CKD and 4 indications for dialysis.',
  img: [],
  describe: ['**A soft tube coming out of the lower abdomen (usually below and lateral to the umbilicus), with a cuff under the skin:** a **peritoneal dialysis (Tenckhoff) catheter**.', 'Other renal clues: AV fistula (forearm), tunnelled central line (neck), transplant scar in an iliac fossa, nephrectomy scars.'],
  qs: [
    { past: 1, q: 'How do you test for ascites?', a: '**Shifting dullness** (percuss from the umbilicus to the flank until dull, mark, roll the patient towards you, wait 30–60 s, percuss again: dull becomes resonant) and **fluid thrill** for large, tense ascites (an assistant’s hand on the midline).', ref: 'Talley & O’Connor’s Clinical Examination, 9th ed.' },
    { past: 1, q: 'Identify the tube.', a: 'A **peritoneal dialysis catheter (Tenckhoff catheter)**: dialysis fluid runs into the peritoneal cavity, dwells, and drains out. (Fluid in the abdomen here may be dialysate.)', ref: '214 2nd semester OSCE stations (MED221)' },
    { past: 1, q: 'What other organs or systems would you examine?', a: '**Liver** (stigmata), **heart** (pericardial rub, fluid overload), **lungs** (effusions, crackles), **lower limbs** (oedema), **PR**; also BP, fundi, AV fistula, signs of uraemia.', ref: '214 2nd semester OSCE stations (MED221)' },
    { past: 1, q: 'Mention 4 causes of chronic kidney disease.', a: '**Diabetes**, **hypertension**, **glomerulonephritis**, **polycystic kidney disease**; also obstructive uropathy, chronic pyelonephritis/reflux, drugs (NSAIDs, lithium), SLE.', ref: 'KDIGO 2024 Clinical Practice Guideline for CKD' },
    { past: 1, q: 'Mention 4 indications for dialysis.', a: L('Past answer: refractory **uraemic encephalopathy**, refractory **uraemic pericarditis**, refractory **hyperkalaemia**, refractory **pulmonary oedema**.', 'Mnemonic **AEIOU:** **A**cidosis, **E**lectrolytes (K⁺), **I**ntoxication (lithium, methanol, salicylates), **O**verload, **U**raemia (pericarditis, encephalopathy, bleeding).', 'In CKD: symptoms of kidney failure usually around eGFR 5–10.'), ref: 'KDIGO 2024 CKD guideline; 214 2nd semester OSCE stations (MED221)' },
    { q: 'A PD patient has abdominal pain and cloudy fluid. What is it?', a: '**PD peritonitis**: effluent white cells > 100/µL with > 50% neutrophils. Send fluid for count and culture; **intraperitoneal antibiotics**.', ref: 'ISPD Peritonitis Guideline (2022)' }
  ],
  link: 'rn-ex-renal', keys: 'peritoneal dialysis Tenckhoff catheter ascites shifting dullness CKD causes dialysis indications AEIOU'
});

OSCE.pp({
  id: 'dx-renal-signs', kind: 'dx', rot: 'renal', title: 'Signs of kidney disease: nails, hands, eyes, legs', sub: 'Name the sign and its meaning',
  asked: ['222 checklist'], from: ['Nephrology OSCE checklist, MED222', 'Urology OSCE checklist, MED222 (pictures)'],
  scenario: 'Sign pictures from the nephrology examination: name each sign and what it suggests.',
  img: [P('renal-nails', 'Photo of the fingernails', UC, '**Half-and-half (Lindsay) nails / leukonychia**: pale proximal nail, red-brown distal band: **CKD** (leukonychia: low albumin).'), P('renal-asterixis', 'Photo of outstretched hands', UC, '**Testing for asterixis (flapping tremor)**: uraemia, liver failure, CO₂ retention.'), P('renal-oedema', 'Photo of both lower legs', UC, '**Pitting oedema of both legs**: fluid overload, nephrotic syndrome, heart failure.')],
  describe: ['**Hands:** leukonychia (white nail bed: **low albumin**), **half-and-half nails** (CKD), koilonychia (spoon nails: **iron deficiency**), **asterixis**, pale palmar creases (anaemia), AV fistula, scratch marks (uraemic itch).', '**Eyes:** pallor, jaundice, **band keratopathy** (calcium in the cornea: hypercalcaemia, CKD), lid oedema.', '**Face:** **malar rash** (SLE, lupus nephritis).', '**Legs:** pitting oedema; grade by level (ankle, knee, thigh).'],
  qs: [
    { past: 1, q: 'Name the nail signs and their causes.', a: L('**Leukonychia:** hypoalbuminaemia (nephrotic syndrome, liver disease, malnutrition).', '**Half-and-half (Lindsay) nails:** **CKD**.', '**Koilonychia:** iron-deficiency anaemia.'), ref: 'Nephrology OSCE checklist (MED222); Talley & O’Connor’s Clinical Examination, 9th ed.' },
    { past: 1, q: 'How do you test for asterixis, and what are its causes?', a: 'Arms out, **wrists cocked back**, fingers spread, for 15–30 seconds: an irregular **flapping** movement. Causes: **uraemia**, **hepatic encephalopathy**, **CO₂ retention** (type 2 respiratory failure).', ref: 'Talley & O’Connor’s Clinical Examination, 9th ed.' },
    { past: 1, q: 'What is band keratopathy, and the malar rash?', a: '**Band keratopathy:** a grey-white band of calcium across the cornea at the level of the open eyelids: **hypercalcaemia**, CKD (high calcium-phosphate product), chronic eye inflammation. **Malar (butterfly) rash:** red rash over the cheeks and nose, sparing the nasolabial folds: **SLE** (think lupus nephritis).', ref: 'Nephrology OSCE checklist (MED222)' },
    { q: 'How do you grade pitting oedema?', a: 'Press firmly for about 5–10 seconds over the tibia; note the **level it reaches** (ankle, mid-shin, knee, thigh, sacrum) and the **depth and time to refill**. Check the sacrum in bed-bound patients.', ref: 'Macleod’s Clinical Examination, 14th ed.' }
  ],
  link: 'rn-ex-renal', keys: 'leukonychia half and half Lindsay nails koilonychia asterixis band keratopathy malar rash oedema CKD signs'
});

OSCE.pp({
  id: 'sk-dipstick', kind: 'sk', rot: 'renal', title: 'Urine dipstick', sub: 'Do it, read it, interpret each pad',
  asked: ['221 skill lab', '222 skill lab'], from: ['Urology Skill Lab, MED222', 'B2 Urology skills lab, MED221'],
  scenario: 'Perform a urine dipstick on a sample and interpret the result.',
  img: [P('dipstick-pot', 'Photo of test strips and a colour chart', UC, '**Urine reagent strips** with the colour chart on the bottle.'), P('dipstick-chart', 'Photo of the side of a bottle', UC, '**Dipstick colour chart**: each pad has its own reading time.')],
  steps: [{ t: 'Prepare', k: 'Hand hygiene, gloves; **clean-catch midstream** sample in a labelled container (name, date of birth, ID); check the strips’ expiry date.' }, { t: 'Look at the urine', k: 'Colour (straw, dark, red, brown), clarity (cloudy), smell.' }, { t: 'Dip', k: 'Immerse the strip so **every pad is wet**, remove at once, tap off the excess on the rim (hold it horizontal).' }, { t: 'Read', k: 'Against the bottle chart, **at the time stated for each pad** (30 seconds to 2 minutes).' }, { t: 'Finish', k: 'Dispose, document, act on the result (MSU culture, pregnancy test, ACR).' }],
  qs: [
    { past: 1, q: 'What does each pad mean?', a: L('**Leucocytes:** white cells (infection, inflammation, stones).', '**Nitrites:** Gram-negative bacteria (E. coli) that convert nitrate.', '**Blood:** red cells, haemoglobin or myoglobin.', '**Protein:** mainly **albumin** (kidney disease, UTI, fever, exercise).', '**Glucose:** diabetes, pregnancy, low renal threshold.', '**Ketones:** **DKA**, starvation, vomiting.', '**Bilirubin:** obstructive jaundice; **urobilinogen:** haemolysis, liver disease.', '**pH**, **specific gravity** (concentration).'), ref: 'Urology Skill Lab (MED222)' },
    { q: 'When can it mislead?', a: L('**Vitamin C:** false-negative blood and glucose.', '**Blood positive with no red cells on microscopy:** myoglobin (rhabdomyolysis) or haemoglobin (haemolysis).', '**Nitrites:** need about 4 hours in the bladder; some organisms do not make them.', '**Protein:** misses light chains (myeloma): use urine protein electrophoresis.', 'Contamination: menstruation, poor collection.'), ref: 'UKHSA Diagnosis of urinary tract infections: quick reference tool (2023)' },
    { q: 'Should you use a dipstick to diagnose a UTI in an older person?', a: '**No** in people over 65: asymptomatic bacteriuria is common and the dipstick is misleading. Decide on symptoms and send a culture.', ref: 'UKHSA Diagnosis of urinary tract infections (2023); NICE NG109' }
  ],
  keys: 'urine dipstick urinalysis leucocytes nitrites blood protein ketones vitamin C midstream'
});

OSCE.pp({
  id: 'sk-catheter', kind: 'sk', rot: 'renal', title: 'Urinary catheter: male and female', sub: 'Steps, catheter types, indications, contraindications',
  asked: ['221 skill lab', '222 skill lab'], from: ['Urology Skill Lab, MED222', 'B2 Urology skills lab, MED221'],
  scenario: 'Insert a urethral catheter in a male or female mannequin, then answer questions on catheter types.',
  img: [],
  steps: [{ t: 'Prepare', k: 'Consent, chaperone, expose umbilicus to knees. Equipment: sterile pack, gloves, antiseptic, **lidocaine gel**, catheter (12–14 Fr), **10 mL sterile water** syringe, bag.' }, { t: 'Clean', k: '**Male:** retract the foreskin, clean the meatus outwards. **Female:** spread the labia with the non-dominant hand (now not sterile), clean front to back.' }, { t: 'Anaesthetic gel', k: '**Male:** instil lidocaine gel into the urethra and wait 3–5 minutes.' }, { t: 'Insert', k: '**Male:** hold the penis up at 90° (straightens the urethra), insert, lower the penis at resistance (prostate), advance **to the hilt**. **Female:** insert about 5–7 cm until urine flows, then 2–3 cm more.' }, { t: 'Inflate the balloon', k: 'Only **after urine flows**; stop at once if there is pain (balloon in the urethra). Pull back gently.' }, { t: 'Finish', k: '**Replace the foreskin** (prevents paraphimosis), connect the bag below the bladder, secure, record residual volume.' }],
  qs: [
    { past: 1, q: 'When do you use a 1-way, 2-way and 3-way catheter?', a: L('**1-way (no balloon, in-out):** single drainage or urine sample, intermittent self-catheterisation, retrograde urethrogram, instilling drugs.', '**2-way (Foley, with balloon):** standard indwelling catheter: retention, monitoring urine output, perioperative, incontinence in palliative care.', '**3-way:** extra channel for **continuous bladder irrigation**: **haematuria with clots** (after TURP, bladder tumour).'), ref: 'Urology Skill Lab (MED222)' },
    { past: 1, q: 'What are the contraindications?', a: '**Suspected urethral trauma** (blood at the meatus, pelvic fracture, high-riding prostate), known **stricture** or resistance, severe **urethritis or prostatitis**. Use a suprapubic catheter instead.', ref: 'Urology Skill Lab (MED222)' },
    { q: 'What are the complications?', a: '**Infection (CAUTI)**, urethral trauma and false passage, **paraphimosis**, bleeding, balloon inflated in the urethra, blockage, stricture later.', ref: 'NICE QS90 Urinary tract infections in adults' }
  ],
  traps: ['Inflating the balloon before urine flows can rupture the urethra.', 'Always replace the foreskin.'],
  link: 'rn-ex-uro', keys: 'urinary catheter Foley 3-way irrigation male female insertion paraphimosis suprapubic'
});

OSCE.pp({
  id: 'sk-testis-model', kind: 'sk', rot: 'renal', title: 'Testicular examination on the model', sub: 'Find the epididymis; describe a mass',
  asked: ['222 skill lab'], from: ['Urology Skill Lab, MED222'],
  scenario: 'Examine the testicular model, explain it as self-examination, and describe any mass.',
  img: [P('testis-model', 'Photo of a training model', UC, '**Testicular examination model**: find the **epididymis on the back** of each testis to tell front from back.')],
  steps: [{ t: 'Introduce', k: 'Consent, chaperone, patient **standing** (varicocele, hernia), ask about pain: start with the normal side.' }, { t: 'Inspect', k: 'Size, symmetry, scars, swelling, dilated veins, skin.' }, { t: 'Palpate each testis', k: 'Between thumb and first two fingers, rolling gently: size, consistency, surface, masses.' }, { t: 'Epididymis', k: '**Posterior and above** the testis: head, body, tail.' }, { t: 'Cord and cough', k: 'Feel the vas deferens; **can you get above the swelling?** Hand at the neck of the scrotum and ask the patient to cough (hernia).' }, { t: 'Transilluminate', k: 'A light behind a swelling: glows = fluid (hydrocele, cyst).' }],
  qs: [
    { past: 1, q: 'How do you tell the front from the back of the model?', a: 'The **epididymis lies posteriorly** (and superiorly). The front of the testis is smooth.', ref: 'Urology Skill Lab (MED222)' },
    { past: 1, q: 'How do you describe a scrotal mass?', a: L('**Can you get above it?** No → inguinoscrotal **hernia**.', '**Is it separate from the testis?** Yes → epididymal cyst or epididymitis. No (testis cannot be felt separately) → hydrocele or tumour.', '**Transilluminates?** Hydrocele, epididymal cyst.', 'Then number, size, site, shape, consistency (hard = suspicious), tenderness, mobility, cough impulse.', '**Hard, painless lump in the testis** = cancer until proven otherwise: **urgent ultrasound** and tumour markers (AFP, β-hCG, LDH).'), ref: 'Macleod’s Clinical Examination, 14th ed.; NICE NG12' }
  ],
  link: 'rn-ex-genital', keys: 'testicular examination model epididymis posterior scrotal mass hydrocele transillumination self examination'
});
