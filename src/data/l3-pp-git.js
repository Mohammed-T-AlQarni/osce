/* Past papers · GI and general surgery (Q05). */
const L = OSCE.h223.L;
const P = (f, alt, from, spot) => ({ src: 'assets/pp/' + f + '.jpg', alt, credit: 'From ' + from, spot });
const SUT = 'B1 Suturing skills lab, MED221';

OSCE.pp({
  id: 'dx-pancreas', kind: 'dx', rot: 'git', title: 'Raised pancreatic enzymes and acute pancreatitis', sub: 'Causes, complications, tests, initial and definitive treatment',
  asked: ['218', '215–219'], from: ['MED221 · 218 2nd semester OSCE stations', 'MED221 · 215–219 Medicine OSCE stations'],
  scenario: 'You are given a lab sheet with **raised amylase and lipase**. Mention causes of raised pancreatic enzymes, the differential, complications of acute pancreatitis, the initial and definitive treatment, and investigations.',
  img: [],
  describe: ['Say which values are abnormal and by how much: **> 3 times the upper limit** supports acute pancreatitis.', '**Lipase** is more specific and stays raised longer than amylase.', 'Look at the rest of the sheet for the cause and severity: **ALT and bilirubin** (gallstones), **triglycerides**, **calcium**, glucose, urea, haematocrit, CRP.'],
  qs: [
    { past: 1, q: 'Give 5 causes of raised pancreatic enzymes.', a: L('**Acute pancreatitis**', '**Perforated peptic ulcer**', '**Bowel obstruction or mesenteric ischaemia**', '**Ruptured ectopic pregnancy**', '**Diabetic ketoacidosis**, **renal failure** (reduced clearance), salivary gland disease (amylase only), macroamylasaemia.'), ref: 'Bailey & Love’s Short Practice of Surgery, 28th ed. — The pancreas' },
    { past: 1, q: 'What causes acute pancreatitis?', a: L('**Gallstones** and **alcohol** (most cases).', 'Others: **hypertriglyceridaemia**, **hypercalcaemia**, **post-ERCP**, drugs (azathioprine, valproate, thiazides), trauma, infection (mumps), autoimmune, scorpion venom. Mnemonic: **I GET SMASHED**.'), ref: 'ACG Guideline: Management of acute pancreatitis (2024)' },
    { past: 1, q: 'What are the complications of acute pancreatitis?', a: L('**Local:** acute peripancreatic fluid collection, **pseudocyst** (after 4 weeks), **necrosis** (walled-off after 4 weeks), **infected necrosis**, splenic or portal vein thrombosis, pseudoaneurysm.', '**Systemic:** **SIRS and shock, ARDS, acute kidney injury**, hypocalcaemia, hyperglycaemia, DIC.'), ref: 'Revised Atlanta classification of acute pancreatitis (2012)' },
    { past: 1, q: 'What investigations would you request?', a: L('**Lipase/amylase**, CBC, U&E, LFT, **calcium, triglycerides**, glucose, CRP (at 48 h), ABG/lactate.', '**Ultrasound** of the abdomen for gallstones (every patient).', '**CT with contrast** only if the diagnosis is unclear, or after 72 hours if not improving (necrosis).', 'MRCP or EUS for a common bile duct stone.', 'Severity: revised Atlanta, **Glasgow–Imrie**, BISAP or APACHE II.'), ref: 'ACG Guideline: Management of acute pancreatitis (2024)' },
    { past: 1, q: 'What is the initial and the definitive treatment?', a: L('**Initial (supportive):** **IV fluids** (moderate, goal-directed, Ringer’s lactate), **analgesia** (opioids are fine), oxygen, monitoring of urine output; **early oral feeding** as tolerated (enteral if not). No prophylactic antibiotics.', '**ERCP within 24 h** only if there is **cholangitis** (or persistent obstruction).', '**Definitive (treat the cause):** gallstones → **cholecystectomy in the same admission** for mild disease; alcohol → stop drinking; hypertriglyceridaemia → lower lipids.', 'Infected necrosis → antibiotics, then a **step-up** approach (drainage, then necrosectomy).'), ref: 'ACG Guideline: Management of acute pancreatitis (2024); IAP/APA evidence-based guidelines' }
  ],
  traps: ['A normal amylase does not exclude pancreatitis if the patient presents late; ask for lipase.', 'The degree of enzyme rise does **not** tell severity.'],
  link: 'gi-hx-abdpain', keys: 'amylase lipase pancreatitis gallstones alcohol pseudocyst necrosis'
});

