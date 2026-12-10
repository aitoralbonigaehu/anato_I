# Topic 6 (fetua eta karena): upgrade to-do

Session of 2026-11-30. The brief arrived at 19:45, with a hard stop at 20:00. **No code changed in this session.**
`content/weeks/week6*.ts` and `components/scenes/week6/**` are unmodified, so they compile as they did before.
Earlier topic-6 work is in `docs/handover/topics-1-6.md`, under "What landed in topic 6" and "Topic 6 items still open".

## Done

- The notes figures were extracted from the corrected PDF and mapped to stages (table below).
  - To re-extract them: `python -I ex.py "<notes pdf>" <outdir>`, using PyMuPDF and `get_images` per page.
  - That gives 9 images, on pages 2, 3, 4 (×2), 5 (×2), 6 (×2) and 8.

- **Names checked (stage `structures` lists in `week6.ts`):**
  - p5 A/B (`korion-hostotsua`): all names present, including `umetoki-barrunbea` and `mintz-amniokorionikoa`.
  - p8 A–D (`zilbor-hestea`): all present. The allantois id is `alantoidea`, not "alantoidesa".
  - p2, p3/p4b and p6a/b are not yet checked name by name.

## Notes figures → stages (parity check: each needs a matching picture at its step, with the same names)

| Notes fig | Content and names | Stage / view now | Gap |
|---|---|---|---|
| p2 | Tertiary villi, long section: Endometrioa, Amaren odol-hodiak, Kanpoko zorro zitotrofoblastikoa, Sinzitiotrofoblastoa, Zitotrofoblastoa, Mesodermoa kapilarrekin, Korion-plaka, Korion-barrunbea, Finkapen, Biloxkenarteko gunea | karena-muga / biloxkak | Check that all 10 names are present. |
| p3 = p4a (duplicate) | Chorionic sac in the decidua: Arteria kiribila, Itzulera benosoa, Biloxka sekundario eta tertziarioak, Zitotrofoblastoaren kanpoko zorroa, Biloxka arteko gunea, Korion-orria (enbrioi kanpoko mesodermoa), Korion-barrunbea (enbrio kanpoko barrunbea), Dezidua kapsularra | biloxka-askeak / korion-zakua | **3D candidate:** the sac sphere with villi all round. |
| p4b | Cross-section of the sac with villi all round: Biloxka tertziarioak, Biloxkaarteko guneak, Sinzitioa, Kanpoko zorro zitotrofoblastikoa, Finkapen pedikulua, Amnios barrunbea, Behin betiko bitelo zakua, Orri korionikoa, Korion barrunbea | biloxka-askeak / korion-zakua | Same model as above. |
| p5a/B | Uterus A (early) and B (fused): Dezidua basala, Paretako dezidua, Korion hostotsua, Korion leuna, Dezidua kapsularra, Amnios barrunbea, Bitelo zakua, Umetokiaren barrunbea, Korion barrunbea; B: "Paretako dezidua, korion leuna eta amnios fusionatuak", Karena | korion-hostotsua / sagitala (Uterus.tsx) | **Best 3D candidate:** the membranes around the fetus, with the A→B fusion as a camera-carried glide. |
| p5 photos | Fetus photos (ultrasound-like) | none | Low value. Skip, or reuse topic 5 `FetusFigure`. |
| p6a | Placenta section: Arteria kiribila, Deziduako orria, Endometrio-zainak, Deziduako trenkada, Amniosa, Korion orria, Zilborresteko odol hodiak, Korioneko odol hodiak | kotiledoiak / ebakia (placentaSection.tsx) | **3D candidate:** a placenta slab with septa and cotyledons and a spiral-artery jet. |
| p6b | Placenta faces: Amniosa, Zilborestea, O. korionikoa, Korionaren odol-hodiak; Kotiledoia, Dezidua basala erauzia | karena-aterminoa / aurpegiak (placentaFaces.tsx) | 3D disc, turnable fetal ↔ maternal face (strong 3D win). |
| p8 A–D | Cord formation: A (B. eta O. korionikoak, BZ eta odol-hodi onfalomesenterikoak, Finkapen pedikulua, Alantoidesa, Hasierako zilbor eraztuna, Amnios barrunbea, Korion barrunbea); B (Bitelo zaku eta pedikulua, Heste lakioa, Amniosa, Abdomeneko pareta, Korion barrunbea, Koriona); C and D cross-sections (Hodi onfalomesenterikoa, Enbriobarruko zeloma, Zilborreko odol-hodiak, Heste lakioa, Amniosa) | zilbor-hestea / sagitala and zeharkakoa (Cord.tsx) | Check the A–D names one by one. The 2D view is probably fine. |

## Next (priority order, highest learning value first)

1. **3D view for `karena-aterminoa / aurpegiak`.**
   - Build a placenta disc in a new file, `components/scenes/week6/Placenta3D.tsx` + `placenta-model.ts`.
   - Follow the pattern of `week1/Conceptus3D.tsx` + `conceptus-model.ts` and `poseStage` (`week14/common.tsx`).
   - Fetal face: amnion sheen, cord insertion, chorionic vessels. Maternal face: 15–20 cotyledons with grooves. The camera turns between the faces per step.
   - Add the 3D view first in the stage's `views`, labelled `'3D eredua'`, and keep `aurpegiak` second.
   - Use the colours from `lib/sim/palette`.
2. **3D view for `korion-hostotsua`** (notes p5 A→B).
   - Show the uterus with the decidua basalis/capsularis/parietalis, chorion frondosum vs laeve, and the amnion.
   - Over the steps, the amnion grows and capsularis + laeve fuse with parietalis. Use a cutaway so the fetus inside is visible.
3. **3D view for `biloxka-askeak / korion-zakua`** (notes p3/p4b): the sac sphere with villi all round, the stalk and the amnion inside. It could share a model with item 2.
4. **3D view for `kotiledoiak`** (notes p6a), only if time allows: a slab with septa, intervillous lakes and spiral-artery jets.
5. Older items still open from `docs/handover/topics-1-6.md`:
   - static steps (re-run the silent test first: `?silent=1&w=6`);
   - anchors in stages 2–6;
   - registry `spans` for `karena`.

## How to verify

- `npx tsc --noEmit -p .`
- `npx vitest run tests/anchors3d.test.ts tests/visibility.test.tsx tests/labels.test.tsx -t "6. astea"`. Narrow this with stage ids.
- Shots: `NODE_PATH=C:/Users/aitor/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules CHROME=C:/Users/aitor/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe node scripts/quality/stage-sheet.mjs 6 <dir> --gl gpu --stages <ids> --at 0.1,0.3,0.5,0.7,0.9`
  - Take them at 1440 wide, then again with `--vw 1024 --vh 768`.
  - Uses the dev server on :3000.
- New 3D views must pass `tests/mesh-guard` and `tests/perf-guard`.
