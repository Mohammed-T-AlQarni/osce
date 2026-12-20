/* Cardiology — dyspnoea, palpitations, syncope. Source: PDF pp. 7–15. */
OSCE.station({
  id: 'cv-hx-dyspnea', rot: 'cardio', kind: 'hx', title: 'Shortness of breath (cardiac focus)', sub: 'Heart failure vs PE vs airway disease', keys: 'dyspnea dyspnoea breathless heart failure orthopnea PND',
  src: ['PDF pp. 7–10 (Dyspnea history and DDx table)'], time: 8,
  door: 'A 67-year-old woman attends the cardiology clinic with increasing shortness of breath over 3 weeks. Take a history and present a differential diagnosis.',
  intro: 'Breathlessness is a shared complaint between cardiology and respiratory stations. In a **cardiology** station, the examiner expects you to grade exercise tolerance, look hard for **heart-failure features** (orthopnoea, PND, ankle swelling, weight gain), ischaemia and arrhythmia, and find the precipitant (ACS, AF, infection, non-adherence, salt/fluid, NSAIDs).',
  focus: 'Same complaint, different station: in **Cardiology** you chase orthopnoea, PND, ankle oedema, chest pain, palpitations and cardiac risk factors to identify **heart failure, ischaemia or arrhythmia**. In the **Respiratory** dyspnoea station you put more weight on wheeze, cough/sputum, smoking pack-years, occupation, TB contact and pleuritic pain. Both must screen for PE.',
  terms: [['Orthopnoea', 'Breathlessness lying flat; ask “how many pillows?”'], ['PND', 'Paroxysmal nocturnal dyspnoea: waking 1–2 hours after sleep gasping, relieved by sitting up — specific for left heart failure.'], ['NYHA class', 'I: no limitation; II: breathless on ordinary activity; III: on less than ordinary activity; IV: at rest.'], ['Cor pulmonale', 'Right heart failure caused by chronic lung disease.']],
  sim: { start: 'a', end: 'Gradual breathlessness + orthopnoea + PND + ankle swelling + weight gain in a patient with previous MI = **heart failure**; you then searched for the precipitant (new AF, non-adherence, salt, NSAIDs). That is exactly the cardiology framing.',
    nodes: {
      a: { pt: '“I just can’t breathe like I used to. Even walking to the mosque next door makes me stop.”', ch: [
        { q: 'When did this start, and has it come on suddenly or gradually?', ok: 2, fb: 'Onset separates acute causes (PE, pneumothorax, acute pulmonary oedema) from gradual ones (heart failure, anaemia, ILD).', go: 'b' },
        { q: 'Do you have asthma?', ok: 0, fb: 'Too early and too narrow. Characterise the breathlessness first.' },
        { q: 'How far can you walk now?', ok: 1, fb: 'Good grading question — but establish onset first.', go: 'b' }] },
      b: { pt: '“Slowly over three weeks. It’s worse at night.”', ch: [
        { q: 'Can you lie flat? How many pillows do you use, and do you wake at night short of breath?', ok: 2, fb: 'Worse at night → orthopnoea/PND (left heart failure) vs nocturnal cough/wheeze (asthma). Ask both specifically.', go: 'c' },
        { q: 'Do you cough up phlegm?', ok: 1, fb: 'Fair screen, but “worse at night” most urgently needs orthopnoea/PND.', go: 'c' }] },
      c: { pt: '“I sleep on three pillows now, and twice this week I woke up gasping and had to sit by the window.”', ch: [
        { q: 'Have your ankles been swelling, or your weight gone up?', ok: 2, fb: 'Fluid retention completes the heart-failure picture. Next: precipitants — chest pain, palpitations, stopping tablets, salt, NSAIDs.', go: null },
        { q: 'Have you travelled recently?', ok: 1, fb: 'PE screen is important but this gradual picture with PND points to heart failure first.', go: null }] } } },
  steps: [
    { id: 'open', t: 'Open the consultation', k: 'Introduce, ID, consent, open question.', q: [
      { en: 'Hello, I’m [name], a medical student. May I confirm your name and age?', ar: 'السلام عليكم، أنا [الاسم] طالب طب. ممكن أتأكد من اسمك وعمرك؟', p: 1 },
      { en: 'What has been troubling you?', ar: 'وش اللي متعبك هالفترة؟', why: 'Let them describe it in their own words.', p: 1 }] },
    { id: 'onset', t: 'Onset, duration and course', cue: 'The patient says she is short of breath. Start characterising it.', k: 'Sudden vs gradual; duration; continuous vs episodic; progression.', q: [
      { en: 'When did the breathlessness start? Did it come on suddenly or gradually?', ar: 'متى بدأ ضيق التنفس؟ جاك فجأة ولا شوي شوي؟', why: 'Sudden (minutes) → PE, pneumothorax, acute pulmonary oedema, anaphylaxis. Days–weeks → heart failure, pneumonia, effusion, anaemia. Months–years → COPD, ILD.', p: 1 },
      { en: 'Is it there all the time, or does it come in attacks? How long does an attack last?', ar: 'ضيق التنفس معك على طول ولا يجيك على شكل نوبات؟ كم تطول النوبة؟', why: 'Episodic → asthma, paroxysmal AF, angina-equivalent.' },
      { en: 'Is it getting better, worse, or staying the same?', ar: 'قاعد يزيد ولا يخف ولا مثل ما هو؟', why: 'Rapid worsening demands urgency.' }],
      br: [{ pt: '“It came on suddenly this morning with a sharp pain on breathing in.”', nx: 'Think PE or pneumothorax: ask immobility, travel, surgery, leg swelling, haemoptysis, previous VTE, OCP.' }] },
    { id: 'severity', t: 'Severity and exercise tolerance', cue: 'Grade how limited she is.', k: 'Distance/stairs before stopping; previous baseline; breathless at rest/talking; NYHA class.', q: [
      { en: 'How far can you walk on the flat before you have to stop? And how many stairs can you climb?', ar: 'كم تقدر تمشي على أرض مستوية قبل ما توقف؟ وكم درجة تقدر تطلع؟', why: 'Objective exercise tolerance → NYHA class and trend.', p: 1 },
      { en: 'What could you do before this started?', ar: 'قبل لا يبدأ هالشي، كم كنت تقدر تمشي؟', why: 'Change from baseline matters more than a single number.' },
      { en: 'Are you breathless at rest or when talking?', ar: 'تحس بضيق وأنت مرتاح أو وأنت تتكلم؟', why: 'Breathless at rest = NYHA IV / severe.' }] },
    { id: 'orth', t: 'Orthopnoea and PND (heart failure)', cue: 'It is worse at night. Which two questions separate heart failure?', k: 'Pillows; waking gasping; relief sitting up/window.', q: [
      { en: 'Can you lie flat? How many pillows do you sleep on — has that changed?', ar: 'تقدر تنسدح على ظهرك؟ كم مخدة تحط تحت راسك؟ تغير العدد مؤخراً؟', why: 'Orthopnoea: pulmonary venous congestion when lying flat.', p: 1 },
      { en: 'Do you wake up at night suddenly gasping for breath and need to sit up?', ar: 'تصحى بالليل فجأة وأنت مخنوق ولازم تقعد عشان تتنفس؟', why: 'PND is fairly specific for left ventricular failure. Nocturnal cough and wheeze relieved by inhaler suggests asthma instead.', p: 1 }] },
    { id: 'fluid', t: 'Fluid retention and right-sided features', k: 'Ankle swelling, abdominal swelling, weight gain, reduced urine.', q: [
      { en: 'Have your ankles or legs been swelling? Is it both legs?', ar: 'رجولك أو كعبينك منتفخة؟ الثنتين ولا وحدة؟', why: 'Bilateral → heart failure (also renal, liver, drugs like amlodipine). Unilateral → DVT.', p: 1 },
      { en: 'Has your weight gone up recently, or your tummy swollen?', ar: 'زاد وزنك مؤخراً؟ أو بطنك صار منتفخ؟', why: 'Fluid weight gain (≈1–2 kg in days) and ascites → congestion.' }] },
    { id: 'assoc', t: 'Associated cardiac symptoms', cue: 'Screen for ischaemia and arrhythmia as precipitants.', k: 'Chest pain, palpitations, syncope, claudication, fatigue.', q: [
      { en: 'Any chest pain or tightness, especially on exertion?', ar: 'تحس بألم أو ضيقة في صدرك؟ خصوصاً مع المجهود؟', why: 'Ischaemia may cause or precipitate heart failure; dyspnoea can be an anginal equivalent (diabetics, elderly).', p: 1 },
      { en: 'Have you noticed your heart racing or beating irregularly? Any fainting?', ar: 'تحس قلبك يدق بسرعة أو بشكل غير منتظم؟ أغمى عليك؟', why: 'New AF is a common precipitant of decompensated heart failure. Exertional syncope → aortic stenosis.', p: 1 }] },
    { id: 'resp', t: 'Respiratory and other causes', cue: 'Exclude the non-cardiac causes in the PDF table.', k: 'Cough/sputum/wheeze/haemoptysis/fever; pleuritic pain; PE risks; anaemia symptoms; thyroid; anxiety.', q: [
      { en: 'Any cough, phlegm, wheeze, fever or coughing up blood?', ar: 'عندك كحة أو بلغم أو صفير بالصدر أو حرارة أو تكح دم؟', why: 'Pneumonia, COPD/asthma, malignancy. Pink frothy sputum → pulmonary oedema.', p: 1 },
      { en: 'Any recent long travel, surgery, or a swollen painful calf?', ar: 'سافرت سفرة طويلة أو سويت عملية مؤخراً؟ أو عندك ألم وانتفاخ في ساق وحدة؟', why: 'PE screen.', p: 1 },
      { en: 'Have you felt very tired, pale or dizzy, or noticed any bleeding?', ar: 'تحس بتعب شديد أو شحوب أو دوخة؟ لاحظت أي نزيف؟', why: 'Anaemia causes breathlessness and worsens heart failure (your PDF lists anaemia and hyperthyroidism).' },
      { en: 'Any heat intolerance, weight loss, tremor, or anxiety attacks?', ar: 'ما تتحمل الحر؟ نزل وزنك؟ عندك رجفة أو نوبات قلق؟', why: 'Thyrotoxicosis; panic is a diagnosis of exclusion.' }] },
    { id: 'precip', t: 'Precipitants and adherence', cue: 'If this is heart failure, what made it worse now?', k: 'Missed diuretics, salt/fluid excess, NSAIDs, infection, new AF, ischaemia, uncontrolled BP.', q: [
      { en: 'Have you been taking all your tablets as prescribed? Any recent changes?', ar: 'تاخذ أدويتك كلها بانتظام؟ تغير شي فيها مؤخراً؟', why: 'Non-adherence (especially diuretics) is the commonest precipitant.', p: 1 },
      { en: 'Have you taken any painkillers like ibuprofen or diclofenac? How much salt and fluid do you have?', ar: 'أخذت مسكنات مثل البروفين أو الفولتارين؟ وكيف أكلك من ناحية الملح والسوائل؟', why: 'NSAIDs and salt cause fluid retention.' }] },
    { id: 'ice', t: 'ICE and impact', k: 'Ideas, concerns, expectations; daily activities, prayer, sleep.', q: [
      { en: 'What do you think is causing this? What worries you most?', ar: 'وش تتوقع السبب؟ وش أكثر شي مقلقك؟', p: 1 },
      { en: 'How has it affected your daily life — housework, prayer, sleep?', ar: 'كيف أثر على حياتك اليومية؟ شغل البيت، الصلاة، النوم؟', why: 'Functional impact supports grading and plans.' }] },
    { id: 'pmh', t: 'Past medical history', k: 'Previous MI/IHD, valve disease, rheumatic fever, HTN, DM, CKD, asthma/COPD, thyroid, previous VTE.', q: [
      { en: 'Have you had a heart attack, heart valve problems, rheumatic fever, or been told your heart is weak?', ar: 'جاتك جلطة قلب قبل؟ أو مشاكل بالصمامات أو حمى روماتيزمية؟ أو قالوا لك قلبك ضعيف؟', why: 'IHD and valve disease are the main causes of heart failure; rheumatic heart disease remains relevant locally.', p: 1 },
      { en: 'Do you have high blood pressure, diabetes, kidney disease, asthma or COPD?', ar: 'عندك ضغط أو سكر أو مشاكل بالكلى أو ربو أو انسداد رئوي مزمن؟', p: 1 }] },
    { id: 'drugs', t: 'Drugs and allergies', k: 'Diuretics, ACEi/ARB/ARNI, beta-blocker, MRA, SGLT2i, anticoagulants, inhalers; NSAIDs; CCBs; allergies.', q: [
      { en: 'Which medicines do you take, and at what doses? Any inhalers or water tablets?', ar: 'وش الأدوية اللي تاخذها وكم الجرعات؟ عندك بخاخات أو حبوب مدرة للبول؟', p: 1 },
      { en: 'Any allergies to medicines?', ar: 'عندك حساسية من أي دواء؟', p: 1 }] },
    { id: 'fhsh', t: 'Family and social history', k: 'FH heart disease/cardiomyopathy/sudden death; smoking pack-years; occupation/dust; home, stairs, support.', q: [
      { en: 'Does anyone in your family have heart disease, a weak heart muscle, or died suddenly young?', ar: 'أحد من أهلك عنده مرض قلب أو ضعف بعضلة القلب أو توفى فجأة وهو صغير؟', why: 'Inherited cardiomyopathy and premature IHD.' },
      { en: 'Do you smoke or did you? How many and for how long?', ar: 'تدخن أو كنت تدخن؟ كم وكم سنة؟', p: 1 },
      { en: 'Who lives with you, and do you have stairs at home?', ar: 'مين ساكن معك؟ وفيه درج في البيت؟', why: 'Support and safety planning.' }] },
    { id: 'close', t: 'Summarise and close', k: 'Summary, check, thank, next steps.', q: [
      { en: 'To summarise… Is there anything else you want to tell me?', ar: 'خلني ألخص… فيه شي ثاني حاب تقوله؟', p: 1 }] }
  ],
  ddx: [
    { dx: 'Heart failure (LVF ± congestive)', for: 'Gradual, exertional, orthopnoea, PND, ankle swelling, weight gain; previous MI/HTN/valve disease.', vs: 'Pink frothy sputum, fine bibasal crackles, raised JVP. Look for precipitant.' },
    { dx: 'Acute coronary syndrome / angina equivalent', urg: 1, for: 'Exertional breathlessness ± chest tightness; diabetic/elderly; risk factors.', vs: 'Chest pain at rest, autonomic features (PDF: MI/angina table).' },
    { dx: 'Pulmonary embolism', urg: 1, for: 'Sudden onset, pleuritic pain, haemoptysis, DVT, immobility, previous PE, blood disease.', vs: 'No orthopnoea; clear chest; tachycardia, hypoxia.' },
    { dx: 'Arrhythmia (AF)', for: 'Palpitations, irregular pulse, sudden worsening.', vs: 'May precipitate HF; check thyroid, alcohol.' },
    { dx: 'Asthma / COPD', for: 'Wheeze, nocturnal cough, triggers (PDF: emotion, exercise, infection); heavy smoker with morning sputum (COPD).', vs: 'Relieved by bronchodilator; no oedema/PND.' },
    { dx: 'Pneumonia / pneumothorax', for: 'Fever + productive cough + pleuritic pain / sudden unilateral pleuritic pain.', vs: 'See respiratory station.' },
    { dx: 'Anaemia / thyrotoxicosis / anxiety', for: 'Fatigue, pallor, bleeding / heat intolerance, tremor / situational episodes with tingling.', vs: 'Normal cardiorespiratory examination.' }
  ],
  unstable: '“She is breathless at rest and cannot complete sentences. I would stop, call for help, sit her upright, ABCDE, oxygen titrated to saturations, monitor, ECG, chest X-ray, blood gas; if acute pulmonary oedema, IV diuretic per protocol.”',
  short: ['Onset and exercise tolerance', 'Orthopnoea, PND, ankle swelling', 'Chest pain, palpitations, syncope', 'Cough/fever/haemoptysis + PE screen', 'Past cardiac history, adherence, drugs', 'Smoking'],
  worked: '**Mrs Aisha, 67, retired teacher.** Three weeks of gradually worsening breathlessness; now stops after 50 m (previously 1 km). Sleeps on three pillows; two episodes of PND this week. Bilateral ankle swelling, weight up 3 kg. Occasional palpitations; no chest pain at rest; no syncope. Mild dry cough at night; no fever, sputum, haemoptysis, travel or calf pain. MI 4 years ago (stent), hypertension, T2DM. Stopped furosemide 2 weeks ago because of urinary frequency during Umrah travel; recently using diclofenac for knee pain. Ex-smoker (20 pack-years). Lives with her son; first-floor flat. Worried she is “getting worse like her mother”.',
  present: 'Mrs Aisha is a 67-year-old woman with previous MI, hypertension and diabetes presenting with three weeks of progressive exertional breathlessness (NYHA III), orthopnoea, PND, bilateral ankle swelling and 3 kg weight gain, after stopping her furosemide and starting diclofenac. Occasional palpitations; no chest pain or PE features. **Most likely decompensated heart failure (ischaemic cardiomyopathy) precipitated by diuretic non-adherence and NSAIDs**, possibly with new AF. Differentials: ACS, PE, anaemia, COPD. I would examine for congestion and arrange ECG, chest X-ray, BNP, renal function and echocardiogram.',
  viva: [['How do you grade breathlessness in heart failure?', 'NYHA classes I–IV based on the activity that provokes symptoms.'], ['Name common precipitants of decompensation.', 'Non-adherence, salt/fluid excess, NSAIDs, infection, new arrhythmia (AF), ischaemia, uncontrolled hypertension, anaemia, thyroid disease, renal failure.'], ['What investigations confirm heart failure?', 'NT-proBNP/BNP, ECG, chest X-ray (cardiomegaly, upper lobe diversion, Kerley B lines, effusions), echocardiogram (ejection fraction, valves).']],
  omit: ['Not grading exercise tolerance against baseline.', 'Not asking about **PND** separately from orthopnoea.', 'Missing the precipitant (non-adherence, NSAIDs).', 'Forgetting the PE screen.']
});