OSCE.pp({
  id: 'dx-jaundice-labs', kind: 'dx', rot: 'git', title: 'Obstructive jaundice: liver function tests', sub: 'Read the LFTs, then differential and management',
  asked: ['215'], from: ['MED221 · 215 OSCE stations (GI lab investigations, oral)'],
  scenario: 'An oral lab station. **Total and direct bilirubin are raised.** The answer was **cancer of the head of the pancreas causing obstructive jaundice**. Give the differential and how to manage it.',
  img: [],
  describe: ['**Which bilirubin?** Mostly direct (conjugated) = cholestatic (obstructive). Mostly indirect = haemolysis or Gilbert syndrome.', '**Pattern:** ALP and GGT high compared with ALT/AST = **cholestatic**. ALT/AST in the thousands = hepatitic.', '**Clues:** dark urine, pale stools, itching; painless + weight loss + palpable gallbladder (Courvoisier) = malignancy; pain + fever = stones or cholangitis.'],
  qs: [
    { past: 1, q: 'What is abnormal, and what is the likely diagnosis?', a: '**Raised total and direct (conjugated) bilirubin**, usually with high ALP and GGT: **obstructive (post-hepatic) jaundice**. In an older patient with painless jaundice and weight loss: **carcinoma of the head of the pancreas**.', ref: 'Bailey & Love’s Short Practice of Surgery, 28th ed.' },
    { past: 1, q: 'Give the differential diagnosis.', a: L('**Common bile duct stones** (painful, fluctuating).', '**Carcinoma of the head of the pancreas**, **cholangiocarcinoma**, **ampullary carcinoma**.', 'Benign biliary stricture (after surgery), **primary sclerosing cholangitis**, Mirizzi syndrome, chronic pancreatitis, enlarged nodes at the porta hepatis.'), ref: 'Bailey & Love’s Short Practice of Surgery, 28th ed.' },
    { past: 1, q: 'How would you manage it?', a: L('**Ultrasound** first: dilated bile ducts confirm obstruction.', '**CT pancreas protocol** (staging), **MRCP**, **EUS with biopsy**, **CA 19-9**.', '**Correct clotting with vitamin K** before procedures; fluids (risk of renal failure).', '**Cholangitis or itching:** **ERCP with stent** to drain the bile.', '**Resectable pancreatic head cancer:** pancreaticoduodenectomy (**Whipple**), then adjuvant chemotherapy. **Unresectable:** stent, chemotherapy, palliative care.', 'Multidisciplinary team.'), ref: 'NICE NG85 Pancreatic cancer in adults' }
  ],
  traps: ['Stones usually give a **painful**, small gallbladder; a **painless palpable gallbladder** with jaundice suggests cancer (Courvoisier’s law).'],
  link: 'gi-ex-abdo', keys: 'obstructive jaundice bilirubin direct conjugated ALP pancreatic cancer Courvoisier Whipple'
});

