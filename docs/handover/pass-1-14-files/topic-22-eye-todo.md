# Topic 22 (eye, id 24) — what to improve next

Written 2026-12-07 19:50 in a 10-minute session. Source: reading the five models' code (`components/scenes/week24/*-model.ts`)
and the handover. NOT from pictures: no software render was taken and nothing was seen on a real GPU. Every item below
is a lead from the code and must be confirmed with a render (`scratchpad/A/any.sh`, own test name) before it is fixed.
Stage ids are the ones in `content/weeks/week24a.ts` / `week24b.ts`; I did not have time to read the step specs, so the
step numbers are missing: find them by the pose field named in each item.

## Done in this session
- `stalk-model.ts` (stage `ikusmen-nerbioa`, pose `hyal`, `central`): the hyaloid artery and the central artery and
  vein of the retina no longer fade as glass. The artery stays solid and narrows (radius 0.13 -> 0.052), the central
  vessels stay solid and widen in (0.4 -> 1 of their size); only the last stretch (pose < 0.3) dissolves so nothing
  pops. Mesh keys now hold the quantised pose (`hyal${hyal}`, `cra${central}`, `crv${central}`, `fis${fis}h${hyal}`),
  and the hole in the fissure fill follows the artery. Backup of the file before: `scratchpad/G/stalk-model.before.ts`.

## Closing session 2026-12-07 (seen on screen at 1440)
- Stalk attempt kept (clear gain over the glass discs). Items 1–3 below are DONE: globe central vessels and
  extrinsic muscles grow solid (`vessel(..., g)`, keys `q(...)`), hyaloid artery withdraws to the disc, dots on the
  tips; cup "Ildoa itxita" anchored on the closed seam (`ildo-itxia`). The three visibility exceptions were NOT
  struck (not re-checked one by one). Next: item 4.

## Ranked list

1. **Globe, `erretinaren erdiko arteria / zaina` and the extrinsic muscles fade in as glass** — `globe-model.ts:232-233`
   (`opacity: central`) and `:243` (`opacity: ext`). Same fault as the one fixed in the stalk, on the model the owner
   sees most. Fix: keep them opaque and grow them: the vessels along their path from the disc (`vessel()` over a
   truncated polyline `art.slice(0, n*central)`, key with `q(central)`), the muscles from their origin at the apex to
   their insertion on the sclera (pose `origin` is already there: check it is what drives the growth). Narration says
   the central artery takes the place of the hyaloid artery: it should be seen running in along the same line.
2. **Globe, the hyaloid artery leaving** — `globe-model.ts:215` (`put('hyal', ...)`, pose `hyal`) and the canal at
   `:220`. Check that the artery retracts from the lens end towards the disc (shorter polyline) instead of fading, and
   that the canal (`hodi-hialoidea`) is what is left in its place at the same moment. `tests/visibility.test.tsx:37,41,88`
   hold three exceptions for this name ("desagertzen da urrats honetan"): with a retracting artery whose dot follows
   its tip, at least the first two should not be needed. Exceptions may only shrink.
3. **Cup, the fissure closing and the retinal cavity** — `cup-model.ts:95` (`gap`, opacity 0.5) and `:108` (`fis`):
   visibility exceptions `24/ikusmen-kopa/6/ildo-koroidea` and `24/erretina/3/erretinaren-barrunbea` say the name is
   on screen on the step where the thing disappears. Narrated action "ixten da" / "fusionatzen dira": make sure the lips
   are seen meeting (the wedge angle `FIS_A ± fis` going to 0 is right) and that the name stays on the seam line that
   is left, not on a vanished fill. Render steps 5-6 of `ikusmen-kopa` and step 3 of `erretina`.
4. **Fore model, lens placode -> pit -> vesicle (`kristalinoa`)** — `fore-model.ts:137,178,232`. The handover says
   every step has `fit: false` and one fixed LENS_CAM on the right eye. Check on a render that (a) the placode, pit and
   vesicle are ONE sheet running on into the ectoderm with no ledge (the ear's otic sheet was rebuilt that way on
   2026-12-07: copy that construction from `week23/otic-model.ts`), (b) the vesicle is seen pinching off, (c) the
   exception `24/kristalinoa/1/kristalinoaren-plaka` can go (the name can stay on the invaginating sheet).
5. **Retina section, fades of whole cell layers** — `retina-model.ts:107` (`nb`, opacity `nb * ...`), `:141-160`
   (cones, nuclei, bipolar, ganglion: `opacity: g`). The neuroblast layer splitting in two and the cells
   differentiating are narrated actions: the split is geometric (`split`), good; the differentiation is an opacity
   ramp. Fix: grow each cell from its nucleus (scale the circles with `diff`, key with `q(diff)`) and keep opaque.
   `rays` and `sig` (`:186,199`) are the static stand-ins of GPU streams: leave them translucent.
6. **Continuity between the embryo stages and the adult globe** — `sites.ts` (46 lines) places the models; `Eye24a.tsx`
   / `Eye24b.tsx` fly between them. Check with the flight-sheet tooling (memory "continuity standard") that no stage
   pair shares a site while the model swaps (a hard cut in disguise), in particular cup -> stalk -> globe, and retina
   section <-> globe (the section should open out of the globe's wall at the place it is cut from).
7. **Tablet 768-1024 shots not taken** (handover, Open). Edge name columns at 768 on the globe stages with many names
   (`geruzak`, `ganbarak`): check for names over the model.
8. **Pose defaults** — all five `*0` constants hold every field of their interface (checked by reading: `CUP0`,
   `FORE0`, `GLOBE0`, `RETINA0`, `STALK0`), but `GlobePose` has fields declared between comment lines (lines 41-49):
   re-check `GLOBE0` against the interface with tsc after any new field (regression type 14).
9. **Outside this topic's files** (handover, Open): figure PDF `Begia irudiak_26-27.pdf` not in the Irudiak deck;
   Klasea for 23-24 not built.

## How to render
`bash scratchpad/A/any.sh <module> <fn> <POSE0 name> <jobs.json> out.jpg <cols> <width>` after copying it and its
`zz-anyA.test.ts` under another name (`tests/zz-g.test.ts`); delete the test file right after each run.