OSCE.station({
  id: 'cv-hx-palp', rot: 'cardio', kind: 'hx', title: 'Palpitations', sub: 'Rate, rhythm, triggers, red flags', keys: 'AF SVT ectopics arrhythmia thyrotoxicosis',
  src: ['PDF pp. 10–12 (Palpitation history, DDx)'], time: 8,
  door: 'A 34-year-old woman presents to the clinic with episodes of a racing heart. Take a history and present your differential.',
  intro: 'Palpitations are an awareness of the heartbeat. Your job is to describe the episode so precisely that you can guess the rhythm: **fast or slow, regular or irregular, sudden or gradual start and stop**, and whether there are **red flags** (syncope, chest pain, exertional onset, structural heart disease, family history of sudden death).',
  terms: [['Ectopic beats', 'Extra beats felt as a “thump” or “missed beat”, usually benign.'], ['SVT', 'Supraventricular tachycardia: sudden-onset, regular, fast (often 150–250/min), may stop with vagal manoeuvres.'], ['AF', 'Atrial fibrillation: irregularly irregular rhythm; risk of stroke.'], ['Vagal manoeuvres', 'Straining (Valsalva), holding the breath, cold water on the face — can terminate re-entry SVT.'], ['Tap it out', 'Ask the patient to tap the rhythm on the table — a fast insight into rate and regularity.']],
  sim: { start: 'a', end: 'Sudden start and stop, regular fast rhythm, termination by straining → **re-entrant SVT**. You still screened red flags (syncope, chest pain, family sudden death) and triggers (caffeine, thyroid).',
    nodes: {
      a: { pt: '“Sometimes my heart suddenly starts racing really fast. It’s scary.”', ch: [
        { q: 'Could you tap out on the table how your heart beats during an episode?', ok: 2, fb: 'Tapping reveals rate and regularity in seconds — regular fast suggests SVT; chaotic suggests AF.', go: 'b' },
        { q: 'Do you drink coffee?', ok: 1, fb: 'A useful trigger, but characterise the rhythm first.', go: 'b' },
        { q: 'Have you seen a psychiatrist?', ok: 0, fb: 'Labelling palpitations as anxiety early is a classic error — exclude arrhythmia first.' }] },
      b: { pt: '(Taps fast and perfectly regularly.) “Like that — and it starts like a switch.”', ch: [
        { q: 'How does an episode stop, and does anything you do stop it?', ok: 2, fb: 'Abrupt termination with breath-holding or straining strongly supports re-entrant SVT.', go: 'c' },
        { q: 'How long has this been happening?', ok: 1, fb: 'Fine, but termination is more discriminating here.', go: 'c' }] },
      c: { pt: '“It stops suddenly — if I hold my breath and push, it often stops.”', ch: [
        { q: 'Have you ever fainted or had chest pain during an episode? Has anyone in your family died suddenly?', ok: 2, fb: 'Red flags decide urgency: syncope or a family history of sudden death needs urgent cardiology review.', go: null },
        { q: 'Do you want a prescription today?', ok: 0, fb: 'Premature — complete the red-flag screen.' }] } } },
  steps: [
    { id: 'open', t: 'Open the consultation', k: 'Introduce, ID, consent, open question.', q: [{ en: 'What made you come in today?', ar: 'وش اللي خلاك تجي اليوم؟', p: 1 }] },
    { id: 'what', t: 'Clarify what “palpitations” means', cue: 'The patient says “my heart races”. What exactly do you clarify?', k: 'Fast/slow/thumping/missed beats; tap it out.', q: [
      { en: 'Can you describe what you feel — racing, pounding, fluttering, or skipped beats?', ar: 'وش تحس فيه بالضبط؟ قلبك يدق بسرعة؟ ولا بقوة؟ ولا يرفرف؟ ولا تحس بدقات ناقصة؟', why: 'Skipped/extra beats → ectopics. Sustained racing → tachyarrhythmia.', p: 1 },
      { en: 'Could you tap the rhythm on the table for me?', ar: 'تقدر تدق لي على الطاولة بنفس طريقة دقات قلبك؟', why: 'Regular vs irregular, fast vs normal.', p: 1 }] },
    { id: 'onset', t: 'Onset, offset, duration, frequency', k: 'When started; what doing; sudden/gradual start & stop; how long; how often.', q: [
      { en: 'When did these episodes start, and what were you doing when they came on?', ar: 'متى بدت هالنوبات؟ ووش كنت تسوي لما جتك؟', why: 'Exertional onset is a red flag (VT, HCM). At rest/at night: SVT, AF, ectopics.', p: 1 },
      { en: 'Do they start and stop suddenly, like a switch, or gradually?', ar: 'تبدأ وتوقف فجأة زي المفتاح؟ ولا شوي شوي؟', why: 'Abrupt on/off → re-entrant arrhythmia; gradual → sinus tachycardia (anxiety, exercise, fever, anaemia, thyroid).', p: 1 },
      { en: 'How long does an episode last, and how often do they happen?', ar: 'كم تطول النوبة؟ وكم مرة تجيك؟', why: 'Guides choice of monitor (24-h Holter vs event recorder).' }] },
    { id: 'term', t: 'What stops or triggers them', k: 'Vagal manoeuvres; caffeine, energy drinks, alcohol, smoking, drugs, exercise, stress, sleep deprivation.', q: [
      { en: 'Does anything stop an episode — like holding your breath or straining?', ar: 'فيه شي يوقف النوبة؟ مثل إنك تكتم نفسك أو تحزق؟', why: 'Termination with vagal manoeuvres → SVT.', p: 1 },
      { en: 'Do you notice triggers — coffee, tea, energy drinks, smoking, alcohol, lack of sleep, stress or exercise?', ar: 'تلاحظ شي يجيبها؟ القهوة، الشاي، مشروبات الطاقة، التدخين، السهر، الضغط النفسي، الرياضة؟', why: 'PDF lists caffeine, alcohol, beta-agonists, cocaine, tobacco, theophylline, sleep deprivation, anxiety.' }] },
    { id: 'red', t: 'Red flags during episodes', cue: 'Which features make palpitations dangerous?', k: 'Syncope/blackout, chest pain, breathlessness, exertional onset, pounding in the neck.', q: [
      { en: 'Have you ever blacked out or nearly fainted during an episode?', ar: 'أغمى عليك أو كنت بتطيح وقت النوبة؟', why: 'Syncope with palpitations suggests ventricular arrhythmia or very fast rates — urgent.', p: 1 },
      { en: 'Any chest pain or breathlessness with them?', ar: 'يجيك ألم بالصدر أو ضيق تنفس معها؟', why: 'Ischaemia or haemodynamic compromise.', p: 1 },
      { en: 'Do you feel a pounding in your neck?', ar: 'تحس بنبض قوي في رقبتك؟', why: 'Neck pounding (“frog sign”) suggests AV nodal re-entry.' }] },
    { id: 'sys', t: 'Systemic causes', k: 'Thyroid (heat intolerance, weight loss, tremor), anaemia, hypoglycaemia, phaeochromocytoma (headache, sweating, high BP), pregnancy, anxiety.', q: [
      { en: 'Have you lost weight, felt hot all the time, or noticed a tremor?', ar: 'نزل وزنك؟ تحس بحرارة على طول؟ أو عندك رجفة باليدين؟', why: 'Hyperthyroidism causes sinus tachycardia and AF.', p: 1 },
      { en: 'Any tiredness, heavy periods, or bleeding?', ar: 'تحسين بتعب؟ دورتك غزيرة؟ أو فيه نزيف؟', why: 'Anaemia (hyperdynamic circulation).' },
      { en: 'Any episodes of headache, sweating and very high blood pressure together? Could you be pregnant?', ar: 'يجيك صداع وعرق وضغط عالي مع بعض؟ ممكن تكونين حامل؟', why: 'Phaeochromocytoma (rare); pregnancy increases heart rate and changes management.' },
      { en: 'Do you have episodes of feeling very anxious or panicky?', ar: 'يجيك قلق شديد أو نوبات هلع؟', why: 'Ask kindly and last; anxiety can coexist with real arrhythmia.' }] },
    { id: 'ice', t: 'ICE and impact', k: 'Fears (sudden death), driving, work.', q: [{ en: 'What worries you most about these episodes? How do they affect work or driving?', ar: 'وش أكثر شي مقلقك من هالنوبات؟ وكيف تأثر على شغلك أو سواقتك؟', p: 1 }] },
    { id: 'pmh', t: 'Past history and risk factors', k: 'Known heart disease (MI, valves, cardiomyopathy, congenital), HTN, thyroid, kidney disease, high cholesterol (PDF risk factors).', q: [
      { en: 'Have you had any heart problems before — heart attack, valve problems, a hole in the heart?', ar: 'عندك مشاكل بالقلب قبل؟ جلطة، صمامات، ثقب بالقلب؟', why: 'Structural heart disease makes ventricular arrhythmia more likely.', p: 1 },
      { en: 'Any thyroid, kidney problems, high blood pressure or high cholesterol?', ar: 'عندك مشاكل بالغدة أو الكلى أو ضغط أو كوليسترول؟' }] },
    { id: 'drugs', t: 'Drugs, stimulants and allergies', k: 'Salbutamol, thyroxine, decongestants, antidepressants/QT drugs, antiarrhythmics; energy drinks, cocaine; allergies.', q: [
      { en: 'What medicines do you take — including inhalers, thyroid tablets, cold remedies or weight-loss pills?', ar: 'وش الأدوية اللي تاخذها؟ حتى البخاخات وحبوب الغدة وأدوية الزكام وحبوب التنحيف؟', why: 'Beta-agonists, thyroxine excess, sympathomimetics; QT-prolonging drugs.', p: 1 },
      { en: 'Any recreational drugs or stimulants? Any allergies?', ar: 'تستخدم أي منشطات أو مواد غير طبية؟ عندك حساسية من شي؟' }] },
    { id: 'fh', t: 'Family history', k: 'Sudden cardiac death < 40, cardiomyopathy, inherited arrhythmia, thyroid disease.', q: [{ en: 'Has anyone in your family died suddenly or unexpectedly at a young age, or had a heart rhythm problem or pacemaker?', ar: 'أحد من أهلك توفى فجأة وهو صغير؟ أو عنده مشكلة بنظم القلب أو جهاز منظم؟', why: 'Long QT, Brugada, HCM — a red flag.', p: 1 }] },
    { id: 'sh', t: 'Social history', k: 'Caffeine/energy drinks quantity, smoking, alcohol, sleep, stress, occupation (driving, pilot), exercise.', q: [{ en: 'How many cups of coffee, tea or energy drinks do you have a day? Do you smoke? How is your sleep?', ar: 'كم كوب قهوة أو شاي أو مشروب طاقة تاخذ باليوم؟ تدخن؟ كيف نومك؟', p: 1 }] },
    { id: 'close', t: 'Summarise and close', k: 'Summary; explain ECG/Holter; safety-net (come back if fainting/chest pain).', q: [{ en: 'If you faint, have chest pain, or an episode doesn’t stop, please come to the emergency department straight away.', ar: 'إذا أغمى عليك أو جاك ألم بالصدر أو النوبة ما وقفت، تعال الطوارئ على طول.', why: 'Safety-netting is expected.', p: 1 }] }
  ],
  ddx: [
    { dx: 'Supraventricular tachycardia (AVNRT/AVRT)', for: 'Young, sudden on/off, regular and fast, neck pounding, stopped by vagal manoeuvres.', vs: 'ECG between attacks may show pre-excitation (WPW).' },
    { dx: 'Atrial fibrillation / flutter', for: 'Irregularly irregular (AF), older, HTN, alcohol, thyroid, valve disease; flutter may be regular.', vs: 'Stroke risk → anticoagulation assessment (CHA₂DS₂-VASc).' },
    { dx: 'Ventricular tachycardia', urg: 1, for: 'Exertional onset, syncope, chest pain, previous MI/cardiomyopathy, family sudden death.', vs: 'Needs urgent assessment.' },
    { dx: 'Ectopic beats', for: 'Missed/extra beats, at rest, worse with caffeine/stress, benign.', vs: 'Disappear with exercise.' },
    { dx: 'Sinus tachycardia (anxiety, anaemia, thyroid, drugs)', for: 'Gradual onset/offset, triggers, systemic features.', vs: 'PDF extracardiac list: anaemia, hyperthyroidism, hypovolaemia, hypoglycaemia, phaeochromocytoma.' }
  ],
  unstable: '“If palpitations are ongoing with chest pain, hypotension, syncope or heart failure, I would stop, call for help, ABCDE, attach a cardiac monitor, 12-lead ECG, IV access, and treat as an unstable tachyarrhythmia per resuscitation guidelines.”',
  short: ['Describe + tap it out', 'Sudden vs gradual start/stop; termination', 'Syncope, chest pain, exertional onset', 'Thyroid/anaemia/stimulants', 'Known heart disease; FH sudden death'],
  worked: '**Ms Noura, 34, nurse.** Eight months of episodes of fast regular palpitations (tapped ~180/min) starting and stopping abruptly, lasting 10–30 minutes, about twice a month, often at rest in the evening. Pounding in the neck; holding her breath and straining stops them. Mild light-headedness but no syncope or chest pain. No weight loss, heat intolerance or tremor; periods normal. Two cups of Arabic coffee plus an energy drink on night shifts. No medical history, no regular medications, no allergies. No family history of sudden death. Non-smoker. Worried she has “a heart problem” because she cares for cardiac patients.',
  present: 'Ms Noura is a 34-year-old nurse with an 8-month history of abrupt-onset, abrupt-offset, regular fast palpitations at about 180/min, lasting up to 30 minutes, with neck pounding and termination by Valsalva. No syncope, chest pain, structural heart disease or family history of sudden death; caffeine and energy drinks on night shifts. **Most likely re-entrant SVT (AVNRT).** Differentials: AF/flutter, sinus tachycardia (thyroid, anaemia), ectopics. I would arrange a 12-lead ECG, ambulatory monitoring, TFTs, FBC, electrolytes and echocardiogram.',
  viva: [['How would you terminate SVT acutely?', 'Vagal manoeuvres (modified Valsalva), then IV adenosine with ECG monitoring if stable; DC cardioversion if unstable.'], ['What is CHA₂DS₂-VASc used for?', 'Estimating stroke risk in AF to decide anticoagulation.'], ['Red flags in palpitations?', 'Syncope, exertional onset, chest pain, known structural heart disease, family history of sudden death < 40.']],
  omit: ['Not asking how episodes **stop**.', 'Not asking about **syncope** and **family sudden death**.', 'Labelling as anxiety without excluding arrhythmia.', 'Forgetting energy drinks/caffeine quantity.']
});

