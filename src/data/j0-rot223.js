/* Reema 223 update (Dec 2026): new rotations and the source inventory for every new or upgraded topic.
   Source: Reema Marzouq Altaleb, "OSCE Block 1+2" (B12, 94 pp.) and "OSCE Block 3+4" (B34, 82 pp.) checklists.
   Station ids listed here are filled in by prompts P02–P10 (see HANDOFF.md); until then they show as Pending. */
OSCE.rot({ id: 'derm', n223: 1, name: 'Dermatology', blurb: 'Reema 223 · Block 1+2 pp. 86–89: dermatology history and skin examination (describing a lesion).' });
OSCE.rot({ id: 'anaes', n223: 1, name: 'Anaesthesia', blurb: 'Reema 223 · Block 1+2 pp. 90–94: airway management skill station (manoeuvres, OPA/NPA, bag-mask ventilation, supraglottic airway).' });
OSCE.rot({ id: 'plastic', n223: 1, name: 'Plastic Surgery', blurb: 'Reema 223 · Block 3+4 pp. 40–45: burns (very important — image station with 11 practice questions), plastic surgery history and hand examination.' });
OSCE.rot({ id: 'breast', n223: 1, name: 'Breast Surgery', blurb: 'Reema 223 · Block 3+4 pp. 46–51: breast lump history and breast examination.' });

const R12 = 'Reema 223 · Block 1+2', R34 = 'Reema 223 · Block 3+4';
OSCE.source([
  { rot: 'renal', topic: 'Change in urine volume (oliguria / polyuria) history', where: R12 + ' pp. 34–35', st: 'rn-hx-volume', n223: 1 },
  { rot: 'renal', topic: 'Lower-limb oedema history', where: R12 + ' pp. 41–42', st: 'rn-hx-edema', n223: 1 },
  { rot: 'renal', topic: 'Arteriovenous fistula (AVF) examination', where: R12 + ' pp. 45–46', st: 'rn-ex-avf', n223: 1 },
  { rot: 'renal', topic: 'Urological pain history (renal, ureteric, bladder, testicular)', where: R12 + ' pp. 51–52', st: 'rn-hx-uropain', n223: 1 },
  { rot: 'renal', topic: 'Urology examination', where: R12 + ' pp. 53–54', st: 'rn-ex-uro', n223: 1 },
  { rot: 'renal', topic: 'Male genitalia examination', where: R12 + ' p. 55', st: 'rn-ex-genital', n223: 1 },
  { rot: 'msk', topic: 'Orthopaedic pain history (hand dominance, ADL, trauma)', where: R12 + ' p. 58', st: 'mk-hx-ortho', n223: 1 },
  { rot: 'msk', topic: 'Back pain — rheumatology (inflammatory back pain)', where: R12 + ' pp. 81–82', st: 'mk-hx-backinf', n223: 1 },
  { rot: 'derm', topic: 'Dermatology history', where: R12 + ' p. 87', st: 'dm-hx-skin', n223: 1 },
  { rot: 'derm', topic: 'Dermatology examination (describe the lesion)', where: R12 + ' pp. 88–89', st: 'dm-ex-skin', n223: 1 },
  { rot: 'anaes', topic: 'Airway management (skill station)', where: R12 + ' pp. 91–94', st: 'an-sk-airway', n223: 1 },
  { rot: 'neuro', topic: 'Gait examination', where: R34 + ' pp. 20–21', st: 'nr-ex-gait', n223: 1 },
  { rot: 'ent', topic: 'ENT history (exam format: describe image → history → examination → diagnosis → management)', where: R34 + ' pp. 22–23', st: 'et-hx-ent', n223: 1 },
  { rot: 'plastic', topic: 'Burns — image station (11 practice questions)', where: R34 + ' pp. 40–41', st: 'pl-sk-burns', n223: 1 },
  { rot: 'plastic', topic: 'Plastic surgery history', where: R34 + ' pp. 42–43', st: 'pl-hx-general', n223: 1 },
  { rot: 'plastic', topic: 'Plastic hand examination (tendons, nerve injuries, Allen’s test)', where: R34 + ' pp. 44–45', st: 'pl-ex-hand', n223: 1 },
  { rot: 'breast', topic: 'Breast lump history', where: R34 + ' pp. 47–48', st: 'br-hx-lump', n223: 1 },
  { rot: 'breast', topic: 'Breast examination', where: R34 + ' pp. 50–51', st: 'br-ex-breast', n223: 1 },
  { rot: 'hemonc', topic: 'Sickle cell disease presenting with pain', where: R34 + ' pp. 69–70', st: 'ho-hx-scd', n223: 1 }
]);

