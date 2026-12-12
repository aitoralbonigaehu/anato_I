# Topics 21 (ear, id 23) and 22 (eye, id 24)

Built 2026-12-03 on the topic 17–18 continuity standard. Each topic is a set of 3D models placed in one root, so a stage change is a camera flight (sites + handover), names appear when they are said, and every beat cites its notes sentences. Blue (not-taught) text has `plain` / `plainNote` wording.

## Ids and numbering
- 23 = "21. gaia" Belarria, 24 = "22. gaia" Begia (`content/topic-no.ts`, NUMBERED; LAST_TOPIC_NO = 22).
- Sources: `21. GAIA_ BELARRIA (zuzenduta).docx`, `22. GAIA BEGIA (zuzenduta).docx`, figures `Belarria irudiak_26-27.pdf`, `Begia irudiak_26-27.pdf` (Downloads).

## Files
| Area | Ear (23) | Eye (24) |
|---|---|---|
| Scenes | `components/scenes/week23/` | `components/scenes/week24/` (globe, fore, cup, retina, stalk models; `sites.ts`; `Eye24a.tsx` adult globe stages, `Eye24b.tsx` embryo stages) |
| Stage data | `content/weeks/week23a.ts`, `week23b.ts` | `content/weeks/week24a.ts` (globe), `week24b.ts` (embryo) |
| Topic | `week23.ts` (ORDER) | `week24.ts` (ORDER) |
| Structures / quiz | `week23-structures.ts`, `week23-quiz.ts` | `week24-structures.ts`, `week24-quiz.ts` |
| Notes | `content/notes-text/w23.ts`, `NOTES[23]` | `w24.ts`, `NOTES[24]` |
| Eratorriak | `content/eratorriak/schemes-23-24.ts` (SCHEMES_23/24) + `learning-maps.ts` groups | same |

Notes exceptions (`content/notes-text/index.ts`): `23/hezurtxoak` (2.1), `24/erretina` (3), `24/konoak-bastoiak` (3.1), `24/arteria-hialoidea` (6).

## Notes errors to tell the owner
- Eye 3.2.3/p5/s1: "III./IV./V. bikote kranealek inerbatuta" — the extrinsic eye muscles are III, IV and **VI**. The app says III, IV, VI and the beat mentions what the notes wrote.

## Model notes (2026-12-04, anchors and visibility pass)
- Tests: `tests/visibility.test.tsx` 84/84 and `tests/anchors3d.test.ts` 28/28 for both topics (`-t "^2[34]\. gaia"`).
- Streams (`stream` items) are GPU-only: not drawn flat, never picked. Every named flow has a static stand-in mesh at
  the same place: sound fronts (cochlea-model), aqueous drops and light rays (globe-model), signal path (retina-model),
  cell trails (otic-model, labyrinth-model).
- `vessel()` with a line running straight along z (its default `ref` [0,0,1]) builds a degenerate frame and is dropped:
  pass `ref: [0, 1, 0]` (the hyaloid artery).
- The bony labyrinth and perilymph are cut open towards the viewer (`clip` with `grow`): only the far half's inner face
  shows. WebGL draws both faces, the flat picture and pointing only facing triangles, so their `hit` mesh is the same
  shell turned inside out (`insideOut`, cached).
- Eye front: the ciliary body, its muscle and the iris stay inside the sclera's inner face (`IN_SCL`); the ciliary body
  is cut by the blind retina. No coincident faces with the sclera.
- Ear section (otic-model): the head swells at the arch region (`HEAD0` smooth union) so the first cleft, the meatus and
  the meatal plug have depth; the cleft deepens with `meat`. The cochlea scheme cuts the bone at the tympanic membrane
  and the oval window (`TM_SLOT`, `OVAL_SLOT`).
- Labyrinth pose `see` turns the membranous walls see-through without fluid (ganglion and nerve steps).
- Lens stage (Eye24b `kristalinoa`): `fit: false` on every step — the stage fit framed both eyes' lit lenses and
  pulled back to the whole head. LENS_CAM frames the right eye face-on (yaw 4°, elev 5°). In fore-model the fibres,
  the secondary rings and the cataract cloud are cut out of each other (they all run the full slab: no coincident
  cut faces); the cloud is solid and clouds over by colour.
- Kimu: `searchNotes` puts the on-screen topic first when it answers as fully and with ≥ 75 % of the top score (topic
  21's "mesenkiman" list lead outranked topic 7 for "mesenkima").

## Open
- On-screen QA at 1440 done 2026-12-04 (stage-sheet 23 and 24 at 0.5/0.95; the sheet's "no 3D" flags on section
  stages are false alarms). Tablet 768–1024 shots not taken.
- The two figure PDFs are not yet in the Irudiak deck (`public/irudiak-pdf`, `scripts/course-figures-index.py`, `components/shell/CourseFigures.tsx`).
- Kimu class (Klasea) for 23–24 not built.

## 2026-12-07 — performance pass and look (read this first)
- Cause of the slowness: outlines were re-traced on the main thread as the animation advanced (up to 371 ms a model
  build), and shapes moved in coarse visible steps. Fix: `lib/three-d/profile.ts` `traceLoops` (hierarchical blocks with
  pruning, simpler field near a place via `Near2.near`) and `traceMirrored` (head sections are their own mirror);
  `kit.ts` fields are prunable and `q()` is 8x finer. **Fields must be distance-like (slope <= ~1), never step
  functions** (globe-model uses `notBehind`; `cap2` limits its taper). `lib/three-d/occlusion.ts` got a box tree for the
  name-dot rays (all 3D topics benefit).
- Real GPU, production build, 30 s of playback: time frozen in frames over 50 ms went from 9.4 s / 7.9 s / 3.1 s / 9.3 s
  (entzumen-plakoda, tinpano-kutxa, ikusmen-ildoak, kristalinoa) to 0.0–0.34 s; 110–120 fps on all 11 stages measured.
  `tests/trace-guard.test.ts` pins traceLoops = contourLoops and the otic and auricle build budgets.
- Look: the otic placode, pit and vesicle are now ONE sheet (ball + neck, lips run on into the ectoderm: no ledge);
  the pharynx and pouch are a smooth union; steps of the otic section fit the left side (`half: -1`); the auricle is a
  relief on one skin (`fieldSurface`: arches and cleft -> helix, antihelix, concha, tragus, lobule; hillocks keep their
  arch colours); shader (`components/kit/three/gl.ts`): mesenchyme and cartilage show round cells (all 3D topics).
- Known old failures (not from this work): anchors3d topic 17 `lehen-arkua-kartilagoak`, labels topic 9 (2),
  visibility topic 7 `pleura-perikardioa`.
- Disk: C: runs near 0. `next dev` regrows `.next/dev` (~700 MB); a production build `NEXT_DIST_DIR=.next-perf` is
  ~280 MB. Delete both after use (`git checkout next-env.d.ts` after a build).
