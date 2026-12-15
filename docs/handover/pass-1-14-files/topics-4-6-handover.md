# Topics 4–6 handover (2026-12-07, 19:41)

## Topic 6
- `korion-hostotsua` (fig p5 A→B): new 3D first view, `components/scenes/week6/womb-model.ts` + `Womb3D.tsx` (`Womb3D`, site `womb6`, continuity `umetokia-6`). A→B is one movement. 2D views kept.
- `biloxka-askeak` (figs p3/p4b): new 3D first view `Sac3D` on the same model, earlier in time. This session: the close-up "Enborrezko biloxka" names point at a stem foot that is in the picture (`pts['enborra-gertu']`).
- `karena-aterminoa` / "Karenaren zirkulazioa" (2D): `PlacentaSection` is memoised and `arrowCots` is a constant (`placentaSection.tsx`, `Placenta.tsx`). The look is unchanged. The stutter is real: 25–82 fps with 20–42 long frames, against 106 fps / 3 for the static sibling view. It is still OPEN. The cost is repainting the slab under the feathered mask `m-slab` (a blur filter in `components/kit/Defs.tsx`, kit, not owned) when the blood dots move. In an A/B test, removing the mask gave 87 fps / 1 long frame. The machine was busy, so the numbers are noisy.
- Sheets: `$S/t6p.jpg` (768×1024), `$S/t6l.jpg` (1024×768), `$S/s1440.jpg` (1440).
- Open: the p6a slab in 3D (optional item 6, not started); the circulation fix (needs a kit change).

## Topic 5
- `hirugarren-hilabetea`: new view `zaku-irekia` (image6), `opened-sac-model.ts` + `OpenedSac3D.tsx`. This session: the camera is farther and lower, so the colour key no longer covers the villi; the key is biloxkak / odol-hodiak / bitelo zakua.
- `buruaren-proportzioa`: new view `zutik` (image3), `standing-model.ts` (slot `stand5`) + `Standing3D.tsx`. This session: names from 0 (no transient magnifier pills), indentation tidied.
- Shared edit: one line in `lib/three-d/geo-registry.ts` (stand5). Fetus: additive exports only.
- Names in the opened sac follow the stage's progressive naming. Zilborrestea, Hestea and Korionaren odol-hodiak appear when the stage says them, or at the last step / "L". This is by design.
- Sheet: `$S/n5.jpg` (1440, 3 moments of each view).

## Topic 4
- The "Enbrioiaren kanpoko zeloma" mark is in `tolespenak` (moved left, into the space beside the yolk sac).
- "Bihotz goragunea" and "Belarri plakoda" are named in the last `neurulazioa` step, now from .4/.46. The patches are in the skin's groups (no longer dark).
- `burmuin-bexikulak`: last-step camera fixed for 768×1024.
- Sheets: `$S/t4p.jpg` (768×1024), `$S/t4l.jpg` (1024×768), `$S/n4.jpg` (1440), `$S/t4z.jpg` (zeloma mark at 768).
- Open: "Tolespen neurala", "Amnios moztua", "Tarteko hestea".

## Checks
- `npx tsc --noEmit`: clean.
- vitest (labels, visibility, anchors, notes, content, klasea, animation-completion, mesh-guard, worker-imports, topic5, topic6, fold-model, registry-meta, belortzioak-links, filtered to topics 4–6): 14 files passed, 504 tests passed, 0 failed.
- Server 3131 stopped, `.next-a` deleted, no zz tests left. The todo docs for topics 4, 5 and 6 are updated.
- Disclosure: in earlier runs, my old `rb.sh` reset `next-env.d.ts` with `git checkout`. It now copies and restores the file instead. That file is generated and currently carries another build's lines; I left it as it is.

$S = C:/Users/aitor/AppData/Local/Temp/claude/s/191098146479/scratchpad/A
