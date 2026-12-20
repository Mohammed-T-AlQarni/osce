/* Cardiology — chest pain history. Source: PDF pp. 5–7 (structure, associated symptoms, DDx table). */
OSCE.station({
  id: 'cv-hx-chestpain', rot: 'cardio', kind: 'hx', title: 'Chest pain', sub: 'SOCRATES, cardiac red flags, risk factors', keys: 'ACS angina MI dissection pericarditis',
  src: ['PDF pp. 5–7 (Chest pain history, DDx table)'], time: 8,
  door: 'A 58-year-old man presents to the Emergency Department with chest pain. Take a focused history. You will be asked to present your findings and give a differential diagnosis.',
  intro: 'Chest pain stations test whether you can characterise the pain quickly, recognise **life-threatening causes** (acute coronary syndrome, aortic dissection, pulmonary embolism, tension pneumothorax, pericarditis with tamponade) and build a cardiovascular risk profile — while staying calm and kind. SOCRATES gives you the skeleton; the art is choosing the next question based on the last answer.',
  terms: [
    ['SOCRATES', 'Site, Onset, Character, Radiation, Associated symptoms, Timing, Exacerbating/relieving factors, Severity. A memory aid for any pain.'],
    ['ACS (acute coronary syndrome)', 'Unstable angina, NSTEMI or STEMI — myocardial ischaemia from an unstable coronary plaque.'],
    ['Angina (stable)', 'Predictable ischaemic pain on exertion, relieved within minutes by rest or GTN.'],
    ['GTN', 'Glyceryl trinitrate (nitroglycerin) spray or tablet under the tongue — a vasodilator used to relieve angina.'],
    ['Pleuritic pain', 'Sharp pain worse on deep breathing or coughing — suggests the pleura or pericardium is irritated.'],
    ['Orthopnoea / PND', 'Breathlessness lying flat / waking at night gasping. Classic for left heart failure.'],
    ['Premature CAD in family', 'Heart disease in a first-degree male relative < 55 years or female < 65 years.'],
    ['Pack-years', '(cigarettes per day ÷ 20) × years smoked. 20/day for 30 years = 30 pack-years.']
  ],
  sim: {
    start: 'a', end: 'You moved from an open question to the features that change urgency: **onset at rest, heavy/pressing character, radiation to arm/jaw, sweating, duration > 20 minutes** — together these make ACS the leading diagnosis and mean an ECG is needed now. Then you checked the dangerous alternatives (dissection: tearing pain to the back; PE: pleuritic pain + risk factors) before risk factors and background. That ordering is what examiners reward.',
    nodes: {
      a: { pt: '“Doctor, I’ve had this pain in my chest since about an hour ago. It’s really bothering me.”', ch: [
        { q: 'Can you show me exactly where the pain is, and does it spread anywhere?', ok: 2, fb: 'Site and radiation first anchors everything. Central pain spreading to the arm or jaw shifts you toward cardiac ischaemia.', go: 'b' },
        { q: 'Do you smoke?', ok: 0, fb: 'Risk factors matter, but jumping to them before characterising the pain loses the story and the urgency. Characterise the pain first.' },
        { q: 'Is it a sharp pain?', ok: 1, fb: 'A closed, leading question. Prefer “How would you describe the pain?” so the patient’s own words (heavy, tight, tearing, burning) guide you.', go: 'b' }] },
      b: { pt: '“It’s here, in the middle” (places a clenched fist over the sternum) “and it goes into my left arm and up to my jaw.”', ch: [
        { q: 'What were you doing when it started, and did it come on suddenly or gradually?', ok: 2, fb: 'Onset and circumstance: pain that starts **at rest** and lasts more than 20 minutes points to ACS rather than stable angina. Very sudden, maximal-at-onset pain would make you think of dissection.', go: 'c' },
        { q: 'Does it get worse when you breathe in?', ok: 1, fb: 'Useful to screen for pleuritic causes, but the clenched-fist central pain radiating to arm and jaw makes onset/duration more urgent to establish first.', go: 'c' },
        { q: 'Have you had any heartburn recently?', ok: 0, fb: 'Anchoring on GERD this early risks missing an MI. The Levine sign (clenched fist) and arm/jaw radiation should push you toward cardiac questions.' }] },
      c: { pt: '“I was just sitting watching TV. It came on over a few minutes and hasn’t gone away. It’s like a heavy weight on my chest.”', ch: [
        { q: 'Have you had sweating, nausea or shortness of breath with it?', ok: 2, fb: 'Autonomic features (sweating, nausea, vomiting) and breathlessness with heavy rest pain lasting an hour make **ACS the leading diagnosis**. You would now say to the examiner that this patient needs an ECG within 10 minutes.', go: 'd' },
        { q: 'On a scale of 1 to 10, how bad is it?', ok: 1, fb: 'Severity is part of SOCRATES and fine to ask, but the associated features change management more.', go: 'd' },
        { q: 'Has this happened before when you walk up stairs?', ok: 1, fb: 'Good for previous angina — keep it for after the associated symptoms.', go: 'd' }] },
      d: { pt: '“Yes, I was sweating a lot and I feel sick. Does this mean it’s my heart?”', ch: [
        { q: 'That’s an important question. It could be your heart, so we will do a heart tracing straight away. Can I also ask: does the pain go through to your back, or feel like tearing?', ok: 2, fb: 'You acknowledged the concern honestly, flagged the urgent ECG, and screened for **aortic dissection** — vital before anyone gives antiplatelets or anticoagulation.', go: 'e' },
        { q: 'No, don’t worry, it’s probably nothing serious.', ok: 0, fb: 'False reassurance. Acknowledge the concern honestly and explain the next step (ECG).' },
        { q: 'Let’s finish the questions first and then talk about it.', ok: 1, fb: 'Deferring is acceptable, but a brief honest acknowledgement builds rapport and you can still continue.', go: 'e' }] },
      e: { pt: '“No, it doesn’t go to my back. It’s more like pressure.”', ch: [
        { q: 'Do you have diabetes, high blood pressure or high cholesterol, and do you smoke?', ok: 2, fb: 'Now risk factors: they raise the pre-test probability of coronary disease and complete the picture for your presentation.', go: null },
        { q: 'Any recent long flights or leg swelling?', ok: 1, fb: 'Reasonable PE screen, but this pain is not pleuritic and the story is strongly ischaemic — risk factors first, PE screen briefly after.', go: null },
        { q: 'Tell me about your work.', ok: 1, fb: 'Social history matters (driving, occupation) but comes later.', go: null }] }
    }
  },
  steps: [
    { id: 'open', t: 'Open the consultation', cue: 'You enter the cubicle. The patient is sitting up, uncomfortable. Begin.', k: 'Hand hygiene, introduce, ID (name, age), consent, open question, then let them talk.',
      note: 'If the patient is in severe pain or looks unwell, say so out loud and offer analgesia/help before a long history (see the red box below).',
      q: [
        { en: 'Hello, I’m [name], a fourth-year medical student. Could you tell me your full name and age?', ar: 'السلام عليكم، أنا [الاسم] طالب طب سنة رابعة. ممكن اسمك الكامل وعمرك؟', why: 'Identity and age immediately shape your differential (a 24-year-old vs a 58-year-old).', p: 1 },
        { en: 'I’d like to ask you some questions about what brought you in today. Is that okay?', ar: 'ودّي أسألك كم سؤال عن اللي جابك اليوم، يناسبك؟', why: 'Consent and rapport.', p: 1 },
        { en: 'What brought you in today?', ar: 'وش اللي جابك اليوم؟ وش تشتكي منه؟', why: 'Open question first: let the patient tell the story for 30–60 seconds without interrupting.', p: 1 }
      ] },
    { id: 'site', t: 'Site and radiation', cue: 'The patient says: “I have chest pain.” What do you ask first?', k: 'Point to it; central vs one-sided; radiation to arm/jaw/back/shoulder tip.',
      q: [
        { en: 'Can you point to where you feel the pain?', ar: 'وين بالضبط تحس بالألم؟ تقدر تأشر لي عليه؟', why: 'Central, diffuse pain (often shown with a clenched fist) suggests ischaemia; a fingertip-sized spot suggests chest-wall pain.', p: 1 },
        { en: 'Does the pain move or spread anywhere else?', ar: 'الألم يروح لمكان ثاني؟ مثل الذراع أو الفك أو الكتف أو الظهر؟', why: 'Arm/jaw/neck → ischaemia; between the shoulder blades/back → aortic dissection; shoulder tip → diaphragmatic irritation.', p: 1 }
      ],
      br: [
        { pt: '“It goes through to my back, between my shoulder blades.”', nx: 'Ask immediately about tearing character and sudden maximal onset; plan to compare arm blood pressures. Dissection must be excluded before antithrombotics.' },
        { pt: '“Just here” (points with one finger to the left of the sternum).', nx: 'Ask about trauma, movement-related pain and tenderness (musculoskeletal) — but still complete the cardiac screen.' }
      ] },
    { id: 'onset', t: 'Onset, timing and duration', cue: 'You know the pain is central and spreads to the left arm. What next?', k: 'When it started; sudden vs gradual; what they were doing; continuous vs episodic; how long each episode lasts; previous episodes.',
      q: [
        { en: 'When did it start, and what were you doing at the time?', ar: 'متى بدأ الألم؟ ووش كنت تسوي وقتها؟', why: 'At rest → ACS; on exertion and settles with rest → stable angina; after vomiting → oesophageal rupture; after long travel/surgery → PE.', p: 1 },
        { en: 'Did it come on suddenly or gradually?', ar: 'جاك فجأة ولا شوي شوي؟', why: 'Maximal at onset (“like being struck”) → dissection, PE or pneumothorax.', p: 1 },
        { en: 'Is it there all the time or does it come and go? How long does each episode last?', ar: 'الألم مستمر ولا يجي ويروح؟ كم يطول كل مرة؟', why: 'Your PDF’s rule of thumb: angina 5–10 minutes; MI around 30 minutes or more. Pain lasting seconds is rarely cardiac.', p: 1 },
        { en: 'Have you had pain like this before?', ar: 'جاك ألم زي كذا قبل؟', why: 'Previous episodes on exertion that are now happening at rest = unstable (crescendo) angina.' }
      ],
      br: [
        { pt: '“For the last two weeks it comes when I climb stairs, but today it started while I was sitting.”', nx: 'This is a change in pattern — new rest pain suggests ACS (unstable angina/NSTEMI). Say so in your presentation.' }
      ] },
    { id: 'character', t: 'Character', cue: 'Ask the patient to describe the pain in their own words.', k: 'Heavy/pressing/tight vs sharp/stabbing vs tearing vs burning.',
      q: [
        { en: 'How would you describe the pain — is it heavy, tight, sharp, burning, or something else?', ar: 'كيف تحس فيه؟ ثقل وضغط، ولا مثل الطعنة، ولا حرقة، ولا شي ثاني؟', why: 'Heavy/pressing/tight → ischaemia. Sharp/stabbing → pleura or pericardium. Tearing → dissection. Burning → reflux (but ischaemia can feel like “indigestion”).', p: 1 }
      ],
      br: [
        { pt: '“Like someone is tearing something inside me.”', nx: 'High suspicion of aortic dissection: ask about hypertension, Marfan features, and neurological or limb symptoms.' },
        { pt: '“Like a burning, after I eat.”', nx: 'Ask about acid taste, relation to lying down, response to antacids — but do not drop the cardiac screen, especially in an older patient with risk factors.' }
      ] },
    { id: 'exac', t: 'Aggravating and relieving factors', cue: 'The pain is heavy. What makes it better or worse?', k: 'Exertion/rest, GTN, breathing, posture (leaning forward), food/antacids, movement/pressing.',
      q: [
        { en: 'Does anything make it worse — walking, climbing stairs, deep breaths, lying flat, eating?', ar: 'وش يزيد الألم؟ المشي، طلوع الدرج، النفس العميق، الانسداح، الأكل؟', why: 'Exertional → angina. Deep breath/cough → pleuritic. Lying flat and better sitting forward → pericarditis. Food/lying → reflux.', p: 1 },
        { en: 'Does anything make it better — rest, sitting forward, a spray under the tongue, antacids?', ar: 'وش يخففه؟ الراحة، القعدة والميلان لقدام، البخاخ اللي تحت اللسان، أدوية الحموضة؟', why: 'Your PDF: angina has rapid relief with nitrates; MI does not. Caution — oesophageal spasm can also respond to GTN, so GTN relief is not diagnostic.' },
        { en: 'Does pressing on your chest or moving your arms reproduce it?', ar: 'إذا ضغطت على صدرك أو حركت يدينك، يجيك نفس الألم؟', why: 'Reproducible on palpation/movement suggests musculoskeletal pain — still never exclude ACS on this alone.' }
      ] },
    { id: 'sev', t: 'Severity, progression and now', cue: 'Ask how bad it is and how it is changing.', k: 'Score 0–10; worse/same/better; pain now?; woke from sleep?',
      q: [
        { en: 'On a scale of 0 to 10, with 10 the worst pain you can imagine, how bad is it?', ar: 'من صفر لعشرة، وعشرة أقوى ألم ممكن تتخيله، كم تعطي الألم؟', why: 'Baseline to judge response to treatment.', p: 1 },
        { en: 'Is it getting worse, staying the same, or easing? Do you have the pain right now?', ar: 'الألم يزيد ولا ثابت ولا يخف؟ هو معك الحين؟', why: 'Ongoing pain = act now (ECG, call for help, analgesia).', p: 1 },
        { en: 'Does it wake you up at night?', ar: 'يصحيك من النوم؟', why: 'Nocturnal or rest pain suggests unstable disease (or reflux when lying flat).' }
      ] },
    { id: 'assoc', t: 'Associated cardiovascular symptoms', cue: 'The pain is 8/10 and ongoing. Which associated symptoms do you check?', k: 'Sweating, nausea/vomiting, SOB, orthopnoea, PND, palpitations, syncope/presyncope, ankle swelling, claudication.',
      q: [
        { en: 'Have you been sweating, or felt sick or vomited with the pain?', ar: 'صار معك عرق أو غثيان أو استفراغ مع الألم؟', why: 'Autonomic features favour MI over stable angina (your PDF DDx table).', p: 1 },
        { en: 'Are you short of breath?', ar: 'تحس بضيق تنفس؟', why: 'Breathlessness with chest pain: ACS with heart failure, PE, pneumothorax, pneumonia.', p: 1 },
        { en: 'Can you lie flat comfortably? Do you wake up at night gasping for air?', ar: 'تقدر تنسدح على ظهرك وتتنفس طبيعي؟ تصحى من النوم مخنوق؟', why: 'Orthopnoea and PND → left ventricular failure.' },
        { en: 'Have you noticed your heart racing or beating irregularly? Have you fainted or felt you might faint?', ar: 'تحس إن قلبك يدق بسرعة أو مو منتظم؟ أغمى عليك أو حسيت إنك بتطيح؟', why: 'Arrhythmia complicating ischaemia; syncope with chest pain is a red flag (dissection, PE, aortic stenosis, arrhythmia).' },
        { en: 'Any swelling of your ankles, or pain in your legs when walking?', ar: 'فيه انتفاخ في رجولك؟ أو ألم في ساقك وأنت تمشي؟', why: 'Ankle oedema → heart failure; claudication → generalised atherosclerosis (raises coronary risk). One-sided calf swelling → DVT/PE.' }
      ] },
    { id: 'other', t: 'Screen the other systems and the dangerous mimics', cue: 'Cardiac screen done. Which non-cardiac causes must you screen before moving on?', k: 'Respiratory (cough, fever, haemoptysis, pleuritic), PE risk (immobility, surgery, travel, leg swelling, OCP), GI (heartburn, dysphagia, vomiting), recent viral illness, trauma, anxiety, constitutional.',
      q: [
        { en: 'Any cough, fever, phlegm or coughing up blood?', ar: 'عندك كحة أو حرارة أو بلغم أو تكح دم؟', why: 'Pneumonia/pleurisy; haemoptysis + pleuritic pain → PE.', p: 1 },
        { en: 'Have you recently been on a long journey, had surgery, been bed-bound, or noticed one leg swollen?', ar: 'سافرت سفرة طويلة مؤخراً أو سويت عملية أو كنت طريح الفراش؟ أو لاحظت رجل وحدة منتفخة؟', why: 'Virchow risk factors for DVT/PE.', p: 1 },
        { en: 'Any heartburn, acid taste, difficulty swallowing, or vomiting before the pain began?', ar: 'عندك حموضة أو طعم حامض بالفم أو صعوبة بالبلع؟ استفرغت قبل لا يبدأ الألم؟', why: 'Reflux/oesophagitis; forceful vomiting then severe pain → oesophageal rupture (Boerhaave).' },
        { en: 'Have you had a cold or flu-like illness in the last few weeks?', ar: 'جاك زكام أو أعراض إنفلونزا في الأسابيع اللي فاتت؟', why: 'Viral prodrome → pericarditis/myocarditis (your PDF lists URTI 3 weeks back).' },
        { en: 'Any recent injury to the chest? Do you get episodes of panic or feeling very anxious?', ar: 'صار لك إصابة في الصدر؟ يجيك قلق شديد أو نوبات هلع؟', why: 'Trauma → musculoskeletal/pneumothorax. Panic is a diagnosis of exclusion — ask kindly, last.' }
      ] },
    { id: 'ice', t: 'Ideas, concerns, expectations and impact', cue: 'Explore the patient’s perspective.', k: 'What do they think it is; what worries them; what they hope for; effect on daily life.',
      q: [
        { en: 'What do you think might be causing it?', ar: 'وش تتوقع سبب الألم؟', why: 'Ideas — patients often fear a heart attack; addressing this builds trust.', p: 1 },
        { en: 'Is there anything in particular that worries you?', ar: 'فيه شي معين مخوفك؟', why: 'Concerns — e.g., a father who died of a heart attack.', p: 1 },
        { en: 'What were you hoping we could do for you today?', ar: 'وش كنت تتمنى نسوي لك اليوم؟', why: 'Expectations.' },
        { en: 'How has this affected your daily activities or work?', ar: 'كيف أثر عليك هالشي في حياتك اليومية أو شغلك؟', why: 'Impact — exercise tolerance also grades angina severity.' }
      ] },
    { id: 'pmh', t: 'Past medical & surgical history — cardiovascular risk', cue: 'Move to the background. Which conditions matter most for chest pain?', k: 'Previous angina/MI/stents/CABG; DM, HTN, high cholesterol, CKD; stroke/PAD; previous DVT/PE; Marfan/connective tissue; hospital admissions; operations.',
      q: [
        { en: 'Have you ever had heart problems — angina, a heart attack, stents or bypass surgery?', ar: 'عندك مشاكل بالقلب من قبل؟ ذبحة، جلطة، دعامات، أو عملية قلب مفتوح؟', why: 'Known coronary disease makes recurrence likely; “similar to my last heart attack” is a powerful clue.', p: 1 },
        { en: 'Do you have diabetes, high blood pressure, high cholesterol or kidney disease?', ar: 'عندك سكر أو ضغط أو كوليسترول أو مشاكل بالكلى؟', why: 'Major coronary risk factors. Diabetics can have atypical or silent ischaemia. Hypertension also drives dissection.', p: 1 },
        { en: 'Have you ever had a stroke, or blood clots in your legs or lungs?', ar: 'جاتك جلطة دماغية قبل؟ أو جلطة في الرجل أو الرئة؟', why: 'Vascular disease elsewhere; previous VTE raises PE risk.' },
        { en: 'Have you had any operations or been admitted to hospital before?', ar: 'سويت أي عمليات أو تنوّمت بالمستشفى قبل؟', why: 'Recent surgery → PE; previous cardiac surgery → scars, valves.' }
      ] },
    { id: 'drugs', t: 'Medications and allergies', cue: 'Ask about medicines — which ones are especially relevant?', k: 'Regular meds + doses; aspirin, GTN, statin, antihypertensives, anticoagulants; OCP/HRT; recreational (cocaine); allergies.',
      q: [
        { en: 'What medicines do you take regularly, including any from the pharmacy?', ar: 'وش الأدوية اللي تاخذها بشكل منتظم؟ حتى اللي من الصيدلية بدون وصفة؟', why: 'Identifies known disease and treatment adherence.', p: 1 },
        { en: 'Do you take aspirin, a blood thinner, a cholesterol tablet, or a spray under the tongue for chest pain?', ar: 'تاخذ أسبرين أو مميع دم أو حبوب كوليسترول أو بخاخ تحت اللسان للصدر؟', why: 'Anticoagulants and antiplatelets change acute management; GTN use tells you about known angina.' },
        { en: '(Women) Do you take the contraceptive pill or hormone therapy?', ar: 'تاخذين حبوب منع الحمل أو علاج هرموني؟', why: 'Oestrogen raises VTE risk.' },
        { en: 'Have you ever used any recreational drugs, such as cocaine or amphetamines?', ar: 'استخدمت أي مواد أو منشطات غير طبية؟', why: 'Cocaine causes coronary vasospasm and MI in young people. Ask non-judgementally.' },
        { en: 'Are you allergic to any medicines or foods?', ar: 'عندك حساسية من أي دواء أو أكل؟', why: 'Before aspirin, contrast, or antibiotics.', p: 1 }
      ] },
    { id: 'fh', t: 'Family history', cue: 'Which family history questions change your risk estimate?', k: 'Premature coronary disease (male < 55, female < 65), sudden cardiac death, hyperlipidaemia, Marfan/aortic disease, VTE/thrombophilia.',
      q: [
        { en: 'Has anyone in your family had heart attacks or angina? How old were they?', ar: 'أحد من أهلك جاته جلطة قلب أو ذبحة؟ كم كان عمره وقتها؟', why: 'Premature CAD in a first-degree relative is a strong risk factor — the age is the important part.', p: 1 },
        { en: 'Has anyone died suddenly at a young age, or had problems with the main artery, very high cholesterol, or blood clots?', ar: 'أحد من العائلة توفى فجأة وهو صغير؟ أو عنده مشاكل بالشريان الأبهر أو كوليسترول عالي جداً أو جلطات؟', why: 'Familial hypercholesterolaemia, Marfan syndrome, thrombophilia (your PDF lists Marfan in FH).' }
      ] },
    { id: 'sh', t: 'Social history', cue: 'Finish the background with lifestyle.', k: 'Smoking (pack-years), alcohol, occupation (driving, heavy work), activity/diet, home support, travel.',
      q: [
        { en: 'Do you smoke, or have you ever smoked? How many a day, and for how many years?', ar: 'تدخن أو كنت تدخن؟ كم سيجارة باليوم؟ وكم سنة؟', why: 'Calculate pack-years — a major modifiable risk factor. Ask about shisha too.', p: 1 },
        { en: 'What do you do for work? Do you drive?', ar: 'وش تشتغل؟ تسوق سيارة؟', why: 'Occupational impact and driving advice after ACS.' },
        { en: 'How active are you, and what is your diet usually like? Who lives with you at home?', ar: 'كيف نشاطك البدني؟ وأكلك عادة وش نوعه؟ مين ساكن معك؟', why: 'Lifestyle risk, rehab planning, support.' },
        { en: 'Do you drink alcohol? Any recent travel?', ar: 'تشرب كحول؟ سافرت مؤخراً؟', why: 'Ask sensitively and routinely; travel overlaps with the PE screen.' }
      ] },
    { id: 'pmh223', n223: 1, t: 'More past and drug history', k: 'Reema’s past history: previous similar problem, chronic conditions, hospitalisation, operations, blood transfusion, immunisation; drug history incl. over-the-counter, herbal and non-prescribed drugs.', q: [{ en: 'Have you ever had a blood transfusion?', ar: 'قد نقلوا لك دم قبل؟', why: 'Transfusion → blood-borne infection (hepatitis B/C, HIV) and iron overload; Reema lists it in every past history.', n223: 1 }, { en: 'Are your vaccinations up to date — flu, COVID and the others?', ar: 'تطعيماتك كاملة؟ مثل الإنفلونزا وكورونا وغيرها؟', why: 'Immunisation is part of Reema’s past history in every station; gaps change prevention advice.', n223: 1 }] },
    { id: 'mens223', n223: 1, t: 'Menstrual and obstetric history (women)', k: 'LMP, regular or not, heavy bleeding; complications during or after pregnancy (hypertension, pre-eclampsia, miscarriages).', q: [{ en: '(Women) When was your last period? Are your periods regular, or heavy?', ar: 'متى آخر دورة جتك؟ دورتك منتظمة؟ ولا ينزل معك دم كثير؟', why: 'Heavy periods → iron-deficiency anaemia; possible pregnancy changes investigations (PE, peripartum cardiomyopathy).', n223: 1 }, { en: '(Women) Have you had any problems in pregnancy — high blood pressure, pre-eclampsia or miscarriages?', ar: 'صار عندك مشاكل في الحمل قبل، مثل ارتفاع الضغط أو تسمّم الحمل أو إجهاض؟', why: 'Pre-eclampsia and gestational hypertension raise later cardiovascular risk; recurrent miscarriage → antiphospholipid syndrome.', n223: 1 }] },
    { id: 'sh223', n223: 1, t: 'More social history', k: 'Reema’s social history: diet and exercise, stress, social support, occupation/education level, financial status, recent travel (sexual history where relevant).', q: [{ en: 'Are you under any stress at the moment, at home or at work?', ar: 'عندك ضغوط هالفترة، في البيت أو في الشغل؟', why: 'Stress can trigger or worsen symptoms and affects coping.', n223: 1 }, { en: 'How are things financially — any worry about the cost of treatment or time off work?', ar: 'وضعك المادي كيف؟ فيه شي مقلقك من تكاليف العلاج أو الغياب عن الشغل؟', why: 'Financial strain affects access to treatment and adherence.', n223: 1 }, { en: 'What is your level of education?', ar: 'وش مستواك الدراسي؟', why: 'Helps you pitch explanations to the patient’s health literacy.', n223: 1 }] },
    { id: 'close', t: 'Summarise, close and present', cue: 'Time is nearly up. How do you close?', k: 'Summarise back to the patient; check nothing missed; thank; state next steps; present to examiner.',
      q: [
        { en: 'Let me summarise what you told me… Did I miss anything important?', ar: 'خلني ألخص اللي قلته لي… فاتني شي مهم؟', why: 'Checks accuracy and shows structure.', p: 1 },
        { en: 'Thank you. The doctor will examine you and we’ll do a heart tracing and blood tests to find the cause.', ar: 'شكراً لك. الدكتور بيفحصك وبنسوي لك تخطيط قلب وتحاليل دم عشان نعرف السبب.', why: 'Closes the loop on expectations honestly.' }
      ] }
  ],
  ddx: [
    { dx: 'Acute coronary syndrome (MI / unstable angina)', urg: 1, for: 'Central heavy/pressing pain, radiation to left arm/jaw, at rest, > 20–30 min, sweating, nausea, breathlessness; risk factors.', vs: 'Not relieved by GTN (MI). Stable angina: exertional, 5–10 min, rapid relief with rest/GTN, no sweating.' },
    { dx: 'Aortic dissection', urg: 1, for: 'Sudden, maximal-at-onset, tearing pain radiating to the back; hypertension; Marfan.', vs: 'Pulse/BP difference between arms, neurological deficit, syncope. Must be excluded before anticoagulation.' },
    { dx: 'Pulmonary embolism', urg: 1, for: 'Sudden pleuritic pain, breathlessness, haemoptysis; immobility, surgery, travel, previous DVT, OCP, cancer.', vs: 'Tachycardia/hypoxia; unilateral leg swelling. Pain is sharp, not heavy.' },
    { dx: 'Pericarditis', for: 'Sharp central pain, worse lying flat and on inspiration, better sitting forward; recent viral illness; young.', vs: 'Unaffected by nitrates; present at rest; not exertional (PDF). Listen for a friction rub.' },
    { dx: 'Pneumothorax', urg: 1, for: 'Sudden unilateral pleuritic pain and breathlessness; tall thin young man, smoker, chronic lung disease, trauma.', vs: 'Reduced breath sounds, hyper-resonance on one side.' },
    { dx: 'Gastro-oesophageal reflux / oesophageal spasm', for: 'Burning retrosternal pain, related to meals/lying, acid taste, relieved by antacids.', vs: 'Unaffected by respiration (PDF). Spasm can respond to GTN — a classic trap.' },
    { dx: 'Musculoskeletal (costochondritis)', for: 'Localised, sharp, reproducible on palpation or movement, after strain/trauma.', vs: 'A diagnosis of exclusion in anyone with risk factors.' }
  ],
  unstable: '“This patient has ongoing central chest pain with sweating. I would stop the history, call for senior help, assess **ABCDE**, attach a monitor, obtain a **12-lead ECG within 10 minutes**, give oxygen only if saturations are low, secure IV access and send troponin. If the ECG shows ST elevation, this is a STEMI pathway emergency. Antiplatelet therapy is given according to the hospital ACS protocol once dissection has been considered.”',
  short: ['Site + radiation, onset (rest vs exertion), character, duration', 'Sweating/nausea, breathlessness, syncope', 'Tearing/back pain (dissection) and pleuritic/PE risk screen', 'Previous heart disease + DM/HTN/lipids/smoking', 'Drugs (anticoagulants) and allergies', 'Concerns, then summarise'],
  worked: '**Mr Khalid, 58, accountant.** Central, heavy chest pain started 1 hour ago while watching TV, built over a few minutes, constant since. Radiates to the left arm and jaw. 8/10, not changing with breathing or posture. Sweating and nausea; mildly short of breath. No palpitations, syncope, cough, fever, leg swelling or recent travel. Two weeks of similar but brief pain climbing stairs, settling with rest. Not tearing; no back pain.\n**Background:** type 2 diabetes 10 years, hypertension, high cholesterol (stopped statin). No previous MI. **Drugs:** metformin, amlodipine; no anticoagulants; no allergies. **FH:** father died of MI aged 52. **SH:** smokes 20/day for 30 years (30 pack-years), sedentary, married, drives. **ICE:** worried it is a heart attack like his father’s; wants to know if he will be OK.',
  present: 'Mr Khalid is a 58-year-old man presenting with **one hour of central, heavy chest pain at rest**, radiating to the left arm and jaw, with sweating and nausea, on a background of two weeks of exertional chest pain. He has diabetes, hypertension, untreated hypercholesterolaemia, a 30 pack-year smoking history and a father who died of an MI at 52. There are no features of dissection, PE or pleuritic pain. **My leading diagnosis is acute coronary syndrome**; differentials are aortic dissection and PE, which I would actively exclude. I would arrange an immediate 12-lead ECG and troponin and manage according to the ACS protocol.',
  viva: [
    ['What is your immediate management?', 'ABCDE, monitoring, 12-lead ECG within 10 minutes, IV access, troponin (serial), aspirin per protocol if no contraindication and dissection not suspected, analgesia, oxygen only if hypoxic, GTN if BP allows. STEMI → urgent reperfusion (primary PCI).'],
    ['How do you distinguish stable angina from ACS on history?', 'Stable angina is predictable, exertional, lasts minutes and is relieved by rest/GTN. ACS includes new-onset, crescendo, or rest pain lasting > 20 minutes, often with autonomic features.'],
    ['Which features suggest aortic dissection?', 'Sudden maximal tearing pain radiating to the back, hypertension, Marfan, pulse or BP differential between arms, new aortic regurgitation murmur, neurological deficit.'],
    ['Why ask about cocaine in a young patient?', 'Cocaine causes coronary vasospasm and thrombosis; it changes management (benzodiazepines; avoid beta-blockers in the acute phase).'],
    ['Name the coronary risk factors.', 'Non-modifiable: age, male sex, family history of premature CAD, South Asian ethnicity. Modifiable: smoking, diabetes, hypertension, dyslipidaemia, obesity, inactivity, CKD.']
  ],
  omit: ['Not asking whether the pain is present **now** (and not offering help).', 'Forgetting radiation to the **back** (dissection).', 'Calculating pack-years without the number of years.', 'Family history without the **age** of the affected relative.', 'Skipping the PE risk screen (travel, surgery, leg swelling, OCP).', 'No ICE — many patients fear dying like a parent.'],
  notes: [
    { t: 'GTN response is not diagnostic', d: 'Your PDF lists “rapid relief with nitrates” for angina. That is a useful clue, but current guidance warns that oesophageal spasm can also respond to nitrates and some ACS pain improves with them, so never use GTN response alone to rule ACS in or out.' },
    { t: 'Pain duration cut-off', d: 'The PDF uses 5–10 minutes for angina and about 30 minutes for MI. Guidelines commonly treat rest pain lasting more than 20 minutes as suspected ACS — the practical message is the same: prolonged rest pain needs an ECG now.' }
  ]
});
