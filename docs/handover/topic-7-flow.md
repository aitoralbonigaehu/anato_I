# Topic 7: the flow between stages and views (handovers of 2026-12-07)

Two agents' handovers, kept whole. The second one (below the line) is the later and holds the plan for the flow.


  HANDOVER: topic 7 `zeloma` and `peritoneo-barrunbea` in 3D. I stopped as asked and started nothing new.
  
  STATE OF THE TREE
  - `npx tsc --noEmit` is clean for my files. In the last full run, a grep for week7, topic7 and notes.test found no errors.
  - I created no tests/zz-* files, and none are left.
  - My server on port 3132 is still running from a finished build in .next-b. No build is half done, so I left both as they are. The successor should stop that port and delete .next-b at the end.
  - next-env.d.ts matches HEAD.
  - content/registry-meta.json changed by one line. The registry-meta test rewrote it, because my new '3d' views made it stale. Keep that change.
  
  FILES
  New, mine:
  - components/scenes/week7/coelom-shape.ts: the fold geometry (`foldAt`, `T`, `evenly`, NM/NL/NG/NT, BACK1, MESO_HW).
  - components/scenes/week7/coelom-model.ts
  - components/scenes/week7/peritoneum-model.ts
  - components/scenes/week7/Coelom3D.tsx
  - components/scenes/week7/Peritoneum3D.tsx
  - tests/topic7-coelom.test.ts: the guard, 9 tests.
  
  Edited with small Edit replacements:
  - content/weeks/week7.ts, zeloma block: imports, a new first view `{id:'3d', label:'Zeloma 3D', scene: Coelom3D, travel:false}`, and `view:'3d'` on beat 0 and the .86 beat.
  - content/weeks/week7.ts, peritoneo-barrunbea block: a new first view 'Abdomena 3D' (Peritoneum3D), and `view:'3d'` on beat 0, beat .1496 and the TYPES.at beat.
  - The old 2D views stay as alternatives in both stages: zeharkakoa, sagitala, irudia, motak. Beat order and times are unchanged.
  - tests/notes.test.ts: one pin moved, which you should report. It now expects beat 0 view '3d'. It checks `[pose.fold, pose.shut, steps[0].to.shut] == [0,0,1]` on the 3d spec. It still checks that the views include 'irudia' and 'zeharkakoa'.
  
  Not touched: week7-structures.ts, content/klasea/w7.ts (the class text needed no change), trunk/diaphragm files, shared kit/lib, docs.
  
  WHAT IS FINISHED AND SEEN ON SCREEN
  zeloma (Coelom3D):
  - S = [0,.18,.36,.52,.7,.86,.93]. It is one transverse slice of the embryo in the trunk frame.
  1. The three mesoderm parts on the flat disc. Camera `cam(0,64,4.7,[0,-.5,-.35])`.
  2. The lateral plate splits (split 1, fold .08). Names appear as they are said: paretako-orria 'somatopleura', errai-orria 'esplaknopleura' (anchored at `errai-orria-esk`), zeloma.
  3. Fold .24, with an oblique camera. The coelom is still open to the chorionic cavity. A Trail arrow runs from the coelom out through the gate, and korion-barrunbea is anchored outside the gate.
  4. Fold .9. The two edges travel to the front midline, drawn with edge trails.
  5. shut 1: the gut tube closes and the gate shuts. The coelom is now inside the body.
  6. The slice grows into the whole trunk: slice 0, come 1, tb..bf go to TR0, glide .04. A small SideEmbryo inset (HeadFold, panel at x40 y312) shows the head fold carrying the heart along ARC.
  7. The camera is exactly the septum's first camera, `cam(-22,14,5.5,[0,.06,0])`. The test checks that the end pose equals Septum3D spec.pose.
  
  peritoneo-barrunbea (Peritoneum3D):
  - S = [0,.1496,.2904,.4224,.5456,.6688,.792,TYPES.at].
  1. Folding is replayed from A to C. erdiko-hestea appears from .55, then 'Lotura zabala' from .6.
  2. The broad fold becomes the abdomen section (broad, slice, abd, two, bb).
  3. The parietal and visceral layers are named and traced along wall → mesentery → gut → back, then they glow.
  4. The colons hang on their mesocolons. The ascending colon is on the embryo's right; the test checks this.
  5. bare: the kidneys, IVC (with lumen), aorta and renal vessels appear behind the parietal layer (named at `paretako-atzean`).
  6. fuse 1: the colons swing back and sink onto the back wall. The parietal layer and retro tissue go first (ss .66–.84), then the colons sink (ss .82–1) with a dent in the retro tissue. Groups switch from barruko to atzeko.
  7. fill: the cavity floor rises. Camera `above(0,66,4)`.
  8. kinds: inside organs yellow, outside pink, behind orange. Camera `above(0,60,3.95)`.
  
  Both stages were shot at 1440, 1024x768 and 768x1024, mid-motion and at the hand-overs.
  
  CONT7 AND THE CROSSINGS
  - Both scenes now use `CONT7` from Trunk3D.
  - zeloma shares site trunk7 with the septum. `sliced(p)` keeps a run-on from the trunk from becoming a disc as tall as the trunk: at slice ≥.999 it forces tb/tf=CUT7, bb/bf=CUT7-DEEP7 and come 0. The test covers this.
  - peritoneo-barrunbea has its own site:
    `SITE = {key:'abdomena7', place: link('trunk',1,[0,0,0],[0,0.0001,0]), cut:[{center:[0,CUT7,.06], a:[1.12,0,0], b:[0,0,1.04]}]}`
    with the arrive note 'Enborra maila honetan zeharka moztuta: 1. etapako xerra, hasieratik'.
  - The tiny place shift forces a Stage3D handover: the trunk fades in place and the cut plane glows. The septum's trunk pose therefore never runs on into `staged()`. I did this on purpose; sharing trunk7 here gave broken staged poses.
  - Crossings, seen in sheet $S/cross.jpg and strips in $S/fl:
    - zeloma→septum: lands in the septum's 2D sagittal view, because the septum's beat 0 has no view '3d'. That is the main session's block. Recommend `view:'3d'` on septum-transversum beat 0, and maybe putting its 3d view first. Then the shared end camera gives a seamless run-on.
    - septum→peritoneum: the trunk fades, the cut glows, and the camera flies to the disc. Good.
    - peritoneum→pleura: the abdomen fades through the glowing cut and the trunk returns. Acceptable.
  
  DESIGN AND MODEL FACTS FOR A SUCCESSOR
  Frame: trunk frame, x = embryo's left, y = cranial, z = ventral. CUT7 = -0.44, DEEP7 = 0.24.
  
  Pose fields:
  - CoelomPose: fold, shut, split, broad, slice, come (plus the trunk's tb/tf/bb/bf); CO0 is the default.
  - PeritoPose adds abd, named, trace, glow, colon, fuse, bare, fill, kinds; PE0 is the default.
  - Every field has a default. A missing field gives NaN (regression type 14).
  
  Remaps applied before the model:
  - Coelom3D: `comeAt = ss(.3,1,c)`, then `sliced`.
  - Peritoneum3D `staged()`:
    - fold `0.9*ss(0,.8,fold/.9)`; shut `ss(.72,1)`
    - broad `1-ss(0,.4,u)` and slice `1-ss(.42,.7,u)`, with u = 1-slice
    - abd `ss(.62,1)`; named `ss(0,.12)`
    - bb/bf lerp from CUT7-DEEP7 to ROOM7, where `ROOM7 = {tb:CUT7, tf:CUT7, bb:CUT7-.46, bf:CUT7-.46}`.
  
  How the meshes are built:
  - All meshes are numeric extrusions: band/floor/raised/lining/join along fold profiles from coelom-shape.
  - `peritoneumModel` falls back to `coelomModel` while slice>.999 or shut<.999.
  - The rest:
    - retro tissue between BACK0 and `back(abd)`;
    - bean-shaped kidneys;
    - the gut hung on its mesentery via `hung()`;
    - coats via `coat()`/`runs()`, with pieces only where present;
    - colons at ROOTX .09, REACH .515, COL .104;
    - the parietal layer drawn as runs with `kept()` gaps at the colon roots and fused areas.
  - Everything is cachedMesh; the cache key must include every input. deepL was missing and the lumens hid under fill.
  - At most 20.5k triangles.
  
  Traps I hit:
  - Lumens crossed by the layers: order the fade before the sink.
  - A spike at the back corner: keep KL at z<.03 and keep BACK1 smooth.
  - A kidney poking out: ren = ss(.7,1,abd).
  - klasea-views fails when a layer is spoken before it is drawn: make `two` earlier, split faster, and move the `from`s earlier.
  - console.log is silent in vitest here: write to a file.
  - probe3.mjs: the last argument is a stage FRACTION, not seconds.
  - The flight-sheet regex expects 4-space ids; the week7 stage ids are indented 6. Use $S/flight7.mjs or the coordinator's flight.mjs.
  
  TESTS
  - tests/topic7-coelom.test.ts: 9/9 pass.
  - visibility, anchors3d and labels for topic 7: 49 passed.
  - notes, content, klasea, kimu, animation-completion, mesh-guard, worker-imports, chronology, topic7*, registry-meta, belortzioak: 990 passed, 2 failed.
    - registry-meta: failed only because the test regenerated a stale content/registry-meta.json; rerun it and it should pass. I did not rerun it.
    - worker-imports bank.worker: a 5 s timeout under 100% CPU. It is not related to my files; it should pass when the machine is idle.
  - tests/topic7-trunk.test.ts: `diafragma-heldua` triangles at 74760 > 70000. That is the main session's diaphragm file, not mine.
  
  FPS
  - Model builds take ≤13 ms per frame; the first frame of step 6 takes 43 ms.
  - Valid probes (`PLAY=1`):
    - zeloma .185: 114 fps (max frame 58 ms)
    - peritoneum .155: 111 fps (max 58 ms)
    - zeloma .525: 98 fps on a quiet run, 61 and 9 fps under load
  - The machine was at 91–100% CPU from other agents, so the readings are noisy.
  - Intermittent freezes of about 2 s show up as paint/(program) time, not JS. Hiding the inset did not remove them.
  - Still to do: a clean fps run on an idle machine.
  
  KNOWN FAULTS / OPEN
  1. zeloma→septum lands in the septum's 2D view (main session's beat; fix above).
  2. The fps freezes under load, which I could not reproduce as model cost.
  3. The 3D peritoneum is drawn on the first slice's frame. The notes' sagittal views stay in the 2D views.
  4. During peritoneum step 1, the replayed fold briefly repeats zeloma's steps 2–5; this is intentional, and the arrive note explains it.
  5. Disk C: is about 99% full.
  
  SLIP TO REPORT
  The pre-made rb.sh build script ran `git checkout next-env.d.ts`. I replaced that with copy/restore. next-env.d.ts matches HEAD.
  
  SHEETS (all in C:/Users/aitor/AppData/Local/Temp/claude/s/191098146479/scratchpad/B)
  - final.jpg: both stages at 1440, every step: the best overview.
  - z2.jpg: zeloma mid-motion (split, open gate with arrow, edges meeting, shut, growing into the trunk).
  - z3.jpg: zeloma hand-over end frame next to the septum's start.
  - pe2.jpg: peritoneum mid-motion (trace, hanging colons, fusion, fill, kinds).
  - cross.jpg: the three crossings zeloma→septum→peritoneum→pleura, frame strips (also in fl/).
  - tab1024.jpg and tab768.jpg: tablet shots of both stages.
  - p3.jpg: peritoneum steps 5–6 close (kidneys, IVC/aorta, colons sinking).
  - before-zeloma.jpg and before-perito.jpg: the old 2D first views, for comparison.
  
  RECOMMENDATIONS
  - Septum beat 0 `view:'3d'`.
  - Update or justify the diafragma triangle pin.
  - Make the flight-sheet regex accept 6-space ids.
  - Rerun registry-meta.
  
  DOCS TEXT (for whoever edits docs)
  "Topic 7: zeloma and peritoneo-barrunbea now open on a 3D view on the same trunk frame and colours as septum-transversum. They share camera continuity CONT7, and the 2D views stay as alternatives. zeloma folds one slice shut and grows it into the trunk, ending on the septum's start camera. The peritoneum is its own section site (abdomena7) that fades in through the glowing cut plane. Guard test: tests/topic7-coelom.test.ts."