/* Shared helpers and standard questions for the Reema 223 stations (files k2… onwards). */
OSCE.h223 = {
  Q: (en, ar, why, p) => Object.assign({ en, ar }, why ? { why } : {}, p ? { p: 1 } : {}),
  C: (id, t, step, why, s) => ({ id, t, step, why, s: s ? 1 : 0 }),
  L: (...x) => x.map(t => '• ' + t).join('\n'),
  CK: '20 Dec 2026',
  TO: 'Talley & O’Connor’s Clinical Examination (9th ed.); Macleod’s Clinical Examination (15th ed.)',
  pmh: [
    { en: 'Have you had anything like this before? Do you have any long-term illnesses?', ar: 'صار لك نفس الشي قبل؟ عندك أمراض مزمنة؟', why: 'Previous episodes and chronic disease.', p: 1 },
    { en: 'Have you ever been in hospital, had an operation or a blood transfusion? Are your vaccinations up to date?', ar: 'قد تنوّمت أو سويت عملية أو نقلوا لك دم؟ تطعيماتك كاملة؟', why: 'Reema’s standard past-history headings: admissions, operations, transfusion, immunisation.' }
  ],
  drugs: { en: 'Which medicines do you take, including from the pharmacy without a prescription, hormones and herbal remedies? Any allergies?', ar: 'وش الأدوية اللي تاخذها؟ حتى اللي من الصيدلية بدون وصفة، والهرمونات والأعشاب؟ عندك حساسية من شي؟', why: 'Prescribed, over-the-counter, hormonal, herbal and non-prescribed drugs, and allergies.', p: 1 },
  soc: [
    { en: 'Do you smoke or drink alcohol? How much, and for how long?', ar: 'تدخن؟ أو تشرب كحول؟ كم، ومن متى؟', why: 'Quantify: type, packs per day, duration.', p: 1 },
    { en: 'What is your job? Who is at home with you? Any stress, money worries or recent travel?', ar: 'وش شغلك؟ مين ساكن معك؟ عندك ضغوط أو هم مادي؟ سافرت مؤخراً؟', why: 'Occupation, support, stress, finances and travel — Reema’s social history headings.' }
  ],
  ice: (en, ar) => ({ id: 'ice', t: 'ICE and impact', k: 'Ideas, concerns, expectations; effect on daily life.', q: [{ en: en || 'What do you think is causing this? What worries you most? What were you hoping we could do?', ar: ar || 'وش تتوقع السبب؟ وش أكثر شي مقلقك؟ ووش تتمنى نسوي لك؟', p: 1 }] }),
  gyn: { id: 'gyn', t: 'Menstrual and obstetric history (women)', k: 'LMP, regular or heavy, pregnancy; complications in pregnancy.', q: [{ en: 'When was your last period? Are they regular or heavy? Could you be pregnant?', ar: 'متى آخر دورة؟ منتظمة أو غزيرة؟ ممكن تكونين حامل؟', why: 'Pregnancy changes the differential, the imaging and the drugs.', p: 1 }] }
};
/* Arabic for checklist lines shared by the new 223 cases. */
OSCE.arc({
  'Offers a chaperone and explains why': ['يعرض وجود مرافق أثناء الفحص ويشرح السبب'],
  'Protects patient and student in an intimate examination.': ['يحمي المريض والطالب في الفحص الحساس.'],
  'Asks drugs and allergies': ['يسأل عن الأدوية والحساسية'],
  'Asks past medical and surgical history': ['يسأل عن التاريخ المرضي والجراحي'],
  'Describes the image before giving a diagnosis': ['يصف الصورة قبل إعطاء التشخيص'],
  'Examiners mark the description first.': ['الممتحن يقيّم الوصف أولاً.'],
  'Safe prescribing.': ['وصف آمن للدواء.']
});
