
  I stopped as asked. The `arnas-zuhaitza` (spec25) rebuild is done and checked only in my software preview: it has never been seen in real WebGL. The sweep of the other topic 14 stages is only begun: one fix (the mesentery cavity in gut3d.ts), also never seen in WebGL and not yet tested for that stage.
  
  **State left behind**
  - `npx tsc --noEmit -p .` is clean on the latest run (0 errors). The run before it showed 4 errors, none in week14 or my files; they were gone on the rerun, so probably others' half-written files.
  - No tests/zz-* files of mine are left in tests/.
  - The server on port 3133 is still running, but it serves the **old build from before my changes**, used for the before shots. A rebuild is needed to see anything new: `bash C/rb.sh` stops 3133, rebuilds `.next-c`, restarts 3133 and deletes the build cache.
  - My earlier build rewrote tsconfig.json (it added `.next-c` includes). I left it as is.
  - `.next-c` still exists.
  - I did not change common.tsx, content/weeks/week14.ts, week14-structures.ts, Midgut3D.tsx or midgut-model.ts. The last two still match my backups, so `irrigazioa` is untouched.
  
  C = `C:/Users/aitor/AppData/Local/Temp/claude/s/191098146479/scratchpad/C`
  
  ## Files I touched
  - `components/scenes/week14/tree-model.ts` — **new**, about 520 lines: the whole bronchial tree model.
  - `components/scenes/week14/lung-model.ts` — cut down to the `LC` colour table only. acinus-model.ts imports `LC` from it; the old `treeModel` was removed from here.
  - `components/scenes/week14/Lung3D.tsx` — spec25 rewritten; spec26 is untouched.
  - `components/scenes/week14/gut3d.ts` — the mesentery cavity reworked (sweep).
  - `tests/topic14-tree.test.ts` — **new**, passing.
  
  ## `arnas-zuhaitza`: what is finished (software preview only)
  Steps follow `S25 = [0, 0.18, 0.38, 0.58, 0.78]`, five steps matching the five beats.
  
  1. **Pose `{bud: 0.3}`, side camera (yaw −90), target [0, 1.8, −0.08], distance 3.1.**
     - The foregut tube has a wide pharynx and a narrower oesophagus, open at the top.
     - The diverticulum buds from a ventral swelling of its wall.
     - Names: aurreko-hestea, then arnas-hastapena from 0.45.
  2. **Pose `{bud: 1, primary: 1}`, camera FRONT(dist 4.1, yaw −14).**
     - The tube grows down to the carina first; only then do the two lung buds split off.
     - Names: arnas-hastapena 'luzatu egiten da', birika-hastapenak from 0.6.
  3. **Pose `{secondary: 1, lobes: 1}`, camera distance 4.7.**
     - 3 right and 2 left secondary (lobar) bronchi appear.
     - Each lobe grows out from its own lobar bronchus.
     - Names: bronkio-lobarrak 'Bronkio sekundarioak', eskuineko-birika '3 lobulu', ezkerreko-birika '2 lobulu'.
     - Marks 1/2/3 and 1/2 sit on the `lobulua-*` points.
  4. **Pose `{tertiary: 1, more: 1, size: 1}`, camera distance 6.3, yaw 8.**
     - Segmental bronchi come first, then generations 1–4, each in sequence.
     - The tree is shown growing inside the lobes; everything grows in scale.
     - Names: bronkio-segmentarioak 'Bronkio tertziarioak', bronkio-zuhaitza.
  5. **Pose `{cartilage: 1, ring: 1}`, camera distance 7.6.**
     - Larynx: thyroid shield with notch, cricoid, epiglottis.
     - C-shaped tracheal cartilages, open at the back; Cs on the main bronchi; small plates on the lobar and segmental bronchi.
     - One ring is drawn out to the side, turned so it reads as a "C".
     - Names: laringea, trakea, kartilago-eraztunak 'C itxurako kartilagoak', bronkio-nagusiak, bronkio-lobarrak, bronkio-segmentarioak.
  
  How it looks throughout:
  - The lungs are opaque and cut open from the front: a domed back, a rounded lip and a hollowed cut face (pink `#f9cfd0`), with fissures as a small gap between lobes. The tree shows inside the cut, with no glass and no black.
  - Behind sits an opaque back wall (neck and thorax, gutters beside the spine). It has only a front face and edges, so seen from behind it vanishes.
  - Spec settings: `look: LOOK_V2`, `near: 1`, `fit: false`, `strictAnchors: true`; `where` kept from the old spec.
  
  **Not done for this stage:**
  - No real-GL shots at any size (1440, 1024×768, 768×1024), mid-movement included.
  - No fps measurement (C/probe3.mjs is ready for port 3133).
  - The handover into `albeoloak` is not checked on screen.
  - No after sheets.
  - eslint has not been rerun since the last small edits. It was clean on tree-model, Lung3D, lung-model and the test.
  
  ## Model facts the successor needs (tree-model.ts)
  **Exports.**
  - `TreePose {bud, primary, secondary, tertiary, more, lobes, size, cartilage, ring}`, `TP0` (all 0), `TreeOpts`, `LobeDef`.
  - `LOBES`: right upper n3, right middle n2, right lower n5, left upper n4, left lower n4, where n is the number of segmental bronchi.
  - `treeModel(pose, _o)`.
  
  **Orientation.**
  - The embryo's right is −x. The test checks that each lobe's x sign matches its side.
  
  **Gut and trachea.**
  - `GUT` is the foregut centre line.
  - `TRACHEA` is resampled to 60 points from [0, 2.16, −0.26] to `CARINA` [0, 0.78, 0.05]; `TR` = 0.105; the bud leaves the gut at `ROOT_Y` = 2.07.
  - `gutMesh` has a ventral swell at the bud, uses grid S = 24, and is wound with facing point [0, 0.6, −9].
  
  **Pose remaps inside the model.**
  - `down = bud < 0.3 ? bud : min(1, 0.3 + (bud − 0.3)·1.8)`.
  - `two = ss(0.5, 1, primary)`: the buds split only once the tube is down.
  - `ter = tertiary / 0.4` and `more = (more − 0.3) / 0.7`, all quantised. This sequences the generations; without it, segmental branches floated as "V"s.
  - `fat = lerp(1.42, 1, size)` thickens the main and lobar bronchi while young.
  - Scaling:
    - the whole tree scales about `CARINA` by `lerp(0.66, 1, size)`;
    - each lobe scales about its `L.root`, the lobar bronchus's start, via the `about()` matrix (cached per value);
    - wall width is `w = ss(0, 0.8, lobes) · lerp(0.62, 1, size)`.
  
  **Lobes.**
  - `LOBE()` is lazy. Outline: Chaikin ×3, `RING` 64, inset 0.016 for the fissures.
  - `face()` is the hollow cut face (`FLOOR` −0.06, `RIM` 0.12, shallow near the hilum).
  - The last ring is at s = 0; without it a dark pinhole appeared at the face centre.
  
  **Tree.**
  - `treeOf()` is lazy and space-filling. Grid points inside each lobe are split among its segmental bronchi by k-means, then halved recursively.
  - `GENS` = 5; radii per generation `R_GEN = [0.04, 0.029, 0.022, 0.017, 0.0135, 0.011]`.
  - `limb()` grows each branch by arc length with a bulbous tip.
  
  **Cartilage.**
  - `cRing`: C open dorsally, a flattened band, 17 arc points, 8 sides.
  - `bronchialPlates`: radii r·0.42 / 0.78 / 0.26, 5 rings, 8 sides.
  
  **Ids.**
  - aurreko-hestea.
  - arnas-hastapena becomes trakea once `secondary` > 0.3.
  - birika-hastapenak becomes bronkio-nagusiak once `secondary` > 0.3.
  - bronkio-lobarrak, bronkio-segmentarioak, bronkio-zuhaitza (generations 1–4).
  - eskuineko-birika and ezkerreko-birika (group birikak).
  - laringea, kartilago-eraztunak.
  - `pts` also has `lobulua-R-goiko` and the other lobe points for the marks.
  
  **Budget.**
  - At most about 76k triangles, at t = 0.88–0.99 (it was 116k before I trimmed sides, caps and ring counts).
  - Rebuild time: most frames under 12 ms; at peak growth (t ≈ 0.72) up to about 24 ms, slightly over the ~20 ms target.
  - One-off 130–160 ms builds of the lobes and tree are moved off the critical path by `warmUp()`, which runs on `requestIdleCallback`.
  
  **Traps I hit.**
  - Back-face culling: the wall's back face showed as a brown plate when seen from behind, so it was dropped (`outline: false`).
  - The bud root poked out of the gut until the flare was reduced and growth started inside the gut (`g = lerp(0.1, 1, down)`).
  - A parameter named `more` clashed with the pose field `more` (the bronchus-generations stage), so `put()`'s last parameter is now `extra`.
  - Very long shell commands are refused on Windows; use small Python edit scripts (C/e1–e6.py are examples).
  
  ## Tests
  - **Passing:**
    - `tests/topic14-tree.test.ts`:
      - finite and opaque meshes, under 80k triangles at t = 0..1 step 0.02;
      - 3 right and 2 left lobes, with 6 and 4 items for the two lungs;
      - every name and mark has a point;
      - beats' `at` equal `S25`.
    - topic14-acinus.
    - visibility and anchors3d for arnas-zuhaitza.
  - **Not run since the latest edits:**
    - visibility and anchors3d for mesenterioa (after the gut3d change) and the rest of topic 14;
    - mesh-guard, notes;
    - registry-meta and belortzioak-links (each needs two runs).
  
  ## Sweep of the other topic 14 stages
  **Before sheets** were shot on the old build at 1440 wide, at t = 0.1, 0.3, 0.5, 0.7 and 0.94; raw PNGs are in C/before/raw.
  - **mesenterioa**
    - Before: step 0 was nearly empty, and names pointed at an invisible translucent cavity, the parietal peritoneum and the septum.
    - Fix in gut3d.ts: `cavityShell()`, built once, is now the right half (x < 0) of the old cavity tube, made of:
      - an opaque green inner trough (peritoneo-barrunbea);
      - a parietal lining (paretako-peritoneoa) with edge strips and end faces.
    - Both now grow in with `show: ss(0, 1, cav)` instead of low opacity. Points:
      - peritoneo-barrunbea sits inside the trough at u 0.55;
      - paretako-peritoneoa sits on the ventral rim.
    - The software preview looks better (C/me0.jpg before, C/me1.jpg after). Not seen in GL; visibility and anchors not run.
  - **Foregut stages, not fixed** (aurreko-mesogastrioa, gibela, gibel-lotailuak, poltsa-omentala, atzeko-mesogastrioa, duodenoa, behazun-xixkua):
    - Unlit organs turn into near-black ghosts. In foregut-model.ts, line 350 `solid = fade(id, groups, 0.75)` drops unlit opaque organs to about 0.25 opacity under `dim`, and line 348 `fade` does the same for sheets.
    - Clear cases: the liver and stomach at aurreko-mesogastrioa 0.3 and gibel-lotailuak 0.1/0.3.
    - gibela 0.7 shows a big translucent orange septum ellipse (line 690, opacity 0.38·sep·fade).
    - Proposed fix, not started: make `solid` return 1, so unlit organs stay opaque and only grey via `recede()`. Then check that no lit structure is hidden behind them (visibility and anchors tests, plus shots).
  - **urdail-biraketak 0.3:** a deliberate top-view cross-section with dark ghosts. Not touched.
  - **Early stages** (sarrera, heste-atalak, arnas-hastapena, zirkulazioa; gutModel): they sit in a faint glass embryo body (body 0.6). Judged acceptable, not touched.
  - **"no 3D" frames:** shots at atzeko-mesogastrioa 0.94 and behazun-xixkua 0.94 caught the "3D prestatzen" loading frame, probably harness timing. Not confirmed.
  - **Not looked at:**
    - sheet 4: area, area-hodiak, bitarteko-hestea, heste-lakioa, hernia-fisiologikoa;
    - sheet 5: peritoneo-egiturak, atzeko-hestea-eratorriak, kloaka, eratorrien-kokapena, irrigazioa.
    - Both sheets were just finished (C/before/4.jpg and 5.jpg) and I have not opened them.
  
  ## Sheets in C
  - before/1.jpg — old build: arnas-zuhaitza, sarrera, heste-atalak, arnas-hastapena, zirkulazioa.
  - before/2.jpg — mesenterioa, hestegorria, urdail-biraketak, poltsa-omentala, atzeko-mesogastrioa.
  - before/3.jpg — aurreko-mesogastrioa, duodenoa, gibela, gibel-lotailuak, behazun-xixkua.
  - before/4.jpg — area, area-hodiak, bitarteko-hestea, heste-lakioa, hernia-fisiologikoa (not reviewed).
  - before/5.jpg — peritoneo-egiturak, atzeko-hestea-eratorriak, kloaka, eratorrien-kokapena, irrigazioa (not reviewed).
  - sp1.jpg — software render of the new spec25 at 15 times, with magenta dots for the name points. This is the latest view of the new tree.
  - t1.jpg and t2.jpg — software renders of tree poses from close cameras (bud, split, lobes, ring close-up, back view).
  - me0.jpg and me1.jpg — mesentery before and after the cavity fix (software).
  - No after sheets yet.
  
  **Scripts in C:**
  - `rb.sh` — build and serve on 3133.
  - `stop.sh` — stop 3133.
  - `shoot.sh` — real shots: `PORT=3133 bash shoot.sh 14 <stages> <times> <cols> <width> [--vw W --vh H]`.
  - `spec.sh` — software render of a spec: `<sceneModule> <SceneExport> <modelModule> <fn> <times> <out.jpg> [cols]`. It copies a test into tests/ and removes it afterwards.
  - `any.sh` — software render of free poses from a jobs JSON such as t2.json.
  - `probe3.mjs` — fps probe.
  - Backups of the original week14 files: `before.*`, `lung-model.before.ts`.
  
  ## What the handover should say
  - The tree model now lives in tree-model.ts; lung-model.ts is only the colour table.
  - spec25 still needs real-GL review at 1440, 1024×768 and 768×1024, fps, and a check of the handover into `albeoloak`. Giving spec25 and spec26 a shared `site` would make that handover continuous.
  - The gut3d mesentery cavity change needs GL review and the visibility and anchors tests.
  - The foregut ghosting fix (`solid` → 1) is the next item worth doing.
  - The full filtered test list must be run before calling the task done.
  - The 3133 server and `.next-c` must be cleaned up at the end.
  - common.tsx was not changed.

