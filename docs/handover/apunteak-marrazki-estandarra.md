# Apunte bisualak: drawing standard (topic 13 = the reference)

Owner, 2026-12-10: «el del tema 13 me ha gustado bastante… los dibujos tienen que ser más entendibles, y así poder ayudar».
Every topic from 7 on gets drawings at this bar: the existing decks (10–12, 14–16, 23–24) are redrawn, the
missing ones (7–9, 17–22) are built on it.

## What makes topic 13 readable

1. **One map per topic, kept from slide to slide.** Topic 13 draws the cardinal system once (same place, same size)
   and every slide changes that same map. Arches, veins or tubes are always where the student saw them last.
   A slide that needs another view (cross-section, side view) says so in its view words and keeps its own map
   just as steady.
2. **Big.** The drawing fills the frame between the gutters: about 100 px wide and 170+ px tall. Nothing is
   crammed into the middle.
3. **Few thick lines, schematic.** Vessels and tubes are 4–7 px bands with simple geometry (straight runs, smooth
   bends, symmetry where the anatomy is paired). No pale blobs as the subject: organs are faint landmarks only.
4. **One strong colour per lineage**, the same in every slide and in the colour key (topic 13: anterior blue,
   posterior green, sub orange, sacro magenta, supra yellow). What something becomes keeps its origin's colour.
5. **Grows, never resets.** Each step adds or changes one thing; what was there stays; what disappears turns into a
   dashed trace. The last step of a slide shows the whole result.
6. **Short names, few at once** (≤ 10 at the end of a slide), in the gutters, the newest lit.
7. **Movements as one white dashed arrow on the band** (a bridge, a drainage, a migration), never as pointers.

## Tools that implement it

- **The subject is drawn as vessels, not organs.** Organs render at 20 % opacity (simulator style); a septum,
  cushion, valve leaflet or sinus horn drawn as an organ rectangle looks washed out. Draw it as a vessel
  stroke (`width` 6–14). Topics 10–11 were converted this way.
- **`solid: true`** on an organ part (types.ts, rendered by `EskemaPlate` as `.solidOrgan`) fills it strongly:
  heart-tube segments, chambers, kidneys… Landmarks stay pale.
- **`studyPlate(plate)`** (plate-kit.ts) brings an older plate up to the bar in one go: grows the drawing to
  fill the frame (midline kept, labels and pins follow, lines thicken), and marks named organs that are not
  big body outlines as `solid`. Used by schemes 14, 15, 16, 23, 24. Handles relative path commands.
- **One map per topic**: topic 12's arch slides share the ladder in `scheme12-plates.ts` (`LADDER`, `rungR`,
  `hornL`, `CAROTIDS`…): dorsal aortas at x 104/196, horns at 136/164, rungs I–VI at fixed heights, a faint
  ladder behind every slide. New topics define their map the same way before drawing slides.
- A step that adds nothing to the drawing gets a `rules` line at its beat (the line under the drawing is part of
  the picture). Two steps on the same beat: give them different beats or let each name different parts.
  Never merge a wholly blue step into a black one: the merged step folds and hides the black text.

## Checks for every topic

- `npx tsx scripts/apunteak/clarity-check.ts <week>`: size, line thickness, names at the end, share of pale blobs.
- `step-check.ts`, `label-check.ts`, `fact-check.ts`, `blue-mix-check.ts` as before.
- Per-step shots: `node scripts/apunteak/plate-shots.mjs <week> <dir> --steps`, looked at slide by slide.
