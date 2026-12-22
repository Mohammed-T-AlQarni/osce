# HANDOFF — IAU 4th-year OSCE site

> **21 Dec 2026: the “Past papers” update (§10) is finished and published, like the Reema 223 update (§1–§9).** No prompt is open. Open question for the user: replace the watermarked batch pictures (§10.6 point 1)? For “run next prompt”, use the §10 progress table (Q-prompts). The workflow below is the same.

**For any Claude picking this up:** the user will say **“run next prompt”**. Do this:

1. `git pull --rebase` in this repo (clone `Mohammed-T-AlQarni/osce` if needed).
2. Open the progress table of the current update (**§10.4** for the past-papers update; §7 was the Reema 223 update, now all DONE). If any row is `PARTIAL`, finish that first, unless its note says to do it later; otherwise take the **first row whose status is `TODO`**.
3. Change it to `IN PROGRESS (<date>, <your session>)`, commit and push **before** working, so two sessions never take the same prompt.
4. Do the prompt exactly as written in **§6**, following the rules in §3–§5.
5. Test (§4), build, then commit and push. Mark the row `DONE`, with one line of notes on what changed, anything skipped, and the commit hash.
6. Tell the user in 2–3 lines what you did and what the next prompt is. Do only **one** prompt per “run next prompt”, unless the user asks for more.

If you hit the usage limit mid-prompt: commit whatever builds and passes tests, set the row to `PARTIAL — <what is left>`, and push. The next session finishes that row first.

The user’s standing rules:
- Never expose or change the user’s accounts.
- Stop when the usage limit is reached; don’t continue on paid extra usage.
- The site has no AI and no backend. Progress stays on each device.

---

## 1. What this project is

A static, iPad-first OSCE study site for IAU 4th-year medical students (MED224/225).
- Live at <https://mohammed-t-alqarni.github.io/osce/>, served by GitHub Pages from `main` at the root.
- The built `index.html` is one self-contained file. It is generated, so never edit it by hand.

**Features:**
- Rotations → stations, each a history (`hx`) or examination/skill (`ex`) station.
- Each station has three modes:
  - **Learn**: Walkthrough and Rapid checklist.
  - **Rehearse**: cue cards.
  - **Mock OSCE**: Study with Partner, or Solo.
- Mock cases are fictional patients with:
  - a door instruction;
  - patient lines (`pt`) or examiner findings (`find`);
  - a scoring checklist;
  - a model presentation;
  - a viva;
  - 2 **mandatory examiner questions** (`ix` investigations and `mx` management), each with a referenced answer.
- **English / العربية toggle** in Study with Partner, covering the whole tab in right-to-left layout:
  - Saudi dialect for the patient's lines;
  - medical Arabic for the examiner's material;
  - all 98 existing cases are translated.
- Walkthrough extras, labelled **“Added · with reference”** / **“Added · verified video”**:
  - inspection-by-area blocks;
  - technique videos with “▶ Play here” (youtube-nocookie iframe) and “Open video ↗”;
  - say-lines under each video.
- Profiles, backup/restore, and an update prompt when a new build is published.

**Original sources:**
- *4th year OSCE summary – MED 220* (the large PDF; `src` fields say “PDF pp. …”).
- Nicholas’s Drive folder.

**New source, the reason for this update:** Reema Marzouq Altaleb’s checklists, in two files:
- `OSCE_BLOCK_12_Checklists_By_Reema.pdf` (94 pp.)
- `OSCE_BLOCK_34_Checklists_By_Reema.pdf` (82 pp.)

The user calls these **“223”**. They are not in this repo because the repo is public and they are someone else’s notes. **Never commit them.** If you need them and they are not in `/mnt/user-data/uploads/`, **ask the user to attach both files**. Extract them with `pdftotext -layout`.

## 2. The update (decided with the user, 20 Dec 2026)

The 223 files cover **68 checklist topics**: **49 already on the site (72%)**, **3 partly covered (4%)**, **16 new (24%)**. The page map is in §8.

Do the following:
- **Add every new topic** as a full station, mark the 3 partial ones as upgraded, and merge the small additions into existing checklists.
- **Everything that comes from 223 is marked in cyan:**
  - a cyan chip “NEW · Reema 223”;
  - a cyan left border on new steps and checklist items;
  - a short cyan legend saying “Cyan = new from Reema’s 223 checklists”.
- **Keep the 17 stations that are not in 223** (ophthalmology, MMSE, chest tube, NGT, GU imaging, speech, venous exam, diarrhoea, constipation, dysphagia, polyuria, fatigue, neck lump, diabetic foot, pulse, JVP, breath sounds). They came from the older 220 summary; leave them as they are.
- **Same quality as before.** Each new station needs:
  - the full Learn content;
  - mock cases (≈2 per history station, 1–2 per exam/skill station);
  - mandatory `ix`/`mx` questions with real public guideline references;
  - Arabic for every new mock;
  - for exam/skill stations: inspection-by-area blocks and **verified** videos with say-lines;
  - photos where useful (burns, skin lesions, ENT images).

  Photos must be openly licensed: Wikimedia Commons, with author, licence and link shown under the image. Never use copyrighted textbook or atlas images. Videos must pass the YouTube oEmbed check (§5).

## 3. Repo layout and how the build works

```
index.html            ← BUILT site (served). Do not edit by hand.
src/index.template.html, src/app.css, src/app.js   ← engine (vanilla JS, no framework)
src/data/*.js         ← all content; loaded in ALPHABETICAL order, each wrapped in { } (own scope)
src/data/00-registry.js  ← window.OSCE registry + helpers (station, mock, qs, insp, vids, ar, arc, finalize…)
src/data/zz-finalize.js  ← must stay LAST (merges qs/insp/vids into stations & mocks)
tools/build.py        ← python3 tools/build.py  → writes ./index.html
tools/validate.js     ← schema/consistency check (node tools/validate.js)
tools/archeck.js      ← Arabic completeness per mock (node tools/archeck.js)
tools/ardump.js       ← dump a rotation’s translatable text: node tools/ardump.js m-rn-
tools/e2e.py, smoke.py, artest.py, arsweep.py, vidtest.py, darkshot.py, walk.py ← Playwright tests (screenshots → .shots/)
HANDOFF.md            ← this file
```

**Load order:** content files must sort **before** `zz-finalize.js`. Use the prefixes in §6; each prompt names its files.

**IDs are permanent.** Saved progress refers to station, step, mock and checklist ids. Never rename or delete an id; add new ones instead. When you change an existing item, keep its id.