---

# Topic 14 handover 2 (second agent, stopped at the 20:00 deadline, 2026-12-07)

C = `C:/Users/aitor/AppData/Local/Temp/claude/s/191098146479/scratchpad/C`

I had about 12 minutes of working time after reading in, on a machine at 100 % disk and under 1 GB free memory.
**I changed no source file.** Everything in the first handover (`C/HANDOVER.md`) about the code still holds.

## What was seen in real WebGL (first time for the new tree)

One production build (`.next-c`, built 19:42), stage `arnas-zuhaitza` at 1440 wide, six moments:
sheet `C/after/tree-1440.jpg`, raw PNGs `C/after/raw/arnas-zuhaitza_<t>.png`.

| t | what the shot shows |
|---|---|
| 0.05 | **no 3D picture at all** (no embryo of the fly-in, no model, no caption) |
| 0.14 | **no 3D picture**; the two names of step 1 are there, pointing at nothing |
| 0.30 | good: wall, orange foregut, blue tube down to the carina, two lung buds; names right |
| 0.45 | good: 3 + 2 lobar buds, small lobes starting round them |
| 0.55 | **no 3D picture**; names and the marks 1 2 3 / 1 2 are there, pointing at nothing |
| 0.66 | good: opaque pink lungs cut from the front, 3 lobes right and 2 left with fissures, segmental bronchi growing inside, no black, no glass |

