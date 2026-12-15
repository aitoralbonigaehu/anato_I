# Topic 2 (week 2) — 3D implantation model

Status 2026-11-30: every topic-2 stage opens on a new **3D eredua** view; the old 2D views are kept unchanged as the second, third... views.

## Files
- `components/scenes/week2/implant-model.ts` — one parametric half-cut model (endometrium block + conceptus), driven by `ImplantPose` (day, split, fuse, layers, amnion, oedema, hole, plug, vac, lac, heuser, sinus, net, erode, blood, meso, coelom, decid, villi, ys2, close, bleed). Colours match topic 1 (`CC.troph`, `C.cyto`, `C.syncytio`, epiblast/hypoblast, `C.mesoExtra`).
- `components/scenes/week2/Implant3D.tsx` — the four stage scenes on `poseStage` (week14/common): `Day8_3D`, `Day9_3D`, `Day1112_3D`, `Day13_3D`. Run-on continuity key `bigarren-astea-2`, one site (`implant`).
- `content/weeks/week2.ts` — 3D view inserted first per stage; beat `view:` pins removed so playback stays on 3D.
- `tests/anchors3d-week2.test.ts` — copy of `tests/anchors3d.test.ts` limited to topic 2 (the shared test skips topics 2–6).

## Stage → notes figure
- 8. eguna: Langman day 8 (cyto/syncytium split, epiblast/hypoblast, amnion slit + amnioblasts, oedematous stroma, glands, vessels).
- 9. eguna: day 9 (fibrin plug, vacuoles → lacunae, Heuser membrane / primitive yolk sac, sinusoids).
- 11.–12. egunak: day 11–12 (lacunar network, eroded sinusoids, maternal blood, extraembryonic mesoderm, chorionic cavity, somato/splanchnopleure, connecting stalk, decidual reaction).
- 13. eguna: day 13 (primary villi + cross-section close-up, chorionic plate, secondary yolk sac, exocoelomic cysts, chorion, implantation bleeding).

## Open
- Shared test `tests/anchors3d.test.ts` should include topic 2 (filter `w + 1 !== 1 && w + 1 !== 2`); then drop the week2 copy.
- `docs/handover/topics-1-6.md` not updated (outside this work's file scope).
- Close-up on the villus cross-section (13. eguna) is busy at mid-glide; check on a tablet.