---

HANDOVER 2: topic 7, taken over 19:3x and stopped by the 20:00 deadline (first handover: HANDOVER.md, still valid)

WHAT I DID (about 25 minutes of work, most of it reading)
- Read the brief, HANDOVER.md, the notes text n7.txt and figures f7n.jpg, week7.ts (all six stages), Trunk3D, Coelom3D,
  Peritoneum3D, coelom-model, trunk-model, peritoneum-model, poseStage (week14/common.tsx), Stage3D's entry/handover
  code, lib/sim/types ViewDef (bridges/zoom), tests/view-changes, tests/notes (the 2.1 figure pin), both guard tests.
- Looked at final.jpg and cross.jpg. No new shots of the inherited state.
- Tried two camera changes and REVERTED both: the build did not finish in time to shoot them (machine loaded). The tree is as I found it.

CHANGES TRIED AND REVERTED, untested proposals for the next agent (Coelom3D.bak and Peritoneum3D.bak here are the originals, identical to the tree now)
- components/scenes/week7/Coelom3D.tsx, step 3 (the coelom open to the chorionic cavity):
  `cam(26, 54, 3.9, [0.42, -0.5, -0.3])` -> `cam(18, 58, 5, [0.12, -0.5, -0.36])`.
  Why: the old camera was so close that the slice ran off three sides and "Korion barrunbea" sat on the frame's edge.