**Engine helpers (in `00-registry.js`):**
- `OSCE.rot({id,name,blurb,focus?})`
- `OSCE.station({...})`, `OSCE.mock({...})`, `OSCE.source([...])`
- `OSCE.prep(sys,pos,expose,extra)` — the WIPPPPER opening step for exams.
- `OSCE.exOpen()/exClose()` and `OSCE.hxOpen()/hxClose(extra)` — the standard checklist items.
- `OSCE.qs(mockId,{ix:{q,a,ref}, mx:{q,a,ref}})` — mandatory questions. `{from:n}` promotes viva item n.
- `OSCE.insp(stationId, stepId, {areas:[{a, look:[…], say}], sum, ref})` — inspection by area.
- `OSCE.vids(stationId, stepId, [{y, t?, l, ch, pt, ex, norm, meas?, ref}])`:
  - `y` = YouTube id; `t` = start second; `l` = label; `ch` = channel;
  - `pt` = what to say to the patient; `ex` = what to tell the examiner; `norm` = how to report a normal finding; `meas` = how to report a measurement.
- `OSCE.ar(mockId,{title,door,dx,act,pt:{open,vol,topics,neg,ice},find,ck:{id:[t,why]},model,teach,qs:{ix:[q,a],mx:[q,a]},viva})` — the Arabic overlay:
  - arrays line up with the English by index;
  - `ck` text is optional when the English text is in `OSCE.arc` (shared strings, `g0-ar-common.js`).

**Copy these files as format examples:**
- **History station:** `src/data/40-renal.js` (`rn-hx-incont`):
  - fields `id rot kind:'hx' title sub keys src time door intro terms sim steps ddx short worked present viva omit`;
  - each step is `{id,t,k,cue?,q:[{en,ar,why,p:1?}]}`;
  - the first step id is `open`; it must contain `ice` and `close` steps.
- **Exam station:** `40-renal.js` (`rn-ex-renal`):
  - fields `equip position steps present:{normal,...}`;
  - each step is `{id,ph,t,k,do,say,look,normal,abn,err,stop,vid}`;
  - the first step is `OSCE.prep(...)`; the last step id is `end`.
- **Mocks:** `src/data/49-renal-mocks.js`:
  - the `H(id,t,step,why,safety)` checklist helper;
  - history mocks use `pt`; exam mocks use `find: [[label, finding]]`;
  - `level` is 1 or 2.
- **Mandatory questions:** `src/data/e1-qs-resp-renal.js`.
- **Walkthrough extras:** `src/data/f1-walk-resp-renal-gi.js`.
- **Arabic:** `src/data/h3-ar-rn-a.js`.

**References style:**
- Name real public guidelines or texts, e.g. NICE CKS / NG ids that you are sure of, ESC 2023/2024, KDIGO, BTS, ATLS, ACS, Talley & O’Connor, Macleod, Geeky Medics guides, WHO, Saudi MOH where real.
- If unsure an id exists, cite the guideline by name, not number.
- Never invent a DOI or document number.

## 4. Testing and deploying (every prompt)

```
python3 tools/build.py
node tools/validate.js          # last line must say: mandatory Qs: missing 0 | unknown ids none
node tools/archeck.js           # translated N / N issues 0
python3 tools/e2e.py | grep -c ^PASS     # 31 (or more), no FAIL
python3 tools/artest.py | grep -c PASS   # 15
python3 tools/smoke.py | tail -3          # page errors [] (“short” notes are fine)
python3 tools/arsweep.py                  # bad [] 0, errors []
python3 tools/cyanshot.py [rot-id]        # cyan chips on home + that rotation, dark & light -> .shots/cyan-*.png
python3 tools/shot223.py <rot> <hx-id> <ex-id> <step,step> <mock-id>   # new stations + Arabic brief, dark iPad size -> .shots/n-*.png; LOOK at them
git add -A && git commit -m "<prompt id>: <summary>" && git push
```

- **Playwright:** `pip install playwright` if missing. The tools use `/usr/bin/google-chrome` when present (env `CHROME` overrides), otherwise Playwright’s own Chromium (`python3 -m playwright install chromium`).
- **Dark mode:** the iPad runs dark mode. **Never hard-code light colours.** Use the theme variables in `app.css` (`--paper --soft --ink --muted --line --pink --blue --okbg --warnbg --badbg --navy --rose`, plus `--cyan`/`--cyanbg`, added in P01). Check dark mode with `python3 tools/darkshot.py` and look at the screenshots in `.shots/`.
- **Commits:** end each commit message with the attribution lines your harness requires.
- **Deploy:** pushing to `main` is the deploy. Pages takes about a minute. Users get an “update available” prompt.

## 5. Content rules

- **Patients are fictional**, with Saudi names and settings. Clinically correct and exam-focused.
- **New stations carry `n223: 1`**; new steps or checklist items added to existing stations carry `n223: 1` on that step or item. That is all the cyan marker needs. Put `src: ['Reema 223 Block 1+2 p. N (…)']` on new stations.
- **Mandatory questions:** every new mock gets `OSCE.qs` with an `ix` and an `mx`, each with a `ref`.
- **Arabic:** every new mock gets `OSCE.ar` with the full overlay. Patient lines in natural Saudi dialect; examiner and checklist text in clear medical Arabic; drug and test names may stay in English inside the Arabic.
- **History stations:** `q.ar` is Saudi-dialect Arabic for each question (it shows in Learn with the عربي toggle).
- **Videos:** before using a YouTube id, WebFetch `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json` and check that the title and channel match and the response has an `<iframe>`. Take start times from the video’s chapter list (WebFetch the watch page). Record every id you checked in `docs/videos_verified.md`, and put the check date on the video as `chk: '20 Dec 2026'` (without `chk` the site shows 9 Dec 2026).
- **Photos:** Wikimedia Commons only, with licence CC0, CC-BY or CC-BY-SA.
  - Check the file page and record it in `docs/images.md` (file URL, author, licence).
  - Images use the `img` field added in P01, which renders the credit line under the image.
  - No identifiable faces; no graphic images beyond what a medical exam shows.

## 6. Prompts (do one per “run next prompt”)

### P00 — Repo setup and this handoff (DONE by Claude #1)
Moved `src/` and `tools/` into the repo; `tools/*` use repo-relative paths; wrote HANDOFF.md and docs/.

