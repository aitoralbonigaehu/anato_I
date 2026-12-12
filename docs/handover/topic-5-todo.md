# Topic 5 (week 5, "Enbrioi eta fetuaren ezaugarri nagusiak") — upgrade to the 10–19 standard

Owner's brief (2026-11-30): bring 1–6 up to the latest topics' level; follow the notes' own figures (easiest possible
understanding); 3D only where it adds understanding, otherwise better 2D; finished, high-end look. Reuse the week-5
`EmbryoFigure` for every lateral embryo body (bespoke outlines were rejected). Files owned by the topic-5 session:
`content/weeks/week5.ts`, `components/scenes/week5/**`, this file. Other topics import from `components/scenes/week5`
(week1 Planes, week4 NeuralCrest, week6 Amniotic/Cord/Sac/Uterus, week7 SideEmbryo, week9 Connective/EmbryoWindow/
Head/Occipital/Paraxial, week10 Circulation) — add, never change exported signatures/behaviour.

## State on 2026-12-07 — READ THIS FIRST (the 2026-11-30 sections below are the old plan)

Five stages now open on a 3D view; every 2D view is kept as the second one. Looked at on shots at 1440, 1024×768 and
768×1024.

| Stage | Model / scene (components/scenes/week5) | Notes figures |
|---|---|---|
| `enbrioia-28-32` | `embryo28-model.ts`, `Embryo28x3D.tsx` | image10, image11 |
| `enbrioia-42-56` | `embryo56-model.ts`, `Embryo56x3D.tsx` | image13, image7, image12 |
| `hirugarren-hilabetea`, `laugarren-bosgarren`, `azken-hilabeteak` | `fetus-model.ts`, `Fetus3D.tsx` (one fetus, weeks 9–38) | image14, image8, image9, image4 |
| `azken-hilabeteak` / `eskala` | `FetusRowIn3D` (row A–E to scale) | image5 |

How the fetus works: four ages (9, 12, 20, 38 weeks); one skin is meshed at week 20 and carried to the other ages, so
it morphs with no swap. Head and trunk points follow only their own parts and are then relaxed along the skin (else
the skin frays under the chin). Do not carry week 9 from week 12: it crumples the nose. The slot is `fetus3`, built
in the worker (`lib/three-d/geo-registry.ts`). Guard: `tests/topic5-models.test.ts`.

Measured on the production build: 92–117 fps, ready in 4.3–5.2 s.

Added later on 2026-12-07 (the two missing figures):

| Figure | Stage / view | Files |
|---|---|---|
| image6, embryo in the opened chorionic sac | `hirugarren-hilabetea` / `zaku-irekia` ("Korion-zakua irekita") | `opened-sac-model.ts`, `OpenedSac3D.tsx` |
| image3, proportions at 9/12/16/38 weeks | `buruaren-proportzioa` / `zutik` ("9, 12, 16 eta 38 aste (3D)") | `standing-model.ts` (slot `stand5`), `Standing3D.tsx` |

- Opened sac: the sac (villi all round) opens like an iris and the week-9 fetus (the shared `fetus3` body) comes out to the
  left on its cord; chorionic vessels branch on the inner face, yolk sac on its duct, gut loops at the cord root. Names:
  Korionaren biloxkak, Koriona, Korionaren odol-hodiak, Bitelo zakua, Zilborrestea, Hestea (as in image6). The view comes
  after the stage's beats, so the names of things the stage says later (zilborrestea, gut) wait for that beat or for "L".
- Standing row: four SDF bodies (9, 12, 16, 38 weeks) on a quarter grid, scaled to one height; `burua ≈ ½ / ⅓ / ¼` over them
  and the week under each. The camera visits each body in turn.
- Fetus additive exports only (`cordRoot`, `strands`, `Root`). Registered `stand5` with one line in `lib/three-d/geo-registry.ts`.
- Guard: `tests/topic6-womb.test.ts` also checks both models (faces, NaN, triangle budget).
- Seen at 1440, 1024×768 and 768×1024.

Still open:
- The second (2D) views keep the faults listed below: crossing leaders, close limb push-in, blocky fetus limbs.
- `gorputz-adarrak`, `buruaren-proportzioa` and the growth charts stay 2D on purpose.

## Status on 2026-11-30 19:50 — nothing in code changed (one experiment tried and reverted)

The topic-5 session was started at 19:45 with a 20:00 deadline, so this session only did reconnaissance:
notes figures extracted and mapped to stages, label parity checked, a baseline shot run started. **No source file
of topic 5 was edited** (week5.ts and scenes/week5 are as in HEAD).

