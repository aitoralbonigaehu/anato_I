# Topic 21 (ear, id 23): what to improve next

Written 2026-12-07 in a 10-minute session. Source: reading the models and the handover only. NO software pictures
were rendered and nothing was seen on a real GPU, so every item below is "read in the code": render the stage with
`scratchpad/A/any.sh` (own test name) before and after touching it. Ranked by expected gain for a student.

Stage order (`content/weeks/week23.ts:8`): sarrera, entzumen-plakoda, xixkuaren-atalak, labirintoak, koklea-hodia,
koklea-ebakia, entzumena, hodi-erdizirkularrak, anpulua-makula, gongoil-estatoakustikoa, hezurtxoak, tinpano-kutxa,
kanpoko-belarria.

## Done this session
- `gongoil-estatoakustikoa` — `components/scenes/week23/labyrinth-model.ts` ~387–396: the statoacoustic ganglion
  used to cross-fade (`opacity: 1 - g2`) into the vestibular ganglion (`opacity: g2`), two glass blobs. Now the one
  ganglion stays opaque and shrinks away while the vestibular ganglion grows out of it (starts hidden inside the
  parent, `gvK = lerp(0.2, 1, g2)`). Rest poses (gang 1 and 2) are byte-identical: only the travel changed.
  STILL TO DO: look at it in pictures at gang 1.25 / 1.5 / 1.75 (not done).

## Closing session 2026-12-07 (seen on screen at 1440)
- Ganglion patch kept. Items 1–3 below are DONE: 1 needed no change (ampulla and macula are opaque side by side and the
  camera flies between them; `amp`/`mac` never change in that stage); 2 dot on the moving centre, division and nerve
  steps turned to behind (yaw −178/−176, step captions) with opaque walls; 3 opaque two-sided bone cradle growing by
  its cut, opaque perilymph inside, pre-cut hit meshes (`keptBy`: `coverOf` ignores `clip`). Next: item 4.

## Ranked list

1. **anpulua-makula: whole structures fade in and out on one site** — `sensor-model.ts:82–99` (and the macula block
   below it): every part of the ampulla carries `opacity: amp`, the macula `mac`. Going from the crista to the macula
   is a dissolve of one picture into another: the student cannot see that they are two places of the same labyrinth.
   Fix: keep both opaque, side by side on the site (ampulla on its canal end, macula on the utricle floor), and fly
   the camera between them; if space is short, retract the prisms along their z extent (`-S_LEN..S_LEN`) instead of
   fading. Check the names of both at the end of the stage (L key rule).

2. **gongoil-estatoakustikoa: dots do not travel with the dividing ganglion; walls go glass without need** —
   `labyrinth-model.ts` ~389 and ~394: `pts['gongoil-estatoakustikoa']` is fixed at `G0 + …` while the blob moves to
   `l3(G0, mid(GV, NJ), g2)`, and from g2 > 0.01 both ganglion names jump to the FINAL place `GV + …` while `gv` is
   still at `l3(G0, GV, g2)`. Fix: anchor on the moving centres (`add3(l3(G0, GV, g2), [0.1, 0.08 * gvK, 0.27 * gvK])`).
   Same stage: `wallOp` (`labyrinth-model.ts:193`) drops the membranous walls to 0.42 with `see`, though the ganglion
   and nerve lie OUTSIDE the labyrinth: try keeping the walls opaque and turning the camera to the medial side
   (Inner23.tsx stage `gongoil-estatoakustikoa`, poses at lines ~391 and ~416) so nothing turns to glass.

3. **labirintoak: the bony labyrinth is a 26 % glass shell** — `labyrinth-model.ts:343` (`opacity: 0.26 * bony`) and
   the perilymph `:348` (`0.34 * peri * bony`). The shell is already cut open towards the viewer (`clip: open`,
   inside-out hit mesh), so it can be OPAQUE bone with a real cut face: the student then sees bone / perilymph /
   membranous labyrinth as three nested layers, which is the whole point of the stage. Fix: opacity 1 for the bone,
   let it arrive by `clip.grow` (cos from 1 to 0) instead of a fade; keep the perilymph as a thin opaque-ish fill
   in the gap (or a coloured cut band). Risk: coincident cut faces and culled back faces (checklist items 14–15);
   needs pictures from the stage camera and from 30° either side.

4. **Names said before their structure is drawn (6 pinned exceptions)** — `tests/visibility.test.tsx:35–36, 84–87`:
   `tinpano-kutxa/3` tinpano-mintza ("barnetik, tinpano mintzean amaitzen da", drawn at the next step),
   `kanpoko-belarria/1` belarriaren-pabiloia, `gongoil-estatoakustikoa/1` nerbio-estatoakustikoa,
   `hezurtxoak/1` gandor-neuraleko-zelulak, `tinpano-kutxa/3` meato-tapoia, `hodi-erdizirkularrak/3`
   itsatsitako-hormak. The first three are the weak ones: the narration names a thing the student cannot see. Fix
   without moving beats (question ids): show the primordium one step earlier in the model (otic pose `memb` ~0.25 at
   tinpano-kutxa step 3 so the thin plate between meatus and cavity is there; a faint nerve stub `nerve` ~0.2 at
   gongoil step 1; the auricle site in the far background at kanpoko-belarria step 1), then strike the exception.

5. **Fade-ins that should be growth** (each small, together the "polished" feel):
   - maculae `labyrinth-model.ts:356–357` `opacity: mac` → grow the patch radii from the wall.
   - endolymph cores `labyrinth-model.ts:198` `opacity: lymph` → fill along the duct (vessel `grow`).
   - fused canal walls `labyrinth-model.ts:302` `opacity: wallOp * lerp(1, 0.75, fuse)` + `thin`: the narrated
     action is "walls stick together and disappear, a hole remains"; the hole radius already grows (`q(hole, 16)`):
     check in pictures that the plate stays opaque until the hole has eaten it, drop the 0.75.
   - auricular hillocks `auricle-model.ts:217` `opacity: ss(0, 0.3, ink)`: they should rise as relief with `hill`,
     not appear as tinted glass.
   - cell trails `otic-model.ts:279–280`, `labyrinth-model.ts:382–383` (`opacity: 0.7 * show`): stand-ins for the
     GPU stream; fine if the dots appear one by one along the route instead of all at once.

6. **Continuity between the three embryo sites and the adult ear** — `sites.ts:58–60` (`otic`, `cochlea` sites tied
   to the adult model with `tie23`). Check each stage change is a flight with the handover visible (the block cut
   faces `cut: [face(...)]` should not pop on arrival) and that sarrera → entzumen-plakoda and koklea-hodia →
   koklea-ebakia show WHERE the section is taken on the previous model (a lit band on the cochlea, no drawn ring).
   Use the flight-sheet tooling of topic 16 (continuity standard).

7. **Open from the handover (unchanged)**: tablet shots 768–1024 never taken for 23; the figure PDF
   `Belarria irudiak_26-27.pdf` is not in the Irudiak deck (notes-figure parity: each notes figure needs its picture
   at its step); Klasea for 23 not built.

## How to verify each
- Pictures: copy `scratchpad/A/any.sh` + `zz-anyA.test.ts` under an own name, module e.g.
  `components/scenes/week23/labyrinth-model`, fn `labyrinthModel`-style export, pose0 `LAB0`; delete the temp test
  right after the run.
- Tests: `npx vitest run tests/visibility.test.tsx tests/anchors3d.test.ts -t "23. gaia"`, `tests/trace-guard.test.ts`
  (otic and auricle build budgets), `tests/mesh-guard`, `tests/perf-guard*` (say so if a checksum trips).