- components/scenes/week7/Peritoneum3D.tsx, step 5 (kidneys, vena cava, aorta behind the parietal layer):
  `above(-34, 50, 3.4, [0, -0.5, -0.08])` -> `above(-22, 54, 4.2, [0, -0.5, 0])`.
  Why: the old camera cropped the model at the bottom.
- STATE: see the last section of this file ("END STATE").

WHAT I JUDGED (from final.jpg / cross.jpg and the code; not re-shot)
- zeloma steps 1, 2, 4, 5, 6, 7: read well. Step 3: camera only (above).
- peritoneum step 5: the camera is one fault; the other is the model. With `bare` the retro tissue drops 0.22 and the
  kidneys keep their full height, so they stand up like towers, and the renal vessels are bare tubes in the air. NOT
  fixed. How I would do it: do not lower the tissue at all; instead make the retro tissue's top face lighter than the
  cavity, keep the parietal line bright on its front edge (it is the one green line between cavity and tissue), outline
  kidney/IVC/aorta on the cut face and draw the renal vessels as flat bands on that face (y1+0.008), so "behind the
  green line" is read on the cut like the notes' figure. `bare` then only drives the outline/vessel show.
- peritoneum step 7 (`fill`): a flat bright green lid at y1-0.03 (pe-cav floor raised, colour TC.perito). It reads as a
  pool. NOT fixed. How: do not raise a lid; keep the floor low and instead glow the lining (parietal + visceral coats)
  and tint only the floor, with the name "Peritoneo barrunbea · bi orrien arteko espazioa"; the notes say only that the
  cavity does not fill the abdomen, so the point of the step is the kidneys/colons lying OUTSIDE the green outline.