## Notes figures → stages (docx `5. GAIA_… (zuzenduta).docx`, word/media/imageN.png)

| Notes figure | Content | Stage / view now | Parity |
|---|---|---|---|
| image10, image11 | ~28-day embryo, photo + labelled drawing (mesentzefaloa, kristalinoaren plaka, sudur plaka, ezkerreko bentrikulua, zilborestea, goragune kaudala, beheko/goiko gorputz-adarren hasikina, arku brankialak, somitak, mesonefros goragunea, laugarren bentrikulua, lepoko sinua, bihotz goragunea) | `enbrioia-28-32` / albokoa (Embryo28.tsx on EarlyEmbryo) | all names present as label ids |
| image13 | ~6-week embryo (betazala, begi pigmentatua, ildo nasolakrimala, sudur hobia, zilborestea, bihotz goragunea, oin plaka, hatzetako izpiak, kanpoko belarri meatoa, belarriaren goraguneak) | `enbrioia-42-56` early part | names present |
| image7 | ~7-week embryo (kanpoko entzumenbidea, lepoko tolestura, belarriaren pabiloia, eskumuturra, hatzetako izpiak/izpiarteko ildoak, gibelaren goragunea, zilborestea, behatzetako izpia, betazala, begia) | `enbrioia-42-56` | names present |
| image12 | 56-day embryo (sare baskularra, betazala, begia, sudurra, ahoa, eskumuturra, zilborestea, behatzak, oinzola, belauna, ukondoa, besoa, beheko maxilarra, sorbalda, belarriaren pabiloia) | `enbrioia-42-56` end | names present |
| image6 | Embryo in the opened chorionic sac (bitelo zakua, korionaren odol hodiak, koriona, korionaren biloxkak, hestea, zilborestea) | **no matching picture** (bitelo zakua only in text) | **GAP** — korionaren biloxkak / odol hodiak not labelled anywhere in topic 5 |
| image3 | Proportions at 9, 12, 16, 38 weeks (four coloured standing figures on a grid) | `buruaren-proportzioa` shows 3rd month / 5th month / newborn (= image1) | **partial** — no 9/12/16/38-week row; consider a second view or a 4-figure variant matching image3 |
| image1 | 3. hilabetea, 5. hilabetea, jaio berria (line drawings) | `buruaren-proportzioa` / vertex-orpo | ok (½ → ⅓ → ¼) |
| image5 | Fetus at 9, 12, 20, 28, 38 weeks to scale | `azken-hilabeteak` / Fetuak eskalan | ok (LINEUP 9/12/20/28/38, tags A–E as the figure) |
| image14, image8, image9 | Photos: 3rd, 4th, 5th month fetus | `hirugarren-hilabetea`, `laugarren-bosgarren` (FetusFigure) | ok |
| image4 | Physiological umbilical hernia (text + photo) | `hirugarren-hilabetea` / Zilbor ernia | ok |
| image15 | Length/weight table by weeks (9–12 … 37–38) | GrowthChart length/weight views | ok (growth.ts ROWS = the table; prose 15 cm / 500 g at week 20 wins for the fetus read-outs) |
| image2 | Milestones table (mingainaren papilak 7, deglutizioa 10, arnasketa mug. 14–16, hurrupaketa 24, soinuak 24–26, argiari sentikortasuna 28) | `azken-hilabeteak` / Gertaerak | names present |

## Baseline shot findings (1440×640, `--at 0.5,0.98`; shots in the session scratchpad t5shots/, not kept)

