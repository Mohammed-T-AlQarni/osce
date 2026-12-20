/* Added walkthrough content — Endocrine, Haematology/Oncology, MSK/Rheumatology. Videos checked 9 Dec 2026 via YouTube oEmbed. */
const T_O = 'Talley & O’Connor’s Clinical Examination (9th ed.); Macleod’s Clinical Examination (15th ed.)';
const GM = (guide) => `Geeky Medics OSCE guide: ${guide} (video chapters)`;
const GMc = 'Geeky Medics', TH = 'ziaYBkgEZNU', LR = 'y6ncm72-4Ak', HW = 'sypBEG9F6uU', KN = '17ZKya9yR2Y', SH = 'vu1vuugtvIo', SP = '5_txE56X2-8', HIP = 'Hkqr3mg6IWQ', ANK = 'NZocTa8RqR8';
const APLEY = 'Apley & Solomon’s System of Orthopaedics and Trauma (10th ed.) — “look, feel, move”';
const EULAR = 'Arthritis Research UK/Versus Arthritis: Clinical assessment of the musculoskeletal system (GALS/REMS)';

/* ---------- Thyroid ---------- */
OSCE.insp('en-ex-thyroid', 'gen', { areas: [
  { a: 'Patient overall', look: ['Restless, anxious, sweaty, thin (hyperthyroid)', 'Slow, overweight, dry coarse skin, hoarse voice (hypothyroid)', 'Dress inappropriate for room temperature'], say: 'The patient is calm, of normal build and appropriately dressed.' },
  { a: 'Nails', look: ['**Thyroid acropachy** (clubbing-like — Graves’)', '**Onycholysis** (Plummer’s nails)'], say: 'No acropachy or onycholysis.' },
  { a: 'Skin of the hands', look: ['Warm, sweaty palms (hyper) vs cool, dry (hypo)', 'Palmar erythema', 'Vitiligo (autoimmune)'], say: 'Hands are warm and dry; no palmar erythema or vitiligo.' },
  { a: 'Tremor', look: ['**Fine tremor** — arms outstretched, sheet of paper on the hands'], say: 'No tremor.' },
  { a: 'Pulse', look: ['Tachycardia or **atrial fibrillation** (hyper); bradycardia (hypo)'], say: 'Pulse 72, regular.' }
], sum: 'The patient is calm and appropriately dressed; the hands are warm and dry with no acropachy, onycholysis, vitiligo or tremor, and the pulse is 72 and regular — clinically euthyroid peripherally.', ref: T_O + '; ' + GM('Thyroid status examination') });
OSCE.vids('en-ex-thyroid', 'gen', [{ y: TH, t: 45, l: 'Hands, tremor and pulse', ch: GMc, pt: 'Hold your arms straight out in front of you with your fingers spread — I’m going to rest a sheet of paper on your hands.', ex: 'Looking for a fine tremor, then feeling the palms and the radial pulse.', norm: 'No tremor; warm, dry palms; pulse regular at 72.', ref: GM('Thyroid status examination') }]);
OSCE.insp('en-ex-thyroid', 'eyes', { areas: [
  { a: 'From the front', look: ['**Lid retraction** (sclera visible above the iris)', 'Periorbital oedema, chemosis, conjunctival injection'], say: 'No lid retraction or periorbital swelling.' },
  { a: 'From the side and above', look: ['**Exophthalmos/proptosis** (sclera visible below the iris; look from above/behind)'], say: 'No proptosis.' },
  { a: 'Movement', look: ['**Lid lag** on following a finger downward', 'Restricted movement/diplopia (ophthalmoplegia)'], say: 'No lid lag; full eye movements without diplopia.' }
], sum: 'There is no lid retraction, proptosis, chemosis, lid lag or ophthalmoplegia.', ref: T_O + '; EUGOGO 2021 Guidelines for Graves’ orbitopathy' });
OSCE.vids('en-ex-thyroid', 'eyes', [{ y: TH, t: 138, l: 'Eye movements and lid lag', ch: GMc, pt: 'Keep your head still and follow my finger with your eyes only. Tell me if you see double or if it hurts.', ex: 'Testing an H pattern, then moving my finger from high to low to look for lid lag.', norm: 'Eye movements are full with no diplopia; there is no lid lag.', ref: GM('Thyroid status examination') }]);
OSCE.insp('en-ex-thyroid', 'insp', { areas: [
  { a: 'Neck at rest', look: ['Midline or lateral swelling; scar (thyroidectomy — collar incision)', 'Skin changes; dilated veins'], say: 'No visible swelling or scars.' },
  { a: 'On swallowing', look: ['**Goitre/thyroid nodule moves up** with swallowing'], say: 'No swelling moves with swallowing.' },
  { a: 'On tongue protrusion', look: ['**Thyroglossal cyst moves up** with tongue protrusion'], say: 'No swelling moves with tongue protrusion.' }
], sum: 'There is no visible neck swelling or scar, and nothing moves on swallowing or tongue protrusion.', ref: T_O });
OSCE.vids('en-ex-thyroid', 'palp', [{ y: TH, t: 212, l: 'Palpating the thyroid from behind', ch: GMc, pt: 'I’m going to stand behind you and feel your neck. Is it sore anywhere? Take a sip of water and hold it in your mouth… now swallow.', ex: 'Neck slightly flexed; palpating both lobes and the isthmus, then repeating with swallowing.', norm: 'The thyroid is not palpably enlarged and there are no nodules.', meas: 'If enlarged: **diffuse vs nodular**, **size** (cm) of any nodule, **consistency**, **tenderness**, and whether you **can get below it** (retrosternal extension).', ref: GM('Thyroid status examination') }]);
OSCE.vids('en-ex-thyroid', 'nodes', [{ y: 'SOACjGGAeTY', l: 'Head and neck lymph node palpation', ch: GMc, pt: 'I’m going to feel the glands in your neck now, from behind.', ex: 'Systematically: submental, submandibular, pre- and post-auricular, occipital, anterior and posterior cervical chains, supraclavicular.', norm: 'No cervical lymphadenopathy; the trachea is central.', ref: GM('Head and neck lymph node examination') }]);