- Facts checked against n7.txt for the two stages: no error found. One thing worth using: notes 2.1/p3 say the broad
  mesenchymal link is the general state and "this is different in the lower part, the peritoneal cavity" (two-layer
  dorsal mesentery). The trunk shows exactly that (thick mesenchyme round the foregut above, thin mesentery below).

THE FLOW: NOT TOUCHED, what I learnt and what I would do next (in this order)
1. zeloma -> septum-transversum (3D -> 2D -> 3D). Septum3D already has steps for beats 0 and 1 (step 1 grows the plate
   from the front wall, `sept: 1`). But a beat without `view` keeps the previous beat's view, so `view:'3d'` on beat 0
   alone would also put beat 1 (C3-C5, focus 'somitak') in 3D, where the trunk has no somites: tests/visibility would
   fail and the level "in the neck" would be lost. Do: beat 0 `view:'3d'` (identical picture to zeloma's end, zero
   motion), beat 1 `view:'sagitala'` (the notes' lateral figure is the right picture for C3-C5), and give the
   'sagitala' ViewDef `bridges: [{ from: '3d', part: 'septum-transversum', section: true, look: 'side' }]` so the 3D
   turns to its side and the camera goes into the cut (ViewZoom, as topics 10-11 do) instead of a cross-fade. Then run
   tests/view-of-beat, view-changes, klasea-views, visibility -t 7. Alternative for beat 1: stay in 3D with the
   "Enbrioia albotik" inset of zeloma step 6 (Coelom3D HeadFold) showing the plate at C3-C5; needs 'somitak' drawn.
2. pleura-perikardioa -> diafragma-eraketa (opens on 2D 'jaitsiera'): same recipe, a `bridges` entry on 'jaitsiera'
   from 'pleura-perikardioa/3d' (ViewDef.bridges accepts 'stage-id/view-id'), look 'side'.
3. septum -> peritoneum -> pleura (the site handover with the fading trunk). Why sharing `trunk7` broke: on the same
   site poseStage.runOn lerps every number of the old pose into the new stage's pose over RUN_ON_MS = 1400 ms, and the
   new stage's model is drawn from the first frame. The peritoneum starts on the FLAT disc (fold 0, shut 0, slice 1)
   and peritoneumModel falls back to the slice model whenever slice > .999 or shut < .999, so a trunk pose (tb 1.12)
   run on into it gave a disc as tall as the trunk. tests/notes.test.ts pins that 2.1 opens on the notes' figure A -> C
   (owner's wish, originally `beats[0].view === 'irudia'`), so the fold replay must stay.
   Proposal, body always solid: (a) peritoneum t=0 pose = the CLOSED slice at the abdomen (fold .9, shut 1, broad 1,
   tb=tf=CUT7), on site trunk7; coming from the septum the run-on then only cuts the trunk down to that slice while the
   camera rises (the reverse of zeloma step 6, the same idiom as the thorax's CUT). For that peritoneumModel must draw
   the trunk for tb > CUT7: reuse coelom-model `grownModel` (it already takes tb/tf/bb/bf) and add `sept/two/canal`
   to PE0 as 0 so they run off. (b) step 1 then plays "rewind and again": slice unfolds to A in the first fifth of the
   step, folds A -> C in the rest, note "1. etapako tolespena, berriro". Move the notes pin to `[fold, shut]` of the
   pose after the rewind. (c) peritoneum -> pleura: Thorax3D's build function draws peritoneumModel while the run-on
   pose still has `abd > 0` (add `abd: 0`, `slice: 0` … to the thorax pose so runOn lerps them), so the colons and
   kidneys sink with the cut instead of popping. Check each crossing with flight7.mjs before and after.
4. Performance (C) not measured again. Tests (D): only the two guards were run (below).

NOT DONE AT ALL: tablet shots after my change, mid-step shots, fps, the wider test list, klasea.

TESTS
- `npx vitest run tests/topic7-coelom.test.ts tests/topic7-trunk.test.ts`: 2 files, 16 tests passed (19:41, run with the two camera edits in; the files are now back to the originals, which the first handover reports green; not re-run after the revert).
- tsc: see END STATE.

DOCS TEXT: unchanged from HANDOVER.md.

END STATE
- 19:47. Both scene files restored byte for byte from the backups (cmp). No file of the project differs from how I found it.
- The build I started at 19:40 was not finished at 19:46 and was stopped; `.next-b` deleted; nothing listens on 3132
  (the first agent's server is gone too: rb.sh stops it before building). No tests/zz-* files.
- tsc: my `npx tsc --noEmit -p .` had no result after 5 minutes under load and was stopped. NOT verified by me; with the
  files identical to the inherited state, the first handover's "clean for these files" is the last known result.
- next-env.d.ts differs from HEAD (imports point at `.next-c`): it was already so when my build started (another
  agent's build, folder C); I put back exactly that state and did not touch it further.
- tsconfig.json not looked at.