- `enbrioia-28-32` end: readable, but leaders cross each other and the body (Bihotz goragunea × Zilborrestea ×
  Beheko gorputz-adarraren hasikina; Goragune kaudala's line cuts across the tail). `ezkerreko-bentrikulua` /
  `ezkerreko-aurikula` / `kristalinoaren-plaka` / `entzumen-plaka` are windowed out after 0.74 on purpose (the
  day-28 figure image10 → the day-32 figure image11: plates become pits; Embryo28.tsx:110–125). Keep, but make
  sure the L key / summary still lists them.
  The body is flat salmon with little shading — a 3D eredua on `lib/three-d/embryo5` would lift this most.
- `gorputz-adarrak`: good (segment brackets, timeline strip of 7 stages, upper/lower side by side). Polish only.
- `hirugarren-hilabetea` (12 weeks, FetusFigure): head reads well; limbs are blocky segmented tubes with hard
  ossification bars — soften (rounded limbs, ossification glow inside the limb, not rectangles). FetusFigure is
  imported by week6 (Sac/Uterus/Amniotic/Cord) — add an opt-in prop rather than changing its default look, or
  coordinate with topic 6.
- `enbrioia-42-56` at 0.5 (day ~48): the limb push-in (Embryo56.tsx `camera()`, scale 2 for pLimb, t 0.322–0.632)
  is so close the embryo is unrecognisable (trunk, cord stump and two limb plates fill the frame; the
  `bihotz-goragunea` dot sits on flat trunk skin, no visible bulge). The limb names fade in from the beat start
  (0.5), so at 0.5 only the heart is named. TRIED 19:49 and REVERTED: limb scale 2 → 1.65 barely adds context,
  moves the heart's dot onto the hand plate (wrong structure) and fails tests/labels ("zilborrestea" line crosses
  "bihotz-goragunea" at t=0.5). A real fix needs the camera target moved (frame the face edge + both plates, not
  just the plates) together with the heart anchor (g.heart is behind the arm at day 48) and the left-column label
  y's. Reverted file = HEAD; labels/visibility tests for enbrioia-42-56 pass (4/4).
- `laugarren-bosgarren` end (20 weeks): limbs are rigid capsule segments (sausage arm/leg, square hand) — the
  weakest-looking picture in the topic next to image9's photo; the CRL line runs straight through the head.
  Better FetusFigure limbs (tapered, bent, real hands/feet) would lift `hirugarren-hilabetea`,
  `laugarren-bosgarren` and `azken-hilabeteak` at once (opt-in prop — week6 imports FetusFigure).
- `enbrioia-42-56` end (56 days): all left-column leaders; long lines cross the hands (Eskumuturra, Zilborrestea).
  image12's right-side names (belarriaren pabiloia, sorbalda, besoa, ukondoa, belauna) are not on screen at the
  end — windowed earlier; check rule "all present by step end" (or the L key). The trunk/leg read crude next to
  image12 (leg is a flat tube; trunk an egg) — improve the 2D Embryo56 shapes and shading; split labels left/right
  as the notes figure does.

## Next (in priority order)

1. **Look at the baseline shots** (`scripts/quality/stage-sheet.mjs 5 <dir> --gl gpu --stages … --at 0.5,0.98`, also
   `--vw 1024 --vh 768`) and fix what reads badly — topic 5 is all 2D, so contrast/realism/label layout first.
2. **3D eredua for `enbrioia-28-32`** (highest learning value — the external form at 4–5 weeks: C-curve, somites,
   pharyngeal arches, placodes, limb buds, heart/liver bulges). Do NOT build a new body: the shared week-5 3D body
   is `lib/three-d/embryo5.ts` (used by week12 Embryo3D/embryo-model, week13 Embryo13, week14 common, week7
   DiaphragmDome3D, week9 Domains3D). Pattern: week1 Conceptus3D.tsx + conceptus-model.ts, poseStage from
   week14/common.tsx. View first, label '3D eredua', 2D `albokoa` kept second. Anchors well inside each bulge.
3. `enbrioia-42-56` 3D is optional (embryo5 is a 5-week body; the 56-day face/limbs need new shape work) — prefer
   improving the 2D Embryo56 to match image7/12/13 closely.
4. Fill the image6 gap: a small view or inset of the embryo inside the opened chorionic sac (koriona, korionaren
   biloxkak, korionaren odol hodiak, bitelo zakua, zilborestea, hestea in the cord). Needs new label ids for
   korionaren-biloxkak / korionaren-odol-hodiak if not already in the shared label dictionary (shared file —
   ask the orchestrator; week6 Sac.tsx may already have chorion/villi ids to reuse).
5. image5 and image15 verified; image3 (9/12/16/38-week proportions) still has no matching picture (see table).

## How to verify

- `npx tsc --noEmit`
- `npx vitest run tests/anchors3d.test.ts tests/visibility.test.tsx tests/labels.test.tsx -t "enbrioia-28-32"` (etc.
  per stage id: enbrioia-28-32, enbrioia-42-56, gorputz-adarrak, iraupena, buruaren-proportzioa,
  hirugarren-hilabetea, laugarren-bosgarren, azken-hilabeteak)
- Shots: `NODE_PATH=C:/Users/aitor/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules
  CHROME=C:/Users/aitor/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe node
  scripts/quality/stage-sheet.mjs 5 <dir> --gl gpu --stages <ids> --at 0.1,0.3,0.5,0.7,0.95 [--vw 1024 --vh 768]`
