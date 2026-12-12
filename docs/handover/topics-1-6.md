# Handover: topics 1–6

## State on 2026-11-30 — READ THIS FIRST

Owner's added rules for 1–6 (2026-11-30): follow the notes' own figures (the docx images) — the goal is the easiest
possible understanding; where 3D adds nothing, improve the 2D instead.

**Topic 1 now complete in 3D (checked on headless shots at 1440 and 1024×768; 177 topic-1 tests pass):**
- `ernalkuntza`: on the same conceptus model (`FERT0` pose; fields corona, sperm, swim, enter 0..3, cortical,
  meiosis, pnMeet). Matches the notes' figures: sparse lavender corona with a haze, red zona while fertilisation
  shows, the winner crossing corona → zona (acrosome reaction, lytic enzymes) → fused membranes, cortical granules
  released, meiosis II ends with the 2nd polar body, pronuclei meet → zygote (camera ends on segmentation's first
  camera). Fertilization3D in Conceptus3D.tsx; 2D view kept second.
- `ibilbidea`: new `tract-model.ts` + `Tract3D.tsx`. Uterus and tube cut in the frontal plane (layers on the cut,
  cavity + cervical canal, fundus/body/cervix regions; tube opened: interstitial, isthmus, ampulla, infundibulum,
  fimbriae), ovary whole with the mature follicle → corpus luteum. The topic's own conceptus model travels inside
  the tube, posed by day (`conceptusPoseAt`, keyed `CPOSE`; every field keyed at day −1), stations 1–6 as the
  notes' route figure, day + cell counter. Implantation: the blastocyst tips its embryonic pole into the posterior
  wall. Site `tract` links the ampulla's conceptus to the conceptus model (flight into the same cell going on).
- `stage-sheet.mjs`: `--stages` is now the list itself (topic 1–6 stage ids are indented deeper).
- `terminoak` stays 2D (planes/axes schematic) — low-priority polish only.

**Topic 2 (subagent, 2026-11-30, reviewed on its shots):** all four stages open on a 3D first view on one
half-cut model (`components/scenes/week2/implant-model.ts`, scenes `Implant3D.tsx`, continuity `bigarren-astea-2`);
2D views kept second; beat `view:` pins removed. Details and its open list: `docs/handover/topic-2-3d.md`.

**Topic 3 (2026-11-30):** `gastrulazioa` has a 3D first view on a new disc model
(`components/scenes/week3/disc-model.ts`, scene `Disc3D.tsx`, continuity `hirugarren-astea`), as the notes' block
figure: the disc with the amnion cut near its edge and the yolk sac; seen whole from above for the streak, groove,
node and pit; the transverse cut (`cut` pose field) sweeps in for the cells: surface cells slide to the midline,
bottle cells, the endoderm wave pushing the hypoblast aside, mesoderm star cells spreading, ectoderm. Beat `view:`
pins removed in that stage. Next on the SAME model: `mesodermoa-hedatzen` (cranial/lateral spread, membranes with
no mesoderm, prechordal plate — needs a sagittal cut field), `notokorda` (process → plate → notochord),
`alantoidea-eta-hazkundea` (pear shape, connecting stalk, allantois). The villi stages stay 2D (they read well).

**Topic 4 (2026-12-07):** folding, neurulation and brain vesicles are in 3D on one model; see `topic-4-todo.md`.

**Topics 5–6 (2026-12-07):** topic 5 has the 28–32 and 42–56 day embryos and the fetus of weeks 9–38 in 3D; topic 6 has
the term placenta. See the top of `topic-5-todo.md` and `topic-6-todo.md`. `tests/anchors3d.test.ts` skips no topic now.

**Topics 4–6, old plans:** the 2026-11-30 subagents had 15 minutes (deadline 20:00) and left plans only, no code:
`docs/handover/topic-4-todo.md` (3D folding + neurulation first), `topic-5-todo.md` (3D on lib/three-d/embryo5 for
`enbrioia-28-32`, fix Embryo56 close-up, FetusFigure limbs as opt-in), `topic-6-todo.md` (3D placenta faces, then
membranes/decidua cutaway).

**Tests:** `tests/anchors3d.test.ts` now runs topics 1–3 (was 1 only). Flight sheet across topic 1 not run yet.

## State on 2026-11-28

Goal (owner, 2026-11-28): bring the topic 1–6 simulations to the quality of the latest topics (3D models, one
body and one camera, docs/quality/3d-quality-bar.md). Topics 1–6 were all 2D until now.

