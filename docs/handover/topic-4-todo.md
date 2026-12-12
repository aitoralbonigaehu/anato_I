# Topic 4 (week 4, "Garapenaren laugarren astea") — upgrade to the topic 10–19 standard

Status at 2026-12-07: **`tolespenak`, `neurulazioa` and `burmuin-bexikulak` have a 3D first view** on one shared model;
the 2D views stay as alternatives. `gandor-neurala` stays 2D on purpose. Uncommitted.

## The 3D model (2026-12-07)

- `components/scenes/week4/fold-model.ts`: one analytic embryo. Every layer is an ellipsoid cap that closes (`head`, `tail`,
  `lat`), the C bend comes last. Each half is cut at its own station (`near`, `far`): near gone = figure 2, both at one
  station = figure 9, near at the middle = both sections on one block.
- `components/scenes/week4/Fold3D4.tsx`: the three stages, one site (`fold4`) and one continuity key, so the camera never cuts.
- The amnion is sized from the body inside it (the body lengthens before it bends; with fixed sizes the head came through).
- Speed: a sheet's uncut half is kept by name (`GRIDS`), so a sliding cut only re-clips; `HITS` are the coarse pointing copies.
  Keep the amnion's points along its profile (36 × 34): fewer show as a polygon.
- Guard: `tests/fold-model.test.ts` (faces turned right, no NaN, the body inside the amnion, untouched sheets reused).
- Playback on the production build, real GPU, 28 s: `tolespenak` 86–92 fps with 8–11 frames over 50 ms on a busy machine
  (topic 3 `gastrulazioa` the same day: 93–110 fps, 3–8 frames).

Done later on 2026-12-07 (figures 2 and 3 names):

- "Enbrioiaren kanpoko zeloma" is a plain mark (an empty space) in the `tolespenak` step at 0.66, left of the yolk sac.
- "Bihotz goragunea" and "Belarri plakoda" are named in the last `neurulazioa` step. With `opts.plate` the heart bulge is a
  relief of the skin (`swell`, `HEART`), and both patches are own items (`bulge`, `otic`) in the skin's groups, so they light
  with it. Ids `bihotz-goragunea`, `entzumen-plakoda` (shown as "Belarri plakoda"), added to the stage's structures.
- `burmuin-bexikulak` last step: camera `cam(-100, 14, 5, [0, -0.5, -0.16])`; at 768×1024 the left names stay clear of the brain.
- Seen at 1440, 1024×768 and 768×1024 (0.7 and 0.98 of each stage).

Done 2026-12-07 (seen on screen at 1440): "Tarteko hestea" (sub "erdiko hestea") in `tolespenak` steps 5 and 8, "Amnios moztua"
on the cut amnion edge and "Tolesdura neuralak / edo tolespen neurala" in `neurulazioa` steps 2 and 3 (`Fold3D4.tsx`).

## Scope and ownership

- Edit only: `content/weeks/week4.ts`, `components/scenes/week4/**`, this file.
- Mesoderm/somites live in a sibling (`content/weeks/week4b.ts` / `components/scenes/week4-meso/`); not owned here.
- Other sessions work on topics 1–3, 5, 6 in the same checkout at the same time.

## What exists (content/weeks/week4.ts, 2D only)

| Stage id | Title | Views (all 2D) |
|---|---|---|
| `tolespenak` | Zeharkako eta zefalokaudal tolespenak | `sagitala` (FoldSagittal.tsx), `zeharkakoa` (FoldTransverse.tsx) |
| `neurulazioa` | Neurulazioa: plaka neuraletik hodi neuralera | `zeharkakoa` (NeuruSection.tsx), `dortsala` (Neurulation.tsx) |
| `burmuin-bexikulak` | Burmuin-xixkuak eta ornomuina | `dortsala`, `laterala` (BrainVesicles.tsx) |
| `gandor-neurala` | Gandor neuralaren migrazioa eta eratorriak | `zeharkakoa` (CrestSection.tsx), `eratorriak` (NeuralCrest.tsx) |

Structures: 35 entries (tolestura-kraneokaudala … aurpegi-hodi-muskulu-leuna). Quiz: 7 questions (`w4-q-*`).
Last known tests (topics-1-6.md): labels weeks 4 green, visibility topics 4–6 green; anchor audit W4 = 201 before fixes.

## Notes figures (corrected PDF, 12 pages)

Extracted with PyMuPDF to the session scratchpad (`t4fig/pNN_k.png`, not durable — re-run: open the PDF with `fitz`,
save every image ≥120 px wide). Captions:

| Fig | Page | Caption | Matching stage/view now |
|---|---|---|---|
| 1 | 1 | Enbrioiaren zeharkako tolespena | tolespenak / zeharkakoa |
| 2 | 1 | Enbrioiaren tolespen zefalokaudala | tolespenak / sagitala |
| 3 | 2 | Ektodermoaren garapena, neuroporoak | neurulazioa / dortsala |
| 4 | 3 | Gandor neuralen migrazioa | gandor-neurala / zeharkakoa |
| 5 | 3 | Diskoaren zeharkako tolespena | tolespenak / zeharkakoa |
| 6 | 5 | Zeharkako mozketa (mesodermo motak) | week4-meso (not owned) |
| 7 | 6 | Somiten agerpena | week4-meso |
| 8 | 7 | Somiten paretak | week4-meso |
| 9 | 8 | Diskoaren tolespenak | tolespenak (both views) |
| 10 | 9 | Plano horizontaleko tolespena (goian atzekoa, behean …) | tolespenak / zeharkakoa |
| 11 | 10 | Bitelo zakua inbaginatzen | tolespenak / sagitala |
| 12 | 11 | Endodermoaren eratorriak. Hestea | tolespenak / sagitala (fore/mid/hindgut) |