OSCE.pp({
  id: 'dx-axr', kind: 'dx', rot: 'git', title: 'Abdominal X-ray: small bowel obstruction', sub: 'Describe, diagnose, small vs large bowel',
  asked: ['220'], from: ['MED221 · 220 1st trimester OSCE stations (radiology)'],
  scenario: 'A **3-year-old child** with abdominal pain. Describe the X-ray, give the diagnosis, and give 4 differences between small and large bowel on X-ray.',
  img: [P('axr-child-sbo', 'Abdominal X-ray of a child', 'MED221 Drive · 220 1st trimester OSCE stations', '**Multiple dilated, central small bowel loops: small bowel obstruction** (here from an inguinal hernia).')],
  describe: ['Name, date, **supine AP abdominal X-ray**, child.', 'Gas pattern: **multiple dilated loops, central**, with **valvulae conniventes** (lines crossing the full width of the bowel). Little or no gas in the colon and rectum.', 'On an erect film: **multiple air–fluid levels** (step-ladder).', 'Look for the cause: gas in the groin or scrotum (hernia), and for free gas (perforation).'],
  qs: [
    { past: 1, q: 'Describe what you see.', a: 'A supine abdominal X-ray of a child showing **multiple dilated small bowel loops in the centre of the abdomen**, with **valvulae conniventes** crossing the whole width, and **little gas in the large bowel**.', ref: '220 1st trimester OSCE stations (MED221)' },
    { past: 1, q: 'What is the diagnosis?', a: 'The 220 answer: **small bowel obstruction secondary to an inguinal hernia** (an incarcerated inguinal hernia). In children, also intussusception, malrotation with volvulus, adhesions after surgery.', ref: '220 1st trimester OSCE stations (MED221)' },
    { past: 1, q: 'Give 4 differences between small and large bowel on X-ray.', a: L('**Position:** small bowel is **central**; large bowel is **peripheral** (frames the abdomen).', '**Folds:** small bowel has **valvulae conniventes** that cross the **whole width**; large bowel has **haustra** that cross only **part** of the width.', '**Diameter:** small bowel dilated if > **3 cm**; large bowel > **6 cm** (caecum > **9 cm**). Rule of 3-6-9.', '**Number:** small bowel shows **many** loops; large bowel **few**.', '**Contents:** faeces (mottled) only in the large bowel.'), ref: 'Bailey & Love’s Short Practice of Surgery, 28th ed. — Intestinal obstruction' },
    { q: 'How do you manage it?', a: L('**“Drip and suck”**: nil by mouth, IV fluids, **nasogastric tube**, analgesia, correct electrolytes.', '**Incarcerated hernia in a child:** gentle **reduction** under analgesia if not strangulated, then **herniotomy** within 24–48 hours. **Strangulation** (tender, red, toxic) → **emergency surgery**.'), ref: 'Bailey & Love’s Short Practice of Surgery, 28th ed.' }
  ],
  traps: ['Always look at the hernial orifices on the film and in the patient.'],
  keys: 'abdominal x-ray AXR small bowel obstruction valvulae conniventes haustra inguinal hernia child'
});

OSCE.pp({
  id: 'dx-rlq', kind: 'dx', rot: 'git', title: 'Right lower quadrant pain: labs and differential', sub: 'Oral station: 6 differentials, labs, tests, appendicitis',
  asked: ['215', '214 (history)'], from: ['MED221 · 215 OSCE stations (GIT surgery, oral)', 'MED221 · 214 2nd semester OSCE stations'],
  scenario: 'A case of **right lower abdominal pain**. Name 6 differentials, 3 laboratory findings, 3 other tests to narrow the differential, and the management of acute appendicitis.',
  img: [],
  describe: ['Think **by organ** under the RLQ: appendix, terminal ileum, caecum, right ovary and tube, ureter and kidney, and in a woman always pregnancy.'],
  qs: [
    { past: 1, q: 'Name 6 differential diagnoses.', a: L('**Acute appendicitis**', '**Ectopic pregnancy** (any woman of childbearing age)', '**Ovarian torsion** or ruptured ovarian cyst, **pelvic inflammatory disease**', "**Crohn’s disease** (terminal ileitis), mesenteric adenitis", '**Right ureteric colic**, pyelonephritis', 'Meckel’s diverticulitis, caecal cancer or diverticulitis (older patient), inguinal hernia.'), ref: 'Bailey & Love’s Short Practice of Surgery, 28th ed. — The vermiform appendix' },
    { past: 1, q: 'Give 3 laboratory findings.', a: '**Raised white cells with neutrophilia**, **raised CRP**, and a urinalysis with a few white cells (inflamed appendix next to the ureter). (The 215 file wrote “monocytes”; the expected finding is **neutrophilia**.)', ref: 'WSES Jerusalem guidelines: acute appendicitis (2020)' },
    { past: 1, q: 'Give 3 tests to narrow the differential.', a: '**Pregnancy test (β-hCG)**, **urinalysis**, and imaging: **ultrasound** first in young women and children, **CT** if unclear.', ref: 'WSES Jerusalem guidelines: acute appendicitis (2020)' },
    { past: 1, q: 'How do you manage acute appendicitis?', a: L('Nil by mouth, IV fluids, analgesia, **IV antibiotics**.', '**Laparoscopic appendicectomy** (open if needed).', 'Selected uncomplicated cases: antibiotics alone (some recur).', 'Abscess: antibiotics and drainage.'), ref: 'WSES Jerusalem guidelines: acute appendicitis (2020)' }
  ],
  link: 'gi-ex-abdo', keys: 'right iliac fossa RLQ appendicitis ectopic pregnancy ovarian torsion Crohn neutrophilia'
});

