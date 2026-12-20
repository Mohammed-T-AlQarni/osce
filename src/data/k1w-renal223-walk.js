/* Reema 223 update, P02 — inspection by area and verified technique videos for the AV fistula examination. Videos checked 20 Dec 2026. */
const REF = 'Reema 223 Block 1+2 pp. 45–46; Talley & O’Connor’s Clinical Examination (9th ed.); Niyyar et al. 2022, review of AV access physical examination';
const YC = 'YaleCourses', YV = 'OTHXK37scEM', WF = 'Atrium Health Wake Forest Baptist', WV = 'm1-C61AOY3Q', CK = '20 Dec 2026';
OSCE.insp('rn-ex-avf', 'gen', { areas: [
  { a: 'Surroundings', look: ['Dialysis machine, lines, oxygen, catheter', 'Fluid-restriction sign; walking aids or wheelchair'], say: 'There is no dialysis machine, oxygen or line at the bedside.' },
  { a: 'Patient overall', look: ['Pain, breathlessness, drowsiness, hiccups', 'Pallor, bruising, scratch marks, bronze skin (iron overload)', 'Face and neck swelling (central vein stenosis)'], say: 'The patient is comfortable and alert, with no pallor, bruising or facial swelling.' },
  { a: 'Other access', look: ['Tunnelled line or scars in the neck and chest', 'Failed fistula scars in **either** arm'], say: 'There are no lines, and no scars of previous access.' }
], sum: 'The patient is comfortable and alert, not breathless or pale, with no facial swelling, dialysis line or scars of previous access.', ref: REF });
OSCE.insp('rn-ex-avf', 'insp', { areas: [
  { a: 'Scar and site', look: ['**Wrist** → radiocephalic', '**Elbow crease** → brachiocephalic', '**Long scar on the inner upper arm** → brachiobasilic (transposed)'], say: 'There is a healed scar at the left wrist, consistent with a radiocephalic fistula.' },
  { a: 'The vein', look: ['Uniformly dilated, or focal bulges (**aneurysm**)', 'Collapsed or cord-like (**failed**)', 'Recent needle marks: it is being used'], say: 'The vein is uniformly dilated with recent needle marks, and no aneurysm.' },
  { a: 'The skin', look: ['Redness, ulcer, discharge (**infection**)', '**Thin, shiny skin or a scab** over a bulge (risk of rupture)', 'Dark discolouration'], say: 'The skin is healthy, with no redness, ulcer or discharge.' },
  { a: 'Arm, shoulder and chest', look: ['Arm swelling (**venous hypertension**)', 'Dilated veins over the shoulder and chest (**central vein stenosis**)'], say: 'There is no arm swelling, and there are no chest wall collaterals.' }
], sum: 'There is a healed scar at the left wrist with a uniformly dilated, recently needled vein and healthy skin, with no aneurysm, signs of infection, arm swelling or chest wall collaterals.', ref: REF });
OSCE.insp('rn-ex-avf', 'hand', { areas: [
  { a: 'Colour', look: ['Pale or blue compared with the other hand'], say: 'Both hands are pink and equal in colour.' },
  { a: 'Skin and nails', look: ['Fingertip ulcers, gangrene, dry skin'], say: 'There are no ulcers or gangrene.' },
  { a: 'Muscles', look: ['Wasting of the thenar eminence or small muscles (ischaemia, carpal tunnel syndrome)'], say: 'There is no muscle wasting.' }
], sum: 'Both hands are pink, with no ulcers, gangrene or muscle wasting, so there is no visible sign of steal.', ref: REF });
OSCE.vids('rn-ex-avf', 'insp', [
  { y: 'ySc65YwOPAo', l: 'Renal examination OSCE with a dialysis fistula — filmed by IAU medical students, batch 209', ch: 'احمد محمد', chk: CK, pt: 'Could you rest both arms on this pillow with your palms facing up?', ex: 'I’m comparing both arms, then looking at the scar, the vein and the skin, and following the vein up to the shoulder.', norm: 'A healed scar with a uniformly dilated vein and healthy skin; no aneurysm, redness or arm swelling.', ref: 'KFHU Renal Examination OSCE (Dialysis fistula), student video; ' + REF }
]);
OSCE.vids('rn-ex-avf', 'palp', [
  { y: YV, l: 'Physical exam of an AV fistula (6½ minutes) — watch this one first', ch: YC, chk: CK, pt: 'I’m going to rest my fingers gently on the fistula. Is it sore anywhere?', ex: 'I’m feeling the pulse and the thrill at the join, then along the vein, using light pressure.', norm: 'The fistula is soft and compressible with a continuous thrill, strongest at the join.', meas: 'Describe the **pulse** (soft / firm / pulsatile) and the **thrill** (continuous / systolic only / absent), and **where** it changes.', ref: 'Yale Hemodialysis Access 101, video 3: Physical Exam of AVF' }
]);
OSCE.vids('rn-ex-avf', 'ausc', [
  { y: WV, l: 'Physical examination of an AV fistula — demonstration by Dr Tushar Vachharajani', ch: WF, chk: CK, pt: 'I’m going to listen to the fistula now. It won’t hurt.', ex: 'I’m using the bell lightly over the join, then along the vein, listening for pitch and whether the bruit is continuous.', norm: 'There is a low-pitched bruit throughout systole and diastole.', ref: 'Physical Examination of Arteriovenous Fistula, Wake Forest School of Medicine' }
]);
OSCE.vids('rn-ex-avf', 'elev', [
  { y: YV, l: 'Arm elevation, shown within the full fistula exam', ch: YC, chk: CK, pt: 'Please lift this arm up straight and hold it there for a moment.', ex: 'I’m watching whether the vein empties once the arm is above the heart.', norm: 'The fistula collapses on arm elevation, so there is no sign of outflow stenosis.', meas: 'If it stays full, say **how far up**: “distended to the mid upper arm, then collapses”.', ref: 'Yale Hemodialysis Access 101, video 3: Physical Exam of AVF' }
]);
OSCE.vids('rn-ex-avf', 'aug', [
  { y: YV, l: 'Pulse augmentation, shown within the full fistula exam', ch: YC, chk: CK, pt: 'I’m going to press on the vein for a moment, then let go.', ex: 'I’m closing the outflow with one hand and feeling whether the pulse gets stronger under the other.', norm: 'The pulse augments and the thrill disappears, so the inflow is adequate.', ref: 'Yale Hemodialysis Access 101, video 3: Physical Exam of AVF' }
]);
