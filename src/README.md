# IAU 4th-year OSCE study site

A static, offline-capable study website (HTML/CSS/JavaScript only — no server, no AI, no accounts).

## Use it

- **Easiest:** open the hosted link you were given in Safari on the iPad, then Share → **Add to Home Screen**.
- **From the ZIP:** unzip `iau-osce-site.zip` and open `index.html` in a browser. Everything is inlined in that one file.

### Put it on your own HTTPS link (free)

**Netlify Drop (no account needed to try):**
1. Go to `app.netlify.com/drop` on a computer.
2. Drag the unzipped folder that contains `index.html` onto the page.
3. Netlify gives you an `https://….netlify.app` link. Open it on both iPads.

**GitHub Pages:**
1. Create a public repository and upload `index.html` to the root.
2. Settings → Pages → Source: *Deploy from a branch* → branch `main`, folder `/ (root)` → Save.
3. After a minute the site is at `https://<username>.github.io/<repo>/`.

## Your progress

Progress is saved in this browser on this device only (browser local storage). It does **not** sync between iPads or browsers. Use **Progress → Backup & restore** to export a backup file or text, and import it on another device. Importing never overwrites existing profiles without asking, and a safety copy is kept before every import and every app update.

Tip: if you open the site from a different link (for example the ZIP file vs a hosted link), the browser treats it as a different site with separate storage — export a backup first.

## Edit the content

Source layout:

```
src/
  index.template.html   page shell
  app.css               design
  app.js                engine (views, storage, mock flow)
  data/
    00-registry.js      helpers (OSCE.station, OSCE.mock, prep, exOpen/exClose, hxOpen/hxClose)
    01-rotations.js     rotations + station inventory (source → lesson map)
    10-…  c9-…          lessons and mock cases, one rotation per file pair
build.py                inlines everything into dist/index.html
```

Build: unzip the source, then run `python3 build.py` in that folder — it writes `dist/index.html`.

### Stable-ID rule (important)

Progress, missed items and attempts are stored against IDs. **Never rename or reuse** an existing:

- station `id` (e.g. `cv-hx-chestpain`)
- step `id` inside a station (e.g. `open`, `ice`, `close`, `prep`, `end`)
- mock `id` (e.g. `m-cv-cp-1`) or checklist item `id` inside a mock

You may freely change titles, text, questions, Arabic wording, findings and model answers. To retire something, leave its ID unused rather than giving it to new content. History stations must keep the steps `open`, `ice`, `close`; examination stations must keep `prep` and `end`.

### Adding a station

1. Add an inventory row in `01-rotations.js` (`{ rot, topic, where, st }`).
2. Add `OSCE.station({...})` in the rotation’s file following an existing station of the same kind.
3. Add at least one `OSCE.mock({...})` with `st` pointing to it; each checklist item’s `step` must match a step `id`.
4. Rebuild.

## Content notes

- Lessons are based on the class PDF (*4th year OSCE summary Updated – med 220*) and the Drive Talley summaries; each lesson lists its pages.
- Where the PDF conflicts with current guidance, the lesson shows a note — check with your faculty when it matters.
- Video links are the ones in your PDF, labelled with the page they came from; the written lesson works without them.
- Mock cases, practice findings and interpretations are fictional and written for practice. Scores are a practice rule (Done = 1, Partial = ½, Missed = 0, plus a separate safety flag) — not official marks.

## Added content (Dec 2026)
- **Walkthrough → step Details:** "Added · with reference" inspection-by-area blocks (data/f0–f3-walk-*.js, `OSCE.insp`) and "Added · verified video" blocks (`OSCE.vids`) with say-lines (patient / examiner / normal report / measurement). Every video was checked on 9 Dec 2026 via YouTube oEmbed (title, channel, embedding allowed); start times come from each video's chapter list. The inline player loads only on "▶ Play here" (youtube-nocookie); "Open video ↗" always works.
- **Study with Partner → English / العربية:** UI strings in app.js (`UIAR`), shared checklist strings in data/g0-ar-common.js (`OSCE.arc`), per-case translations in data/h*/i*-ar-*.js (`OSCE.ar`). Patient lines are in Saudi dialect; examiner material is in medical Arabic. Language is stored in `prefs.mklang`; switching only re-renders, so the case, timer, scores and flags are kept. Untranslated fields fall back to English. References stay in English.
- Check translations: `node tools/archeck.js` (needs the data folder path inside).

## Reema 223 update (20 Dec 2026)
- 19 new stations and 38 new mock cases (data/k*-*223*.js), marked with the cyan "NEW · Reema 223" chip (`n223: 1`). New rotations: Dermatology, Anaesthesia, Plastic Surgery, Breast Surgery. Cyan steps were also added to existing stations.
- Shared helpers for these files are in data/j0-rot223.js: `OSCE.h223` (question and checklist builders) and `OSCE.img223` (photos).
- Photos are hot-linked from Wikimedia Commons, so they need internet; authors and licences are listed in docs/images.md and under each photo. Keep every `alt` neutral: it is shown as the caption before the diagnosis is revealed.
- Totals: 85 stations, 136 mock cases, all in English and Arabic.

## Past papers update (21 Dec 2026)
- Each rotation can now have **Data interpretation** and **Skill lab** pages (violet “NEW · Past papers” chip), plus a **picture spot test**. 50 items from batches 214–223, in data/l*-pp-*.js (`OSCE.pp`), English only.
- Pictures from the batch files are in assets/pp, listed with their source in docs/pastpapers/images.md. Where no batch picture exists, a Wikimedia Commons picture is labelled “Similar picture (not from the exam files)”.
- Plan, sources and item list: docs/pastpapers/ (SOURCES.md, DIGEST.md). Test: `python3 tools/pptest.py`.