OSCE.pp({
  id: 'sk-la', kind: 'sk', rot: 'git', title: 'Local anaesthetic infiltration of a wound', sub: 'Steps, drugs, doses and toxicity',
  asked: ['221 skill lab'], from: ['B1 Local anaesthesia skills lab, MED221'],
  scenario: 'Infiltrate local anaesthetic around a laceration before suturing, and answer questions on the drugs.',
  img: [],
  steps: [{ t: 'Prepare', k: 'Consent, allergy check, weigh the patient (dose), clean the wound.' }, { t: 'Hold the syringe at a shallow angle', k: 'Small needle (25–27 G).' }, { t: 'Insert through the wound edge', k: 'Into the exposed **subdermal layer of the wound edge**, not through intact skin: less painful.' }, { t: 'Aspirate, then inject while withdrawing', k: 'Advance to the hub, **aspirate** (not in a vessel), then inject slowly as you pull back.' }, { t: 'Go around the wound', k: 'Re-enter through skin **already anaesthetised**.' }, { t: 'Wait and test', k: 'Lidocaine works in 2–5 minutes. Test with the needle tip before suturing.' }],
  qs: [
    { past: 1, q: 'Which drugs are used?', a: L('**Lidocaine 1% (10 mg/mL)**: fast onset, about 1–2 hours.', '**Lidocaine with adrenaline**: adrenaline narrows vessels, so less bleeding, longer action, and a **higher maximum dose**.', '**Bupivacaine (Marcaine)**: slower onset, **long action** (several hours).'), ref: 'B1 Local anaesthesia skills lab (MED221); BNF' },
    { q: 'What are the maximum doses?', a: L('**Lidocaine plain: 3 mg/kg** (max 200 mg).', '**Lidocaine with adrenaline: 7 mg/kg** (max 500 mg).', '**Bupivacaine: 2 mg/kg** (max 150 mg).', 'Example: 70 kg, plain lidocaine 1% → 200 mg = **20 mL**.'), ref: 'BNF' },
    { q: 'What are the signs of local anaesthetic toxicity, and the treatment?', a: L('**Early:** tingling around the mouth, metallic taste, tinnitus, light-headedness. **Later:** seizures, coma, arrhythmia, cardiac arrest.', '**Treatment:** stop injecting, call for help, ABC, oxygen, treat seizures (benzodiazepine), and give **20% lipid emulsion** IV; prolonged CPR if arrest.'), ref: 'AAGBI Safety Guideline: Management of severe local anaesthetic toxicity' }
  ],
  added: [{ t: 'Correction to the skill lab notes', body: 'The notes say lidocaine “only blocks pain, not sensation”. Local anaesthetics block **all** sensory nerve conduction (pain fibres first); patients may still feel **pressure or touch**. The traditional teaching to avoid adrenaline in fingers and toes is outdated: low-dose adrenaline is considered safe in healthy digits, but follow local policy.', ref: 'BNF; Lalonde D. et al., wide-awake hand surgery literature' }],
  traps: ['Always **aspirate** before injecting.', 'Calculate the maximum dose in mL before you start.'],
  keys: 'local anaesthetic lidocaine bupivacaine Marcaine adrenaline infiltration toxicity lipid emulsion'
});

