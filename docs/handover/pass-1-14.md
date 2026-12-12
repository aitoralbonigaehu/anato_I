# Pass over topics 1–14 (2026-12-07, stopped at 20:00)

Start here to resume (a ready prompt for whoever takes it: `PROMPT-cerrar-pendientes.md`). Nothing is committed. The owner's aim: the early topics at the level of the latest ones, one continuous experience without cuts, only clear improvements.

## Closing session (2026-12-07, 21:00–00:00, from `PROMPT-cerrar-pendientes.md`)

Every item below was seen on screen at 1440 (dev server, real GPU, `pass-1-14-files/tools/shoot.sh`); tablet shots for the changed topic 7 and 14 stages too. Nothing committed.

- **14 tree** (`tree-model.ts`, `Lung3D.tsx`): Laringea and Trakea in the left column, no leader across the lungs; "Bronkio nagusiak" named outside the lung; lighter wall; key off the trachea. Passage into `albeoloak` is now a flight onto a segmental bronchus of the right lower lobe (`SEG_TREE`, site `acinus14`; guard in `tests/topic14-tree.test.ts`). The handover still darkens both models mid-flight (shared machinery, not touched).
- **14 mesentery** (`gut3d.ts` `solid`, `Early3D.tsx`): opaque sheets, model right of the inset, short leaders. Better, still not great: a 3D slab like the notes' section would be the next step.
- **14 foregut** (`foregut-model.ts`): unlit organs grey and solid, except in stages with `clear` (duodenoa, area), which stay see-through as before; liverGlass stages keep their glass liver. **kloaka** (`cloaca-model.ts`): no more dark glass.
- **7 flow**: zeloma → septum lands on the same 3D trunk (septum beat 0 `3d`, beat 1 `sagitala` with a bridge from `3d`); pleura → diafragma-eraketa turns the 3D slab to its side before the sagittal 2D (bridge from `pleura-perikardioa/3d`, checked in real-time frames). Item 3 (solid trunk across septum → peritoneum → pleura) NOT done.
- **7 peritoneum / zeloma cameras**: both crops fixed; kidneys on the cut face behind the green line; step 7 glows the lining instead of a lid.
- **6 circulation 2D**: the `layer` attempt files are in; the look is identical before/after (shot); fps not measured (see below).
- **21 ear**: ganglion patch kept (opaque division); its name dot rides the growing ganglion; division and nerve steps turned to behind (yaw −178/−176) so walls stay opaque and both ganglia and the nerves show (step captions say "atzetik ikusita"). Bony labyrinth: opaque two-sided bone cradle that wraps round from the far side, perilymph opaque inside it: three nested layers. Its hit meshes are pre-cut (`keptBy`), because `coverOf` ignores `clip`. Ampulla/macula item: already right (both opaque side by side, camera flies), no change.
- **22 eye**: stalk attempt kept (clear gain). Globe: hyaloid artery withdraws from the lens to the disc, central artery/vein run in from the nerve, extrinsic muscles grow from the apex to the sclera, all solid, dots on the tips. Cup: "Ildoa itxita" now on the closed seam (`ildo-itxia`).
- **4**: the three names seen on screen; removed from `topic-4-todo.md`.

Still open: fps on a production build (C: had 4.9 GB free, the prompt asks for a restart under 15 GB); topic 7 item 3; the rest of the ear/eye lists from item 4 on.

## What landed, by topic