**The three empty frames are the open question, and I could not settle it.** Two readings:
- harness timing: the shooter was taking about 30 s per shot because three other shooters and a vitest run were
  going at once; the shot may have been taken before the GL layer drew. The fly-in frame (0.05) is empty too, and the
  embryo of the fly-in does not depend on the tree model, which points this way.
- a real fault of the new stage. Against the timing reading: the before shots of the same stage, same harness, old
  build (`C/before/1.jpg`, five moments) all showed the model.

Until this is checked on a quiet machine, **treat `arnas-zuhaitza` as not verified, and possibly worse than before in
real WebGL**. First thing to do: `bash C/rb.sh`, open `http://localhost:3133/astea/14?etapa=arnas-zuhaitza&une=0.14`
and `&une=0.55` in a real browser, read the console, and reshoot with nothing else running.

What I judged in the three good frames (0.66 looked at full size):
- Reads clearly as lungs with the tree inside; the rebuild's idea works on a real screen.
- The back wall shows as a dark maroon slab (hex^2.2): it gives a body to lie on but is dull; a lighter, measured
  tone would lift it.
- The colour key at the top lies over the wall and the trachea's top at this camera.
- Growing tips of the segmental bronchi show a dark outline ring at their ends (small).
- Steps 4 and 5 (t > 0.7: full tree, larynx, C cartilages, the drawn-out ring) were **not seen** in WebGL.