**Done and looked at (headless shots at 1440, 1024×768, 768×1024):**
- Topic 1, stages `segmentazioa`, `blastozistoa`, `habiratzea`: one 3D conceptus model
  (`components/scenes/week1/conceptus-model.ts`, scenes `Conceptus3D.tsx`), the first view of each stage; the 2D
  drawings stay as the second view. Same site (`conceptus`, continuity `lehen-astea-1`), so played on, each stage
  runs on from the last: zygote with pronuclei and polar bodies → every cell divides in two (1 → 32, static unit
  spheres placed by matrices) → compaction (mulberry morula) → cut in half: outer/inner cell masses → zona lost →
  fluid pockets fuse into the blastocoel → outer cells go out to the wall and flatten into the trophoblast shell,
  inner cells gather at the embryonic pole → a uterine-wall block cut by the same plane (endometrium: epithelium,
  stroma, glands, spiral arteries; myometrium; perimetrium) → the blastocyst rises embryonic pole first and its
  trophoblast presses between the epithelial cells.
- HUD kept from 2D: the cell-count trail (`CellTrail`, driven by the model's divisions), days since fertilisation,
  the tube minimap (bottom right, scaled 0.8).
- `ModelView` (`week10/Heart3D.tsx`) takes `axes: null` (no body axes for a ball of cells).
- `tests/anchors3d.test.ts` now also checks topic 1 (passes).

**Changed but not yet seen on screen:** nothing.

**Owed (highest value first):**
1. Topic 1 `ernalkuntza` on the same model (oocyte, corona radiata, zona, sperm, cortical reaction) so the story
   runs on from fertilisation into cleavage; `ibilbidea` as a 3D tract with the conceptus travelling (site for the
   conceptus inside it); `terminoak` can stay 2D (planes/axes schematic).
2. Topic 2 (implantation, bilaminar disc, lacunae, yolk sacs): continue the topic 1 wall block and blastocyst.
3. Topic 3 (gastrulation: 3D disc with streak and node, cells ingressing; villi), topic 4 (folding and
   neurulation in 3D), topics 5–6 (external form, membranes and placenta).
4. Flight sheet (`scripts/quality/flight-sheet.mjs 1 … --stages segmentazioa,blastozistoa,habiratzea`, forwards and
   `--back`) not run yet. Note: `stage-sheet.mjs` lists stage ids by 4-space indentation and finds topic 1's
   structures, not its stages (its stages sit at 6 spaces); pass `--stages` or use another shooter.

Known unrelated failures at this date: notes 7–8 (3), labels topic 9 (2), visibility topic 7 pleura step 8,
anchors3d topic 17 `lehen-arkua-kartilagoak` step 2 (meckel-kartilagoa behind baraila).

---

## Earlier: 2026-10-12 hand-off

Topics 4–6 were worked by one agent; topics 1–3 were handed over to it at the end (see `docs/handover/topics-1-3.md`
for what landed there). Only topic 6 got real work; topics 5 and 4 got no visual changes. Nothing is committed.

## Tests at hand-off

- `npx tsc --noEmit -p .`: clean.
- `npx eslint` on scenes week4, week4-meso, week5, week6 and content week4/4b/5/6: clean.
- `tests/labels.test.tsx`, full run: weeks 1, 3, 4, 5, 6 green. Still failing in weeks 1–6:
  - `2. astea > eguna-13 / mozketa` and `eguna-13 / biloxkak`: 5000 ms timeouts under machine load only
    (files untouched; the shared `Cells` component is slow). Fix: a per-test timeout, or speed up `Cells`.
  - Outside scope, same run: `8. astea > kondrokraneoa / goitik`, `gorputz-adarrak / hastapena`.
- `tests/visibility.test.tsx` for topics 4–6: green.

## What landed in topic 6

- **Uterus (sagitala):** fuller abembryonic villi on the smooth chorion (24 villi, varied length).
- **Sac (biloxka-askeak: korion-zakua, zirkulazioa):**
  - The fetus is the topic 5 `FetusFigure` (months 2 → 4), not a blob. The amnion grows to fill the chorionic
    cavity and the yolk sac shrinks into the crescent, as the notes describe.
  - The stalk and cord flare into the chorionic plate. The two umbilical vessels touch, so they read as one band.
  - The plate's arterial and venous rings sit side by side. The spiral arteries and veins are thicker, so their
    dots sit inside them.
  - `karena-mugaren-meheketa` is a Mark (a process), not an outline.
  - The thin circulation "Sinzitioa" label was removed.
  - Right-column names start below the scene tools (y ≥ 230).
  - The stage 1 anchor rows went from 17 to 6.
- **Villus:**
  - The long section is unframed tissue, and step 5 zooms in on the stem's layers.
  - In the cross-section (zeharkakoa), each step now differs.
  - The intervillous-space name was moved out from under the tools.
  - `endotelioa` was removed from the long view: it is thinner than a dot there, and is named in the cross-section.
- **Placenta (funtzioak):**
  - Molecule piles build up per row as each exchange happens, so the steps move.
  - `karena-muga` is now a span bracket across sinzitio → endotelio, whose layer Parts carry `groups={['karena-muga']}`.
- **Amniotic (likido-amniotikoa):** a volume gauge, secretion droplets, the swallowing loop, and the AFP tube.
- **Silent test (W6):** the baseline was 23 `!!` and 14 `! ` across 51 steps. The last run was 16/18/17, but it was not re-run after the final Sac, Villus and Placenta edits.

## Batch 2 (resumed): week 6 dots and span brackets, finished

The official anchor audit (`/dev/frames?anchors=1&w=6&s=0` and `&s=1`) now shows **0 rows** for stages karena-muga and biloxka-askeak. Before this batch they had 28.

- **Cross-sections (zeharkakoa, karena-muga):**
  - `karena-muga` is now a span bracket from just under the syncytial surface to the middle of capillary A's endothelial wall (`barrierSpan`, Villus.tsx).
  - The four layer Parts carry `groups={['karena-muga']}`.
  - The exchange molecules are `pointerEvents="none"`.
- **Long section (biloxkak):**
  - `TreeTissue` and `TreeVessels` (week3-villi/tree.tsx) take optional `groups`. They are used only by week 6, so week 3 is unchanged.
  - The decidua and arteries carry the maternal part; the trophoblast, mesoderm, plate and villous vessels carry the fetal part.
  - `karenaren-ama-atala` now has its dot on the decidua at (620, 25), so its leader no longer crosses the leader of `endometrioa`.
  - `karena` is a span bracket up the middle anchoring villus, from the plate to the decidua (left column).
  - The right stem villus has a faint body Part, so `biloxka-tertziarioa` has a body to be named on.
  - The endothelial nuclei are grouped with the capillaries.
  - The connective-core dot in the close-up sits above the capillary loop.
- **Sac (korion-zakua, zirkulazioa):**
  - The umbilical vessels are offset along the cord's normal, so they always touch.
  - The vessel dot sits on their seam.
  - The artery and vein dots sit on their centre lines.
  - The thinning Mark is a pool of light with no rim.
- **Not done (left for next time):** the static steps (karena-muga #5, biloxka-askeak #1–3, #5 and #6, aterminoa zirkulazioa #6), and the dots of stages 2–6 (not re-audited).
- **No registry spans were added:** the groups approach covers week 6 without changing the focus lighting in week 3.

## Topic 6 items still open

1. **Static steps.** The last silent run flagged:
   - karena-muga #1 and #3/#5;
   - biloxka-askeak #1–#3, #5 and #6;
   - korion-hostotsua #2–#5;
   - kotiledoiak #2, #3, #5 and #6;
   - aterminoa #1, #2, #6 and #8–#10;
   - zilbor-hestea #1–#4, #6 and #8;
   - likido-amniotikoa #2, #4–#8.

   The silent test needs a re-run first: that run predates the Villus push-in.
2. **Anchors in stages 2–6:** Uterus sagitala, kotiledoiak, aurpegiak, aterminoa zirkulazioa, Cord and Amniotic. The last full audit, before this batch, had about 70 rows there.
3. **Registry spans:** consider `spans` for `karena` (fetu → ama) once its Uterus dot labels are converted to brackets.
4. **`docs/visual-plan-4-6.md`:** add the after-numbers.

## Topics 5 and 4

No new work; their label tests are green. Anchor audit counts before any fixes: W5 116, W4 201. The composites to convert are somatopleura and splanchnopleura in the week4-meso folding sections.

## Topics 1–3 resume list, highest study value first

See `docs/handover/topics-1-3.md` for the detail.

1. **gastrulazioa/biak:** clutter and overlapping names in the dual view. Then the camera jumps in 2-astearen-amaiera and gastrulazioa/goitik, and re-check diskoa for duplicate steps.
2. **Week 3 anchor leftovers:** Shell.tsx and Circulation.tsx anchors, and the biloxkak capillary ring. Dorsal views of span wholes need an audit exemption.
3. **Topics 2 and 1:** not started (W2 78 and W1 65 anchor rows), plus the eguna-13 timeouts.

## Tools

The `/dev/frames` pages run against the shared dev server, which was on **:3007** at hand-off (:3000 was down).

`/dev/frames` renders every beat in every view, so steps can look identical in views that a beat doesn't use. The silent test (`?silent=1&w=N`) uses the real views.