/* ---------- Diabetes ---------- */
OSCE.insp('en-ex-dm', 'gen', { areas: [
  { a: 'Patient overall', look: ['Body habitus: central obesity, acanthosis nigricans (insulin resistance)', 'Lipodystrophy, cushingoid features, acromegalic features (secondary causes)', 'Walking aids, amputations'], say: 'The patient is of normal build with no acanthosis or syndromic features.' },
  { a: 'Surroundings', look: ['Glucose meter, insulin pens, CGM sensor (upper arm)', 'Special footwear'], say: 'No diabetic equipment visible.' }
], sum: 'The patient is of normal build with no acanthosis nigricans, cushingoid or acromegalic features, amputations or diabetic equipment visible.', ref: 'ADA Standards of Care in Diabetes 2026 — Comprehensive medical evaluation; ' + T_O });
OSCE.insp('en-ex-dm', 'hands', { areas: [
  { a: 'Nails and skin', look: ['Finger-prick marks on the pulps', 'Necrobiosis/skin infections; Dupuytren’s'], say: 'No finger-prick marks or skin lesions.' },
  { a: 'Fingers and joints', look: ['**Prayer sign** — cannot oppose palms (cheiroarthropathy)', 'Trigger finger'], say: 'Prayer sign negative.' },
  { a: 'Palms and muscle bulk', look: ['Small-muscle wasting (neuropathy, carpal tunnel)'], say: 'No wasting.' }
], sum: 'No finger-prick marks, skin lesions, cheiroarthropathy (prayer sign negative) or small-muscle wasting.', ref: T_O });
OSCE.insp('en-ex-dm', 'feet', { areas: [
  { a: 'Nails', look: ['Fungal infection, thickening, ingrown nails'], say: 'Nails healthy.' },
  { a: 'Skin', look: ['Dry, cracked skin; **callus**; colour; hair loss'], say: 'Skin intact, no callus.' },
  { a: 'Between toes and heels', look: ['**Ulcers**, maceration, fissures'], say: 'No ulcers, including between the toes and on the heels.' },
  { a: 'Shape', look: ['Claw toes, **Charcot** deformity, amputations'], say: 'No deformity.' }
], sum: 'Both feet are healthy: nails normal, skin intact without callus, no ulceration between the toes or on the heels, and no deformity.', ref: 'NICE NG19; IWGDF 2023 Guidelines' });
OSCE.vids('en-ex-dm', 'feet', [{ y: '_BQdeaEHfZc', t: 62, l: 'Foot pulses', ch: GMc, pt: 'I’m going to feel the pulses on your feet.', norm: 'Dorsalis pedis and posterior tibial pulses present bilaterally; feet are warm.', ref: GM('Diabetic foot examination') }]);
OSCE.vids('en-ex-dm', 'neuro', [{ y: '_BQdeaEHfZc', t: 82, l: '10 g monofilament (and proprioception from 3:03)', ch: GMc, pt: 'I’ll touch your chest with this first so you know the feeling. Now close your eyes and say “yes” whenever you feel it on your feet.', ex: 'Monofilament perpendicular until it bends, 1–2 seconds, avoiding callus.', norm: 'Protective sensation intact at all sites bilaterally.', meas: 'Report **sites felt / sites tested** per foot.', ref: GM('Diabetic foot examination') + '; IWGDF 2023 Guidelines' }]);
OSCE.vids('en-ex-dm', 'eyes', [{ y: '7sfKrslAPPY', l: 'Fundoscopy (direct ophthalmoscopy)', ch: GMc, pt: 'Please keep looking at that point on the wall, even if my head gets in the way. I’ll come quite close to you.', ex: 'Right eye with my right eye; red reflex first, then disc, vessels, four quadrants and macula.', norm: 'Red reflex present; disc pink with clear margins; no haemorrhages, exudates, cotton-wool spots or new vessels.', ref: GM('Fundoscopy') }]);