OSCE.station({
  id: 'cv-hx-syncope', rot: 'cardio', kind: 'hx', title: 'Syncope (blackout)', sub: 'Before, during, after — cardiac vs reflex vs seizure', keys: 'faint collapse blackout seizure vasovagal',
  src: ['PDF pp. 13–15 (Syncope history: pre-ictal, during attack, post-ictal; DDx)'], time: 8,
  door: 'A 72-year-old man was brought in after collapsing while walking up a hill. Take a history and present your differential.',
  intro: 'Syncope is a transient loss of consciousness from reduced brain perfusion, with spontaneous full recovery. The history is the diagnosis: take it in **three phases — before, during, after** — and get a **witness account**. Your priority is to identify **cardiac syncope** (arrhythmia, aortic stenosis/outflow obstruction), which can kill.',
  terms: [['Prodrome', 'Warning symptoms before the event: light-headedness, nausea, sweating, tunnel vision (vasovagal).'], ['Situational syncope', 'Triggered by micturition, cough, defecation, swallowing.'], ['Stokes–Adams attack', 'Sudden collapse without warning due to transient asystole/heart block, with rapid recovery and flushing.'], ['Post-ictal', 'The confused/drowsy phase after a seizure.']],
  sim: { start: 'a', end: 'Exertional syncope without warning in an older man with a known murmur = **cardiac syncope (aortic stenosis or arrhythmia)** until proven otherwise. The witness account (no jerking, quick recovery, no confusion) moved you away from seizure.',
    nodes: {
      a: { pt: '“I was walking up to the mosque on the hill and the next thing I knew I was on the ground.”', ch: [
        { q: 'Did you have any warning before you blacked out — dizziness, chest pain, palpitations?', ok: 2, fb: 'No warning + exertion = cardiac cause until proven otherwise. A prodrome of nausea/sweating suggests vasovagal.', go: 'b' },
        { q: 'Did you hit your head?', ok: 1, fb: 'Injury matters, but the pre-event phase is more diagnostic.', go: 'b' }] },
      b: { pt: '“Just a tightness in my chest for a second. No dizziness.”', ch: [
        { q: 'Did anyone see what happened? Did you shake or jerk, and how quickly did you come round?', ok: 2, fb: 'The witness account separates syncope (brief, pale, rapid full recovery) from seizure (jerking, tongue bite, prolonged confusion).', go: 'c' },
        { q: 'Do you have epilepsy?', ok: 1, fb: 'Narrow; ask the witness questions first.', go: 'c' }] },
      c: { pt: '“My son said I was grey, didn’t shake, and woke up within a minute, completely clear.”', ch: [
        { q: 'Has a doctor ever told you that you have a heart murmur? Have you had breathlessness or chest tightness walking uphill?', ok: 2, fb: 'Aortic stenosis triad: exertional chest pain, breathlessness, syncope.', go: null }] } } },
  steps: [
    { id: 'open', t: 'Open; clarify what happened', k: 'Introduce, ID, consent; clarify true loss of consciousness vs fall vs vertigo.', q: [
      { en: 'Can you tell me in your own words what happened?', ar: 'ممكن تحكي لي بكلامك وش اللي صار؟', p: 1 },
      { en: 'Did you actually lose consciousness, or did you just fall or feel the room spinning?', ar: 'فقدت الوعي فعلاً؟ ولا بس طحت؟ ولا حسيت إن الغرفة تدور؟', why: 'Vertigo (spinning, no LOC) and mechanical falls are different problems (PDF DDx: vertigo has no loss of consciousness).', p: 1 }] },
    { id: 'before', t: 'Before the event (pre-ictal)', cue: 'Ask about the situation and warning symptoms.', k: 'Position/activity (standing up, exertion, micturition, cough, stuffy room, emotion), warning symptoms, chest pain/palpitations, aura.', q: [
      { en: 'What were you doing just before — standing up quickly, exercising, passing urine, coughing, or standing in a hot place?', ar: 'وش كنت تسوي قبلها؟ قمت بسرعة؟ تتمرن؟ تدخل الحمام؟ تكح؟ واقف في مكان حار؟', why: 'On standing → orthostatic; exertion → AS/HCM/arrhythmia; micturition/cough → situational; heat/emotion/prolonged standing → vasovagal.', p: 1 },
      { en: 'Did you get any warning — light-headedness, nausea, sweating, blurred vision?', ar: 'جاك أي إنذار قبلها؟ دوخة، غثيان، عرق، زغللة؟', why: 'Prodrome → vasovagal. No warning → arrhythmia (Stokes–Adams).', p: 1 },
      { en: 'Any chest pain, palpitations or breathlessness just before?', ar: 'حسيت بألم بالصدر أو خفقان أو ضيق تنفس قبلها؟', why: 'Cardiac syncope.', p: 1 },
      { en: 'Any strange smell, taste, or feeling of déjà vu before it?', ar: 'شميت ريحة غريبة أو حسيت إن الموقف صار لك قبل؟', why: 'Aura → seizure.' }] },
    { id: 'during', t: 'During the event (witness)', cue: 'Who saw it, and what did they see?', k: 'Duration, colour, jerking, tongue bite, incontinence, injury, head turning.', q: [
      { en: 'Did anyone see it happen? How long were you unconscious?', ar: 'أحد شافك وقتها؟ كم دقيقة كنت فاقد الوعي؟', why: 'Syncope: seconds to a minute. Seizure: longer.', p: 1 },
      { en: 'Did you shake or jerk, bite your tongue, or wet yourself? Did you go pale or blue?', ar: 'انتفضت أو ارتجفت؟ عضيت لسانك؟ نزل منك بول؟ صرت أصفر أو أزرق؟', why: 'Lateral tongue bite, prolonged jerking and cyanosis favour seizure; brief jerks can occur in syncope. Pallor favours syncope.', p: 1 },
      { en: 'Did you injure yourself?', ar: 'تعورت أو صار فيك إصابة؟', why: 'PDF: injury common in seizure and arrhythmia without warning; less with vasovagal.' }] },
    { id: 'after', t: 'After the event (post-ictal)', k: 'Recovery speed; confusion/drowsiness; weakness; flushing; muscle aches.', q: [
      { en: 'When you woke up, did you feel normal straight away, or were you confused, sleepy or weak?', ar: 'لما صحيت، رجعت طبيعي على طول؟ ولا كنت مشوش أو نعسان أو فيك ضعف؟', why: 'PDF: normal → cardiac; drowsy/confused → seizure; weakness → stroke/TIA.', p: 1 },
      { en: 'Were your muscles aching afterwards?', ar: 'حسيت بوجع في عضلاتك بعدها؟', why: 'Seizure.' }] },
    { id: 'pattern', t: 'Frequency and previous episodes', k: 'First or recurrent; frequency; worsening.', q: [{ en: 'Has this happened before? How often?', ar: 'صار لك كذا قبل؟ كم مرة؟', p: 1 }] },
    { id: 'cvs', t: 'Cardiovascular review', k: 'Exertional chest pain/breathlessness (AS triad), palpitations, known murmur, heart failure.', q: [
      { en: 'Do you get chest pain or breathlessness when you exert yourself? Has anyone told you that you have a heart murmur?', ar: 'يجيك ألم بالصدر أو ضيق تنفس مع المجهود؟ أحد قال لك عندك لغط (نفخة) بالقلب؟', why: 'Aortic stenosis triad: angina, dyspnoea, exertional syncope.', p: 1 }] },
    { id: 'neuro', t: 'Neurological and other review', k: 'Headache, weakness, speech/vision change; vertigo; diabetes (hypoglycaemia); dehydration, bleeding (melaena).', q: [
      { en: 'Any headache, weakness, numbness, trouble speaking or vision change?', ar: 'عندك صداع أو ضعف أو تنميل أو صعوبة بالكلام أو تغير بالنظر؟', why: 'TIA/stroke and SAH are important mimics.' },
      { en: 'Do you have diabetes? Had you eaten? Any black stools or vomiting blood?', ar: 'عندك سكر؟ كنت ماكل؟ لاحظت براز أسود أو استفرغت دم؟', why: 'Hypoglycaemia; GI bleeding causing hypovolaemia.' }] },
    { id: 'ice', t: 'ICE and impact (driving)', k: 'Concerns; job; driving.', q: [{ en: 'What worries you about this? Do you drive?', ar: 'وش اللي مقلقك من اللي صار؟ تسوق سيارة؟', why: 'Driving advice after syncope is a safety issue.', p: 1 }] },
    { id: 'pmh', t: 'Past history', k: 'Heart disease, epilepsy, DM, HTN, Parkinson’s/autonomic neuropathy, previous strokes.', q: [{ en: 'Do you have heart disease, epilepsy, diabetes, high blood pressure or Parkinson’s?', ar: 'عندك مرض بالقلب أو صرع أو سكر أو ضغط أو باركنسون؟', p: 1 }] },
    { id: 'drugs', t: 'Drugs and allergies', cue: 'Which drugs cause syncope?', k: 'Antihypertensives, diuretics, nitrates, alpha-blockers (tamsulosin), QT-prolonging drugs, antiarrhythmics, insulin/sulfonylureas.', q: [{ en: 'What medicines do you take? Any recent changes, especially blood pressure tablets, water tablets, or prostate tablets?', ar: 'وش الأدوية اللي تاخذها؟ تغير شي مؤخراً؟ خصوصاً حبوب الضغط أو المدرات أو حبوب البروستاتا؟', why: 'PDF: anti-HTN/GTN are aggravating factors; orthostatic hypotension.', p: 1 }] },
    { id: 'fh', t: 'Family history', k: 'Sudden cardiac death, cardiomyopathy, epilepsy.', q: [{ en: 'Has anyone in the family died suddenly at a young age?', ar: 'أحد من أهلك توفى فجأة وهو صغير؟', why: 'PDF: family history of sudden death → arrhythmia (e.g., prolonged QT).', p: 1 }] },
    { id: 'sh', t: 'Social history', k: 'Alcohol, smoking, occupation (heights, driving), living alone.', q: [{ en: 'Do you live alone? What is your job? Do you smoke or drink alcohol?', ar: 'ساكن لحالك؟ وش شغلك؟ تدخن أو تشرب كحول؟' }] },
    { id: 'close', t: 'Summarise and safety-net', k: 'Summary; advise no driving until assessed; return if recurrence.', q: [{ en: 'Until we know the cause, please don’t drive, and come back immediately if it happens again.', ar: 'لين نعرف السبب، الله يعافيك لا تسوق، وإذا تكررت تعال على طول.', p: 1 }] }
  ],
  ddx: [
    { dx: 'Cardiac — arrhythmia (heart block, VT)', urg: 1, for: 'No warning, any posture, injury, rapid full recovery, palpitations, structural heart disease, FH sudden death, QT drugs.', vs: 'PDF: “no warning (heart block, Stokes–Adams)”.' },
    { dx: 'Cardiac — outflow obstruction (AS, HCM)', urg: 1, for: 'Syncope on exertion, chest pain/breathlessness on effort, murmur.', vs: 'Slow-rising pulse, ejection systolic murmur.' },
    { dx: 'Vasovagal (reflex)', for: 'Teens/20s, emotional trigger (sight of blood), prolonged standing, prodrome of nausea/sweating, brief, injury uncommon.', vs: 'No neurological signs on waking.' },
    { dx: 'Orthostatic hypotension', for: 'On standing, elderly, dehydration/fasting (Ramadan), antihypertensives, autonomic neuropathy.', vs: 'Postural BP drop.' },
    { dx: 'Situational', for: 'Micturition (night, men), prolonged coughing.', vs: '' },
    { dx: 'Seizure (mimic)', for: 'Aura, tongue bite, prolonged jerking, head turning, cyanosis, post-ictal confusion, muscle pain.', vs: 'Slower recovery.' },
    { dx: 'Hypoglycaemia / stroke / vertigo (mimics)', for: 'Diabetic drugs / focal weakness / spinning without LOC.', vs: 'PDF metabolic syncope and CNS rows.' }
  ],
  unstable: '“If he has ongoing chest pain, bradycardia, hypotension or a new neurological deficit, I would call for help, ABCDE, monitor, 12-lead ECG, capillary glucose, IV access and treat the cause.”',
  short: ['Exertional? Warning? Chest pain/palpitations?', 'Witness: duration, jerking, colour, tongue bite', 'Recovery: immediate vs confused', 'Heart disease/murmur; drugs; FH sudden death', 'Driving'],
  worked: '**Mr Ibrahim, 72.** Collapsed while walking uphill to the mosque; brief chest tightness, no dizziness or palpitations. Son witnessed: grey, no jerking, no incontinence, awake within one minute and fully oriented. Grazed forehead. Six months of exertional chest tightness and breathlessness after 200 m. Told of a “heart murmur” 3 years ago, never followed up. Hypertension on amlodipine. No diabetes, epilepsy, focal symptoms. No FH of sudden death. Ex-smoker. Drives daily. Worried about losing independence.',
  present: 'Mr Ibrahim is a 72-year-old man with exertional syncope without prodrome, a witnessed brief loss of consciousness with pallor and rapid full recovery, on a background of exertional angina and breathlessness and a known untreated murmur. **Most likely cardiac syncope due to severe aortic stenosis**, with arrhythmia as the main alternative. Seizure is unlikely given the rapid recovery. I would arrange an ECG, echocardiogram, telemetry, and advise him not to drive.',
  viva: [['Which features predict cardiac syncope?', 'Exertional or supine onset, no prodrome, palpitations/chest pain before, structural heart disease, abnormal ECG, FH of sudden death.'], ['How do you test for orthostatic hypotension?', 'Lying BP after 5 minutes, then standing at 1 and 3 minutes; a fall of ≥ 20 mmHg systolic or ≥ 10 mmHg diastolic is significant.'], ['Driving advice?', 'Advise not to drive until assessed; specific rules depend on the cause and local regulations — check them rather than guessing.']],
  omit: ['No **witness** account.', 'Not asking what he was doing (exertion!).', 'Not asking about post-event confusion.', 'Forgetting **driving**.']
});