| Topic | What | Seen on a real screen | Guard |
|---|---|---|---|
| 4 | folding, neurulation, vesicles in 3D; the extraembryonic coelom mark, heart prominence and otic placode names, tablet camera of the vesicles | yes (1440, 1024×768, 768×1024) | topics 4–6 filtered tests: 504 passed |
| 5 | embryos and fetus in 3D; new views `zaku-irekia` (the sac opened, embryo on its cord) and `zutik` (9, 12, 16, 38 weeks on a quarter grid) | yes | `tests/topic6-womb.test.ts` covers the three new models |
| 6 | term placenta; new 3D uterus for `korion-hostotsua` and `biloxka-askeak` (`womb-model.ts`, `Womb3D.tsx`) | yes | same |
| 7 | all six stages have a 3D view on one trunk frame: zeloma, septum, peritoneum, pleura and pericardium, diaphragm formation, adult diaphragm | yes | `tests/topic7-trunk.test.ts`, `tests/topic7-coelom.test.ts` |
| 14 | `albeoloak` and `irrigazioa` rebuilt; `arnas-zuhaitza` on a new `tree-model.ts`; `mesenterioa` cavity opaque | alveoli and irrigation: yes. Tree: yes, at 1440. Mesentery: yes, at 1440, still weak | `tests/topic14-acinus.test.ts`, `tests/topic14-tree.test.ts` |
| 17 | Meckel step: the cartilage's name leaves at 0.66 (`NameSpec.until`) | yes | Meckel tests |
| 21–22 | performance fixed (start of the session) | yes | `tests/perf-guard` |

Details: topic 7 in `topics-7-10.md` (top), topic 14 in `topic-14-plan.md` (state block), topics 4–6 in their todo files.

## Open, in the order I would take it

**Topic 7 (the flow is the main item).** Full reasoning and code pointers: the two handovers kept in `docs/handover/topic-7-flow.md`.
1. zeloma → `septum-transversum` goes 3D → 2D → 3D. Give septum beat 0 `view: '3d'` (same picture as zeloma's end), beat 1 `view: 'sagitala'` (the notes' lateral figure is right for C3–C5), and give the 'sagitala' view a `bridges` entry from '3d' so the 3D turns to its side and the camera goes into the cut. Then `tests/view-of-beat`, `view-changes`, `klasea-views`, visibility for topic 7.
2. `pleura-perikardioa` → `diafragma-eraketa` opens on the 2D 'jaitsiera': same recipe (a `bridges` entry from 'pleura-perikardioa/3d').
3. septum → peritoneum → pleura cross by a site handover in which the trunk fades. Proposal with the body always solid: the peritoneum starts on the closed slice at the abdomen on site `trunk7` (the run-on then only cuts the trunk down while the camera rises), step 1 rewinds and replays the fold; `Thorax3D` keeps drawing the abdomen while the run-on pose still has `abd > 0`.
4. Peritoneum step 5: the kidneys stand up like towers and the renal vessels are bare tubes; show "behind the green line" on the cut face instead (outlines and flat bands). Step 7: the cavity "fill" reads as a pool; glow the lining instead of raising a lid.
5. Two cameras crop the model. Proposed and NOT applied (they could not be shot before the stop): zeloma step 3 `cam(26, 54, 3.9, [0.42, -0.5, -0.3])` → `cam(18, 58, 5, [0.12, -0.5, -0.36])`; peritoneum step 5 `above(-34, 50, 3.4, [0, -0.5, -0.08])` → `above(-22, 54, 4.2, [0, -0.5, 0])`.
6. A clean fps run of every 3D stage on a quiet machine (`diafragma-heldua` gave 88 fps with long frames while three builds ran).

**Topic 14.**
1. `arnas-zuhaitza`: **checked at 19:59 on a real GPU at 1440, nine moments from 0.06 to 0.98: the model is there in all of them** (the empty frames were the overloaded machine). Left: in the last step Laringea and Trakea are named at the bottom right with long leaders across the left lung (put them level with the larynx, on the left); the sub-line of "Bronkio tertziarioak" is so long that its box covers the tree; tablet sizes, fps and the passage into `albeoloak` not seen. Old tree: `pass-1-14-files/topic-14-Lung3D.before.txt` and `topic-14-lung-model.before.txt`.
   No build is needed to look: `PORT=3007` (the dev server of `.claude/launch.json`) serves the current source. C: had 0.2 GB free because the page file grew to 29 GB; a restart of Windows should shrink it.