/* ---------- Haematology ---------- */
OSCE.insp('ho-ex-hem', 'gen', { areas: [
  { a: 'Patient overall', look: ['Pallor, jaundice (haemolysis), plethora (polycythaemia)', 'Cachexia, fever, sweats', 'Bruising or petechiae visible on exposed skin'], say: 'The patient looks well, not pale, jaundiced or plethoric.' },
  { a: 'Surroundings', look: ['Blood transfusion, central line/PICC, antibiotics', 'Isolation (neutropenia)'], say: 'No transfusion, lines or isolation precautions.' }
], sum: 'The patient looks well, with no pallor, jaundice, plethora, cachexia or bruising, and no transfusion or central lines.', ref: T_O });
OSCE.insp('ho-ex-hem', 'hands', { areas: [
  { a: 'Nails', look: ['**Koilonychia** (iron deficiency)', 'Clubbing', 'Nail-bed pallor'], say: 'No koilonychia, clubbing or nail-bed pallor.' },
  { a: 'Skin and palms', look: ['**Palmar crease pallor** — compare with your own', 'Petechiae, purpura, bruising', 'Lymphoedema'], say: 'No palmar crease pallor, petechiae or bruising.' },
  { a: 'Fingers and joints', look: ['Rheumatoid changes (Felty)', 'Gouty tophi (myeloproliferative)', 'Haemophilic arthropathy (large joints)'], say: 'No joint changes.' }
], sum: 'There is no koilonychia, clubbing, palmar pallor, petechiae, purpura or joint deformity.', ref: T_O });
OSCE.insp('ho-ex-hem', 'face', { areas: [
  { a: 'Eyes', look: ['Conjunctival pallor; scleral icterus', 'Subconjunctival haemorrhage'], say: 'No pallor or icterus.' },
  { a: 'Mouth', look: ['**Angular cheilitis**, **glossitis** (iron/B12/folate)', '**Gum hypertrophy** (AML M4/M5)', 'Gum bleeding, mucosal petechiae, ulcers, candida (neutropenia)'], say: 'No angular cheilitis, glossitis, gum hypertrophy, bleeding or ulcers.' }
], sum: 'No pallor, icterus, angular cheilitis, glossitis, gum hypertrophy, mucosal bleeding or ulceration.', ref: T_O });
OSCE.vids('ho-ex-hem', 'nodes', [
  { y: LR, t: 36, l: 'Cervical, axillary, epitrochlear and inguinal nodes', ch: GMc, pt: 'I’m going to feel for glands in your neck, under your arms and in your groin. I’ll support your arm — let it go relaxed.', ex: 'Supporting the arm to relax the axilla and palpating the five axillary groups.', norm: 'No palpable lymphadenopathy in the cervical, axillary, epitrochlear or inguinal regions.', meas: 'For any node: **site, size (cm), consistency (rubbery/hard), tenderness, mobility/fixity, matting**.', ref: GM('Lymphoreticular examination') },
  { y: 'MUcQ344kWRM', l: 'Axillary lymph node palpation (clip)', ch: GMc, pt: 'Let your arm rest on mine and relax completely.', norm: 'No axillary lymphadenopathy.', ref: GM('Axillary lymph node palpation') }
]);
OSCE.vids('ho-ex-hem', 'liver', [{ y: LR, t: 215, l: 'Liver palpation and percussion', ch: GMc, pt: 'Deep breaths in and out for me.', norm: 'The liver is not palpable.', meas: 'Report **cm below the right costal margin** in the mid-clavicular line and **liver span** by percussion.', ref: GM('Lymphoreticular examination') }]);
OSCE.vids('ho-ex-hem', 'spleen', [{ y: LR, t: 232, l: 'Spleen palpation', ch: GMc, pt: 'Deep breath in… and out. Now please roll onto your right side towards me.', ex: 'From the RIF towards the left costal margin, then repeating with the patient rolled to the right.', norm: 'The spleen is not palpable.', meas: 'Report **cm below the left costal margin**; note a notch and that you cannot get above it.', ref: GM('Lymphoreticular examination') }]);
OSCE.insp('ho-ex-lump', 'insp', { areas: [
  { a: 'Site and number', look: ['Anatomical triangle (anterior/posterior), midline vs lateral', 'Single vs multiple'], say: '(Describe — there is no normal lump.) A single swelling in the right anterior triangle.' },
  { a: 'Size and shape', look: ['Measure in cm; round, oval, irregular'], say: 'About 2 × 2 cm, oval.' },
  { a: 'Skin over it', look: ['Colour change, scars, punctum (epidermoid cyst), sinus, ulceration'], say: 'Overlying skin is normal.' },
  { a: 'Movement', look: ['With **swallowing** (thyroid) and **tongue protrusion** (thyroglossal cyst)'], say: 'It does not move with swallowing or tongue protrusion.' }
], sum: 'There is a single 2 × 2 cm oval swelling in the right anterior triangle with normal overlying skin, not moving with swallowing or tongue protrusion.', ref: T_O + '; ' + GM('Neck lump examination') });
OSCE.vids('ho-ex-lump', 'palp', [{ y: 'TL5dnlefRnc', l: 'Neck lump examination', ch: GMc, pt: 'Is the lump tender? I’m going to feel it gently with my fingers.', ex: 'Temperature, tenderness, consistency, contour, fixity to skin and muscle (tense the sternocleidomastoid), fluctuance, transillumination, pulsatility.', norm: '(For the description) Non-tender, smooth, rubbery, mobile, not fixed, not pulsatile, does not transilluminate.', meas: 'Use **2T + 2C + 2F**: temperature, tenderness; consistency, contour; fluctuance, fixity — then transillumination, pulsatility and bruit.', ref: GM('Neck lump examination') }]);
OSCE.vids('ho-ex-lump', 'cervical', [{ y: 'SOACjGGAeTY', l: 'Head and neck lymph nodes', ch: GMc, pt: 'I’m going to stand behind you — tilt your head forward slightly and relax.', norm: 'No cervical or supraclavicular lymphadenopathy.', ref: GM('Head and neck lymph node examination') }]);
OSCE.vids('ho-ex-lump', 'axilla', [{ y: 'MUcQ344kWRM', l: 'Axillary lymph nodes', ch: GMc, pt: 'Let your arm rest completely on mine.', norm: 'No axillary lymphadenopathy.', ref: GM('Axillary lymph node palpation') }]);

