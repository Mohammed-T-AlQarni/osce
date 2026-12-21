/* Past papers · Neurology, endocrinology and vascular surgery (Q10). */
const L = OSCE.h223.L;
const P = (f, alt, from, spot) => ({ src: 'assets/pp/' + f + '.jpg', alt, credit: 'From ' + from, spot });
const F218 = 'MED221 Drive · 218 1st semester OSCE stations';

OSCE.pp({
  id: 'dx-csf', kind: 'dx', rot: 'neuro', title: 'CSF interpretation', sub: 'Bacterial, viral, TB or fungal meningitis; organisms by age',
  asked: ['222 checklist (CSF stations reported)'], from: ['Neurosurgery & Neurology OSCE checklist, MED222', 'B3 Lumbar puncture skills lab, MED221'],
  scenario: 'You are given CSF results (appearance, opening pressure, white cells and type, protein, glucose with a paired blood glucose). Interpret them and name the likely organism.',
  img: [],
  describe: ['Read in order: **appearance → opening pressure → white cells (and which type) → protein → glucose (CSF/blood ratio) → Gram stain**.', '**Normal:** clear; opening pressure about **10–20 cm H₂O**; **< 5 white cells/µL** (lymphocytes); protein **0.15–0.45 g/L**; glucose **> 60%** of blood glucose.', '**Bacterial:** turbid; **neutrophils** in the hundreds to thousands; protein **high** (> 1 g/L); glucose ratio **low** (< 0.4).', '**Viral:** clear; **lymphocytes**; protein normal or mildly high; glucose **normal**.', '**TB:** clear or a fibrin web; **lymphocytes**; protein **very high**; glucose **very low**.', '**Fungal (Cryptococcus):** clear; **lymphocytes**; protein high; glucose low; **very high opening pressure**.''],
  qs: [
    { past: 1, q: 'Interpret this CSF (example values): turbid, neutrophils 1200/µL, protein 2.1 g/L, CSF/blood glucose 0.2.', a: '**Bacterial meningitis.** Start **IV ceftriaxone** (or cefotaxime) at once, add **amoxicillin** if listeria is possible (over 60, pregnant, immunocompromised), **dexamethasone** before or with the first dose; **vancomycin** where penicillin-resistant pneumococcus is common.', ref: 'NICE NG240 Meningitis (bacterial) and meningococcal disease (2024); IDSA bacterial meningitis guideline' },
    { past: 1, q: 'Which organisms by age?', a: L('**Newborns:** **group B streptococcus**, **E. coli**, **Listeria**.', '**Children:** **N. meningitidis**, **S. pneumoniae**, Haemophilus influenzae type b (now rare with vaccination).', '**Adults:** **S. pneumoniae**, **N. meningitidis**; **Listeria** if > 50, pregnant or immunocompromised.', '**Viral:** enteroviruses, HSV, VZV, HIV, mumps. **Fungal:** Cryptococcus (HIV).'), ref: 'Neurosurgery & Neurology OSCE checklist (MED222)' },
    { q: 'Lymphocytes, very high protein, very low glucose, slow onset over weeks: what is it?', a: '**TB meningitis** (or fungal). Send for **AFB smear, PCR (Xpert), culture**; cryptococcal antigen and India ink if immunocompromised. TB meningitis: 12 months of treatment plus dexamethasone.', ref: 'WHO consolidated guidelines on tuberculosis, Module 4' },
    { q: 'Which tubes do you send, and what for?', a: '**Four tubes:** 1 – cell count; 2 – glucose and protein; 3 – Gram stain, culture and sensitivity (± PCR); 4 – cell count again (falling red cells = traumatic tap) or special tests. Send a **paired blood glucose**. In suspected subarachnoid haemorrhage: **xanthochromia** (at least 12 hours after onset).', ref: 'Neurosurgery & Neurology OSCE checklist (MED222)' }
  ],
  traps: ['Do not delay antibiotics for the LP or the CT in a sick patient: take blood cultures and treat.', 'Early bacterial meningitis and partly treated meningitis can show lymphocytes.'],
  keys: 'CSF lumbar puncture meningitis bacterial viral TB fungal neutrophils lymphocytes protein glucose ratio organisms ceftriaxone'
});

OSCE.pp({
  id: 'sk-lp', kind: 'sk', rot: 'neuro', title: 'Lumbar puncture', sub: 'Site, position, needle, layers, tubes, contraindications',
  asked: ['221 skill lab', '222 (needle name)'], from: ['B3 Lumbar puncture skills lab (docx), MED221', 'Neurosurgery & Neurology OSCE checklist, MED222'],
  scenario: 'Explain or perform a lumbar puncture on a model. The 222 checklist notes that the **only question asked** was the **name of the needle**.',
  img: [],
  steps: [{ t: 'Consent and checks', k: 'Explain, consent, check **clotting and platelets**, and whether **CT is needed first** (signs of raised pressure).' }, { t: 'Position', k: '**Left lateral, fetal position** (knees to chest, chin down, back at the edge of the bed, shoulders and hips vertical), or sitting leaning forward.' }, { t: 'Find the site', k: 'A line joining the tops of the **iliac crests** (Tuffier’s line) crosses **L4**: enter at **L3–L4 or L4–L5** (below the end of the spinal cord at L1–L2).' }, { t: 'Aseptic technique and local anaesthetic', k: 'Gown, gloves, clean, drape; lidocaine 1%.' }, { t: 'Insert', k: 'Spinal needle, bevel facing up (towards the side), angled slightly towards the umbilicus; feel the **“pop”** as it passes the ligamentum flavum and dura; remove the stylet: CSF flows.' }, { t: 'Opening pressure', k: '**Manometer** on a three-way tap, patient’s legs relaxed.' }, { t: 'Collect', k: '**4 tubes**, about 10 drops each, numbered in order; paired blood glucose.' }, { t: 'Finish', k: 'Replace the stylet, remove the needle, dressing, sharps bin.' }],
  qs: [
    { past: 1, q: 'What is the name of the needle?', a: 'A **spinal needle**: the **Quincke** needle (cutting bevel) is standard; **atraumatic (pencil-point)** needles such as **Sprotte or Whitacre** cause **fewer post-dural puncture headaches**. Thinner needles also lower the risk.', ref: 'Neurosurgery & Neurology OSCE checklist (MED222)' },
    { past: 1, q: 'What layers does the needle pass?', a: 'Skin → subcutaneous fat → **supraspinous ligament** → **interspinous ligament** → **ligamentum flavum** → epidural space → **dura** → arachnoid → **subarachnoid space** (CSF).', ref: 'B3 Lumbar puncture skills lab (MED221)' },
    { past: 1, q: 'Give indications and contraindications.', a: L('**Indications:** **meningitis or encephalitis**, **subarachnoid haemorrhage** with a normal CT, MS, Guillain–Barré, IIH (diagnosis and treatment), spinal anaesthesia and intrathecal drugs.', '**Contraindications:** **raised intracranial pressure** with a mass or shift (risk of **coning**), **infection over the site**, **coagulopathy or low platelets** or anticoagulants, suspected spinal abscess, unstable patient.'), ref: 'B3 Lumbar puncture skills lab (MED221); NICE NG240' },
    { past: 1, q: 'Give complications.', a: '**Post-dural puncture headache** (worse sitting up: lie flat, fluids, caffeine, **epidural blood patch**), back pain, bleeding (spinal haematoma), infection, nerve root irritation, **cerebral herniation**.', ref: 'B3 Lumbar puncture skills lab (MED221)' },
    { q: 'When do you need a CT before an LP?', a: 'Reduced consciousness (GCS < 13 or falling), **focal neurology**, **papilloedema**, new seizures, immunocompromise, signs of raised pressure (bradycardia with hypertension). In suspected SAH, CT first in everyone.', ref: 'NICE NG240 Meningitis (bacterial) and meningococcal disease (2024)' }
  ],
  keys: 'lumbar puncture LP spinal needle Quincke Sprotte Whitacre Tuffier L3 L4 opening pressure post dural puncture headache'
});

OSCE.pp({
  id: 'dx-tft', kind: 'dx', rot: 'endo', title: 'Thyroid function tests: hyperthyroidism', sub: 'Read the TFTs, differential and investigations',
  asked: ['218', '216'], from: ['MED221 · 218 1st semester OSCE stations (endocrine data)', 'MED221 · 215–219 Medicine OSCE stations (Graves investigations)'],
  scenario: 'TSH, T3 and T4 values with normal ranges. Interpret, give the differential (past answer: **Graves disease, thyroiditis, toxic multinodular goitre**) and the investigations.',
  img: [],
  describe: ['**Low TSH, high free T4 and/or T3** = **primary hyperthyroidism**.', '**High TSH, low T4** = primary hypothyroidism. **High TSH and high T4** = TSH-secreting pituitary tumour (rare) or thyroid hormone resistance.', '**Low TSH, normal T4 and T3** = subclinical hyperthyroidism. **High T3, normal T4** = T3 toxicosis.', 'Check the patient’s drugs (amiodarone, lithium, thyroxine, iodine contrast) and pregnancy (hCG lowers TSH in early pregnancy).'],
  qs: [
    { past: 1, q: 'Interpret the results.', a: '**Suppressed TSH with raised free T4 and T3: primary hyperthyroidism (thyrotoxicosis).**', ref: 'NICE NG145 Thyroid disease: assessment and management' },
    { past: 1, q: 'Give the differential diagnosis.', a: L('**Graves disease** (commonest; diffuse goitre, eye disease, pretibial myxoedema).', '**Toxic multinodular goitre** (older).', '**Toxic adenoma** (single hot nodule).', '**Thyroiditis:** subacute (painful, after a virus), silent, **postpartum**: transient, low uptake.', 'Drugs: **amiodarone**, excess **thyroxine**, iodine.'), ref: 'NICE NG145; ATA Guidelines for hyperthyroidism (2016)' },
    { past: 1, q: 'Which investigations?', a: L('**TSH receptor antibodies (TRAb)**: positive in Graves.', '**Thyroid uptake scan** (technetium or iodine): **diffuse high** uptake = Graves; **patchy** = toxic MNG; **single hot nodule** = toxic adenoma; **low** = thyroiditis or exogenous.', '**Thyroid ultrasound** (nodules, vascularity), ESR/CRP (subacute thyroiditis), ECG (AF), and later CBC and LFT before antithyroid drugs.'), ref: 'NICE NG145; ATA Guidelines (2016)' },
    { q: 'How is Graves disease treated?', a: L('**Beta-blocker** (propranolol) for symptoms.', '**Antithyroid drug:** **carbimazole** (methimazole) for 12–18 months; **propylthiouracil** in the first trimester. Warn about **agranulocytosis**: sore throat or fever → urgent CBC.', '**Radioactive iodine** (not in pregnancy or active eye disease) or **thyroidectomy** for relapse, large goitre or patient choice.', 'Stop smoking (eye disease).'), ref: 'NICE NG145; ATA Guidelines (2016)' }
  ],
  link: 'en-ex-thyroid', keys: 'thyroid function tests TSH T4 T3 hyperthyroidism Graves toxic multinodular thyroiditis TRAb uptake scan carbimazole'
});

OSCE.pp({
  id: 'dx-pth', kind: 'dx', rot: 'endo', title: 'Primary hyperparathyroidism', sub: 'Causes, hypercalcaemia differential, tests, surgery',
  asked: ['218', '215–219'], from: ['MED221 · 218 1st semester OSCE stations (endocrine data)', 'MED221 · 215–219 Medicine OSCE stations'],
  scenario: 'Lab results with normal values: **high calcium, high PTH, low phosphate**. Asked: causes of hyperparathyroidism, differential of hypercalcaemia, investigations, indications for parathyroidectomy, and complications of surgery.',
  img: [],
  describe: ['**High calcium + high (or inappropriately normal) PTH + low or normal phosphate** = **primary hyperparathyroidism**.', '**High calcium + low PTH** = non-parathyroid cause (malignancy, vitamin D, granulomas).', '**Low or normal calcium + high PTH** = secondary (vitamin D deficiency, CKD). **High calcium + high PTH after long CKD** = tertiary.', 'Correct calcium for albumin.'],
  qs: [
    { past: 1, q: 'What causes primary hyperparathyroidism?', a: '**Single parathyroid adenoma** (about 85%), **hyperplasia of all four glands** (about 10–15%; think **MEN 1 or 2A**), **parathyroid carcinoma** (< 1%).', ref: 'Fifth International Workshop guidelines on primary hyperparathyroidism (2022)' },
    { past: 1, q: 'Give the differential of hypercalcaemia.', a: L('**PTH high:** primary or tertiary hyperparathyroidism, **familial hypocalciuric hypercalcaemia (FHH)**, lithium.', '**PTH low:** **malignancy** (PTHrP, bone metastases, myeloma), **vitamin D excess**, **granulomatous disease (sarcoidosis, TB)**, **thiazides**, milk-alkali syndrome, thyrotoxicosis, immobilisation, Addison disease.'), ref: 'Fifth International Workshop guidelines (2022)' },
    { past: 1, q: 'Which investigations?', a: L('Calcium, PTH, phosphate, **25-OH vitamin D**, creatinine/eGFR.', '**24-hour urine calcium** (calcium/creatinine clearance ratio) to exclude **FHH**.', 'End-organ: **DEXA** (osteoporosis), **renal ultrasound** (stones, nephrocalcinosis).', '**Localisation before surgery: neck ultrasound + sestamibi scan** (or 4D-CT, choline PET).'), ref: 'Fifth International Workshop guidelines (2022)' },
    { past: 1, q: 'What are the indications for parathyroidectomy?', a: L('**Any symptoms** (stones, fractures, symptomatic hypercalcaemia).', 'Asymptomatic with: **calcium > 0.25 mmol/L (1 mg/dL) above the upper limit**; **osteoporosis** (T-score ≤ −2.5) or vertebral fracture; **eGFR < 60**; **kidney stones** or nephrocalcinosis, or high urinary calcium; **age < 50**; or the patient chooses surgery.'), ref: 'Fifth International Workshop guidelines on asymptomatic primary hyperparathyroidism (2022)' },
    { past: 1, q: 'What are the complications of surgery?', a: '**Recurrent laryngeal nerve injury** (hoarse voice), **hypocalcaemia** (including **hungry bone syndrome**), **bleeding/neck haematoma** (airway risk), persistent or recurrent disease, infection.', ref: 'Bailey & Love’s Short Practice of Surgery, 28th ed.' },
    { q: 'What symptoms does hypercalcaemia cause?', a: '**“Bones, stones, groans and psychic moans”**: bone pain and fractures, kidney stones and polyuria, abdominal pain, constipation and pancreatitis, depression and confusion; also thirst, fatigue, short QT.', ref: 'Oxford Handbook of Clinical Medicine, 11th ed.' }
  ],
  link: 'en-ex-thyroid', keys: 'primary hyperparathyroidism PTH hypercalcaemia adenoma sestamibi parathyroidectomy FHH MEN'
});

OSCE.pp({
  id: 'sk-glucometer', kind: 'sk', rot: 'endo', title: 'Capillary blood glucose (glucometer)', sub: 'Steps and cut-offs',
  asked: ['221 skill lab'], from: ['Endocrinology skill lab (thyroid exam and glucometer), MED221'],
  scenario: 'Measure a capillary blood glucose with a glucometer and interpret the reading.',
  img: [],
  steps: [{ t: 'Prepare', k: 'Introduce, consent; patient **washes hands** with warm water (sugar on the skin gives false highs); check the meter is calibrated and the **strips are in date**.' }, { t: 'Insert a strip', k: 'Meter turns on and shows it is ready.' }, { t: 'Prick', k: 'Clean with alcohol and **let it dry**; prick the **side of the fingertip** (less painful) with a lancet; **dispose of the lancet** in the sharps bin.' }, { t: 'Apply blood', k: 'Touch a drop to the strip; do not squeeze hard (dilutes with tissue fluid).' }, { t: 'Read and finish', k: 'Result in 5–30 seconds; cotton wool on the finger; record and act on the result.' }],
  qs: [
    { past: 1, q: 'What are the cut-offs?', a: L('**Fasting (8 hours):** normal **< 100 mg/dL (5.6 mmol/L)**; prediabetes **100–125 mg/dL**; diabetes **≥ 126 mg/dL (7.0 mmol/L)**.', '**Random:** **≥ 200 mg/dL (11.1 mmol/L)** with symptoms = diabetes.', '**HbA1c ≥ 6.5%** = diabetes.', '**Hypoglycaemia: < 70 mg/dL (3.9 mmol/L)**; < 54 mg/dL is significant.'), ref: 'ADA Standards of Care in Diabetes (2025)' },
    { q: 'Can you diagnose diabetes with a glucometer?', a: '**No.** Capillary meters are for **monitoring**; diagnosis needs a **laboratory** plasma glucose or HbA1c (repeated if there are no symptoms).', ref: 'ADA Standards of Care in Diabetes (2025)' },
    { q: 'What gives a false reading?', a: 'Sugar on unwashed fingers, wet alcohol, squeezing the finger, expired strips, poor circulation (shock, cold), very high or low haematocrit, some drugs.', ref: 'Endocrinology skill lab (MED221)' }
  ],
  link: 'en-hx-dmfu', keys: 'glucometer capillary blood glucose finger prick fasting random HbA1c hypoglycaemia cut-offs'
});

OSCE.pp({
  id: 'dx-abi', kind: 'dx', rot: 'vasc', title: 'Ankle–brachial pressure index (ABI)', sub: 'Name of the test, arteries, interpretation, false results',
  asked: ['218', '220 (asked in the vascular exam)'], from: ['MED221 · 218 1st semester OSCE stations (Fig. 7)', 'MED221 · 220 2nd trimester OSCE stations'],
  scenario: 'You are shown how the test is done (7a) and given data to interpret (7b). Asked: the name of the test, the arteries, the interpretation, causes of a falsely normal result, and the investigation of choice.',
  img: [P('abi-method', 'Diagram of the test set-up', F218, '**ABI measurement:** cuff and **hand-held Doppler** at the **brachial** artery and at the **ankle (dorsalis pedis and posterior tibial)**.'), P('abi-table', 'Table of values', F218, '**ABI interpretation:** > 0.9 normal; 0.5–0.9 claudication; < 0.4 rest pain; < 0.15 gangrene. **Diabetes and renal failure: calcified arteries falsely raise the ABI.**')],
  describe: ['Patient **lying flat for 5–10 minutes**. Cuff on the arm; Doppler probe on the **brachial** artery; inflate until the signal goes, deflate slowly: the pressure when it returns is the systolic. Repeat on the other arm.', 'Cuff above the ankle; Doppler on the **dorsalis pedis** and **posterior tibial** arteries.', '**ABI (each leg) = highest ankle pressure in that leg ÷ highest brachial pressure (either arm).**'],
  qs: [
    { past: 1, q: 'What is the name of the test, and which arteries are used?', a: '**Ankle–brachial pressure index (ABPI/ABI)** using a hand-held Doppler: **brachial** arteries (both arms) and **dorsalis pedis and posterior tibial** arteries at each ankle.', ref: 'AHA/ACC Guideline for lower extremity peripheral artery disease (2024)' },
    { past: 1, q: 'Interpret the values.', a: L('**> 1.40:** non-compressible (calcified) arteries: not reliable.', '**1.00–1.40:** normal (0.91–0.99 borderline).', '**≤ 0.90:** **peripheral arterial disease**.', '**0.5–0.9:** usually **intermittent claudication**.', '**< 0.4:** severe: **rest pain**, ulcers (critical limb-threatening ischaemia); **< 0.15:** gangrene (the 218 table).'), ref: 'AHA/ACC PAD guideline (2024); 218 1st semester OSCE stations (MED221)' },
    { past: 1, q: 'What gives a falsely normal or high ABI?', a: '**Calcified, non-compressible arteries** (medial calcification) in **diabetes** and **chronic kidney disease**, and in the elderly. Use the **toe–brachial index** (abnormal < 0.70), toe pressures or duplex instead.', ref: 'AHA/ACC PAD guideline (2024); IWGDF guidelines (2023)' },
    { past: 1, q: 'What is the investigation of choice?', a: '**Arterial duplex ultrasound** first (site and degree of stenosis). Before intervention: **CT angiography** or **MR angiography**. **Digital subtraction angiography** is the reference standard and allows treatment (angioplasty) in the same sitting.', ref: 'NICE CG147 Peripheral arterial disease: diagnosis and management' },
    { q: 'How do you manage intermittent claudication?', a: '**Stop smoking**, **supervised exercise programme**, **antiplatelet** (clopidogrel or aspirin), **high-intensity statin**, control BP and diabetes, foot care; naftidrofuryl if exercise is not enough; angioplasty or bypass for disabling symptoms or critical ischaemia.', ref: 'NICE CG147' }
  ],
  link: 'vs-ex-arterial', keys: 'ankle brachial pressure index ABI ABPI Doppler peripheral arterial disease claudication calcified diabetes duplex'
});

OSCE.pp({
  id: 'dx-diabetic-foot', kind: 'dx', rot: 'vasc', title: 'Diabetic foot: ulcers, gangrene, Charcot foot', sub: 'Recognise the lesion and plan investigations',
  asked: ['218'], from: ['MED221 · 218 1st semester OSCE stations (diabetic foot exam: “study ulcers”)'],
  scenario: 'The 218 diabetic foot station asked about **amputation, gangrene, deformities (Charcot, claw toes), pressure ulcers and ulcers under the ankle**, and investigations. The mannequin had **gangrene of the 1st, 2nd and 4th toes** with oedema. *No pictures of this station were in the batch files.*',
  img: [],
  describe: ['**Describe an ulcer:** site, size, shape, **edge**, **base**, depth (tendon or bone visible?), discharge, surrounding skin, and the foot’s **pulses, warmth and sensation**.', '**Neuropathic ulcer:** at **pressure points** (under the metatarsal heads, heel), **painless**, punched out with **callus** around it; **warm foot with pulses**.', '**Ischaemic ulcer:** at the **tips of the toes, heel, edges of the foot**; **painful**, pale base; **cold foot, absent pulses**, shiny hairless skin.', '**Venous ulcer:** above the **medial malleolus** (gaiter area), shallow, sloping edge, with haemosiderin and eczema (“ulcer under the ankle” in the 218 notes).'],
  qs: [
    { past: 1, q: 'What deformities do you look for in a diabetic foot?', a: '**Claw toes and hammer toes**, **prominent metatarsal heads**, **Charcot foot** (collapse of the midfoot: **rocker-bottom** sole), **hallux valgus**, previous **amputations**, dry skin, callus, fungal nails.', ref: 'IWGDF Guidelines on the prevention and management of diabetes-related foot disease (2023)' },
    { past: 1, q: 'Dry or wet gangrene: what is the difference?', a: '**Dry gangrene:** **black, shrivelled, dry**, clear line of demarcation, from slow **arterial occlusion**; not infected. **Wet gangrene:** **swollen, moist, foul-smelling**, spreading, with **infection**: a surgical emergency (debridement or amputation, IV antibiotics).', ref: 'Bailey & Love’s Short Practice of Surgery, 28th ed.' },
    { past: 1, q: 'What is a Charcot foot?', a: '**Neuropathic osteoarthropathy:** a **warm, red, swollen foot** with little pain in a patient with neuropathy (often mistaken for cellulitis or gout), leading to collapse of the midfoot. Diagnose with X-ray and **MRI**; treat urgently with **offloading in a total contact cast** until the temperature difference settles.', ref: 'IWGDF Guidelines (2023)' },
    { past: 1, q: 'What investigations would you do?', a: L('**Glucose and HbA1c**, CBC, **CRP/ESR**, U&E, lipids.', '**Wound swab or deep tissue culture** (after debridement); **blood cultures** if febrile.', '**X-ray of the foot** (osteomyelitis, gas, Charcot); **MRI** if osteomyelitis is suspected (probe-to-bone test positive).', '**ABI** (falsely high if calcified) and **toe pressures**, **arterial duplex**, then angiography.', 'Monofilament test for neuropathy.'), ref: 'IWGDF Guidelines (2023); NICE NG19 Diabetic foot problems' },
    { q: 'How do you manage a diabetic foot ulcer?', a: '**Multidisciplinary foot team**: **offloading**, **debridement**, treat **infection** (by severity), **revascularise** ischaemia, control glucose, wound dressings; education, footwear and regular foot checks to prevent recurrence. Grade with **SINBAD** or **University of Texas**; infection by **IWGDF/IDSA**.', ref: 'NICE NG19 Diabetic foot problems; IWGDF Guidelines (2023)' }
  ],
  link: 'vs-ex-dfoot', keys: 'diabetic foot ulcer neuropathic ischaemic gangrene dry wet Charcot rocker bottom claw toes osteomyelitis offloading'
});