OSCE.pp({
  id: 'sk-suture', kind: 'sk', rot: 'git', title: 'Suturing: types, instruments, needles, wound healing', sub: 'Name the suture, the instrument and the needle',
  asked: ['221 skill lab'], from: ['B1 Suturing skills lab, MED221'],
  scenario: 'Name the suture technique or instrument shown, then answer questions on needles, suture material and wound healing.',
  img: [P('suture-03', 'Diagram of a suturing sequence', SUT, '**Simple interrupted suture**: the standard skin suture.'), P('suture-02', 'Diagram of a suture line', SUT, '**Continuous (running) suture.**'), P('suture-01', 'Diagram of a suture technique', SUT, '**Vertical mattress suture**: everts the edges in loose or deep wounds.'), P('suture-00', 'Diagram of a suture technique', SUT, '**Horizontal mattress suture**: spreads tension, helps haemostasis.'), P('suture-07', 'Diagram of wound healing', SUT, '**Healing by primary, secondary and tertiary (delayed primary) intention.**'), P('suture-08', 'Diagram of needle points', SUT, '**Needle types:** taper, reverse cutting, conventional cutting, blunt, triangular.')],
  instr: [{ img: 'assets/pp/suture-04.jpg', credit: 'From ' + SUT, name: 'Needle holder', uses: 'Holds the curved needle, about two-thirds back from the point; ratchet locks it.', note: 'Distinguish from artery forceps: needle holders have short, strong jaws with criss-cross grooves.' },
    { img: 'assets/pp/suture-05.jpg', credit: 'From ' + SUT, name: 'Toothed (dissecting) forceps', uses: 'Hold **dense tissue such as skin** during closure: the teeth grip with less crushing.' },
    { img: 'assets/pp/suture-06.jpg', credit: 'From ' + SUT, name: 'Non-toothed (atraumatic) forceps', uses: 'Delicate tissue (bowel, vessels) and dissection.' }],
  steps: [{ t: 'Simple interrupted', k: 'Enter at 90° about 5 mm from the edge, follow the curve of the needle, exit at the same distance on the other side, instrument tie (surgeon’s knot), knot to one side, cut leaving 5 mm.' }, { t: 'Spacing', k: 'Sutures about 5 mm apart; edges slightly **everted**, not tight (swelling follows).' }],
  qs: [
    { past: 1, q: 'Name the suture types and when to use them.', a: L('**Simple interrupted:** most skin wounds; one can be removed if infected.', '**Continuous (running):** fast, even tension; long straight wounds, subcuticular for a good scar.', '**Vertical mattress:** **everts** the edges; deep or loose skin (back of the hand, elbow).', '**Horizontal mattress:** spreads tension; fragile skin, helps stop bleeding.'), ref: 'B1 Suturing skills lab (MED221); Bailey & Love’s Short Practice of Surgery, 28th ed.' },
    { past: 1, q: 'Name the needle types and their uses.', a: L('**Taper (round-bodied):** soft tissue (bowel, vessels): smallest hole.', '**Conventional cutting:** tough tissue such as **skin**.', '**Reverse cutting:** cutting edge on the outer curve; less tissue tear-out (skin, tendon).', '**Blunt:** friable tissue (liver), fewer needle-stick injuries.'), ref: 'B1 Suturing skills lab (MED221)' },
    { past: 1, q: 'Monofilament or braided: which for skin?', a: '**Monofilament** (e.g. nylon, polypropylene): smooth, less infection, so used on **skin**. **Braided** (e.g. silk, polyglactin/Vicryl) handles and knots well but harbours bacteria. Size: **more zeros = finer** (3-0 common for skin, 5-0 or 6-0 for the face, 9-0 or finer in eye surgery).', ref: 'B1 Suturing skills lab (MED221)' },
    { past: 1, q: 'What are primary, secondary and tertiary intention?', a: L('**Primary:** clean wound closed at once; thin scar.', '**Secondary:** left open to heal from the base by granulation (infected wounds, abscess cavities); slower, wider scar.', '**Tertiary (delayed primary):** left open a few days (contaminated), then closed.'), ref: 'B1 Suturing skills lab (MED221)' },
    { q: 'When are skin sutures removed?', a: '**Face 3–5 days, scalp 7–10, trunk and arms 7–10, legs and feet 10–14, over joints about 14 days.** Longer if healing is poor (diabetes, steroids).', ref: 'Bailey & Love’s Short Practice of Surgery, 28th ed.' }
  ],
  added: [{ t: 'Bad wound healing', body: 'Factors: **infection**, poor blood supply, diabetes, steroids, smoking, malnutrition, tension, foreign body, radiotherapy. Abnormal scars: **hypertrophic** (stays within the wound, may settle) vs **keloid** (extends beyond the wound, recurs after excision; more common in darker skin).', ref: 'Bailey & Love’s Short Practice of Surgery, 28th ed. — Wounds, healing and tissue repair' }],
  keys: 'suture interrupted continuous mattress needle holder forceps taper cutting monofilament braided intention healing'
});