/* ---------- MSK / Rheumatology ---------- */
OSCE.insp('mk-ex-hand', 'gen', { areas: [
  { a: 'Patient overall', look: ['Other joints involved, walking aids, splints', '**Psoriatic plaques** (elbows, scalp, umbilicus)', 'Cushingoid (steroids), rheumatoid nodules at the elbows'], say: 'The patient looks well with no splints, rashes or nodules at the elbows.' }
], sum: 'The patient looks well with no splints, walking aids, psoriatic plaques or rheumatoid nodules.', ref: APLEY + '; ' + EULAR });
OSCE.insp('mk-ex-hand', 'dorsal', { areas: [
  { a: 'Nails', look: ['**Pitting** and **onycholysis** (psoriatic arthritis)', 'Nail-fold infarcts (vasculitis), periungual erythema', 'Clubbing'], say: 'No nail pitting, onycholysis or nail-fold infarcts.' },
  { a: 'Skin', look: ['Psoriatic plaques, thin skin and bruising (steroids)', 'Scars (carpal tunnel release, joint replacement, tendon repair)', 'Erythema over joints (septic or gouty arthritis)'], say: 'Skin is normal with no scars or erythema.' },
  { a: 'Fingers and joints', look: ['**RA:** ulnar deviation, MCP subluxation, **swan-neck**, **boutonnière**, Z-thumb (symmetrical MCP/PIP)', '**OA:** **Heberden’s** (DIP) and **Bouchard’s** (PIP) nodes, squaring of the thumb base', '**Psoriatic:** DIP disease, **dactylitis** (sausage digit), arthritis mutilans', '**Gout:** asymmetrical swelling, **tophi**'], say: 'No joint swelling or deformity; fingers are straight with no nodes, dactylitis or tophi.' },
  { a: 'Wrists and muscle bulk (dorsal)', look: ['Wrist swelling, prominent ulnar styloid', '**Dorsal interosseous wasting** (guttering between metacarpals — RA, ulnar nerve)'], say: 'No wrist swelling or interosseous wasting.' }
], sum: 'From the dorsal aspect: no nail pitting or onycholysis, normal skin with no scars, no joint swelling or deformity (no ulnar deviation, swan-neck, boutonnière, Heberden’s or Bouchard’s nodes, dactylitis or tophi) and no interosseous wasting.', ref: APLEY + '; ' + GM('Hand and wrist examination') + '; ' + EULAR });
OSCE.insp('mk-ex-hand', 'palm', { areas: [
  { a: 'Skin', look: ['**Palmar erythema** (RA, liver disease)', 'Scars (carpal tunnel release)'], say: 'No palmar erythema or scars.' },
  { a: 'Fingers', look: ['**Dupuytren’s** contracture (ring/little finger cords)', 'Trigger finger, flexor sheath swelling'], say: 'No Dupuytren’s contracture.' },
  { a: 'Muscle bulk', look: ['**Thenar wasting** (median nerve — carpal tunnel)', '**Hypothenar wasting** (ulnar nerve)'], say: 'Thenar and hypothenar eminences are normal in bulk.' }
], sum: 'The palms show no erythema, scars or Dupuytren’s contracture, and thenar and hypothenar muscle bulk is normal.', ref: APLEY + '; ' + GM('Hand and wrist examination') });
OSCE.vids('mk-ex-hand', 'dorsal', [{ y: HW, t: 30, l: 'Hand inspection', ch: GMc, pt: 'Please rest your hands on the pillow, palms down, then turn them over for me.', ex: 'Inspecting nails, skin, joints and muscle bulk on both surfaces.', norm: 'No joint swelling, deformity, skin or nail changes, or muscle wasting.', ref: GM('Hand and wrist examination') }]);
OSCE.vids('mk-ex-hand', 'feel', [{ y: HW, t: 116, l: 'MCP squeeze and joint palpation', ch: GMc, pt: 'Is there any pain in your hands? I’m going to gently squeeze across your knuckles — tell me if it hurts.', ex: 'MCP squeeze, then bimanual palpation of each MCP, PIP and DIP joint, the wrist and the anatomical snuffbox.', norm: 'The hands are of normal temperature; MCP squeeze is non-tender; no synovitis or tenderness of any joint.', ref: GM('Hand and wrist examination') }]);
OSCE.vids('mk-ex-hand', 'move', [{ y: HW, t: 205, l: 'Active and passive movements', ch: GMc, pt: 'Make a fist… now spread your fingers. Put your palms together like praying, then back to back.', norm: 'Full active and passive range of movement at the wrist and fingers without pain.', ref: GM('Hand and wrist examination') }]);
OSCE.vids('mk-ex-hand', 'func', [{ y: HW, t: 264, l: 'Hand function', ch: GMc, pt: 'Can you pick up this coin? Now undo this button for me.', norm: 'Grip, pinch and fine motor function are normal.', ref: GM('Hand and wrist examination') }]);
OSCE.vids('mk-ex-hand', 'nerve', [{ y: HW, t: 290, l: 'Tinel’s and Phalen’s tests', ch: GMc, pt: 'I’m going to tap over your wrist — tell me if you feel tingling in your fingers. Now hold the backs of your hands together like this for one minute.', ex: 'Tinel’s over the carpal tunnel; Phalen’s with wrists fully flexed for 60 seconds.', norm: 'Tinel’s and Phalen’s tests are negative.', ref: GM('Hand and wrist examination') }]);