Not seen at all: 1024×768, 768×1024, mid-movement beyond the above, fps, triangle counts on screen.

## `mesenterioa` (new cavity shell in gut3d.ts)

**Not seen in WebGL**: the shooter was stopped for the deadline before it reached the stage. Still only the software
preview (`C/me0.jpg` before, `C/me1.jpg` after). Its visibility and anchors tests have no result (see below).
Treat it as unverified; if there is no time to verify it, restoring `gut3d.ts` from `C/before.gut3d.ts` puts the stage
back exactly as it was.

## Tests

- `npx vitest run tests/topic14-tree.test.ts tests/visibility.test.tsx tests/anchors3d.test.ts -t "14"`:
  **3 files passed, 108 tests passed, 1221 skipped, 0 failed** (finished 19:48; log `C/tests1.log`). The filter is the
  text "14" in the test name, so it covers topic 14's stages, `mesenterioa` with its new cavity shell included.
- `npx tsc --noEmit -p .` fails with `TS6053 File '.next-b/types/cache-life.d.ts' not found` (and `validator.ts`):
  tsconfig.json includes another agent's build folder, absent at that moment. Not from topic 14's files.
- Typecheck of only `components/scenes/week14/**` and `tests/topic14-tree.test.ts` (`npx tsc --noEmit -p C/tsconfig.c.json`,
  the project's options): **0 errors**.
- eslint, mesh-guard, notes, registry-meta, belortzioak-links: not run.

## State left

- Server on 3133 stopped; `.next-c` deleted; no `tests/zz-*` of mine.
- `tsconfig.json` and `next-env.d.ts` show as modified in git (by builds, mine included: the md5 of their diff changed
  across my build). Left as they are.
- Disk had 1.8 GB free after the build.

## Not started (from the brief)

- The handover into `albeoloak`. Plan worked out, not written: give `spec26` a `site` (and an `arrive` line) whose
  `place` is spec25's own place (`sectionMatrix` with spec25's `where` values, as `placeOf` in common.tsx does)
  chained with `link('trunk', k, <acinus BRONCHUS point>, <a segmental bronchus of the right lower lobe in tree space>)`,
  k about 6 (acinus bronchus radius 0.2 against 0.033–0.043 in the tree). Only the incoming stage needs the `site` for
  the flight; spec25 can stay as it is, so its entry from `eratorrien-kokapena` does not change. `link` does not
  rotate, so pick a segmental bronchus that runs caudally like the acinus's (from [-0.34, 3.5, -0.22] to [-0.22, 2.72, -0.1]).
  Check with `flight.mjs` (`IDS=arnas-zuhaitza,albeoloak`), forwards and `--back`.
- The foregut stages' near-black unlit organs (`foregut-model.ts` `solid`/`fade`): not touched, on instruction.
- Before sheets 4 and 5: I looked only at `area` (`C/v.jpg`): its unlit organs are the same dark ghosts as the other
  foregut stages, and its 0.1 frame caught the "3D eredua prestatzen…" spinner. The other nine stages were not looked at.
- Rebuild time at t ≈ 0.72 (about 24 ms): not touched.

## New helpers in C

- `st.py <dir> <stage> <out.jpg> [cols] [width]`: all shots of one stage as one sheet, in time order.
- `tsconfig.c.json`: typecheck of the week14 folder alone.