### P01 — Engine: cyan “Reema 223” marker, image support, new rotations
Files: `src/app.js`, `src/app.css`, `src/data/00-registry.js`, new `src/data/j0-rot223.js`.
- **CSS:** add `--cyan: light-dark(#0b7f93,#5fd8ec); --cyanbg: light-dark(#dff7fb,#0f3940)` to `:root`. Add `.chip.cyan`, plus `.n223` (a cyan left border on steps and checklist rows).
- **Rendering:**
  - Wherever a station or mock is listed or opened (rotation lists, the station header, the mock picker, the mock setup screen) and it has `n223`, show the chip **“NEW · Reema 223”**.
  - Steps, history questions and checklist items with `n223` get the `n223` class.
  - The home screen gets one cyan legend line: “Cyan = new from Reema’s 223 checklists (Dec 2026)”.
  - In Arabic mode the chip reads «جديد · ملخص ريما 223».
- **Images:** support `img: [{src, alt, credit, license, link}]` on station steps, on mocks and on `find` rows (a third element in the row). Render a figure with lazy loading, `max-width:100%`, and the credit line “Image: <credit> · <license> · Wikimedia Commons”. In mocks:
  - show the images to the candidate at the **door** and **solo** phases (image-description stations);
  - show them in the partner brief.
- **New rotations** in `j0-rot223.js`:
  - `derm` Dermatology; `anaes` Anaesthesia; `plastic` Plastic Surgery; `breast` Breast Surgery;
  - each with `n223: 1`, a blurb citing the Reema 223 pages, and source-inventory entries (`OSCE.source`) for all 19 new and partial topics with their planned station ids from P02–P10. Pending ones then show as “Pending” in the curriculum view automatically.
- **Test:** e2e, artest, darkshot (check the chip and borders in **dark** mode). Build, commit, push.
- **As built (P01 notes):** helpers at the top of `app.js`: `NEWC(obj)` returns the cyan chip if `obj.n223`; `NC(obj)` returns the `' n223'` class; `figHtml(imgs)` renders figures with the credit line. `topicsHtml` (the mock `find` rows) accepts a third element `[title, answer, imgs]`. Mock `img` shows above the door card (door and solo phases) and at the top of the partner brief. The curriculum table rows with `n223` get the chip. **Rotations with no stations are hidden on the home screen**, so the 4 new rotations appear automatically once P04/P05/P07/P08 add stations.

### P02 — Nephrology: urine-volume history, lower-limb oedema history, AV fistula exam
Files: `src/data/k1-renal223.js` (stations), `k1m-renal223-mocks.js`, `k1q-renal223-qs.js`, `k1w-renal223-walk.js`, `k1a-renal223-ar.js`.
- `rn-hx-volume` **Change in urine volume** (oliguria/anuria/polyuria). Reema B12 pp. 34–35, including the risk-factor table.
  - Mocks: (1) AKI, prerenal from gastroenteritis + NSAID + ACE inhibitor; (2) polyuria from hypercalcaemia or diabetes insipidus (lithium).
- `rn-hx-edema` **Lower-limb oedema**. pp. 41–42.
  - Mocks: (1) nephrotic syndrome in a young adult; (2) amlodipine or heart-failure oedema, or unilateral DVT.
- `rn-ex-avf` **Arteriovenous fistula examination**. pp. 45–46: look/feel/listen, thrill, bruit, arm elevation test, augmentation, steal signs, indications.
  - Mocks: (1) working radiocephalic fistula; (2) thrombosed or stenosed fistula with steal.
- Each mock gets `qs`, Arabic, and verified videos/insp for the AVF steps. Mark all with `n223: 1`. Run the §4 tests; build; commit; push.

### P03 — Urology: pain history, urology exam, male genitalia exam
Files: `k2-uro223*.js` (same pattern as P02).
- `rn-hx-uropain` **Urological pain history** (renal, ureteric, bladder, testicular). B12 pp. 51–52.
  - Mocks: (1) ureteric colic; (2) testicular torsion vs epididymo-orchitis.
- `rn-ex-uro` **Urology examination**. pp. 53–54.
- `rn-ex-genital` **Male genitalia examination**. p. 55: chaperone, inspect, palpate testes/epididymis/cord, transillumination, hernia orifices.
  - Mocks: hydrocele; varicocele or testicular tumour.
- DRE already exists as `gi-ex-dre`. Compare it with Reema p. 56 and add anything missing as `n223` steps; keep its ids.

### P04 — Dermatology: history and skin examination
Files: `k3-derm223*.js`. Rotation `derm`.
- `dm-hx-skin` **Dermatology history**. B12 p. 87: onset and evolution, itch, triggers, systemic symptoms, drugs, atopy, family, occupation, sun exposure.
- `dm-ex-skin` **Dermatology examination**. pp. 88–89:
  - general and systemic inspection (nails, hair, mucosa);
  - local description: site, distribution, type of primary lesion, colour, shape, border, arrangement, secondary changes, surface;
  - palpation;
  - completion.
- Mocks with **Wikimedia Commons photos**, 4 total: psoriasis; atopic eczema; melanoma (ABCDE); cellulitis or impetigo.

### P05 — Anaesthesia: airway management (skill)
Files: `k4-anaes223*.js`. Rotation `anaes`. Use `kind: 'ex'` with `sub` “Skill station”.
- `an-sk-airway`. B12 pp. 91–94: assessment (LEMON/Mallampati), head tilt–chin lift and jaw thrust, OPA and NPA sizing/insertion/contraindications, bag-mask ventilation (C-E grip, two-person), supraglottic airway (i-gel/LMA), when to intubate.
- Verified videos for the manoeuvres.
- Mocks: (1) unconscious patient after a seizure, airway opening + OPA; (2) bag-mask ventilation then SGA.
- References: Resuscitation Council UK / ERC, ATLS, Difficult Airway Society.

### P06 — ENT history
Files: `k5-ent223*.js`. Rotation `ent`. Update the `ent` blurb: 223 adds an ENT history, and the exam format is “describe the image → history → examination → diagnosis → management” from the tutorial cases (B34 p. 22).
- `et-hx-ent` **ENT history** (ear, nose, throat symptoms). B34 p. 23.
- Mocks, 3, image-based where an open image exists: acute otitis media / otitis media with effusion; epistaxis; chronic rhinosinusitis or a neck mass.