OSCE.insp('mk-ex-gals', 'insp', { areas: [
  { a: 'From behind', look: ['Shoulder and gluteal muscle bulk, spine straightness (scoliosis)', 'Iliac crest levels; popliteal swelling; hindfoot (Achilles, heel valgus)'], say: 'From behind: normal muscle bulk, straight spine, level iliac crests, no popliteal swelling, normal hindfoot.' },
  { a: 'From the side', look: ['Cervical lordosis, thoracic kyphosis, lumbar lordosis', 'Knee hyperextension or flexion deformity'], say: 'Normal spinal curves; no knee deformity.' },
  { a: 'From the front', look: ['Shoulder bulk, elbow extension, quadriceps bulk', 'Knee swelling/deformity (varus/valgus), foot arches'], say: 'Normal shoulders, elbows, quadriceps and knees; normal arches.' },
  { a: 'Skin and nails (rheum screen)', look: ['Psoriasis, nail pitting, rashes, nodules, tophi'], say: 'No rashes, nodules or nail changes.' }
], sum: 'On inspection from behind, the side and the front, muscle bulk is normal, the spine is straight with normal curves, the iliac crests are level, and there is no joint swelling, deformity, rash or nail change.', ref: EULAR + '; Doherty M et al. Ann Rheum Dis 1992 (GALS screen)' });
OSCE.insp('mk-ex-shoulder', 'look', { areas: [
  { a: 'Front', look: ['Asymmetry, **step deformity** (AC joint), clavicle', 'Deltoid wasting (axillary nerve), swelling'], say: 'Symmetrical shoulders, no deformity or swelling.' },
  { a: 'Side', look: ['Posture, anterior/posterior swelling'], say: 'Normal from the side.' },
  { a: 'Back', look: ['**Supraspinatus/infraspinatus wasting** (cuff tear, suprascapular nerve)', '**Scapular winging** (long thoracic nerve)'], say: 'No muscle wasting or winging.' },
  { a: 'Axilla and skin', look: ['Scars (arthroscopy portals, deltopectoral approach), bruising, swelling'], say: 'No scars or swelling in the axilla.' }
], sum: 'From the front, side and back, both shoulders are symmetrical with no deformity, swelling, muscle wasting, winging or scars.', ref: APLEY + '; ' + GM('Shoulder examination') });
OSCE.vids('mk-ex-shoulder', 'feel', [{ y: SH, t: 76, l: 'Palpating the shoulder', ch: GMc, pt: 'Is there any pain? I’ll feel along the bones of your shoulder — tell me if anything is tender.', ex: 'Sternoclavicular joint → clavicle → AC joint → acromion → coracoid → greater tuberosity → bicipital groove → spine of scapula.', norm: 'Normal temperature; no tenderness over the bony landmarks or joints.', ref: GM('Shoulder examination') }]);
OSCE.vids('mk-ex-shoulder', 'active', [{ y: SH, t: 131, l: 'Active movements', ch: GMc, pt: 'Copy me: arms forward up to the ceiling… out to the side… scratch your back… hands behind your head…', norm: 'Full active range in flexion, extension, abduction, adduction, internal and external rotation, without pain.', meas: 'Normal ranges to quote: flexion ~180°, abduction ~180°, external rotation ~60–90°.', ref: GM('Shoulder examination') }]);
OSCE.vids('mk-ex-shoulder', 'passive', [{ y: SH, t: 205, l: 'Passive movements', ch: GMc, pt: 'Let your arm go floppy — I’ll move it for you.', ex: 'Loss of passive external rotation suggests adhesive capsulitis or OA.', norm: 'Full passive range of movement with no pain or crepitus.', ref: GM('Shoulder examination') }]);
OSCE.vids('mk-ex-shoulder', 'cuff', [{ y: SH, t: 240, l: 'Rotator cuff: empty can, external rotation, lift-off', ch: GMc, pt: 'Arms out at this angle, thumbs pointing down — stop me pushing them down… Now push your hands outward against mine… Now put the back of your hand on your back and lift it away.', ex: 'Supraspinatus (Jobe/empty can), infraspinatus/teres minor (resisted ER), subscapularis (Gerber lift-off).', norm: 'Rotator cuff strength is normal and pain-free.', ref: GM('Shoulder examination') }]);
OSCE.vids('mk-ex-shoulder', 'imp', [{ y: SH, t: 260, l: 'Painful arc', ch: GMc, pt: 'Raise your arm slowly out to the side and tell me if and where it hurts.', ex: 'Pain between ~60° and 120° suggests subacromial impingement.', norm: 'No painful arc.', ref: GM('Shoulder examination') }]);