OSCE.pp({
  id: 'sk-ng', kind: 'sk', rot: 'git', title: 'Nasogastric tube (Block 3 skill lab)', sub: 'Measure, insert, confirm, indications, contraindications',
  asked: ['221 skill lab'], from: ['B3 Nasogastric tube skills lab (docx), MED221'],
  scenario: 'Insert a nasogastric tube in a mannequin and answer questions. (Block 3 GIT skill lab.)',
  img: [],
  steps: [{ t: 'Prepare', k: 'Consent, agree a stop signal, check the nostrils; sit the patient up at about **45°**, head neutral.' }, { t: 'Measure (NEX)', k: '**Nose tip → ear lobe → xiphisternum**; mark the tube.' }, { t: 'Lubricate and insert', k: 'Along the floor of the nose, straight back (not up). At the throat, ask the patient to **swallow sips of water** to open the upper oesophageal sphincter.' }, { t: 'Advance to the mark', k: 'Stop if coughing, cyanosis or distress: it may be in the airway.' }, { t: 'Confirm position', k: '**Aspirate and test pH: 1–5.5 = stomach.** If no aspirate or pH > 5.5: **chest X-ray** (tube follows the oesophagus, crosses the diaphragm, tip below it on the left).' }, { t: 'Secure and document', k: 'Tape to the nose, remove the guidewire if present, record the external length.' }],
  qs: [
    { past: 1, q: 'How do you check the tube is in the stomach?', a: L('**pH of aspirate 1–5.5** (first-line).', '**Chest X-ray** if no aspirate or pH > 5.5 (gold standard).', 'The **“whoosh” test** (air and stethoscope) in the skill lab notes is **no longer acceptable**: it cannot tell the lung from the stomach.'), ref: 'NHS Improvement Patient Safety Alert: nasogastric tube misplacement (2016); NPSA 2011' },
    { past: 1, q: 'Give indications.', a: 'Decompress the stomach (**bowel obstruction**, ileus), **feeding and drugs** (unsafe swallow), empty the stomach before surgery or to prevent aspiration, sample gastric contents, remove toxins.', ref: 'B3 Nasogastric tube skills lab (MED221)' },
    { past: 1, q: 'Give contraindications.', a: '**Basal skull fracture** or severe facial trauma (risk of entering the brain), nasopharyngeal or oesophageal obstruction, recent oesophageal or nasal surgery. Caution: oesophageal varices, clotting problems.', ref: 'B3 Nasogastric tube skills lab (MED221)' },
    { past: 1, q: 'Give complications.', a: 'Nasal trauma and bleeding, **misplacement in the airway** (aspiration, pneumothorax), oesophageal perforation, sinusitis, sore throat, erosions, intracranial placement in skull fracture.', ref: 'B3 Nasogastric tube skills lab (MED221)' }
  ],
  traps: ['**Never** feed through a tube whose position has not been confirmed.'],
  link: 'gi-ex-ngt', keys: 'nasogastric tube NG NEX pH aspirate whoosh skull fracture feeding'
});