### P07 — Plastic surgery: burns, plastic history, hand exam (plastics)
Files: `k6-plastic223*.js`. Rotation `plastic`.
- `pl-sk-burns` **Burns** (image station). B34 pp. 40–41. Burns are **very important**. Cover the 11 practice questions:
  1. describe;
  2. degree/depth;
  3. evidence for the depth;
  4. %TBSA (rule of nines, palm 1%, Lund–Browder for children);
  5. admit?;
  6. IV fluids?;
  7. when (Parkland 4 mL × kg × %TBSA, half in 8 h from the time of the burn; ≥15% adult / ≥10% child);
  8. circumferential?;
  9. escharotomy?;
  10. dressing;
  11. 2nd vs 3rd degree.

  Add 3 image mocks: a scald in a child; a flame burn with inhalation; a circumferential full-thickness limb burn.
- `pl-hx-general` **Plastic surgery history**. pp. 42–43.
- `pl-ex-hand` **Plastic hand examination**. pp. 44–45: tendons (FDP/FDS isolation tests), nerve injuries (median/ulnar/radial), Allen’s test.
  - Mocks: flexor tendon injury; median nerve laceration.
- References: ATLS, British Burn Association / NICE CKS burns and scalds, ABA.

### P08 — Breast: lump history and breast examination
Files: `k7-breast223*.js`. Rotation `breast`.
- `br-hx-lump`. B34 pp. 47–48.
  - Mocks: (1) fibroadenoma, young woman; (2) breast cancer, older woman with risk factors.
- `br-ex-breast`. pp. 50–51: inspection in 4 positions, systematic palpation, nipple, axillary 5 groups, supraclavicular.
  - Mocks: (1) carcinoma signs; (2) benign lump.
- Triple assessment in the `ix` answers. References: NICE NG101, NICE referral (NG12).

### P09 — Haematology: sickle cell disease presenting with pain
Files: `k8-scd223*.js`. Rotation `hemonc`.
- `ho-hx-scd`. B34 pp. 69–70: analyse the pain, then the SCD-focused history (crises, transfusions, hydroxyurea, priapism, ACS, stroke, splenic sequestration, infections, vaccines, HbF).
- Mocks: (1) vaso-occlusive crisis; (2) acute chest syndrome red flags.
- Saudi context: SCD is common in the Eastern Province.
- References: NICE CG143, BSH guidelines.

### P10 — Upgrades of partly covered topics
Files: `k9-partial223*.js`.
- `mk-hx-ortho` **Orthopaedic pain history**. B12 p. 58: hand dominance, ADL, trauma mechanism, red flags.
  - Mocks: (1) scaphoid injury after a fall; (2) knee locking (meniscus).
- `mk-hx-backinf` **Back pain — rheumatology (inflammatory)**. B12 pp. 81–82.
  - Mock: ankylosing spondylitis (alternating buttock pain, morning stiffness > 30 min, uveitis).
- `nr-ex-gait` **Gait examination**. B34 pp. 20–21: hemiplegic, parkinsonian, ataxic, sensory, steppage, waddling, antalgic, Trendelenburg.
  - Mock 1. Verified videos.

### P11 — Small additions to existing stations (cyan)
Compare each of the 49 covered topics against Reema’s wording (§8 lists the pages). Add missing steps or checklist items **with `n223: 1`**, keeping existing ids. At minimum:
- `nr-ex-cn`: Ishihara colour vision (B34 p. 12) and the Bell’s palsy (LMN) notes (p. 13).
- `nr-ex-ul`/`nr-ex-ll`: Spurling test and other special tests (B34 p. 19).
- `gi-ex-abdo`: the “other special signs for surgery” (B12 p. 30, B34 pp. 35–39), e.g. Murphy’s sign, Rovsing, psoas/obturator, Murphy kidney punch, cough test, hernia orifices.
- `vs-ex-arterial`: ABI method (B12 p. 32).
- `cv-ex-cvs`: B12 pp. 9–12 (percussion of the cardiac border, JVP note).
- `en-ex-dm`: monofilament placement and oedema grade (B34 p. 61).
- `en-ex-thyroid`: B34 pp. 55–57.
- `ho-ex-lump`: the 8S + B / 8S + 2T + 2C + 2F lump description (B34 pp. 66–67).
- Each history station’s past, family, drug, social and ROS headings as Reema lists them.

Where you add a checklist item to existing mocks, add its Arabic (`OSCE.ar` `ck`, or `OSCE.arc` if it is shared).

### P12 — Gap pass: videos, inspection blocks, Arabic, mandatory questions
- Every new exam/skill station should have insp blocks and verified videos on its key steps.
- Every new mock should have `qs` and full Arabic (`node tools/archeck.js` → issues 0).
- Run `arsweep.py` and fix anything flagged.

### P13 — Final QA and release notes
- Run all of §4, plus `darkshot.py` and a manual look at 3 new stations in dark mode.
- Update `src/README.md` and the home-page “What’s new” line (if any).
- Update the counts in §7, push, and tell the user the totals.

## 7. Progress