OSCE.insp('mk-ex-knee', 'look', { areas: [
  { a: 'Standing — front', look: ['**Varus/valgus** alignment', 'Quadriceps wasting', 'Swelling, scars (arthroscopy portals, midline TKR)'], say: 'Normal alignment, no swelling, wasting or scars.' },
  { a: 'Standing — behind', look: ['**Baker’s cyst** in the popliteal fossa'], say: 'No popliteal swelling.' },
  { a: 'Gait', look: ['Antalgic gait, stiff knee'], say: 'Normal gait.' },
  { a: 'Supine', look: ['Fixed flexion deformity, effusion (loss of the medial dimple)', 'Erythema (septic, gout), prepatellar bursitis'], say: 'No effusion, erythema or fixed flexion.' }
], sum: 'Standing, the knees are normally aligned without quadriceps wasting, swelling, scars or popliteal swelling; gait is normal; supine there is no effusion, erythema or fixed flexion deformity.', ref: APLEY + '; ' + GM('Knee examination') });
OSCE.vids('mk-ex-knee', 'feel', [{ y: KN, t: 68, l: 'Palpation of the knee', ch: GMc, pt: 'Any pain in the knee? I’ll feel the temperature with the back of my hand, then along the joint line.', ex: 'Temperature compared with the thigh and shin; patella, quadriceps and patellar tendons, tibial tuberosity, then joint lines with the knee flexed (from 2:51).', norm: 'Normal temperature; no tenderness of the joint line, patella or tendons.', ref: GM('Knee examination') }]);
OSCE.vids('mk-ex-knee', 'eff', [{ y: KN, t: 121, l: 'Patellar tap and sweep test', ch: GMc, pt: 'Keep your leg relaxed — I’m going to press on your kneecap.', ex: 'Emptying the suprapatellar pouch and tapping the patella (large effusion); sweep test for small effusions.', norm: 'There is no effusion — patellar tap and sweep test are negative.', ref: GM('Knee examination') }]);
OSCE.vids('mk-ex-knee', 'move', [{ y: KN, t: 209, l: 'Active and passive movements', ch: GMc, pt: 'Bend your knee as far as you can… now straighten it.', norm: 'Full range from 0° to about 140° flexion without pain or crepitus.', meas: 'Report range as “**0 to X degrees**” and note any fixed flexion or hyperextension.', ref: GM('Knee examination') }]);
OSCE.vids('mk-ex-knee', 'coll', [{ y: KN, t: 326, l: 'Collateral ligaments', ch: GMc, pt: 'Keep your leg relaxed — I’ll move your knee a little side to side.', ex: 'Valgus stress (MCL) and varus stress (LCL) at ~20–30° flexion.', norm: 'Collateral ligaments are intact with no laxity.', ref: GM('Knee examination') }]);
OSCE.vids('mk-ex-knee', 'cruc', [
  { y: KN, t: 274, l: 'Anterior and posterior drawer', ch: GMc, pt: 'Bend your knee up — I’m going to gently sit on your foot to keep it still, if that’s okay.', ex: 'Check for posterior sag first, then pull and push the tibia with the knee at 90°.', norm: 'Anterior and posterior drawer tests are negative.', ref: GM('Knee examination') },
  { y: KN, t: 288, l: 'Lachman test', ch: GMc, pt: 'Relax your leg completely.', ex: 'Knee at ~20–30° flexion; stabilising the femur and drawing the tibia forward — a firm end point is normal.', norm: 'Lachman’s test is negative with a firm end point.', ref: GM('Knee examination') }
]);
OSCE.insp('mk-ex-hip', 'look', { areas: [
  { a: 'Front', look: ['Pelvic tilt, rotation of the leg (shortened, externally rotated — fracture)', 'Quadriceps wasting', 'Scars'], say: 'Level pelvis, legs in neutral rotation, no wasting.' },
  { a: 'Side', look: ['Increased lumbar lordosis (fixed flexion deformity)'], say: 'Normal lumbar lordosis.' },
  { a: 'Back', look: ['Gluteal wasting, scoliosis', '**Posterior/lateral scars** (hip replacement)'], say: 'No gluteal wasting or scars.' }
], sum: 'The pelvis is level and legs are in neutral rotation, with normal lumbar lordosis, no muscle wasting and no scars from the front, side or back.', ref: APLEY + '; ' + GM('Hip examination') });
OSCE.vids('mk-ex-hip', 'trend', [{ y: 'xCVKkf17jXE', l: 'Trendelenburg’s test', ch: GMc, pt: 'Hold on to my hands and stand on your right leg, bending the left knee — hold it for 30 seconds.', ex: 'Watching whether the pelvis drops on the unsupported side (weak abductors of the standing leg).', norm: 'Trendelenburg’s test is negative on both sides.', ref: GM('Trendelenburg’s test') }]);
OSCE.vids('mk-ex-hip', 'move', [{ y: HIP, l: 'Hip examination (full video)', ch: GMc, pt: 'I’m going to bend your hip and knee up — tell me if anything hurts.', norm: 'Full range of movement at both hips without pain.', meas: 'Typical ranges: flexion ~120°, abduction ~45°, adduction ~30°, internal rotation ~35°, external rotation ~45°.', ref: GM('Hip examination') }]);
OSCE.vids('mk-ex-ankle', 'look', [{ y: ANK, l: 'Ankle and foot examination (full video)', ch: GMc, pt: 'Please take your shoes and socks off and stand for me.', norm: 'Normal alignment and arches, no swelling, deformity or skin changes.', ref: GM('Ankle and foot examination') }]);
OSCE.insp('mk-ex-ankle', 'look', { areas: [
  { a: 'Standing', look: ['Hindfoot valgus/varus, **pes planus/cavus**', 'Hallux valgus, claw/hammer toes'], say: 'Normal alignment and arches.' },
  { a: 'Skin and nails', look: ['Callus, ulcers, swelling, bruising', 'Psoriatic nails; gouty tophi (1st MTP)'], say: 'Skin and nails normal; no swelling.' },
  { a: 'Shoes', look: ['Abnormal wear patterns, insoles'], say: 'Normal shoe wear.' }
], sum: 'Standing, the feet are normally aligned with normal arches, no toe deformity, swelling, skin or nail changes, and normal shoe wear.', ref: APLEY });
OSCE.insp('mk-ex-spine', 'look', { areas: [
  { a: 'From behind', look: ['**Scoliosis** (Adam’s forward-bend test — rib hump)', 'Muscle spasm, asymmetry, scars'], say: 'The spine is straight; no rib hump on forward bending.' },
  { a: 'From the side', look: ['Loss of lumbar lordosis, increased kyphosis (“question-mark” posture — ankylosing spondylitis)'], say: 'Normal cervical and lumbar lordosis and thoracic kyphosis.' },
  { a: 'Skin', look: ['Café-au-lait spots, hairy patch, scars'], say: 'No skin lesions or scars.' }
], sum: 'The spine is straight with normal curves, no rib hump on forward bending, and no muscle spasm, scars or skin lesions.', ref: APLEY + '; ' + GM('Spine examination') });
OSCE.vids('mk-ex-spine', 'feel', [{ y: SP, t: 73, l: 'Palpation of the spine', ch: GMc, pt: 'I’m going to press down your back — tell me if anything is tender.', norm: 'No spinous, paraspinal or sacroiliac tenderness.', ref: GM('Spine examination') }]);
OSCE.vids('mk-ex-spine', 'move', [
  { y: SP, t: 125, l: 'Active spinal movements', ch: GMc, pt: 'Bend forward and touch your toes… lean back… slide your hand down the side of your leg… twist round while I hold your hips.', norm: 'Full range of spinal movement without pain.', ref: GM('Spine examination') },
  { y: 'GTVnlhyUWxk', l: 'Schober’s test', ch: GMc, pt: 'I’m going to make two small marks on your back, then ask you to bend forward as far as you can.', ex: 'Marks at the dimples of Venus (L5) and 10 cm above; remeasuring in full flexion.', norm: 'Schober’s test is normal.', meas: 'Report the **distance on full flexion**: “The marks moved from 10 to **15 cm** — an increase of 5 cm.” An increase of **< 5 cm** suggests reduced lumbar flexion (e.g., ankylosing spondylitis).', ref: GM('Schober’s test') }
]);
OSCE.vids('mk-ex-spine', 'slr', [{ y: SP, t: 226, l: 'Straight leg raise', ch: GMc, pt: 'Keep your leg straight and relaxed — I’m going to lift it. Tell me if you get pain going down the leg.', ex: 'Raising the straight leg; pain radiating below the knee between 30° and 70° suggests L4–S1 root irritation.', norm: 'Straight leg raise is negative bilaterally to 80°.', meas: 'Report the **angle** at which radicular pain occurs and whether **dorsiflexion (Bragard)** reproduces it.', ref: GM('Spine examination') }]);
OSCE.vids('mk-ex-spine', 'fem', [{ y: SP, t: 252, l: 'Femoral nerve stretch test', ch: GMc, pt: 'Please lie on your front. I’m going to bend your knee — tell me if you get pain in the front of your thigh.', norm: 'Femoral stretch test is negative.', ref: GM('Spine examination') }]);