2. `mesenterioa`: the opaque cavity shell in `gut3d.ts` was seen at 1440 at 20:02: it draws, but the picture is still weak (near-black body round it, the section inset covers the model's lower part, glass mesentery sheets, one leader across the screen). Picture: `pass-1-14-files/tools/topic-14-mesenterioa-1440.jpg`. Old file: `pass-1-14-files/topic-14-gut3d.before.txt`.
3. Smaller faults seen in the tree's good frames: the back wall is a dull maroon slab; the colour key lies over the wall and the top of the trachea; growing bronchus tips have a dark outline ring; rebuild peaks at about 24 ms near t = 0.72.
4. The passage `arnas-zuhaitza` → `albeoloak`: a `site` and `arrive` line on `spec26`, placed on a segmental bronchus of the right lower lobe (plan in `pass-1-14-files/topic-14-handover.md`).
5. The foregut stages 6–16 and `area` turn unlit organs into near-black ghosts (`foregut-model.ts`: `solid = fade(id, groups, 0.75)` near line 350, the septum ellipse near line 690). Make `solid` 1 and open or slice an organ where something must be seen behind it. Nine stages of before sheets 4–5 were not looked at.
- Both agents' handovers: `pass-1-14-files/topic-14-handover.md`.

**Topics 4–6.**
- Topic 6, "Karenaren zirkulazioa" (2D) stutters: 25–82 fps against 106 for its static sibling. Cause: the slab under the feathered mask `m-slab` (a blur filter in `components/kit/Defs.tsx`) is repainted each time the blood dots move. An untested fix is kept in `pass-1-14-files/topic-6-Placenta.attempt.txt` and `topic-6-placentaSection.attempt.txt` (a `layer` prop: the static slab under the mask, the dots in a sibling group under a gradient mask without a filter). With it in place 2 of 42 topic 6 visibility/labels tests failed under load and were not looked into: rerun before trusting it.
- Topic 4: "Tarteko hestea", "Amnios moztua" and "Tolespen neurala" are all in `Fold3D4.tsx` already (lines 114/155, 231, 242) and nothing wrong was found from software pictures and tests; remove them from the todo after one look on a real screen. Two doubts: the step's own text does not say "amnios" where "Amnios moztua" appears, and "Tolespen neurala" (a label of the notes' figure 2A) is named in `neurulazioa`, not in `tolespenak`.
- Handover of topics 4–6: `pass-1-14-files/topics-4-6-handover.md`.
- Optional: the notes' p6a placenta slab in 3D (not started).

**Topics 21–22.** Two ranked lists, written from the code (no pictures): `pass-1-14-files/topic-21-ear-todo.md` and `topic-22-eye-todo.md`. Their common theme: parts that fade in or out as glass where they should grow, retract or be cut (ampulla/macula, bony labyrinth shell, globe's central vessels and extrinsic muscles, hyaloid artery), and name dots that do not travel with what they name. Two fixes were written and pass visibility and anchors, but nobody saw them, so they are NOT in the tree: the dividing statoacoustic ganglion (`topic-21-ganglion.patch.txt`, apply with `git apply`) and the optic stalk's vessels narrowing and widening instead of fading (`topic-22-stalk-model.attempt.txt` replaces `week24/stalk-model.ts`). Apply each, look at the in-between frames, keep it if it is better.

**Everything.** The full test suite was not run after the last edits (only the filtered sets each agent lists). Run `npx vitest run` (about 8 minutes) and `npx tsc --noEmit -p .` first thing.

## How it was run

Three, then five agents by file ownership (the owner allowed them in that session only; see `memory/no-agents.md`), each with its own build folder and port, the lead reviewing sheets. Lessons:
- A running agent cannot change model: ask it to stop at a compiling state and write a handover, then start the successor with the original brief plus the handover.
- Several production builds at once on this machine (3 GB free) make every fps reading noisy and builds fail on each other's temp tests (`tests/zz-*` matched by `tsconfig.json`'s include): retry, never fix.
- A temp test in `tests/` breaks other people's `tsc` while it exists; keep such files outside the include, or very short-lived.
- Seven builds and test runs at once filled the disk (C: at 100 %, 150 MB free) and the memory: builds and `tsc` died with "out of memory", and a file write failed. Before a session with agents, free at least 15 GB, and let only one agent build at a time.
- Late in the session `npx tsc --noEmit -p .` could not finish for lack of memory: the last clean runs are each agent's own, earlier. Run it first thing.