> **PUBLISHED (20 Dec 2026, Claude #1):** `reema223-ready` reviewed (all §4 tests pass) and merged into `main`; the live site has the full Reema 223 update: 85 stations, 136 cases. Polish added: a photo that fails to load hides its frame. Optional future work: a video for `pl-sk-burns`, and the line-by-line HPI wording comparison noted under P11.

| Prompt | Status | Notes |
|---|---|---|
| P00 | DONE | src/ + tools/ + HANDOFF in repo (Claude #1, 20 Dec 2026) |
| P01 | DONE (20 Dec, Claude #1) | cyan chip/borders, img support, 4 new rotations + 19 pending source rows, tools/cyanshot.py. Commit: see git log "P01:" |
| P02 | DONE (20 Dec, Claude #2) | 3 stations (`rn-hx-volume`, `rn-hx-edema`, `rn-ex-avf`), 6 mocks (`m-rn-vol-1/2`, `m-rn-ede-1/2`, `m-rn-avf-1/2`), all with ix/mx and Arabic; AVF insp blocks + 3 verified videos. Files `k1-`, `k1m-`, `k1q-`, `k1w-`, `k1a-renal223*.js` — **use these as the format example for P03–P10**. Nothing skipped. Commit: see git log "P02:" |
| P03 | DONE (20 Dec, Claude #2) | `rn-hx-uropain`, `rn-ex-uro`, `rn-ex-genital`; 5 mocks; 2 cyan DRE steps. Files `k2-`, `k2a-`. |
| P04 | DONE (20 Dec, Claude #2) | `dm-hx-skin`, `dm-ex-skin`; 4 mocks, exam mocks use Commons photos. Files `k3-`, `k3a-`. |
| P05 | DONE (20 Dec, Claude #2) | `an-sk-airway`; 2 mocks. Files `k4-`, `k4a-`. |
| P06 | DONE (20 Dec, Claude #2) | `et-hx-ent`; 3 mocks, 2 with photos. Files `k5-`, `k5a-`. |
| P07 | DONE (20 Dec, Claude #2) | `pl-sk-burns` (all 16 of Reema’s questions), `pl-hx-general`, `pl-ex-hand`; 7 mocks. Files `k6-`, `k6a-`. |
| P08 | DONE (20 Dec, Claude #2) | `br-hx-lump`, `br-ex-breast`; 4 mocks. Files `k7-`, `k7a-`. |
| P09 | DONE (20 Dec, Claude #2) | `ho-hx-scd`; 2 mocks. Files `k8-`, `k8a-`. |
| P10 | DONE (20 Dec, Claude #2) | `mk-hx-ortho`, `mk-hx-backinf`, `nr-ex-gait`; 4 mocks. Files `k9-partial223*`, `k9a-`. |
| P11 | DONE (part A Claude #1; part B Claude #2) | **Part A**: cn (Ishihara, UMN/LMN), ul (Spurling, cortical sensation), ll (Trendelenburg, SLR), arterial (ABI), cvs (percussion, Kussmaul…), thyroid, DM (monofilament, oedema grade), lump (8S+B); 6 mock checklist items + Arabic; Reema’s PMH/drug/social/ROS/menstrual extras on 21 history stations. Published to the live page by Claude #2 (Claude #1 had not rebuilt index.html). **Part B:** 6 cyan steps on `gi-ex-abdo` (peritonism, appendicitis signs, aorta, Traube/bladder/renal angle, rub/hum/scratch test, hernial orifices), new mock `m-gi-ex-3` (file `ka-gi223.js`), 2 cyan background steps on all 5 GI histories, 2 cyan steps on `et-ex-nose`. **Not done (optional):** a line-by-line comparison of Reema’s HPI wording beyond cardio/resp/neuro. |
| P12 | DONE (20 Dec, Claude #2) | Every new mock has ix/mx and Arabic (136/136). All new exam stations have insp blocks and verified videos, **except `pl-sk-burns`: photos and charts, no video**. |
| P13 | DONE (20 Dec, Claude #2) | §4 tests pass, old-ID check: 0 removed, no PDF in git. README and video list updated. The home page has no “What’s new” line. **Left for Claude #1: §9.** |

Counts before the update: 66 stations, 98 mocks. **After P13: 85 stations, 136 mocks, all 136 in Arabic; 0 stations pending.**

## 8. Reema 223 page map (what is new vs already covered)

**Block 1+2** (94 pp.):

| Topic | Pages | Status |
|---|---|---|
| Chest pain | 3–4 | have |
| Palpitation | 5–6 | have |
| Syncope | 7–8 | have |
| Cardiology exam | 9–12 | have (+details) |
| Cough & sputum | 14–15 | have |
| Haemoptysis | 16–17 | have |
| Dyspnoea | 18–19 | have |
| Pulmonology exam | 20–22 | have |
| IM/GS abdominal pain | 25–26 | have |
| Abdominal exam | 27–30 | have (+surgical signs) |
| Lower-limb (vascular) exam | 31–32 | have (+ABI) |
| Change in urine volume | 34–35 | **NEW → P02** |
| Haematuria | 36–38 | have |
| Dysuria | 39–40 | have |
| Lower-limb oedema | 41–42 | **NEW → P02** |
| Renal exam | 43–44 | have |
| AV fistula exam | 45–46 | **NEW → P02** |
| Urinary incontinence | 48–50 | have |
| Urology pain | 51–52 | **NEW → P03** |
| Urology exam | 53–54 | **NEW → P03** |
| Male genitalia exam | 55 | **NEW → P03** |
| Digital anorectal exam | 56 | have |
| Orthopaedic pain history | 58 | partial → P10 |
| Shoulder | 59–61 | have |
| Elbow | 62–63 | have |
| Wrist | 64–65 | have |
| Spine | 66–67 | have |
| Hip | 68–69 | have |
| Knee | 70–72 | have |
| Foot & ankle | 73–74 | have |
| Monoarthritis | 76–77 | have |
| Polyarthritis | 78–80 | have |
| Back pain (rheum) | 81–82 | partial → P10 |
| Hand exam | 83–85 | have |
| Derm history | 87 | **NEW → P04** |
| Derm exam | 88–89 | **NEW → P04** |
| Airway management | 91–94 | **NEW → P05** |

**Block 3+4** (82 pp.):

| Topic | Pages | Status |
|---|---|---|
| Weakness | 3–4 | have |
| Headache | 5–6 | have |
| Seizure | 7–8 | have |
| Neurosurgery back pain | 9 | have |
| Cranial nerves | 11–13 | have (+Ishihara, Bell’s) |
| Upper-limb neuro | 14–16 | have |
| Lower-limb neuro | 17–19 | have (+Spurling) |
| Gait exam | 20–21 | partial → P10 |
| ENT note | 22 | → P06 |
| ENT history | 23 | **NEW → P06** |
| ENT exam | 24–26 | have |
| ID fever | 28–29 | have |
| GIT abdominal pain | 31–32 | have |
| GI bleeding | 33–34 | have |
| GIT exam | 35–39 | have |
| Burns | 40–41 | **NEW → P07** |
| Plastic history | 42–43 | **NEW → P07** |
| Plastic hand exam | 44–45 | **NEW → P07** |
| Breast lump history | 47–48 | **NEW → P08** |
| Breast exam | 50–51 | **NEW → P08** |
| Thyroid swelling history | 53–54 | have |
| Thyroid exam | 55–57 | have |
| DM follow-up history | 58–59 | have |
| DM exam | 60–61 | have |
| Oncology lump history | 63–64 | have |
| Oncology exam | 65–67 | have |
| SCD pain | 69–70 | **NEW → P09** |
| Easy bruising | 71–72 | have |
| Haematology exam | 73–75 | have |
| Vascular ulcer history | 77–78 | have |
| Vascular pain history | 79–80 | have |
| Vascular exam | 81–82 | have |

## 9. Review and publish (for Claude #1)

Everything is built, tested and pushed on `reema223-ready`. The live site still shows P02. The user wants a **quick review, then publish**.

**1. Check out and test (about 10 minutes)**

```
git fetch origin && git checkout reema223-ready && git pull
python3 tools/build.py && git status --short      # only index.html may change (build stamp, if any)
node tools/validate.js                            # stations 85 mocks 136 … pending 0 issues 0; missing 0
node tools/archeck.js                             # translated 136 / 136 issues 0
python3 tools/e2e.py | grep -c ^PASS              # 31
python3 tools/artest.py | grep -c PASS            # 15
python3 tools/smoke.py | tail -3                  # page errors []
python3 tools/arsweep.py                          # bad [] 0
python3 tools/shot223.py plastic pl-hx-general pl-sk-burns tbsa,fluid m-pl-bu-1   # then look at .shots/n-*.png
```

**2. Look at these, as they matter most**
- **Photos on a real connection:** dermatology exam mocks, burns mocks, ENT mocks 2 and 3. Captions must not give away the diagnosis. All 13 URLs loaded on 20 Dec.
- **Medical points where sources differ** (each explained in a note in its lesson or answer):
  - Burns fluids: Parkland 4 mL/kg/% is used, as Reema does; ATLS now starts adults at 2 mL/kg/%.
  - Gait: Reema writes “steppage (sensory)”; the lesson separates foot drop from sensory ataxia.
  - Abdomen: Reema lists liver cancer under “aortic bruits”; the lesson says hepatic bruit.
- **References:** guidelines are cited by name from knowledge; Claude #2 did not open each one. Spot-check doses and thresholds in `k4-` (naloxone), `k6-` (burns fluids), `k8-` (sickle cell), `k9-` (Parkinson’s, spondyloarthritis) and `ka-` (appendicitis).
- **Videos:** link, title, channel and embedding were checked, but the videos were not watched. Least known channel: `0JARTWmhiyA` (appendicitis, step `app223`).

**3. Publish**

```
git checkout main && git pull --rebase
git merge --no-ff reema223-ready      # HANDOFF.md or index.html conflict → keep the branch version, then rebuild
python3 tools/build.py && node tools/validate.js && node tools/archeck.js
git add -A && git commit --no-edit 2>/dev/null; git push
```

Wait about a minute, then open the live site and check that the home page shows Dermatology, Anaesthesia, Plastic Surgery and Breast Surgery. Delete nothing: ids are permanent.

**4. After publishing:** remove “on branch” from §7, and tell the user the totals: 85 stations, 136 cases.


---

## 10. Past-papers update: data interpretation + skill lab (started 21 Dec 2026)

### 10.1 What the user asked for
- Each rotation gets two new kinds of page next to History and Examination: **Data interpretation** and **Skill lab**, built from what previous batches (214–223) were actually asked.
- Each item says **which batches** it came from and **which file**. It shows the **picture used in the batch files** (extract it from their PDFs; do not use other pictures unless no file has one, and then say so). It gives the **questions asked, with model answers**, how to describe or interpret the image, and how to learn it.
- **English only** (no Arabic for this update).
- When we add knowledge that is not in the batch files but is needed for the exam, put it in a box labelled **“Added information”**, with a reference.
- **No duplicates:** one consolidated station per topic. For example, one “Kidney / ureteric stone” station covers every past stone question.
- **New colour** for this update, alongside the cyan “Reema 223” label: **violet** `--vio: light-dark(#6a4bd1,#b7a5ff); --viobg: light-dark(#efeafd,#2a2448)`. Chip text: **“NEW · Past papers”**. Add a home legend line and chips on the rotation, list and item pages, like the cyan label.

### 10.2 Sources
- `docs/pastpapers/SOURCES.md`: every Drive file ID and what is in it. Needs the Google Drive connector; otherwise ask the user to attach the file.
- `docs/pastpapers/DIGEST.md`: **the plan for every item.** Each id, its rotation, the batches it was asked in, and the recorded questions and answers. Build from this, and open the source file for details and the picture.
- Shaikah's “Block 1+2 4th & 6th yr” PDF: the user has it; ask for it if you need its pictures (TB CXR, UWS chambers, triangle of safety, IE signs, clubbing, arcus, RA hand, torsion and bladder-rupture pictures, rickets X-ray, PFT loop). Black text only.

### 10.3 Data model and rules (built in Q01)
- Registry: `OSCE.pp({ id, kind: 'dx'|'sk', rot, title, sub, pp: 1, asked: ['218','215–219'], from: ['MED221 · 218 1st semester OSCE stations', …], scenario, img: [{src:'assets/pp/<file>', alt, credit:'From <batch file>'}], describe: [lines], qs: [{q, a, ref, past: 1}], added: [{t, body, ref}], traps: [lines], instr: [{img, name, uses, ci, comp}], steps: [{t, k}], link: '<station id>' })`.
  - `qs` with `past: 1` = asked in a past paper. Without it = “Could also be asked” (only if useful).
  - `added` renders as a violet box labelled **Added information** with its reference.
- Images: save as `assets/pp/<id>-<n>.jpg` (max 1200 px wide, JPEG quality 80), and list each in `docs/pastpapers/images.md` (file, source Drive file + page, used in). Crop out names, faces and identifying text. Never commit the source PDFs or full pages.
- Rotation ids: cardio, vasc, resp (incl. thoracic), renal (incl. urology), msk (rheum + ortho), git (GI + general surgery), endo, hemonc, neuro, ent, ophth, id, psych, derm, anaes, plastic, breast.
- Tests: `node tools/validate.js` must also check pp items (unique ids, rot exists, every img file exists, every q has an answer). E2E: open one dx and one sk item and the spot test with no page errors.
- Same rules as §5 otherwise: never hard-code colours, references must be real, IDs are permanent.
- **Live site stays stable until Q12:** during Q01–Q11 do **not** commit `index.html` (run `git checkout index.html` after testing). Q12 builds it and commits it, which publishes.
- Tests for this update: `node tools/validate.js` (last line “past-paper items N issues 0”) and `python3 tools/pptest.py` (FAILS 0; it opens and practises every item in dark and light mode, plus the spot test).
- Engine helpers (app.js): `PPI(id)`, `ppOf(rot,kind)`, views `vPPList`, `vPP` (study + practice), `vSpot`, `spotDeck`. An image's `spot` field overrides the answer shown in the spot test. Keep `alt` neutral (no diagnosis), because captions show in practice mode.

### 10.4 Progress (Q-prompts)
| Prompt | Status | Notes |
|---|---|---|
| Q00 | DONE (21 Dec, Claude #1) | Plan, SOURCES.md, DIGEST.md, these prompts |
| Q01 | DONE (21 Dec, Claude #1) | Engine: OSCE.pp, rotation buttons, list/item/practice/spot views, violet chip + legend, validate + tools/pptest.py. Seed item dx-arcus (picture added in Q02/Q04). |
| Q02 | DONE (21 Dec, Claude #1) | 92 pictures in assets/pp from 11 batch files; manifest with what each shows in docs/pastpapers/images.md. ENT M6 (21 MB) is too big for the connector: not used. Items with no source picture are listed there. |
| Q03 | DONE (21 Dec, Claude #2) | `l1-pp-resp.js`: dx-cxr, dx-cxr-thoracic, dx-pft, sk-uws (6 batch pictures). |
| Q04 | DONE (21 Dec, Claude #2) | `l2-pp-cardio-signs.js`: dx-arcus (picture added), dx-ie, dx-signs-hands, dx-mr-valve. |
| Q05 | DONE (21 Dec, Claude #2) | `l3-pp-git.js`: dx-pancreas, dx-jaundice-labs, dx-axr, dx-rlq, sk-la, sk-suture (instrument cards), sk-ng. |
| Q06 | DONE (21 Dec, Claude #2) | `l4-pp-anaes.js`: sk-airway (7 instrument cards), sk-lines, sk-oxygen, sk-preop. |
| Q07 | DONE (21 Dec, Claude #2) | `l5-pp-renal.js`: dx-stone, dx-haematuria, dx-bladder-rupture, dx-torsion, dx-retention, dx-pd-tube, dx-renal-signs, sk-dipstick, sk-catheter, sk-testis-model. |
| Q08 | DONE (21 Dec, Claude #2) | `l6-pp-msk-derm.js`: dx-hip-dislocation (no picture exists), dx-rickets, sk-ortho, sk-ortho-instr (13 cards), dx-derm (Commons “similar pictures”). |
| Q09 | DONE (21 Dec, Claude #2) | `l7-pp-ent-oph.js`: dx-ent-ear, dx-ent-nose, dx-ent-fb, sk-ent-instr, dx-fundus, dx-leukocoria. Commons “similar pictures” for glue ear, septal haematoma, leukocoria. |
| Q10 | DONE (21 Dec, Claude #2) | `l8-pp-neuro-endo-vasc.js`: dx-csf, sk-lp, dx-tft, dx-pth, sk-glucometer, dx-abi, dx-diabetic-foot. |
| Q11 | DONE (21 Dec, Claude #2) | `l9-pp-breast-plastic.js`: dx-breast-pics, sk-breast-biopsy, dx-burns (covers the 220 burns questions; pl-sk-burns itself unchanged). |
| Q12 | DONE (21 Dec, Claude #2) | Published to `main` at the user’s request. Full test set passed (see §10.6). Watermarked batch pictures still in use: see §10.6 point (1). |

> If a Q-row says “IN PROGRESS (… helper)” and git log has no matching “Qxx:” commit, the helper was stopped (usage limit). Check whether its `src/data/l*-pp-*.js` file exists and is complete, finish it, test it, and commit it.

### 10.5 Prompts
**Q01: Engine.**
- `OSCE.pp()` in 00-registry.js; `D.pp` and `D.ppOrder` filled in finalize.
- On the rotation page, add buttons “Data interpretation” and “Skill lab” beside History and Examination. Show each only if the rotation has items, with a violet count chip.
- Views:
  - `pplist`: the rotation's items of one kind, each with its “Asked in …” chips.
  - `pp` item page, in this order: title + violet chip; “Asked in” and “From” lines; scenario; pictures (figHtml); How to describe/interpret; Past questions (tap to reveal the answer + reference); Could also be asked; Added information boxes; Traps; Instrument cards (picture → tap to show name/uses/CI/complications); Steps; link to the related station if `link` is set.
  - **Practice mode** on the item page: hide answers, 6-minute timer, answer aloud, then reveal and mark each question ✓/✗; store the result in progress.
  - **Spot test** (home page button and per-rotation button): random pictures from pp items, flashcard style; tap to reveal the name and key answer.
- Violet tokens + chip + home legend line (“Violet = new from past papers, batches 214–223 (Dec 2026)”).
- Search includes pp items. validate.js and e2e updated. Seed one demo item (dx-arcus, picture to come in Q02) to test the engine.

**Q02: Pictures.**
- Download the past-exam PDFs in SOURCES.md §A, plus the study files that have pictures (Thoracic M5, Urology 222 checklist, Nephrology 222). Use Shaikah's file if the user attaches it.
- Extract the pictures (`pdfimages -j`, or render the page with `pdftoppm -r 150` and crop) into a scratch folder **outside the repo**. Look at them, then pick the best picture for each DIGEST item, crop it and save it to `assets/pp/`.
- Record each one in `docs/pastpapers/images.md`.
- Items with no picture in any file: note “no source picture” in images.md. A Wikimedia Commons picture is allowed only for those, labelled “Similar picture (not from the exam files)”.

**Q03: Respiratory + thoracic.** dx-cxr, dx-cxr-thoracic, dx-pft, sk-uws (+ clubbing goes in Q04's hands item). File `l1-pp-resp.js`.

**Q04: Cardio + signs.** dx-ie, dx-arcus, dx-mr-valve, dx-signs-hands (clubbing, palmar erythema, RA hand: one station, three pictures). File `l2-pp-cardio-signs.js`.

**Q05: GI + general surgery.** dx-pancreas, dx-jaundice-labs, dx-axr, dx-rlq, sk-la, sk-suture, sk-ng (sk-ng lives in rot git, labelled Block 3). File `l3-pp-git.js`.

**Q06: Anaesthesia skill lab.** sk-airway (link an-sk-airway), sk-lines, sk-oxygen, sk-preop. File `l4-pp-anaes.js`.

**Q07: Urology + nephrology.** dx-stone, dx-haematuria, dx-bladder-rupture, dx-torsion, dx-retention, dx-pd-tube, dx-renal-signs, sk-dipstick, sk-catheter, sk-testis-model. File `l5-pp-renal.js`.

**Q08: MSK + dermatology.** dx-hip-dislocation, dx-rickets, sk-ortho, sk-ortho-instr (instrument cards), dx-derm. File `l6-pp-msk-derm.js`.

**Q09: ENT + ophthalmology.** dx-ent-ear, dx-ent-nose, dx-ent-fb, sk-ent-instr, dx-fundus, dx-leukocoria. File `l7-pp-ent-oph.js`.

**Q10: Neuro + endocrine + vascular.** dx-csf, sk-lp, dx-tft, dx-pth, sk-glucometer, dx-abi, dx-diabetic-foot. File `l8-pp-neuro-endo-vasc.js`.

**Q11: Breast + plastic.** dx-breast-pics, sk-breast-biopsy, dx-burns (link pl-sk-burns; add any of the 220 burns questions it lacks as cyan/violet steps). File `l9-pp-breast-plastic.js`.

**Q12: QA and publish.**
- Check every DIGEST item exists, has its picture (or a note saying why not), has its past questions answered with references, and has no duplicate content.
- Run the full test suite, screenshots in dark mode, then commit and push to `main`.
- Tell the user the totals.

### 10.6 Status after Q11 (21 Dec, Claude #2): ready for review and publish
- **All 50 DIGEST items are written** (Q03–Q11), 227 questions (185 asked in past papers), each with a reference. `index.html` was **not** committed: the live site still shows the Reema 223 update.
- Tests on 21 Dec: `validate` (85 stations, 136 mocks, past-paper items 50, issues 0), `archeck` 136/136, `pptest` FAILS 0 (all 50 items opened and practised, dark and light), `e2e` 31 PASS, `artest` 15, `smoke` page errors []. Dark-mode screenshots checked.
- **Pictures:** 82 of the 92 batch pictures are used; the 10 unused are spare anaesthesia and ortho shots. Wikimedia Commons “Similar picture (not from the exam files)” is used only where no batch picture exists: psoriasis and eczema, burns (reused from Reema 223), glue ear, septal haematoma, leukocoria. No picture at all: hip dislocation, haematuria, PD tube, CSF and other lab items.
- **Corrections to batch answers** are shown in “Added information” boxes or in the answer itself: dantrolene dose and pill-stopping time (sk-preop), lidocaine “blocks pain not sensation” (sk-la), whoosh test (sk-ng), neutrophilia not monocytes (dx-rlq), MV repair before replacement (dx-mr-valve), MRI after microcalcification (sk-breast-biopsy), MEBO (dx-burns), Milwaukee/Boston level T4 vs T7 (sk-ortho-instr), breast-milk fasting example (sk-preop).
- **Check before publishing (for the reviewer):** (1) some batch pictures carry other sites’ watermarks (`cxr-tb` LearningRadiology, `sign-ra-hand` Shutterstock, `anaes-04` Geeky Medics, `suture-02/03` publishers): decide with the user whether to keep them on a public site; (2) instrument names for `ortho-10` (IM nails) and `ortho-12` (DHS/DCS plates) were read from the photos; (3) `cystogram-b` is not labelled as intra- or extraperitoneal (the batch file does not say).
- **Q12 (publish):** `git pull`, `python3 tools/build.py`, run §4 tests + `pptest.py`, look at a few items in dark mode, then `git add index.html` and commit/push to `main`.

### 10.7 Layout changes after user feedback (21 Dec, Claude #2, published)
- Site name **“OSCE V2”** (top bar, tab title) with a **What’s new** box on the home page (`whatsNew()` in app.js).
- Each past-paper question sits in its own **violet box** (`.ppqb`; dashed = “Could also be asked”).
- **Picture sections:** `src/data/lz-pp-groups.js` sets `x.groups = [{ n, t, img:[…], q:[…] }]` per item: each picture (or set) with its own questions. `n` (“X-ray 1”) shows everywhere; `t` (the answer, “Pulmonary TB”) shows only in study mode. Questions not in a section appear after the sections. Items without `groups` get one section with everything. Keep the indices in step when editing an item’s `img` or `qs`.
- **“Asked in” years** are dark red chips (`.chip.yr`), also on the item lists.
- **Spot test:** only per rotation now (home link removed), violet button; each card shows the section’s pictures with **all its questions**, then “Reveal what it is”. `pptest.py` opens it from the respiratory rotation.
- Home rotation cards show a violet **“N new · past papers”** chip.



## 11. Labels, past years and a fair practice mode (22 Dec 2026, Claude #1, published)

### 11.1 What the user asked for
- Practice mode must not give answers away.
- Every correction carries a **small tappable label** saying what was wrong, what it is now, **whose mistake it was** (ours or the previous-year file’s) and a reference. Keep it tidy.
- Skill labs may get videos or pictures, each with its source, and **our work must look different from previous-year work**.
- History and Examination stations say **which batches they came up in**. **4th year only.**

### 11.2 Where it lives
| File | Holds |
|---|---|
| `src/data/m1-past-years.js` | `OSCE.came[station] = [{y, w, s}]`: batch, what was asked, source keys (`OSCE.cameSrc`). Newest batch first. |
| `src/data/m2-pp-practice.js` | `x.pr = {t, sc, q, a}`: neutral title, scenario and questions for practice and the spot test; `img[i].p`: picture without printed answers. |
| `src/data/m3-notes.js` | `x.notes`: labels `fix` (our mistake), `src` (error in the batch file), `gap` (file had no answer); `x.vids`: `by: 'add'` (ours) or `'src'` (linked in the batch file). Also the corrected texts. |

### 11.3 Rules
- **Any later correction gets a note** in `m3-notes.js` with `was`, `now`, `ref` (and `from` for `src`). The Corrections page (`vFixes`, from What’s new) lists them all by itself.
- A new item, question or picture needs neutral wording in `m2` if its title, scenario, question or printed text names the answer. Add its giveaway words to `LEAK` in `tools/pptest.py`: the test fails if one shows before the first answer.
- In practice, a question opens after the one before it, because its wording can give that answer away. Missed questions are saved in `p.pp[id].miss` and show in Review and Progress.
- Past years: leave out 5th/6th-year (“601”) stations. “CKD history” and “glomerulonephritis history” (219–215) are black in Shaikah’s file but listed as 601 in the 215–219 Medicine file, so they are out.
- `SOURCES.md` no longer has Drive IDs (public repo). Do not put them back.

### 11.4 Open points
- `sk-lp`, `sk-preop` and `sk-ortho-instr` have no video (no checked one found).
- Not decided by the user: five batch pictures with other sites’ watermarks, and `torsion-set.jpg` (clinical genital photos) on a public site.
- The AOM picture (`ear-aom.jpg`): side unknown.
- Offered, not asked for: offline use, a full timed mock circuit.