Name check against `components/scenes/week4/**` + `content/weeks/week4.ts` (grep, 2026-11-30). Figures 2, 3 and 9 were looked at:

- Fig 2 (cephalocaudal A–D) names present: mintz bukofaringeoa, prosentzefaloa, notokorda, kloaka-mintza, bihotza,
  buruaren/buztanaren tolespena, aurreko/atzeko hestea, hodi onfalomesenterikoa, alantoidea, zilbor-hestea,
  bitelo-zakua, amniosa. **Missing as names:** "Tarteko hestea" (app says "erdiko hestea" — show both, notes word
  first), "Enbrioiaren kanpoko zeloma" (only enbrioi-barruko-zeloma exists), "Tolespen neurala" (fig 2A label).
- Fig 3 (dorsal 22 / 23 days) **missing:** "Bihotz goragunea" (heart bulge), "Belarri plakoda", "Amnios moztua"
  (cut amnion edge). Present: tolesdura neurala, somita, aurreko/atzeko neuroporoa. → neurulazioa / dortsala, and
  the planned 3D neurulation model should show the heart bulge and otic placode as surface relief.
- Fig 9 (transverse A–D: notokorda, amnios barrunbea, ektodermoa, mesodermoa, mesodermo paraxiala, bitarteko
  mesodermoa, alboko mesodermoaren zeluarteko barrunbeak, aorta dortsala, ildo neurala, mesodermoaren pareta-orria /
  errai-orria, enbrioibarruko zeloma, endodermoa, somita) → tolespenak / zeharkakoa. Check each name in
  FoldTransverse.tsx (not done yet); colours there should match the notes: ectoderm blue, mesoderm red, endoderm yellow.
- Figs 1, 4, 5, 10, 11, 12 not yet opened.

## Plan of 2026-11-30 (1–3 done on 2026-12-07)

1. **`tolespenak` → new first view `3d` ('3D eredua')**: one 3D disc (ectoderm/mesoderm/endoderm palette from
   `lib/sim/palette`) that folds head, tail and both sides AT THE SAME TIME (the notes stress "aldi berean"),
   amnion wrapping over, yolk sac pinched into vitelline duct, gut tube (fore/mid/hind) closing, buccopharyngeal and
   cloacal membranes, cardiac area + pericardial cavity swinging ventral (~180°), allantois. Pattern:
   `components/scenes/week1/Conceptus3D.tsx` + `conceptus-model.ts` (poseStage from `components/scenes/week14/common.tsx`,
   `cachedMesh`, sites via `lib/three-d/place.ts link()`, continuity key). Camera keys from the named sides; cut
   plane optional so the sagittal 2D and transverse 2D stay as views 2–3. Build via exact profiles (mesh guard).
2. **`neurulazioa` → 3D view**: dorsal disc with neural plate → groove → folds → tube zipping from the middle
   (4th somite level) both ways, cranial/caudal neuropores closing (day 25 / 27–28), surface ectoderm closing over,
   neural crest cells peeling off the fold crests. One model, camera turns from dorsal to an oblique cut end.
3. `burmuin-bexikulak`: 3-vesicle tube is a candidate for a small 3D tube (pros/mes/rhomb + spinal cord); else polish 2D.
4. `gandor-neurala`: keep 2D (routes read better flat); polish to anchor rules (dots inside one structure, glow not rings).
5. Back-port: anchor audit (201), progressive names (said→shown), smooth camera between views, tablet shots.

## How to verify

- `npx tsc --noEmit` (look only for week4 paths).
- `npx vitest run tests/anchors3d.test.ts tests/visibility.test.tsx tests/labels.test.tsx -t "tolespenak|neurulazioa|burmuin-bexikulak|gandor-neurala"`
- `npx vitest run tests/mesh-guard*` when a 3D model is added.
- Shots (dev server already on :3000):
  `NODE_PATH=C:/Users/aitor/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules CHROME=C:/Users/aitor/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe node scripts/quality/stage-sheet.mjs 4 <dir> --gl gpu --stages tolespenak,neurulazioa --at 0.1,0.3,0.5,0.7,0.9`
  and again with `--vw 1024 --vh 768`.

## Log

- 2026-11-30 19:45–19:55: inventory, notes figures extracted and mapped, plan written. No code changes.
  Baseline: `npx vitest run tests/visibility.test.tsx tests/labels.test.tsx -t "4\. astea|tolespenak|neurulazioa|burmuin-bexikulak|gandor-neurala"`
  → 2 files, 64 passed, 0 failed (19:48). Anchors3d has no topic 4 entries yet (no 3D views).
  Open detail: in FoldTransverse.tsx the names come from `<Part id=…>` structure ids (e.g. `aorta-dortsalak`,
  `errai-orria`, `mesodermo-intraenbrionarioa`); fig 9's "mesodermo paraxiala", "bitarteko mesodermoa", "alboko
  mesodermoaren zeluarteko barrunbeak" still to be checked there (may live in week4b / week4-meso instead).
- 2026-12-07: 3D model and three stages built, seen at 1440×900 and 1024×768 (and partly 768×1024), guard test added.
- 2026-12-07 (later): figure 2/3 names in the 3D, `burmuin-bexikulak` tablet camera (see above).
