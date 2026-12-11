# Independent Claude feedback: illustration review of the three franchise adventures

> **INDEPENDENT CLAUDE FEEDBACK.** This file was produced by Claude (Anthropic), not by the OpenAI/Codex review pipeline. It is separate from every other file in `docs/art-reviews/`. It follows `docs/art-reviews/independent-review-prompt.md`. It is a read-only review: no art, story, manifest or test file was changed.

- **Date:** 2026-11-07, about 20:06–22:05 local.
- **Branch / tree:** `codex/three-franchise-adventures`, working tree including uncommitted changes. HEAD is `3c81954`.
- **Scope:** all 480 scene WebPs (160 per game) and all 49 reference sheets (20 Hoth, 14 Jurassic, 15 Doctor Who).
- **Reviewers:** Claude Opus 5.5 (`claude-opus-5-5`) throughout, run as delegated T3 tasks. The orchestrator recorded the provider, model and effort for every task: 12 Pass-1 chunk reviewers at **high** effort, each with 40 scenes, plus 3 cross-location and second-review agents at **xhigh**, one per game. The coordinator, also Opus 5.5, compiled this file.
- **Independence:** reviewers were told not to open anything in `docs/art-reviews/` except the prompt. They worked from the WebPs, the `art-src/*.png` originals (used for close crops), the reference boards and `references/manifest.json`. Each scene's prose and arrival states came from `npm run story-dump`. Image prompts and the stylePrefix came from the pack TypeScript.
- **Method:** in Pass 1, every image was opened individually, with close crops of hands, feet, faces, props and hardware, and checked against the boards, prose and every reachable arrival. In Pass 2, scenes were grouped by physical location and compared across chunk boundaries. Every Pass-1 FIX/UNCERTAIN was re-opened by a second reviewer and marked CONFIRMED, REJECTED or RESOLVED.

## Versions: read this first

- **The art changed while the review ran.** No Hoth image changed during the run.
  - **Jurassic:** nine images were rewritten at 20:58: D13, E02, E07, F05, F06, F10, F11, G01 and G04.
  - **Doctor Who:** 28 images were rewritten between 20:43 and 21:51: A10, B01, B04, B06, B13, B14, B16, C03, C05, C06, C08, C10, C11, C12, D15, D18, G06, G12, G14, H08, H11, H12, J09, J11, J19, J21, J24 and J28.
  - Every changed file was judged at its current hash: by Pass 2, or by a Pass-1 reviewer who opened it after the change (G12, H08, J09, J21, J28). Two Doctor Who findings (B06-1, B14-1) and one Jurassic finding (D13-1) were already fixed in the new art. One Jurassic finding (F05) was partly fixed.
- **Hashes:** at compile time (about 22:05) all 480 WebPs were re-hashed. Each current SHA-256 matches the version the final verdict was based on.
  - The per-scene tables below give the **current full SHA-256**. Finding blocks quote the hash the reviewer opened. For the changed Doctor Who and Jurassic files, the second-review status line refers to the current file.
  - Six Hoth Pass-1 tables mistyped the 12th hex digit (C11, F04, F09, F19, G09, G18). The files themselves did not change; the tables below use freshly computed hashes.
- **Crops:** crop files mentioned in the findings (`SCRATCH/crops/...`) were working files and are not kept. Every region is also described in words and by pixel coordinates on the 1200×800 WebP (or the 1536×1024 art-src PNG where stated).

## Totals

| Game | Scenes | PASS | FIX | UNCERTAIN | UNREVIEWED |
|---|---|---|---|---|---|
| Star Wars · Echoes of Hoth | 160 | 126 | 31 | 3 | 0 |
| Jurassic Park · Isla Nublar: After Hours | 160 | 137 | 22 | 1 | 0 |
| Doctor Who · The Last Broadcast | 160 | 130 | 30 | 0 | 0 |
| **All** | **480** | **393** | **83** | **4** | **0** |

No scene IDs are outstanding.

**FIX scenes**
- Hoth: A01, A02, A05, A09, A10, A12, A19, B04, B13, B20, C01, C06, C13, C14, D06, D08, F08, G16, G20, H01, H02, H03, H04, H05, H06, H07, H08, H09, H10, H11 and H12. Thirteen of these (G20, H01–H12) are one shared bridge-window issue.
- Jurassic: A01, A09, A13, B04, C08, D06, D10, D18, E09, E10, E11, E13, F05, F06, G03, G05, G09, G10, G11, Z02, Z03 and Z07.
- Doctor Who: A01, A02, A04, A08, A09, A11, B11, B13, B15, C02, C03, C04, C07, C09, D02, D05, D08, E03, F08, G02, G06, G09, G10, G12, G14, G16, H09, H11, H20 and J23.

**UNCERTAIN scenes:** Hoth C11, E19 and F09; Jurassic F02.

## Decisions needed before correcting art

Several findings come from reference boards that contradict themselves, or from prose that disagrees with consistent art. Settle these first, or corrections will be generated against a moving target. Details are in each game's Pass-2 report below.

| # | Game | Issue | Scenes affected | Reviewer's recommendation |
|---|---|---|---|---|
| 1 | Hoth | `bridge.webp` paints an open exterior snowfield in the windows, but Wayfarer stays berthed inside the loading chamber until H12. H05 and H11 text and the H09 prompt require the "ice opening" to be visible. | G20, H01–H12 (13 scenes) | Repaint the board's window content as hangar ice framing a bright opening, then repaint the windows identically in all 13 scenes. Alternatively keep the board and reword H05/H09/H11. |
| 2 | Hoth | `cradle.webp` puts the hangar's only daylight mouth behind the ship's engines, while the bridge prose puts the opening ahead of the forward windows. | Feeds decision 1 | Confirm a forward departure opening before repainting the bridge windows. |
| 3 | Hoth | `refuge.webp`: the main view puts the door in the back wall right of the duct, but the plan inset and the "east door" brief put it on the side wall. | F06, F07 vs F08 | Keep the back wall: repaint F08 only, and fix the inset and the brief wording. |
| 4 | Hoth | `cradle.webp`: the tower ladder is right of the inspection window in the main view and left in the inset. | D06 (and future regenerations) | Mirror or relabel the inset. |
| 5 | Jurassic | `south-weather-station.webp` (PLATFORM-1): the plan view and brief text have a 3 m catwalk projecting west from the west door. The 3/4 view and west elevation run it along the west wall past the NW corner. | Along-wall: C17, C18, D17, D18, R01, R04, E12, F02. Projecting: F04, F05, F07, F12, R05, R11. F06 matches neither. | The majority of scenes and the prose follow the along-wall reading. The author must rule, then fix the board and the minority scenes. |
| 6 | Jurassic | Trolley brake lever: all board views and all 10 identifiable scenes put it on the pusher's **left**. The manifest prompt and F04/F05 prose say "right". | Text only | Change the text, not the art. The prose edit needs the story change gate. |
| 7 | Jurassic | `maintenance-launch.webp`: board views disagree on whether the starboard wheelhouse wall has a door. Z10 shows an aft door. | G11 (FIX), Z10 | Lock the starboard (pier-facing) door, as G10 and Z08 show it, on every view. |
| 8 | Jurassic | `stair-shoring.webp` does not lock the installed block orientation relative to the bearer. | E04–E07, E11 | Author judgement. E11's end-grain notch is wrong under either orientation. |
| 9 | Jurassic | B18 prose says the shelter is "open on two sides", but every view (A18, B18, M01, M07) draws it open on four. | B18 (PASS) | Change the prose, not the art. |
| 10 | Doctor Who | `krail.webp`'s side view puts his shoulder disc on his **right**, contradicting the cast text and the board's own front/back views (left). | Hazard for regeneration | Mirror the side view. |
| 11 | Doctor Who | `surveyprinter.webp` shows all three lamps lit. The story keeps the authorisation lamp dark. | B11, C07 | Add a "third lamp dark" callout to the board or the prompts. |
| 12 | Doctor Who | The `scout.webp` board and cast text omit the hatch-side socket and copper lead. | B15, E03, G02, G10 (LEAD-1) | Add the lead to the board or name it in the prompts. |
| 13 | Doctor Who | `quarry.webp` shows the rear gate only closed. G05–G14 need it hooked open. | G09 | Add an "open on hook" variant. |
| 14 | Doctor Who | The C03 imagePrompt asks for the ship behind the hut, which contradicts the board's "door facing scout". | C03 | Fix the prompt before regenerating. |
| 15 | Doctor Who | The exchange board's caption, "BRIAR END TELEPHONE EXCHANGE (FORMER METHODIST CHAPEL)", appears as a wall sign in B05/B06. | B05, B06 (PASS) | No rule forbids lettering, so this is not a defect. Add a lettering rule to the stylePrefix if such signs are unwanted. |
| 16 | Doctor Who | Cable-room walls: board and H11 are grey block, but D02, D05 and D08 are red brick. Quarry-office interior: the board is timber, but C04, C09, G06 and G14 are brick. | CABLE-1, OFFICE-1 | Fix the scenes to match the board. Brick in the cable room would be the cheaper alternative, but that means changing the board and H11. |

Prompt-text-only staleness (images correct): the Jurassic G01 prompt says "sliding" screen, and the E10 prompt puts the second helper at the left edge (it should be the right).

## How each game section is organised

1. **Findings.** The Pass-1 finding blocks, verbatim, each with a **Second review** status line. Some are superseded (REJECTED or RESOLVED); they are kept and marked so that a later reviewer can see the history.
2. **Cross-location pass and second review.** The full Pass-2 report: location groups, cross-chunk comparisons, verification table, new findings, verdict changes and reference-sheet issues.
3. **Per-scene results.** One row per scene with the final verdict, the Pass-1 verdict, the current SHA-256, the location tag and the Pass-1 evidence note.

---

## Star Wars · Echoes of Hoth (`stories/echoes-of-hoth/`)

Final: PASS 126 · FIX 31 · UNCERTAIN 3 · UNREVIEWED 0 (of 160).

### Findings from Pass 1, with second-review status

#### A01-1 — FIX — images/A01.webp (sha256 936b634094e60980a941055b64709817ae15b1c8d3c9d3c4219d6bfbb0f0323e)  _(from hoth-1)_
- **Second review:** CONFIRMED
- Region: left third. The left glove gripping the upper gray conduit; its cuff enters from the lower-left corner.
- Observation: the four fingers hook over the top of the pipe, away from the camera, which implies we are seeing the back of the hand. But the separate thumb sits on the hand's outer (left) side, lying along the lower pipe toward the left edge, and the visible surface has the palm seam pattern. A left hand seen from the back has its thumb on the inner (right) side. As painted, this is either a mirrored left hand or a palm-out hand doing an impossible over-the-top grip. The right glove on the junction box is correct (back quilting visible, thumb on its left), so the pair reads as two right hands.
- Expected: per the player board `references/player.webp` (back view shows diamond quilting), a left hand seen from behind with its thumb on the right/inner side, tucked under or in front of the pipe toward the right glove. Compare the correct left hands in A13, A18 and B18.
- Smallest correction: repaint only the left glove as a left hand seen from the back, with back-of-hand quilting, the thumb moved to the inner (right) side under the pipe and four fingers over the top. Leave the cuff, pipe and corridor unchanged.
- Confidence: medium-high.

#### A02-1 — FIX — images/A02.webp (sha256 4fef3da85abbd7b86ccf5fb141ffcc2b45e00f20ea18dc826c118d3184d4d1b8)  _(from hoth-1)_
- **Second review:** CONFIRMED
- Region: right third. A horizontal tag rod runs from the wall bracket at about x=700 across the front of the grated freight-lift gate (x≈950–1100, chest height) to the right edge, with tags hanging over the gate.
- Observation: a rigid rod with tags blocks the freight-lift entrance. Prose in A02 [3] has the lift doors open on someone carrying tags, and in A03 Kesh uses the return lift, so the lift must be usable. In A03, A04, A05 and on the board, both tag rods end on the wall to the left of the lift, and the gate is clear.
- Expected: `references/ledgerRoom.webp` and A03/A04/A05, where tag rods are wall-mounted left of the lift and the lift gate is unobstructed.
- Smallest correction: shorten the rod so it ends before the lift's left frame post. Remove the three tags that hang over the gate, or move them onto the wall section. Leave the lift gate fully visible.
- Confidence: high.

#### A05-1 — FIX — images/A05.webp (sha256 b4a8cbb879ee0277bdfb635a39226ac201f5c4488b4c3d5a487d3d759ef0bdb9)  _(from hoth-1)_
- **Second review:** CONFIRMED
- Region: Sella's collar, upper-right quadrant (about x=750, y=300 in the WebP).
- Observation: Sella faces left in profile with her torso turned toward the viewer (front pocket flap visible), so the near collar flap, right of the orange scarf, is her LEFT collar. The tiny copper badge is painted on that near flap.
- Expected: cast/board (`references/sella.webp`): "tiny square copper badge at right collar". Her right collar is the far flap, toward the direction she faces, and would be mostly hidden by the scarf at this angle. A02 shows it correctly on her right collar (viewer's left).
- Smallest correction: remove the badge from the near collar flap. Either omit it as occluded, or show a sliver on the far (right) collar edge beside her chin.
- Confidence: medium (3/4 pose; the pocket flap and scarf placement make her left side the near side).

#### A09A10-1 — FIX — images/A09.webp (sha256 5a743f2fa5a06c8136347e89403d582c3e9e0ce1b19f0df9df27591130a885b7) and images/A10.webp (sha256 d3db8078b794f355c8c9ea91d218869df850b97847a6ca266c1229c48b8f01ad)  _(from hoth-1)_
- **Second review:** CONFIRMED
- Region: A09, upper-right quadrant: the reader device on the desk. A10, upper-left and centre background: the reader box behind the wafer.
- Observation: the prose has one archive reader across A07–A10 ("the archive reader", "the reader", "the reader's small lamp"), but each scene paints a different machine.
  - A08: upright slate unit. The wafer stands vertically in a top slot, prongs down, above two rows of amber lights.
  - A09: low flat-bed device with a single amber window. The wafer lies flat in a tray, and its two prongs project at the near (front) edge of the bed. That means it was inserted prongs-out, so the connector can't be engaged.
  - A10: boxy unit with three amber top slits and a horizontal front slot, glowing amber. A10 [0] says the wafer is removed "only after the reader's small lamp goes dark", and A10 [3] calls it "the empty reader". It is still lit here.
- Expected: A08's reader as anchor (the dedicated close-up of the reader). In A09, the same upright reader with the wafer seated prongs-down in its top slot. In A10, the same reader with an empty top slot and its lamp dark.
- Smallest correction: in A09, repaint the right-side device as A08's upright reader with the wafer standing in the slot (copper face out, clipped corner upper right, prongs hidden in the slot). In A10, repaint the background box as A08's reader with an empty slot and unlit lamps. Hands, sleeve, comlink and wafer can stay.
- Confidence: medium-high.

#### A10-2 — UNCERTAIN (folded into A10's FIX) — images/A10.webp  _(from hoth-1)_
- **Second review:** CONFIRMED (stays within the A10 FIX)
- Region: centre, top edge of the wafer entering the sleeve.
- Observation: the wafer's upper-left corner looks diagonally clipped. The upper-right corner is hidden behind the right thumb. The copper face points at the camera with prongs down, so the clip should be upper right, as in A07 and A08 and on `references/wafer.webp`.
- What would settle it: a full-size look at the upper-left corner without the bevel highlight, or showing the upper-right corner. If the upper-left corner is truly clipped, square it off and clip the upper right instead.
- Confidence: medium-low.

#### A12-1 — FIX — images/A12.webp (sha256 9bc8780c9bd8e2becc202ebd52d5cac1c1676b4dcf63ff7aa74dac5e52a7560c)  _(from hoth-1)_
- **Second review:** CONFIRMED
- Region: lower-right quadrant. The right glove lies flat across the glowing orange heater grille, with index and middle fingers on the lit grid and the palm against the frame.
- Observation: A12 [2] states: "You wait by the heater, keeping your hands away from its glowing grille." The image shows the player's hand resting on the hot grille.
- Expected: the hand clear of the grille. Only the left hand should touch the heater, hanging the gray tag on the rail, per the prompt.
- Smallest correction: remove the right glove from the grille. Either rest it on the heater's side panel or top handle away from the glow, or let it drop out of frame. Repaint the uncovered grille to match the surrounding lit grid.
- Confidence: high.

#### A19-1 — UNCERTAIN — images/A19.webp (sha256 1e5ca281cad56020fc703f8f4723d1c5f9602c9e1660453e19bd949cf6f06e83)  _(from hoth-1)_
- **Second review:** CONFIRMED → FIX
- Region: whole upper band (counter top and amber lamp) and upper-left background.
- Observation: A18 establishes the western counter as a riveted steel box counter with a steel top, in a tunnel with a freight rail, lit by a green square lamp on a post. A19 is at "the western counter" with the socket "under the counter" (A19 [0]). There the counter is a thick frosted slab on an ice-block base, an amber caged lamp sits on top, and the background is an arched vault with stacked crates, closer to the A14 heater-passage background than to A18's rail tunnel.
- Why uncertain: A19 looks at the counter's front from kneeling height, and the background could be a side view not seen in A18. But the counter's materials (steel vs ice slab) and the lamp (green on post vs amber on counter) cannot both be right.
- What would settle it: decide whether the under-counter socket is in an ice plinth. If not, repaint A19's counter top and front as A18's riveted steel counter and replace the amber lamp with a glimpse of A18's green lamp post, or crop it out.
- Confidence: medium.

#### B04-1 — FIX — images/B04.webp (sha256 f02a0553dd8b51544ba232131e5b6bed28a06da0367f2b8831114e32be000180)  _(from hoth-1)_
- **Second review:** CONFIRMED
- Region: lower half. The "low gray inspection cover" under both gloves is painted as a large round, raised, manhole-like cover ringed with about 10 bolts.
- Observation: the same floor hatch is an elongated hexagon in B05 (raised cover and well), B08 (open well with 7 contacts) and B10 (flush hexagonal cover with a hinge tab). It also sits in the same place in front of the drain, so B04's round cover is the outlier. B03's handled cut-corner hatch is compatible with B05/B08/B10 once parallax is allowed for.
- Expected: B05/B08/B10's elongated hexagonal flush cover with a small hinge tab, set directly in front of the octagonal drain.
- Smallest correction: repaint the round bolted cover as the flush elongated-hexagon plate from B10, keeping the glove poses and the open freight doorway.
- Confidence: medium-high.

#### B13-1 — UNCERTAIN — images/B13.webp (sha256 3a149b17e9a616eb4bfd3895f36fa2edef430ea141bac1085eca49a1a4867a20)  _(from hoth-1)_
- **Second review:** CONFIRMED → FIX
- Region: whole foreground bin.
- Observation: in B12, the insulated supply bins are rounded, quilted-sided padded boxes with webbing straps and no visible lid hardware. In B13 (B13 [0]: the attendant "opens the lowest bin"), the bin is a rigid metal chest with a hinged lid, metal hinges and toggle latches. The B13 background crates are a third, olive-gray style.
- Why uncertain: the bins are not on a reference board, and a strapped padded bin could open by a lid hidden under the straps. Still, the exterior construction visibly changes between consecutive scenes.
- What would settle it: decide on one bin design. The smallest change is giving B13's chest the quilted gray side panels and webbing straps of B12, with the straps unbuckled and the lid open.
- Confidence: medium-low.

#### B20-1 — FIX — images/B20.webp (sha256 47d665f05f7cd55aae9a35a966659f74a00f720c07505f843d34a249762dda25)  _(from hoth-1)_
- **Second review:** CONFIRMED
- Region: right third. The open inner pressure-door leaf and the wheel under the glove.
- Observation: in B19 the same door, shut and seen from the corridor side, has a small 8-spoke wheel and a face divided into radial segments, with hinges on the right. In B20 the leaf has swung toward the camera on the same right-side hinge (it overlaps the right part of the frame), so we see the same face. Yet the wheel has 4 spokes in a cross, and the face shows rectangular framed panels instead of radial segments.
- Expected: B19's door face. An 8-spoke wheel on a radially segmented face; hinge position already consistent.
- Smallest correction: repaint B20's wheel as the 8-spoke wheel from B19 (keep its position and the glove grip on the rim) and change the leaf's panel lines to B19's radial segments.
- Confidence: medium-high.

#### C06-1 — FIX — images/C06.webp (sha256 7310af067693667fc4a6ec0b6b873598ea8ec58dafc2370ffa88f3f6b2fdb332)  _(from hoth-2)_
- **Second review:** CONFIRMED
- Region: upper right quadrant, the mast and its lines (art-src crop x 716–1536, y 0–520).
- Observation: (a) The upper crossbar has no survey cable; it ends in a bare clamp. (b) The middle-bar line from the pennant hangs down the far trench wall and stops in blank ice about 350 px right of the hatch, not connected to the hatch or the rail. The only line entering the hatch is a separate conduit from above-left. (c) The mast stands to the right of and beyond the hatch, while C04, C05 and C07 put it above-left of the hatch.
- Expected: the surveyMast board and C04/C05/C07 show a thin upper cable running from the top bar over the ridge, and the middle line dropping from the pennant into the conduit at the hatch's left side, with the handrail leaving the hatch's right. C05 prose: "The upper crossbar carries a thin cable that runs over the ridge... [the middle line] reaches a low ribbed service hatch behind the mast, then continues as a solid handrail." This page is titled "A Handrail, Not a Cable" and is where that distinction is shown.
- Smallest correction: add the thin upper cable from the top crossbar toward the ridge. Reroute the pennant line down the wall into the existing left-side conduit above the hatch, so it visibly joins the hatch and then the rail. Moving the mast above-left of the hatch is preferred but optional if the line connection is clear.
- Confidence: high for (a) and (b); medium for (c), since viewpoint could partly explain it.

#### C01-1 — FIX — images/C01.webp (sha256 95382dde085ca4689d0c66bf03c9c5bfddf2fce2646b51ababf3fd84b8ea9558)  _(from hoth-2)_
- **Second review:** CONFIRMED
- Region: right two-thirds, the door the gloves are turning.
- Observation: The vestibule's outer seal is a rectangular door with a horizontal slit window and a five-spoke wheel. It is the door admitting daylight ("you stand inside while the outer mechanism finishes its cycle").
- Expected: B20 (the outer seal at the far end of the vestibule) and C03 ("on your left the surface seal is ready, its wheel outlined in frost") both show this seal as a round vault-style door with a four-arm cross wheel and a glowing blue daylight seam, and no window. The inner pressure door in B20 is also round. No rectangular slit door appears anywhere else in the vestibule.
- Smallest correction: repaint the held door as the round outer seal with the cross-spoke wheel from B20/C03 and its daylight seam. Put the "observation slit" as a small separate slit in the ice wall or frame beside it, keeping the gloves on the wheel.
- Confidence: medium. A reader could take it as a third door, but the prose gives the vestibule only the inner door and the outer seal.

#### C13-1 — FIX — images/C13.webp (sha256 9abac06cee72c9ed66abcc443b39225b9893ad4d40cfb7b9afe0b51e02a31f57) and images/C14.webp (sha256 0eb4e802d63f78425b51604613d5f4415c2d27feee9ca59c8990513c20ed78b6)  _(from hoth-2)_
- **Second review:** CONFIRMED
- Region: the tunnel background in both images (walls, lamps, floor).
- Observation: C13 and C14 show a different tunnel: smooth glossy pale floor sheets, caged wall-bracket lanterns, bare wall pipes, crates and lit boxes along the wall, and no waist-high double conduit rail. C12 (start of the same freight-tunnel walk) and C15 (its receiving end) both use the corridor board: scalloped ice, double gray conduit rail with louvred junction boxes, rectangular amber ceiling lamps, dark diamond-tread floor plates and yellow triangle markers. C13 and C14 were prompted without the corridor reference.
- Expected: the C12→C13→C14→C15 freight tunnel is one continuous walk ("you stay beside the guide handle... while amber lamps pass over the wrapped bins"), so it should keep C12/C15's corridor-board hardware. A bend around an ice pillar may change the wall shape, not the fixture types or floor.
- Smallest correction: repaint the C13/C14 backgrounds with the corridor-board hardware: rectangular ceiling lamps instead of wall lanterns, double conduit rail along one wall, and dark tread plates with the raised joint as a seam between two such plates. Keep the wheel, shoe, feeler and hands.
- Confidence: medium.

#### D08-1 — FIX — images/D08.webp (sha256 2ab6533657a452e9d5ddf8da4767872cb74e6197b785a6678f2fd834c1352f85)  _(from hoth-2)_
- **Second review:** CONFIRMED
- Region: whole composition, especially the foreground hands and camera position.
- Observation: The player stands on a raised walkway rail several metres from the cradle's support tower. The left glove points across at a small, distant inspection window and the right glove holds the rail. No work light appears.
- Expected: D08 prose: "You remain below the cradle while the supervisor waits at the isolated control... You shift the work light so it illuminates the whole slot." D06, D07 and D09 put the player at the window with the work light in the left hand. The tower, ladder, R4 on the upper platform and gray block in the window are otherwise consistent with D09/D11.
- Smallest correction: move the camera down to the window at close range, as in D06/D09. The pointing glove indicates the slot while the other glove holds the caged work light, and R4 is visible above at the control. Alternatively, keep this framing but put the work light in the non-pointing hand and lower the viewpoint to ground level beside the tower.
- Confidence: medium.

#### D06-1 — UNCERTAIN — images/D06.webp (sha256 bae19197f4d7a04d00169f96b87044f9edc85ffd90801cfb207810a0cbc9c67f)  _(from hoth-2)_
- **Second review:** CONFIRMED → FIX
- Region: right third, beside the inspection-window housing (art-src x 936–1536).
- Observation: The window sits under a bridge-deck edge with a grated underside, with R4 and a lamp control box on that deck. Immediately right of the window plate is a column with a vertical conduit bundle and diagonal bracing; there is no ladder. In D08, D09 and D11 the same window is set in the boarding-platform support tower with the service ladder directly to its right, about a quarter of the window's width away.
- Why uncertain: D06–D09 are one continuous visit to one window ("You descend the service ladder..."), so the ladder's absence where D09 shows it suggests a different housing. However, D06's close, low, upward camera and the deck seen from below could plausibly be the same tower's underside, and no prose fixes the ladder's side.
- What would settle it: a side-by-side of the D06 and D09 art-src at matched scale. If the plates differ, add the ladder's rails and rungs to the right of the D06 window plate in place of the conduit bundle.
- Confidence: medium that a mismatch exists; low that a reader would notice.

#### F08-1 — FIX — images/F08.webp (sha256 89770c11c1c862a947dd7905597d972c5302d5bd1f314533d3631f833f68f1e3)  _(from hoth-3)_
- **Second review:** CONFIRMED
- Region: right third of the frame, the yellow-framed refuge door with the right glove pulling it closed.
- Observation: The door sits on the room's right side wall. Its frame recedes in perspective (top edge runs from about (870,240) to (1130,170) in the 1200×800 WebP) and is perpendicular to the back wall that holds the duct guard. In F06, taken from almost the same viewpoint (locker on the left wall, duct centred on the back wall), the door is face-on in the back wall to the right of the duct guard. Between F06 and F08 the door moves from one wall to another inside a single room, with only F07 in between.
- Expected: Door on the back wall to the right of the circular duct guard, as in the refuge board's establishing perspective and in F06. F07 agrees: its door frame is perpendicular to the locker wall, which only works if the door is on the back wall. (The board's small plan inset puts the yellow door on the east side wall, so the board contradicts itself. F06 and F07 follow the large perspective view.) F08's prose ("You remain at the doorway... checks the space behind the benches and the low recess beside the medical locker") needs only the empty room and the door, so either wall would work for the story. The issue is purely continuity.
- Smallest correction: Repaint F08's door and frame flush with the back wall, right of the duct guard, keeping the inward swing with hinges on the duct side and the glove on the free edge. The other option is to move the door to the side wall in F06 and F07 and fix the board, which is a larger change.
- Confidence: medium. The geometry is clear, but the board's two panels disagree, so which wall is canonical is a judgement call.

#### G16-1 — FIX — images/G16.webp (sha256 0cf4acdde059eb262827d867ae5a265772c6cd96aebaeeb7f6b585e2a63e1387)  _(from hoth-4)_
- **Second review:** CONFIRMED
- Region: lower-left quadrant, the glove at the left end of the service card (WebP approx. x 0–640, y 480–760; art-src approx. x 0–820, y 620–1000).
- Observation: the glove is painted as a twisted, rope-like coil. It has a see-through gap in its middle (around WebP x 440–470, y 520–550), crossing seams wrap it like cord, and a cluster of shapeless lumps sits underneath. No thumb or separable fingers can be read, and nothing visibly grips the card: the card's left end just touches the coil's tip.
- Expected: a readable ivory glove per `references/player.webp` (four fingers + thumb, ribbed cuff, slate sleeve), pinching the card as the prose describes ("place a small plain service note into a fixed aft-station clip"). Compare the clear two-hand poses in G10 and G14.
- Smallest correction: repaint only the lower-left glove as a normal hand pinching the card's left end (thumb above, fingers below). Leave the card, clip, upper-right glove and background unchanged.
- Confidence: high

#### BRIDGE-1 — FIX on H05, H09, H11; UNCERTAIN on G20, H01, H02, H03, H04, H06, H07, H08, H10, H12  _(from hoth-4)_
- **Second review:** CONFIRMED; all 13 bridge scenes (G20, H01–H12) are now FIX. See decisions 1–2.
Files: H05 `4a284034122a13ae4ef138b62d81e1a73969b2fed606d404da9ab2f1f352929`, H09 `3b4d20e7de19b03c4abc785ecace920f23694d52a194144e9daf2512abc94bad`, H11 `8fdadc802e6371eec307af0b04d0653a99ed7cad45df94f8aebef31786cac86c`. The other affected files are listed in the table.
- Region: the three forward bridge windows (upper centre/right of each frame).
- Observation: every bridge scene from G20 to H12 shows an open, unobstructed snowfield and mountain range through the forward windows, with blizzard streaks crossing the panes. The ship looks as if it were parked outdoors. H09 goes further: it shows an exterior ice cliff with a dark cave mouth in it, as though the ship were outside looking back at the base. Throughout these pages Wayfarer is still berthed at its loading cradle inside the ice hangar. The cradle board (`references/cradle.webp`) shows the ship inside an ice cave, and G19 (pages earlier) shows the loading chamber's ice wall and closing gate through a pane. The ship does not lift until H12 [3] ("Cold light moves across the wall and becomes a hard blue brightness"). The page text contradicts the windows directly in H05 ("Outside the inset windows, daylight brightens against the ice opening"), H11 ("Through the windows, the ice opening becomes a brighter rectangle") and H09's prompt ("three forward windows show blue ice mouth").
- Source of the error: the approved `references/bridge.webp` itself paints a snowfield-and-mountains view in its windows, and every bridge scene copied it. The UNCERTAIN rows match that approved board, and their own page text does not say what is outside. They contradict the cradle setting only through context, which is why they are UNCERTAIN rather than FIX.
- Expected: before lift-off, the forward windows show the blue ice hangar (scalloped ice walls, amber hangar lamps), with at most a bright daylight opening ahead (H05/H09/H11) and no falling snow crossing the panes.
- Smallest correction: repaint only the window contents in H05, H09 and H11 as hangar ice framing a bright opening. To keep the location consistent, apply the same window repaint to the ten UNCERTAIN bridge scenes. Leave consoles, seat, Sella, gloves and props untouched. To settle the UNCERTAIN rows, the art owner should decide whether the bridge board's exterior view is intended. If it is, the H05/H09/H11 prose needs changing instead.
- Confidence: high for H05/H09/H11 (direct text conflict); medium for the rest.

### Cross-location pass and second review (Pass 2)

Reviewer: independent Claude (Opus 5.5)

Inputs opened: working-tree `stories/echoes-of-hoth/images/*.webp` (all 160 re-hashed; hashes below), `art-src/*.png` for crops, reference boards `refuge`, `bridge`, `cradle`, `corridor`, `relayRoom`, `surveyMast`, `wafer`, `sella`, `kesh`, the manifest and `art.ts`, prompts in `act-*.ts`, and prose and arrivals from `SCRATCH/dumps/echoes-of-hoth.txt`. Crops are in `SCRATCH/crops/hoth-pass2/`. Nothing in `docs/art-reviews/` was opened except `independent-review-prompt.md`.

Version check: all 160 current WebP hashes match the chunk tables' 12-character prefixes, except that C11, F04, F09, F19, G09 and G18 differ only in the 12th character. Those files were last modified between 03:12 and 12:57 today, before Pass 1 started, so these are transcription slips in the chunk tables, not changed images. hoth-4's full hash for H05 also has a slip; the correct value is `4a284034122a113ae4ef138b62d81e1a73969b2fed606d404da9ab2f1f352929`. The three boards discussed below match their manifest `reviewedSha256` values (refuge `0c915cac…`, bridge `c4a7beda…`, cradle `17fcdb7d…`).

#### Location groups (group → anchor, board, scene IDs)

| Group (normalised tag) | Anchor | Board | Scenes |
|---|---|---|---|
| echo-corridor (support corridors; merges hoth-1 echo-corridor, upper-connector; hoth-2 relay-connector; hoth-3 relay-side-stair, lower-connector; hoth-4 echo-base-corridor) | A17 | corridor | A01, A06, A11 (service exit), A12 (background), A16, A17, A20, B11, B17, B18, D17, D18, D19, E11, E17, E18, H15 |
| ledger-alcove | A04 | ledgerRoom | A02, A03, A04, A05 |
| transit-archive | A08 (reader) | none (wafer for the prop) | A06 (door), A07, A08, A09, A10, A11; H15 is the later approach on the old route (a separate sealed thermal door) |
| heater-passage | A12 | none | A12, A13, A14, A15, A16 |
| western-counter | A18 | none | A18, A19, A20 (distant green lamp) |
| coolant-exchange | B01 | coolantRoom | B01–B11 |
| west-freight-passage | B12/B15 | none | B12, B13, B14, B15, B16 |
| pressure-station + west-access-vestibule (merges hoth-1 pressure-station, hoth-2 west-access-vestibule) | B19 (inner door), C03 (outer seal) | corridor | B19, B20, C01, C02, C03, C04 (seal frame seen from outside); H14 shows the separate external service hatch |
| west-survey-cut (merges hoth-3 survey-cut, hoth-4 west-survey-cut) | C05 | surveyMast | C04, C05, C06, C07, C08, F09, H17 (mast in background) |
| low-receiving-door (merges hoth-2 cradle-low-door, H17's door, F10's door) | C09 (outside), C10 (socket) | cradle (partial) | C09, C10, C11, F10, H17 |
| freight-tunnel + receiving | C12 | corridor | C12, C13, C14, C15, C16, C17 |
| cradle-hangar (merges hoth-2 wayfarer-cradle, hoth-3 cradle-hangar; G19 pane view) | C18 | cradle, wayfarer | C18, C19, C20, D01, D02, D03, D04, D05, D10, D11, D12, D13, D14, D15, D16, F10 (view through door), G19 (pane view) |
| cradle-inspection-window | D09 | cradle (main view, latched/parked insets) | D06, D07, D08, D09, D11 (distant) |
| relay-room | D20 (entry), E05 (wide) | relayRoom | D20, E01–E10; side-stair door to E11 |
| medical-landing | E12 / E14 | drav | E12, E13, E14, E15, E16 (E17 sees the tied-back screen) |
| lower-stair + landing | F01 | corridor | E19, E20, F01, F04 |
| refuge-exterior | F02 | refuge, couplers | F02, F03, F05 |
| refuge-interior | F06 | refuge | F06, F07, F08 |
| scheduled-lift-station | F12 | corridor | F12, F13, F14, F15; F16 (base service stair) |
| wayfarer-interior connectors (merges wayfarer-vestibule, wayfarer-service-vestibule, wayfarer-connector, wayfarer-service-connector, wayfarer-forward-junction) | F18 | none (bridge/couplingDeck finish) | F11, F17, F18, F19, G17, G18, G19 |
| coupling-deck | G01 | couplingDeck | F20, G01–G16, H16 |
| bridge (incl. crew side console) | G20 | bridge | G20, H01–H12 |
| space-exterior / cabin | H13 | wayfarer | H13, H18, H20; H19 cabin |

#### Cross-chunk comparisons performed (one line each, with result)

1. B19 ↔ B20, inner pressure door: the hinge is on the right in both, and B20's leaf has swung toward the camera, so it shows the same face. B19 has a small 8-spoke wheel on a radially segmented face; B20 has a 4-spoke wheel on rectangular panels. **B20-1 confirmed.**
2. B20 far end ↔ C03, outer seal: both round, with a cross wheel and a blue daylight seam. **Consistent.**
3. B20/C03 ↔ C01: the door the gloves turn in C01 is rectangular, with a slit window and a 5-spoke wheel, in the side wall of a long marker corridor. **C01-1 confirmed.**
4. C02 ↔ C01: C02 puts the observation slit in the ice wall, not in a door. This supports C01-1.
5. C03 ↔ C04: C04 is framed by the arched or round seal opening. **Consistent.**
6. Corridor anchor A17 ↔ C12, C15, D17, D18, E11, E17, E18, E20, F01, F04, F12, H15: twin conduits with louvred boxes, caged rectangular ceiling lamps, dark tread plates and yellow triangles throughout. **Consistent.**
7. C12 ↔ C13/C14 ↔ C15, one continuous freight-tunnel walk. C13 and C14 have a glossy pale floor, wall lanterns, wall pipes and crates, with no conduit rail. C13's own prose names "one dark floor plate". **C13-1 confirmed.**
8. D20 ↔ E01, E05, E10, relay room: 6×3 jack panel on the left, three amber windows, grille on the right, crescent desk, printer at the right end. D20 shows the board's left entrance and E05 the right side-stair door, which D20's frame edge hides. **Consistent.** The lead count before E06 drifts (D20 and E01 differ from E04/E06); kept as a note.
9. Survey mast C04/C05 (mast above-left of the hatch, pennant line into the hatch's left conduit, rail leaving its right) ↔ C06 ↔ F09 ↔ H17. C06 lacks the upper cable and its pennant line ends in blank ice. F09's mast and line are correct, but it shows the hatch ahead (new F09-N2). H17's mast and pennant are correct. **C06-1 confirmed; F09 new UNCERTAIN.**
10. C09 ↔ C10 ↔ H17, low door from outside: yellow frame and slit window. The socket and diagonal stripes are on the outer face (C10 and H17 match). C09 shows the leaf swung fully open, so its inner face is visible. **Consistent.**
11. C09 ↔ C11 ↔ F10, the low door's threshold. C09 and F10 open straight onto the grated bridge with the yellow-black stripe and a pedestal. C11, inside, shows a long marker corridor with a tread-plate threshold. **New C11-N1 UNCERTAIN.**
12. C18 ↔ D06/D08/D09/D11 ↔ cradle board main view: the inspection window is in the boarding-platform tower, with the ladder immediately to its right and the bridge and hull to the right. D06 has no ladder, and its bridge, bins and bow sit to the left. **D06-1 resolved to FIX.**
13. C18 ↔ D01/D03 ↔ F10 ↔ cradle board, hull and hangar: bow stripe at the left, red blister, three nacelles at the right, three pedestals, the aft hangar mouth visible beyond the engines in F10 and on the board. **Consistent.** The aft position of the mouth is in tension with the bridge prose; see reference issues.
14. G19 ↔ cradle: the pane shows the loading chamber's ice wall and the closing gate, per G19 [0]. This confirms the ship is berthed inside the chamber.
15. G20 ↔ H01–H12 ↔ bridge board ↔ story state (berthed until H12 [3]): all thirteen views show an open, snow-swept field with mountains and no ice edge. **BRIDGE-1 confirmed for all thirteen.**
16. F18 (looking aft) ↔ G17/G18 (looking forward), connector: the burgundy ceiling rail, vertical amber panel and louvred vent are on the left in F18 and on the right in G17/G18, mirroring correctly. The octagonal hatch frame matches F20. **Consistent.**
17. F20 ↔ G01 ↔ G16 ↔ H16, coupling deck: three louvred housings on the left, the triangular window with bar and white mark, the panel to its left, the diagonal ochre stripe and the round floor hatch. **Consistent.**
18. Yoke across A04, A19, D19, F19, G04, G14, H02: orange triangle, three 3-pin sockets, black handle, braided lead from the bottom vertex. **Consistent.**
19. Kesh, A03 ↔ D01 ↔ board: mustard helmet with raised visor, cobalt scarf, copper badge on his right collar in both (crop `A03-collar.png`). **Consistent.**
20. Sella, A02/A05 ↔ H01/H05/H07/H10 ↔ board: the badge is on her right collar everywhere except A05, where she faces left and it is on the near, left collar. **A05-1 confirmed.**
21. R4 across B02–B10, D02/D06/D08, G01/G05 and H16: burgundy cone head, square optic, amber vent on the right, checker band, three legs. **Consistent.**
22. Repeater, E03 ↔ E10 ↔ F07: two aerials, ivory button, square lamp. The lamp is dark in E03 and lit green while pressed in E10 and F07. **Consistent.**
23. Drav, E14/E16 ↔ F01/F04: patch on his left upper sleeve, olive bag, scarf and moustache. **Consistent.**
24. Refuge door, F02 (outside) ↔ F06/F08 (inside): the port sits left of centre outside and right of centre inside, and the hinges are on the right outside and the left inside, both mirroring correctly. F06 puts the door face-on in the back wall right of the duct; F08 puts it on the receding right side wall. **F08-1 confirmed;** the board conflicts with itself (see reference issues).
25. F03/F05 ↔ F02: the yellow frame at F03's right edge is immediately beside the panel, with a chamfered top and a level plate floor, so "beside the refuge door" (F03 [0]) holds. **No finding.**
26. E19 ↔ E20, stair head: E19's steps are ice and rise away to the upper left; E20 descends a metal grated stair from the same stair head. **New E19-N3 UNCERTAIN.**
27. E20 ↔ F01 ↔ F04 ↔ F12: the X-braced yellow door at the landing is the scheduled-lift branch door (F01 [1], F04 prompt), and F12's double lift doors lie beyond it (F12 [0] "turn through the other branch door"). **Consistent.**
28. A06/A07/A11 ↔ H15: H15's sealed thermal door with a 4-spoke wheel is a separate door "farther on" along the old route (H15 [1]), not the archive door, and the corridor hardware matches. **Consistent.**
29. C03 ↔ H14: H14's low ground hatch is the separate "external service hatch" of C03 [2], not the round seal. **No conflict.**
30. Second-reviewer rechecks within chunks: A08 ↔ A09 ↔ A10 (reader), A18 ↔ A19 (counter), B04 ↔ B05/B08/B10 (hatch), B12 ↔ B13 (bins), D06/D07/D09 ↔ D08 (player position and work light). Results are in the verification table.

#### Verification of chunk findings

| ID | Original verdict | My verdict | Reason |
|---|---|---|---|
| A01-1 (A01) | FIX | CONFIRMED | Crop `A01-left.png`: the left arm enters from the lower left, and its glove's fingers hook over the pipe away from the camera, so we see the back of the hand. Its thumb lies on the outer, left side. The right glove is correct (thumb on its left, quilted back), so the frame shows two right hands. |
| A02-1 (A02) | FIX | CONFIRMED | The tag rod runs from the bracket at about x=700 across the grated lift gate (x≈960–1105) at chest height, with tags hanging over it. A03 and A05 show the rods ending left of the lift, and A02 [3] has the lift doors opening. |
| A05-1 (A05) | FIX | CONFIRMED | Crop `A05-collar.png`: Sella faces left with her hood behind her, so the near collar flap holding the badge is her left. The board and art.ts specify the right collar, and the board's close-up shows the right-facing case with the badge on the near flap. |
| A09A10-1 (A09, A10) | FIX | CONFIRMED | A08 is an upright slate reader with the wafer standing in a top slot. A09 is a low flat-bed unit with the wafer lying in a tray, prongs exposed at the near edge. A10 is a third, boxy design with a lit front slot, although A10 [0] has the lamp already dark. |
| A10-2 (A10) | UNCERTAIN (folded into the A10 FIX) | CONFIRMED (stays within the A10 FIX) | Crop `A10-wafer.png`: with the copper face toward the camera, the upper-left corner is clearly chamfered (the upper-right is under the thumb). The wafer board puts the clip at the upper right on the copper face. |
| A12-1 (A12) | FIX | CONFIRMED | The right glove's fingers and palm lie on the lit orange grille, against A12 [2] "keeping your hands away from its glowing grille". |
| A19-1 (A19) | UNCERTAIN | **CONFIRMED → FIX** | Evidence resolves it. A18's counter front is riveted steel panels with bolts and a lower frame; A19's counter front is packed blue-white ice with the socket plate set into it. A19 also adds an amber caged lamp sitting on the counter top (absent from A18's counter) and a vaulted crate store at the left instead of A18's rail tunnel with conduits. Viewpoint cannot change materials. Smallest fix in "Final per-scene verdict changes". |
| B04-1 (B04) | FIX | CONFIRMED | Round, raised cover ringed with about ten bolts, in the same spot in front of the drain where B05, B08 and B10 show an elongated hexagonal cover and well. |
| B13-1 (B13) | UNCERTAIN | **CONFIRMED → FIX** | Evidence resolves it. B12 shows all three fallen bins (foreground and both tipped ones) as quilted gray padded boxes with webbing straps and edge frames. B13 [0] has the attendant open "the lowest bin" of that stack, but B13 paints a bare rigid metal chest with toggle latches and a ribbed metal lid, with no quilting or straps on its near wall. |
| B20-1 (B20) | FIX | CONFIRMED | Crops `B19-wheel.png` and `B20-leaf.png`: 8 spokes on radial segments in B19, 4 spokes on rectangular panels in B20, on the same face (the leaf swings toward the camera on the shared right-hand hinge). |
| C01-1 (C01) | FIX | CONFIRMED | Rectangular door with a slit window and 5-spoke wheel, in the side wall of a long marker corridor. B20 and C03 make both vestibule doors round, C03 puts the freight tunnel to the right of the seal (C01 has a corridor to its left), and C02 puts the slit in the wall. |
| C06-1 (C06) | FIX | CONFIRMED | The top crossbar ends in a bare clamp with no cable, and the pennant line ends partway down the far trench wall without reaching the hatch conduit. The mast stands on the far rim to the right instead of above-left of the hatch as in C04, C05 and the board. |
| C13-1 (C13, C14) | FIX | CONFIRMED | Different tunnel from C12 and C15 (see comparison 7). C13's pale glossy floor also contradicts its own prose, "one dark floor plate stands slightly above the next". |
| D06-1 (D06) | UNCERTAIN | **CONFIRMED → FIX** | Evidence resolves it. D06 [0] "You descend the service ladder while R4 remains at the isolated control above" needs the ladder at the window. D06 shows a conduit column with diagonal bracing right of the window, and puts the loading bridge, gray bins, hazard stripe and the ochre bow to the left. D09, D08, D11, C18 and the cradle board's main view put the ladder immediately right of the window and the bridge and hull to the right. |
| D08-1 (D08) | FIX | CONFIRMED | The player stands on a raised walkway several metres from the tower and points at a distant window, with no work light in either hand, against D08 [0] "You shift the work light so it illuminates the whole slot". D06, D07 and D09 put the player at the window holding the caged light. |
| F08-1 (F08) | FIX | CONFIRMED | The door frame recedes on the right side wall, perpendicular to the duct wall, while F06, taken from almost the same viewpoint, has the door face-on in the back wall right of the duct. F07 is compatible with F06. Root cause is the board's own conflict (see reference issues). |
| G16-1 (G16) | FIX | CONFIRMED | The lower-left glove is a looped, rope-like coil with a see-through gap and lumps beneath it. No thumb or fingers can be read, and nothing grips the card. |
| BRIDGE-1: H05, H09, H11 | FIX | CONFIRMED | All three windows show an open snowfield with snow crossing the panes. H05 [3] "daylight brightens against the ice opening" and H11 [3] "the ice opening becomes a brighter rectangle" require the ice opening, and H09's prompt asks for a "blue ice mouth". H09 instead paints an exterior ice cliff with a cave, as if the ship were outside. |
| BRIDGE-1: G20, H01, H02, H03, H04, H06, H07, H08, H10, H12 | UNCERTAIN | **CONFIRMED → FIX** | Opened all ten: the same unbounded snowfield, mountains and snow streaks. (1) Wayfarer is berthed in the loading chamber from G19 (pane onto the chamber's ice wall and gate) until H12 [3] "The floor tilts gently as the transport rises". (2) Nothing moves between G20 and H12, and H05/H11 establish that these windows show an ice-framed opening, so all thirteen views must match. (3) The prompts for H05, H11 and H12 ask for "pale blue" or "blue daylight" windows. (4) Driven snow crossing the panes cannot occur inside the chamber. G20 [3] ("cold daylight and the last part of the departure lane") is satisfied by daylight seen through the opening. |

#### New findings

##### C11-N1 — UNCERTAIN — images/C11.webp (sha256 72bbe5c8627a94497dacdae27d9a0c490b87f2bc4703fde019e1edae0e1e10ee)
- Region: everything beyond the foreground rail: the yellow-framed low door on the left wall, the tread-plate floor in front of it and the long corridor receding to the right (WebP x 0–1200, y 0–560).
- Observation: just inside the low door, C11 shows a long corridor-board passage: twin conduits with louvred boxes, a row of ceiling lamps, yellow route triangles and dark tread plates running up to the door. There is no grated floor, hazard stripe or docking lamp. From outside, C09 shows the same door opening straight onto the cradle's grated bridge, with a yellow-black stripe at the inner threshold, an amber pedestal lamp and a bridge railing. F10, the same door on the refuge route, also opens directly onto the grated bridge and stripe with Wayfarer beyond.
- Expected: C09 [0] "Through its narrow window you can see the edge of a grated bridge and one amber docking lamp"; C11 [0] "stamp loose snow from your boots in the small threshold space"; C11 [3] "You climb the short interior steps toward the common connector". The inside should be a small threshold at the bridge edge, matching C09's view.
- Why uncertain: the C11 camera could stand on a walkway across from the door with the bridge behind it, and the prose itself puts steps between the threshold and the cradle connector. The threshold floor still disagrees: tread plates with no stripe in C11, against grated floor with a hazard stripe in C09. A related ambiguity: F10's camera stands in a dry interior space (conduits, ceiling lamp, grated floor, no snow) looking through the yellow door into the hangar, which only works if F10's door is an inner door. The art owner should fix one model: trench → low door → small threshold at the bridge edge.
- Smallest correction (if confirmed): repaint C11 beyond the rail as a short threshold alcove: grated floor with the yellow-black stripe at the door, a few interior steps rising at one side and a glimpse of an amber docking lamp. Remove the long route-marker corridor; keep the door, gloves and rail.
- Confidence: medium-low.

##### F09-N2 — UNCERTAIN — images/F09.webp (sha256 835031a3448057179b85cb3986acca8160c58f45686f7e28271107bc28be057b)
- Region: centre-right distance: the closed, lamp-lit ribbed service hatch at the far end of the railed walkway (WebP ≈ x 870–960, y 320–420; crop `F09-far.png`).
- Observation: the leader's view runs along the rail toward the closed ribbed hatch, with the escorted group behind the camera, per the prompt. On this page the group has just come out of that hatch: F09 [0] "You open the low hatch and lead the workers into the sheltered survey cut", and F08 [3] ends at the hatch from inside. In C04, C05 and C06 and on the surveyMast board, the handrail leaves the hatch's right side toward the bend, drift and low door (C07–C09), so a group walking from the hatch toward the low door has the hatch behind or beside it. As painted, the group appears to be walking toward the hatch it has just left.
- Expected: the hatch behind the camera (or open beside the leader), with the rail leading away along the trench toward the bend and low door.
- Why uncertain: F09 [2] places the drift "in the lee of the mast", which loosens the prose geography, and the far object is small.
- Smallest correction: repaint the distant hatch as the continuing trench bend with the rail (no hatch), or show the hatch open at the near left as the group's starting point. Keep the mast, pennant line, rail and gloves.
- Confidence: medium-low.

##### E19-N3 — UNCERTAIN — images/E19.webp (sha256 a211ec441b26e31e6801a81e97ceedb152c6e6c7b9486767cd1efceeabf616c0)
- Region: left third, the steps behind the left glove (WebP x 0–390, y 100–800).
- Observation: the steps beside the fan are ice blocks with their risers facing the camera, stacked upward toward the upper left: a flight rising away from the player. E19 [0] places the fan "at the stair head", and E19 [3] has the player then "going down to him". E20, the next page at the same stair head, looks down a metal grated stair with gray handrails to the X-braced door.
- Expected: at the stair head, the top of E20's descending metal grated stair (treads seen from above, gray handrail), or plain ice wall.
- Why uncertain: a second, rising flight at the junction is not excluded by the prose, although E17 [3] describes the route as sloping down and no upward stair is mentioned. hoth-3 noted this as a weak cue.
- Smallest correction: replace the left-hand ice steps with the top of E20's metal stair descending (treads and rail), or with ice wall.
- Confidence: medium-low.

#### Final per-scene verdict changes (old → new)

| Scene | Old → new | Basis | Smallest correction |
|---|---|---|---|
| A19 (sha256 1e5ca281cad56020fc703f8f4723d1c5f9602c9e1660453e19bd949cf6f06e83) | UNCERTAIN → FIX | A19-1 confirmed | Repaint the counter body as A18's riveted steel front with the socket plate mounted in the steel. Remove the amber lamp from the top, or replace it with green glow from A18's post lamp. Replace the left crate vault with A18's rail corridor, or crop it to wall. Keep the yoke, lead and gloves. Confidence medium. |
| B13 (sha256 3a149b17e9a616eb4bfd3895f36fa2edef430ea141bac1085eca49a1a4867a20) | UNCERTAIN → FIX | B13-1 confirmed | Give the opened bin B12's quilted gray side panels and edge frame, with the webbing straps unbuckled and hanging. Keep the open lid, filter and hands. Confidence medium. |
| D06 (sha256 bae19197f4d7a04d00169f96b87044f9edc85ffd90801cfb207810a0cbc9c67f) | UNCERTAIN → FIX | D06-1 confirmed | Replace the conduit column right of the window with the service ladder's rails and rungs as in D09. Repaint the left background (bridge, bins, stripe, bow) as tower plating and ice, or move it to the right. Keep R4, the deck above, the lantern, gloves and window. Confidence medium. |
| G20, H01, H02, H03, H04, H06, H07, H08, H10, H12 (hashes listed below) | UNCERTAIN → FIX | BRIDGE-1 confirmed | Repaint only the window contents, identically in all thirteen bridge scenes including H05, H09 and H11: blue hangar ice framing a bright rectangular opening, with daylight beyond and no snow crossing the panes. Brightness may rise in H05 and H11 per the prose. Leave the consoles, seat, Sella, gloves and props. Confidence medium; high for H05, H09 and H11. |
| C11 | PASS → UNCERTAIN | C11-N1 | See finding. |
| E19 | PASS → UNCERTAIN | E19-N3 | See finding. |
| F09 | PASS → UNCERTAIN | F09-N2 | See finding. |

Bridge hashes: G20 `8ecc74a355ef8c2cf2b5dd501764952617b5c1843efc2c07ce8663d4ae36a93f`, H01 `d946748a59fb1e17ed6dd10cceb8f45b54748db7e7069048aeb7ee2b8d7acfc1`, H02 `6ddcaef70a19a9e5d82f708d424e2a6e24912313134e5fe7ca01c0139d646c93`, H03 `d94406ccd0d75b45e0f2d08733bffba09d2b3c0f09dd6eb050624c230e6b6fab`, H04 `ee9f377411473ea132a0ab902845126547558eb21892c7a9a9c0648e4ca4c910`, H05 `4a284034122a113ae4ef138b62d81e1a73969b2fed606d404da9ab2f1f352929`, H06 `0b6cf4281d7793a170d01fe0aceffa07715ead6d9fd0eaf5791b7abdf9425d32`, H07 `f778772163b44e4a92bae8388915fdde407feaaec134f213ea4dd40dea81df69`, H08 `b51edc76cb0a55a6b7662f8555351fc735c2ac79a4907c166f75f8bfb1e8eac7`, H09 `3b4d20e7de19b03c4abc785ecace920f23694d52a194144e9daf2512abc94bad`, H10 `126cefe008cee43699ac1bae267b6fcefaee7651828b5b4f27080a64fc87dc41`, H11 `8fdadc802e6371eec307af0b04d0653a99ed7cad45df94f8aebef31786cac86c`, H12 `04bca6ed69421ba9946bf868625fcf32983f5eca3ffcb6311df55e4aea693700`.

All other chunk verdicts stand unchanged, including every FIX confirmed above.

#### Reference-sheet issues

1. **`references/refuge.webp` contradicts itself** (sha256 `0c915cacfdb3ab9d305b7d99315e581fea306bea26d0da3e630e74237b7dab1a`, matches the manifest). The large establishing view puts the yellow-framed door face-on in the back wall, to the right of the duct guard, with a bench along the receding right wall (crop `refuge-board-right.png`). The plan inset puts the duct on the top wall and the yellow door on the right side wall. The board brief in the manifest and `art.ts` says "low east door". With north up in the plan, that is the side wall, so the inset agrees with the brief and the main view does not. F06 and F07 follow the main view; F08 follows the inset (F08-1). The prose never fixes the wall. The art owner should choose one. Keeping the back-wall door is the smallest scene change (repaint F08 only), but then the inset and the "east door" wording should be corrected and the board re-reviewed, so that later generations don't reintroduce the side-wall door. Choosing the side wall instead means repainting F06, F07 and the main view.
2. **`references/bridge.webp` paints an exterior view** (sha256 `c4a7beda0cd9f9fa2df8e4549025939e6bb87a883f143b8ade5f4fd095c22bd4`, matches the manifest). The main view, window strip and plan inset all show an open snowfield and mountain range with snow streaking across the panes. The bridge is only ever shown while Wayfarer is berthed in the loading chamber (G20–H12; lift-off in H12 [3]). Every bridge scene copied this view, causing BRIDGE-1. The board's window content should become the hangar's ice framing a bright opening, or neutral pale glass, before the scenes are repainted against it, followed by a fresh review and hash.
3. **`references/cradle.webp` hangar orientation versus the bridge prose** (sha256 `17fcdb7dc84235ea420363992705d409746a93e2ef2162943ba37302f17ffbea`, matches the manifest). The board, C18 and F10 put the hangar's only daylight mouth behind Wayfarer's aft engines (frame right), with the bow (ochre stripe) toward the inner ice wall. G20 [3] ("Outside the forward windows lies cold daylight and the last part of the departure lane"), H05 [3] and H11 [3] instead put the ice opening ahead of the forward windows. No scene shows the bow-end wall clearly, so a forward departure opening can be added without contradicting the existing hangar scenes. The art owner should confirm this before the bridge windows are repainted.
4. **`references/cradle.webp` tower ladder side.** The main view puts the service ladder right of the tower's square inspection window; the tower inset at bottom centre puts it left (crops `cradle-main-tower.png`, `cradle-inset.png`). C18, D08, D09 and D11 follow the main view, while D06 has no ladder. Mirror the inset, or label it as the opposite face.

#### Notes (no verdict change)

- Relay-room lead count before E06 drifts: D20 and E01 show leads in row-2 jacks 1–3 plus one lower jack, with nothing in row-2 jack 5, which E06 then unplugs. E04 sets up jack 5. This is low salience and should be fixed only if the relay set is regenerated (as hoth-3 noted).
- Glove texture: across the game, quilting appears on some palms and seams on some backs. Handedness was judged by thumb side and forearm entry; only A01 and G16 are anatomical errors.
- G10's yellow wood pencil (hoth-4 note) and C17's illegible transport underside (hoth-2 note) remain non-findings.
- Crops used are in `SCRATCH/crops/hoth-pass2/`.

#### Totals (Echoes of Hoth, 160 scenes, after Pass 2)
PASS 126 · FIX 31 · UNCERTAIN 3 · UNREVIEWED 0

FIX: A01, A02, A05, A09, A10, A12, A19, B04, B13, B20, C01, C06, C13, C14, D06, D08, F08, G16, G20, H01, H02, H03, H04, H05, H06, H07, H08, H09, H10, H11, H12.
UNCERTAIN: C11, E19, F09. No IDs outstanding.

### Per-scene results

| Scene | Final | Pass 1 | Current WebP SHA-256 | Location | Pass-1 evidence |
|---|---|---|---|---|---|
| A01 | **FIX** | FIX | `936b634094e60980a941055b64709817ae15b1c8d3c9d3c4219d6bfbb0f0323e` | echo-corridor | See finding A01-1 (left glove mirrored). |
| A02 | **FIX** | FIX | `4fef3da85abbd7b86ccf5fb141ffcc2b45e00f20ea18dc826c118d3184d4d1b8` | ledger-alcove | See finding A02-1 (tag rod crosses freight-lift gate). |
| A03 | PASS | PASS | `048b5652f03d2bfbfac90935c837a554b362d2767b619dd8a346182582ae8878` | ledger-alcove | Kesh: mustard helmet with clear raised visor and ear cups, cobalt scarf, copper badge on his right collar as on board; lift gate shut and frosted, clear of tag rods. |
| A04 | PASS | PASS | `3c4af68a46085febb0bff26fe83d1a3fa548dc864d3f9295dd3cb00485092c6e` | ledger-alcove | Yoke has exactly 3 sockets, black rotary handle, braided lead off the bottom vertex; comlink matches board; no wafer. Both thumbs on the correct side. |
| A05 | **FIX** | FIX | `b4a8cbb879ee0277bdfb635a39226ac201f5c4488b4c3d5a487d3d759ef0bdb9` | ledger-alcove | See finding A05-1 (badge on near/left collar). |
| A06 | PASS | PASS | `548fb5c7344466dc04c6a553907595a6d6f119dc3d1872b4715af343a07b7ae9` | echo-corridor | Archive door on the left (dark drawers, white frosted threshold) and orange-lit heater passage on the right, matching prose; transparent sleeve with gray tags in hand. |
| A07 | PASS | PASS | `55bd024d7ffe7f5ed9fab1a0a12bca7f3d40b395b83042e4d61ad7472f53653f` | transit-archive | Wafer: copper inset, two prongs on the lower narrow edge, clipped upper-right corner; left thumb on the right, right thumb on the left; open shallow drawer. |
| A08 | PASS | PASS | `48b099c2a5913e0e0dfb1478064cc69734cba04446d8bf6530ca9c88b777ca6f` | transit-archive | Wafer stands upright in reader's top slot, prongs down, clipped upper-right corner; two rows of unlettered amber lights; finger traces upper row. Anchor for the reader design. |
| A09 | **FIX** | FIX | `5a743f2fa5a06c8136347e89403d582c3e9e0ce1b19f0df9df27591130a885b7` | transit-archive | See finding A09A10-1 (reader redesigned; wafer prongs exposed). |
| A10 | **FIX** | FIX | `d3db8078b794f355c8c9ea91d218869df850b97847a6ca266c1229c48b8f01ad` | transit-archive | See finding A09A10-1 (reader redesigned and lit) and note A10-2. |
| A11 | PASS | PASS | `bb9a5df77d266fc2df5fad24d8d93da9db86f4093845a2ba4b84d2a74d51bd3d` | transit-archive | Gloves draw gray thermal curtain across a dark doorway; service door opens to support corridor with forward-pointing route triangles. |
| A12 | **FIX** | FIX | `9bc8780c9bd8e2becc202ebd52d5cac1c1676b4dcf63ff7aa74dac5e52a7560c` | heater-passage | See finding A12-1 (right glove on glowing grille). |
| A13 | PASS | PASS | `2800003b01a541f20c4ff5ae03da688abcc290665eb41adfa6d6dbe0b5d205aa` | heater-passage | Blank gray departure tags spread on a warm shelf; no faces; heater glow upper left. Thumbs correct (left on right, right on left). |
| A14 | PASS | PASS | `77a24904dbd39c45f40e1b9616157b0b063e4df95ac6a55558347b0a81efc52f` | heater-passage | Tweezers draw a blue thread through an intact closed grille; fan visible behind mesh, grille unlit (cool-down setting, per prose). |
| A15 | PASS | PASS | `5a5352778cdc1e554bf952ea2da393b98cf9fec67ce91c21a89b8c22f982165b` | heater-passage | Comlink matches board (cream speaker, amber side switch, ribbed black grip), held at an empty ice recess; no paper or other props. |
| A16 | PASS | PASS | `f3ab46b15036525b92672d0ddb1a65920d25b72891e4acba8e7c135f02d025ee` | heater-passage | Plain mug lifted from a bracket shelf; vent box unlit (heater off); route lamps recede down the corridor. |
| A17 | PASS | PASS | `6c9e69f3dec221ea3e8000967dd34b4e729efc83ac0fb29be8d2af1e256e4baa` | echo-corridor | Right glove fastens left cuff in an empty corridor; all lit triangles point forward. Optional prompt detail (extinguished reverse arrows) not shown, but this causes no contradiction. |
| A18 | PASS | PASS | `19397291217312a19ff314177ba743a6c711d715e92fe88707898536a13fa907` | western-counter | Square green lamp on post above an empty freight rail; gloves on steel counter; no wafer (valid for ledger true/false). |
| A19 | **FIX** | UNCERTAIN | `1e5ca281cad56020fc703f8f4723d1c5f9602c9e1660453e19bd949cf6f06e83` | western-counter | See finding A19-1 (counter construction differs from A18). Yoke itself is correct (3 sockets, braided lead). |
| A20 | PASS | PASS | `fbaee0b3ede4555addbceb758c61db47762e032a663dfd320e90bc3f3b6dcc42` | echo-corridor | Left glove on the open pump-gallery door handle; small green square visible at the far end of the blue corridor. |
| B01 | PASS | PASS | `e26ba2a839b3a6f4379020cc792bb89538361cea110665386485042d68b3bb93` | coolant-exchange | Matches board: twin drums, copper pipe on 2 supports, 3 lit amber windows below square inspection window, octagonal drain; gloves on descending grated-stair rails. |
| B02 | PASS | PASS | `22f6860bceb9de0a2eb04e9e3b21461136b80471bd87b255665a5ca22b26f7ce` | coolant-exchange | R4: burgundy cone dome (knob left of square optic, amber vent right), double checker band, cream body, 3 legs; tool extended short of pipe; no humans. |
| B03 | PASS | PASS | `8b9a9a6af24d752346bd5ed8e03cf0abdb1fc66668173e19291981be9e13890e` | coolant-exchange | R4 between a floor inspection hatch (front left) and a closed ribbed octagonal freight door (right); machinery intact. |
| B04 | **FIX** | FIX | `f02a0553dd8b51544ba232131e5b6bed28a06da0367f2b8831114e32be000180` | coolant-exchange | See finding B04-1 (round bolted cover vs hexagonal hatch). |
| B05 | PASS | PASS | `bcbb6c4740cbb232f65a69695642647e8d14cb9afef369669e8e40aeccc438c1` | coolant-exchange | Elongated hexagonal well with 7 insulated contacts; gloves hold the raised hexagonal cover; R4 on opposite side, 3 legs; nobody in the well. |
| B06 | PASS | PASS | `bb2018e9228447a2141bad880db2a461d8e92ee28a30183615d95224ed0c4e2e` | coolant-exchange | First amber window lit, second and third dark; R4 optic below; pipe and drums intact. |
| B07 | PASS | PASS | `bb6fe7f8b2c73a435c7b3c5ad423680ee5974b0765ad2880d6ad86a786bc41c7` | coolant-exchange | Comlink held at the right-wall socket; all 3 indicator windows dark; drain and pipe behind. (Open well out of frame, acceptable.) |
| B08 | PASS | PASS | `71eb780e96620b758502c2b85bdfd122bf2f97a93e1877a5867fbe2962e7934b` | coolant-exchange | Glove hovers over the 7 contacts in the open hexagonal well (same as B05); R4 beyond the well; windows dark. |
| B09 | PASS | PASS | `4d9d67a2426d86c91d2c1bbd10c0913ca41bd1a763c1db67d1448b79d279e3ec` | coolant-exchange | R4 presses a wall switch with its tool beside a single lit green square; pump windows dark. Valid for both recovery = none/tone. |
| B10 | PASS | PASS | `4a6a863e9508b145375384c610e32be2faab2b785151a58d9ad9941721248660` | coolant-exchange | Gloves close a flush elongated-hexagon cover in front of the drain (consistent with B05/B08); drums and pipe intact; windows lit again. |
| B11 | PASS | PASS | `b466145dc1fc92af129e1b01130ce7bd638d9e072f97c4ffe6f3dab8e9627aa8` | coolant-exchange | Gloves on the door wheel; amber work lamp on the gallery side, blue corridor ahead; no R4. (Prose mentions a grated stair beyond the exit; image shows grated floor then level corridor, as the prompt asked.) |
| B12 | PASS | PASS | `32e83be704b56a90264d9e2b0921810949100faeedff7e95904ed5ff2129f659` | freight-passage | Gloves brace a strapped gray bin against a fixed floor stop (lower right); two bins lie tilted by an open thermal curtain; attendant is out of frame, as the prompt specifies. |
| B13 | **FIX** | UNCERTAIN | `3a149b17e9a616eb4bfd3895f36fa2edef430ea141bac1085eca49a1a4867a20` | freight-passage | See finding B13-1 (bin redesigned from B12). Filter is pale fabric-wrapped; no people or story props. |
| B14 | PASS | PASS | `c13460d624e99bb80cf0670794c0c8f7d66f773d0c53de5d5ba9e59d45b55507` | freight-passage | Two blank gray tags held apart over a branching rail; left branch lit amber, right dark; no legible text; thumbs correct. |
| B15 | PASS | PASS | `68f513f75e8dce9e5aa313c3a1bb62c1bf124e99fe6c6377e1d81bcb84be605d` | freight-passage | Comlink matches board, held beside an empty rail; large thermal curtain closed behind. |
| B16 | PASS | PASS | `99b0dddd61ad01bfb02d0cfd685b51a873832bb04d36b273dde915e5fcd033ae` | freight-passage | Gloves lift a wedge chock beside the empty rail; curtain closed; amber lamps on diamond-plate floor. |
| B17 | PASS | PASS | `09a5a49c3c199f106772c7bd1e7e5fdf71846c1257859019b0e9f55569cf6e91` | western-stair | Empty grated stair (about 12 treads) rises to an amber lamp; glove on gray rail; no droid. |
| B18 | PASS | PASS | `802ade04488cf2c402614f12d2455ed1f7539eefa605a469e6587c6597729a2c` | upper-connector | Ice crystals fall through amber light; gloves brace on a gray conduit; lamps lit; corridor empty. |
| B19 | PASS | PASS | `a166f792096625f9dea36b51ee3678693d9f084bf2c7e0764bfe07f9bf6cef28` | pressure-station | Plain folded route card, no writing; round pressure door shut, small 8-spoke wheel, hinges on the right; conduit box with lamp. Anchor for the door. |
| B20 | **FIX** | FIX | `47d665f05f7cd55aae9a35a966659f74a00f720c07505f843d34a249762dda25` | pressure-station | See finding B20-1 (wheel spoke count/face differs from B19). |
| C01 | **FIX** | FIX | `95382dde085ca4689d0c66bf03c9c5bfddf2fce2646b51ababf3fd84b8ea9558` | west-access-vestibule | See finding C01-1. |
| C02 | PASS | PASS | `765dc3a696f1ceb367cbfce2d2ce30fa92224b0d7aa17a2d51f48238e0e21a94` | west-access-vestibule | Comlink matches board: cream perforated speaker face, single amber side switch, black ribbed grip. Frost-rimmed slit and blank board cover, with no lettering. |
| C03 | PASS | PASS | `fe577d81950ff4c4221cf0bbbaf992061abdbda7f36efd1c79751304bdaf5025` | west-access-vestibule | Round outer seal with cross-spoke wheel and blue daylight seam on the left, amber freight tunnel on the right. Matches the prose sides and B20's far door. |
| C04 | PASS | PASS | `53314fd3d10514267345290c20d06c51618959bd50b8a8db953f626f0608076f` | west-survey-cut | Mast has three crossbars (cable on top, pennant in the middle, capped measuring head at the bottom). The middle line drops into a conduit at the hatch's left and the rail leaves the hatch's right, as on the surveyMast board. |
| C05 | PASS | PASS | `9888ef9a25e36c5df00ec2cdb89dad3cc3acbdc6b942666868dd60da2d6bd14d` | west-survey-cut | Same mast, hatch and rail arrangement as C04, closer. Two gloves on the lower rail with thumbs on the correct sides. |
| C06 | **FIX** | FIX | `7310af067693667fc4a6ec0b6b873598ea8ec58dafc2370ffa88f3f6b2fdb332` | west-survey-cut | See finding C06-1. |
| C07 | PASS | PASS | `3935d720216fcb432fc0dea9a113450dea0234d7cc5741ac2a0272934356ba57` | west-survey-cut | Upper cable runs to the serrated ridge. The left glove (back view, thumb right) points up. Hatch, lamp and rail are at the right, as in C04/C05. |
| C08 | PASS | PASS | `0bcefd3100062ef0fa622f0d76559856464c9d9bacfef2670f7e1e19fb1075ca` | west-survey-cut | A short plain scraper clears knee-high powder from a continuous gray rail, exposing the dark slatted floor. |
| C09 | PASS | PASS | `13f40f6f268be2e9b3854754395384a80585d35975c985b04a8967e188abba9e` | cradle-low-door | Yellow-framed low door opens onto the grated bridge edge, one amber pedestal and the yellow-black stripe. No attendant shown. |
| C10 | PASS | PASS | `2a9014a97923b5f5e5f055b4fa40592bf916280ff4fd22b609b8fe89b4976b2d` | cradle-low-door | Comlink held beside a hinged-cap beacon socket on the yellow-framed entrance. No beam or aircraft. (Door-face note under Pass 2.) |
| C11 | **UNCERTAIN** | PASS | `72bbe5c8627a94497dacdae27d9a0c490b87f2bc4703fde019e1edae0e1e10ee` | cradle-low-door (interior) | Inside face of the yellow-framed door with frosted slit. Gloves brush snow off the gray conduit rail under amber ceiling lamps. |
| C12 | PASS | PASS | `38c0dc90a96bfee47bbfc9332340ef66fe57d4018e628ba6980c14fe498c7b8b` | freight-tunnel | Both gloves on the carrier guide handle. Corridor-board double conduit rail, rectangular amber ceiling lamps, dark tread plates and strapped wrapped cargo at right. |
| C13 | **FIX** | FIX | `9abac06cee72c9ed66abcc443b39225b9893ad4d40cfb7b9afe0b51e02a31f57` | freight-tunnel | See finding C13-1. |
| C14 | **FIX** | FIX | `0eb4e802d63f78425b51604613d5f4415c2d27feee9ca59c8990513c20ed78b6` | freight-tunnel | See finding C13-1 (same tunnel-hardware mismatch). Story beat itself is correct: wheel on a plain bridge shoe, left hand raised well clear. |
| C15 | PASS | PASS | `46139b26cd37b73af1d5d37f02584f86aec5eb9e501c7335b89248d9ecaa40dc` | freight-receiving | Wall plate with three yellow bars, paint flaking under the glove. No readable text. Corridor hardware matches C12. |
| C16 | PASS | PASS | `110f5396d11e0477f1cd94d88e23d2c5b3f1a8f1c61ee79b8172d55d673c24e5` | freight-receiving | Gloves unclip a blank card from the carrier's curved guide handle. Gray cargo edge and amber lamp visible. |
| C17 | PASS | PASS | `311f964acb1d5fb5519c698897f42fe0933feab55340e73b434c7f4c6e923796` | freight-receiving (stair) | Empty stair above a low gray receiving desk, glove on the handrail. The requested transport underside beyond the doorway is not legible, but nothing contradicts the prose. |
| C18 | PASS | PASS | `a9be61eef970b709c43ff8a989f805539ad7071a0f5e9ff106a184f76c71a8b3` | wayfarer-cradle | Hull matches the wayfarer and cradle boards: single ochre forward stripe, red dorsal blister, gray cargo pods, three-engine aft cluster, three pedestals, curved bridge and yellow-black stripe. No people. |
| C19 | PASS | PASS | `44e82c5add63b27a086ab423f557922219bf098e77ecda884f79ea34f6ff6ded` | wayfarer-cradle | Gloves on the grated bridge rail. One square pedestal with two amber windows and gray bins. No Kesh and no props. |
| C20 | PASS | PASS | `cec0a04d55a6e8a1e1cb312f2872557dd60ca16830a217e5f1e37bb4443cdf02` | wayfarer-cradle | Gloves close a latched gray support-panel cover. Hull, boarding platform with ladder, and stripe match C18. |
| D01 | PASS | PASS | `2d8685bff3f4c80f0761cced400378a81d0141853c33eac16d482a6412f4a99d` | wayfarer-cradle | Kesh matches his board: mustard helmet with clear raised visor and ear cups, cobalt scarf, ivory quilted parka, copper collar square. Bare hands holding a card show correct finger counts. Three pedestals behind; nobody else. |
| D02 | PASS | PASS | `93f5ab345c685a279dd30878f66ac91ee6ff05ae146f6410b190247fb04bb365` | wayfarer-cradle (freight lift) | R4 matches its board: burgundy truncated head, square optic, amber vent, checker band, cream body, three legs. It leaves a narrow grated lift short of the stripe. Nobody else. |
| D03 | PASS | PASS | `ba4dbd668b2177c01a45537dd7c694a7002fa421f06169094fdb58dbe202b025` | wayfarer-cradle | Gloves on the bridge rail beside gray insulated bins, three pedestals under the hull, no optional objects. |
| D04 | PASS | PASS | `bf498ff6a29e9f90ecaff6aafc308b3f2099d13ead97277ea1cf4100101dc893` | wayfarer-cradle (wall recess) | Right glove holds the board-accurate comlink in an ice recess. Hull cropped overhead, bridge at left, no Sella. |
| D05 | PASS | PASS | `bcb57dfedbb7958c84e2799eaa67832450bfb45bac44da1ceaae0cbd03fdcde5` | wayfarer-cradle (ladder gate) | Padlocked service-ladder gate with the ladder going down. Gray bins sit behind a separate yellow-black stripe. |
| D06 | **FIX** | UNCERTAIN | `bae19197f4d7a04d00169f96b87044f9edc85ffd90801cfb207810a0cbc9c67f` | cradle-inspection-window | See finding D06-1. Story content is correct: R4 above at the control, gray block in the dark square, work light outside. |
| D07 | PASS | PASS | `b9b4189e7137f91c1a39b86d7fd8e4b31123f22dddecb126613bff2bcf422b13` | cradle-inspection-window | Close view: gray parking block below an empty slot. The work light stays outside the glass. |
| D08 | **FIX** | FIX | `2ab6533657a452e9d5ddf8da4767872cb74e6197b785a6678f2fd834c1352f85` | cradle-inspection-window | See finding D08-1. |
| D09 | PASS | PASS | `ead1534a7cdc878169e8556ac5aa05018b19914dec9280f40202270ae6b13eee` | cradle-inspection-window | Exactly two silver bars cross the slot, with the ladder at the window's right and the work light outside. Matches the cradle board's latched inset. Valid for both `recovery` arrivals. |
| D10 | PASS | PASS | `cc0ff0198d5b578f4edb154a661758438dfbf8aa96622604067e6b2e72476601` | wayfarer-cradle | Left glove on the rail, right glove holding the comlink. Empty pedestals and stripe below. No wafer or repeater. |
| D11 | PASS | PASS | `b92edba65d02844d7eebe299f80eaa4a9c6653a485fbc53de743a21c5b478626` | wayfarer-cradle | Two silver bars show as a small detail in the support-tower window beside the ladder, consistent with D09. Stripe clear, glove on the rail. Only reachable through D06–D10, so the bars are always seated. |
| D12 | PASS | PASS | `d6d6258a0622e44e35f42e5a81329a15bbfa7ec209989fa7497f597ef1540bad` | wayfarer-cradle (stores lane) | Gloves arrange small gray cartons with blank label plates behind the yellow-black stripe. No passenger group. |
| D13 | PASS | PASS | `266640b2436b1bae96beeaaa9e3c398f5b8939451d626e600b8fc6fde01ca67b` | stores-shelf (close-up) | Partitioned carton of nuts and washers. Right glove shows a correct back view. The left glove's fingers are partly hidden behind the lid (index and thumb pinch); acceptable. |
| D14 | PASS | PASS | `b518f67c35455e5e9a4dbd5544ae5d0c13df54a9d72e4b9183bc6f77e68e8193` | wayfarer-cradle (stores lane) | A carton is moved to a yellow-outlined holding square; the personnel aisle is visibly empty. |
| D15 | PASS | PASS | `08af69e2d7c7f7489ddc86c7341fbecc11121a56ce03f4aee9cc9f5e86a503d6` | stores-shelf (close-up) | Glove points between a blank load card and exactly three folded thermal liners, matching the prose. No writing. |
| D16 | PASS | PASS | `932832671d68f2c5babb04c01930b29f727fa275c56384de5f365203e010b926` | wayfarer-cradle (threshold shelf) | Gloves hold one folded liner (same dark quilted design as D15) above the yellow-black shelf. The receiver is out of frame. |
| D17 | PASS | PASS | `74a15aebd17e38a4415e1a4253f1cc3ac7da2dfbe46cd28b077ae3eca4f5b3ad` | relay-connector | Glove lifts a wrapping strip off the dimpled anti-slip floor. Disposal bin beside the service door; corridor-board conduits and lamps. |
| D18 | PASS | PASS | `aad65c716251b78e8c1c9be59ea690c9526afe8098d26eb442fb665f302bfc1d` | relay-connector | A left glove (back view, thumb right, forearm reaching from lower-left) rests on gray conduits. Small square wall speaker and amber lamp above; nobody else. |
| D19 | PASS | PASS | `22780aa2a8b04babd0c13c3ab8a4a1e06de46fe5bf3f8fe56d35e6bd131828bc` | relay-connector | Yoke matches its board: orange triangle, exactly three corner sockets, central black rotary handle, one short braided lead from the bottom corner to the panel socket. No flight hardware. |
| D20 | PASS | PASS | `0f141a8ad3c5d64df58c815574c4155a5e555ae83acc46c44671825b42dad11f` | relay-room | Matches the relayRoom board: crescent desk, three amber windows, brass jack panel left, vertical grille right, printer strip. No repeater, no operator. |
| E01 | PASS | PASS | `34cf2012d489614d6c15b1c74fc7025a7c48e5d05d3b021825358619b348b218` | relay-room | Both gloves palm-down on crescent desk (5 digits each); three lit amber windows, dashed printer strip with no letters. |
| E02 | PASS | PASS | `9551c1f6f77d4d475f5d6848fff5708b2bae1d1b9f8638085297fa550fb0b372` | relay-room | Left glove holds comlink matching board (cream speaker face, amber side switch, black ribbed grip); thumb + 4 fingers. |
| E03 | PASS | PASS | `9fc91f097508fb977e4dc1fa1e041f28706d725f611723de13116ce281de2e93` | relay-room | Repeater matches board (2 black aerials, ivory button, square front lamp) and the lamp is unlit dull green, matching "front lamp is dark". |
| E04 | PASS | PASS | `b8efe35790e7a376e9319b12b001e8f22d2b3dbb7a47374337840b0981994d7c` | relay-room | Right glove hovers between desk controls and brass jack panel; no new green light. |
| E05 | PASS | PASS | `c266e53af011472da99f68e378283b8304c989287b3e942198e0f06c8a58bedc` | relay-room | Wide desk view with empty side-stair doorway and rail at right, jack panel at left, only gloves at foreground. |
| E06 | PASS | PASS | `d64a3db0d539ce39fe06ff748846620ca084e6ea73cec18874c9ae4d785556ec` | relay-room | Right glove pulls one gray lead from row-2 jack 5 while three leads stay seated in row-2 jacks 1–3. |
| E07 | PASS | PASS | `ed37819d7c2d037666cf5cee4e14564507b691adda2915f06f87b8699a8e8297` | relay-room | All three amber windows dark; left glove holds comlink, right index finger on a jack; 3 seated leads, matching post-E06 state. |
| E08 | PASS | PASS | `122eac8d8f58f447a751d7e08f73b5e79e3ede11923c4b578d32263732d36ea2` | relay-room | Windows dark, plain note card (two unreadable dashes), 3 seated leads. |
| E09 | PASS | PASS | `e5b33d13409ee2cfca6908d0846a7892655f441bd30d38fdadcbbd7f8f54901a` | relay-room | Rolled printer strip beside plain card; no wafer on desk; left glove shows thumb + 4 fingers. |
| E10 | PASS | PASS | `df9c9ee907961a0fc4eaba1dd93af47d150fd1eae2964635795d51c192011b90` | relay-room | Right index finger presses ivory button, green front lamp lit during test; 2 aerials. Minor: row-3 jack 3 painted as a faint ghost ring (see notes). |
| E11 | PASS | PASS | `b4e4cbe76ce9976ee58578c1e21439417a4e949d32d259ebad0db9c2e6082a31` | relay-side-stair / corridor | Left glove flat on gray conduit cover (thumb on right side of back of left hand, correct); right glove on stair rail; empty corridor with yellow triangle markers. |
| E12 | PASS | PASS | `bb12618546e717392ba5c00ffa9768400c5ab9a33a57723ae26d12108ecedc0c` | medical-landing | Two-button gray call box (amber + gray), short lead into round wall socket under right glove; left glove palm-up, thumb + 4 fingers; enclosed stair at left. |
| E13 | PASS | PASS | `d28aeeb3e32d14d25e8633d4b88e2f4d79845aa8f7c32aa253732417da93998c` | medical-landing | Same call box (2 buttons, lead to socket at right); card shows one plain stroke, no text; no passengers. |
| E14 | PASS | PASS | `143a9fa3a45ddf84081672caaa890c70ec54f1f7cbb041762f8f1eb320e61365` | medical-landing | Drav matches board: round face, dark moustache, curly hair, rust scarf, belt, red/white-cross patch on his left upper sleeve; gray thermal screen at left; no patients. |
| E15 | PASS | PASS | `e7f63cdd0d3266c3fe20c09fab0badf6bf9b8175be775f9768b177902e5bd11a` | medical-landing | Left index finger poised before amber button; right glove holds card with single stroke; box/lead/socket match E12–E13. |
| E16 | PASS | PASS | `498fb7039905eb7b9cc63d93a22ce44f09c5b73e00de18b1d2d31352ea9464e7` | medical-landing | Drav faces screen-left so his left side shows the patch (correct); both bare hands at the bag buckle with 5 digits; thermal screen tied back at upper left. |
| E17 | PASS | PASS | `8eb8aa5b5931c9709eb714ceae92d8e72fc445f644b0c9d3412f95babff7d61c` | lower-connector | Tied-back curtain visible in the distant doorway; gloves on closed flap pouch at the rail; empty corridor. |
| E18 | PASS | PASS | `aef73c5f1d6cc25819ad0961a74dc0da89ba6438d113778c7547f9548c5828e7` | lower-connector | Round wall speaker/vent box above an empty corridor, both gloves on conduit rail; valid on both E11 and E17 arrivals (no companion or prop). |
| E19 | **UNCERTAIN** | PASS | `a211ec441b26e31e6801a81e97ceedb152c6e6c7b9486767cd1efceeabf616c0` | lower-stair-head | Paper strip held in front of circular fan behind square bar guard; no glove inside grille. Note: stair at left reads as rising, see notes. |
| E20 | PASS | PASS | `b98997f1a26bc67e2ff9e2b59eff633297429d2a8ab71d61d5f89245065d04d2` | lower-stair | Looking down an enclosed metal stair to a closed X-braced door in a yellow frame; right glove on rail; Drav not shown. |
| F01 | PASS | PASS | `4d8d2b8a69d93aa82a84529402aa2aef64d19409ff92a6641e554658021e0411` | lower-landing | Drav alone on landing, red/white-cross patch on his left arm, closed olive bag in right hand, X-braced yellow-framed door behind (same door as E20). |
| F02 | PASS | PASS | `a7807f6031a36a55951f5919a898fa4a6fe57debbb3624577dc4fc1ae5b823d9` | refuge-door-exterior | Octagonal-top door in frosted yellow frame, louvred port flap held open by left glove (4 fingers visible, thumb behind flap); blue bench seen through port; no people. |
| F03 | PASS | PASS | `b1cd31947bede4cd5fc71e46bec5575f6885fc2989aa469679b63f04c96db134` | refuge-door-exterior | Blue (left) and red (right) square blocks, each one round silver socket and ribbed thumb latch on top, match couplers board; guarded fan at left, stair and yellow frame at right. |
| F04 | PASS | PASS | `f0fe43b5f57142fd46403c680f25ed397ec61ab71ff64ae26bec2f2c89d649e4` | lower-landing / junction | Drav alone, patch on his left arm, bag on shoulder strap; stair descends at left, X-braced yellow lift door at right. |
| F05 | PASS | PASS | `22157a59e7db90c048343d2fc831ec9fac61cd29f5f890f5417c399befa4742e` | refuge-door-exterior | Same panel as F03 from same viewpoint; left glove presses the blue latch, red block untouched; hinged cover open. |
| F06 | PASS | PASS | `fd4768a4c0eea86e6a1ac8f3a51169f18b0c4bf5d668cf7d14855fd3ad8ba014` | refuge-interior | Refuge matches board establishing view: red cross locker on left wall, two blue benches, circular duct behind square guard, yellow-framed door on back wall right of duct; plain count card. |
| F07 | PASS | PASS | `913ce29bbb554bb825d56d660dae0383a2879efe4125fec72aa603c2310017c6` | refuge-interior | Right index finger on ivory button, lamp lit green, two aerials; red locker and empty bench behind, yellow door frame at right (perpendicular to locker wall, agreeing with F06). |
| F08 | **FIX** | FIX | `89770c11c1c862a947dd7905597d972c5302d5bd1f314533d3631f833f68f1e3` | refuge-interior | See finding F08-1 (door has moved to the right side wall). |
| F09 | **UNCERTAIN** | PASS | `835031a3448057179b85cb3986acca8160c58f45686f7e28271107bc28be057b` | survey-cut | Mast has 3 crossbars with orange pennant on the middle one and drum cap on the lowest, cable to rail, lamp-lit ribbed hatch; blowing snow daylight; no group in frame. |
| F10 | PASS | PASS | `b8572adb590816c748e8eb6fbc65294258fe58deb9dd1f72130b08ef8890da62` | cradle-hangar | Glove holds yellow-framed door; beyond, GR-75 with ochre stripe, red dorsal blister, gray pods, exactly 3 lit pedestals, yellow/black threshold stripe, gray bins. |
| F11 | PASS | PASS | `12fa335e3c9dc06355233881dbecaa7b7c506ef69da0142fed35c5bbcba6ea1a` | wayfarer-vestibule | Gray ship vestibule with amber lamps and lit threshold strip; receipt carries only abstract block marks; right glove thumb on left (correct for back of right hand). |
| F12 | PASS | PASS | `d08ffbc19bd28dc1f46baaecfc8a63170c5271efb0005b4696e2c840e45624ef` | lift-station | Closed double lift doors with louvred header and yellow sill; wall control box (amber lamp + 2 square buttons); left glove on rail; no group. |
| F13 | PASS | PASS | `2515902a49afdfe8374006fdf8d01465fc2c1341e8635275251dcdc95505c2a6` | lift-station | Doors partly open showing empty car, inner rail and lit ceiling; right glove on lower button; no passengers. |
| F14 | PASS | PASS | `286f025a4d9e6e27c7b7ff6fb004714a57e165790c428d353107f682faac60ff` | lift-station | Doors closed, small amber position light in header, both gloves on rail clear of the mechanism. |
| F15 | PASS | PASS | `f450abf892a1c3b45754d78fd545bbbd4d98164e95f82806e15c0daab47b3c44` | lift-station | Gloves close a hinged lower cover and work its mechanical catch; lamp now shows an arrow symbol (no lettering) pointing away; doors shut. |
| F16 | PASS | PASS | `28ff6236ee8b2901d97b0d7d7e8fcb37e48a0e8c3fa56778c19549bee0db4a9e` | base-service-stair | Stair is ice in its lower half and bolted metal above, rising to a gray threshold door; left glove on rail; empty. |
| F17 | PASS | PASS | `9481622967da77759d128055d5f0c08c0a00b8d0b37721cb41929fe7309211c8` | wayfarer-service-vestibule | Glove pushes a gray gate shut with blue ice visible through the closing gap; amber floor strip and wall lamp; no other people. |
| F18 | PASS | PASS | `f690794ebc66c5272a5a520f60af7413963a5db33d95d1e347428b159accfbc3` | wayfarer-connector | Burgundy overhead handrail, ochre centre stripe, amber lamps, hatch at far end; right glove on wall (thumb on left, correct); no optional cast, valid for crew true/false. |
| F19 | PASS | PASS | `56c3e5b61c5074bd4b596d5725c1f71435151710ca6df372d20c0f5b4920d811` | wayfarer-connector | Yoke matches board: inverted orange triangle, 3 sockets at corners, central black handle, short braided lead from bottom apex with its free end held, not connected; open pouch below. |
| F20 | PASS | PASS | `66008ecd6f5177972cfe075bedd153c29383b2d7ecdcfa538abf3abd0e547fc2` | coupling-deck | Through octagonal hatch: 3 ribbed bus housings, triangular black window, ochre stripe, circular floor hatch, matching board and G01; R4 not shown (prose places it clear of the hatch); valid on both reserve branches. |
| G01 | PASS | PASS | `06c18292b17b9b2566bc2a4b437bc08c7c78493cdfd50237a3a68ce9accbc49c` | wayfarer-coupling-deck | R4 matches board (burgundy cone head, square optic, checker band, three legs); three louvred housings left, triangular witness window with bar and single white separation mark on end wall, ochre stripe, floor hatch. |
| G02 | PASS | PASS | `3e53d230f6b1a14155f9fe1e8a2620564f2ebb6d869f0fceb383660b58ebad2e` | wayfarer-coupling-deck | Glove angles caged lamp at triangular window; witness bar and white mark visible; nothing touches the housings. Fingertips painted as rounded bulbs (house style, same in G07/G13/G15/H04/H09); count plausible. |
| G03 | PASS | PASS | `35fbe1688f498a76f205265d61cf903ebd18d85d832034bc7eb6283b6dfdb97e` | wayfarer-coupling-deck | Right glove holds comlink matching board (cream perforated speaker face, amber side switch, black ribbed grip); four fingers + thumb; window dark and intact. |
| G04 | PASS | PASS | `af4c58de472bb6b79cc16d41846cf5be0cc31eecd1406589ef5d3f884660c8f2` | wayfarer-coupling-deck | Yoke matches board: orange triangle, three 3-pin sockets, black rotary handle, one braided lead fixed at lower vertex with free ferrule end; held clear of machinery. |
| G05 | PASS | PASS | `fb420a9d109c51b2e341ce0bb19298a37d9c8959250c2d8ac4a9de1875c2e6d1` | wayfarer-coupling-deck | R4 alone near the local panel; panel's round diagnostic socket empty (pre-test); no player equipment on machinery. |
| G06 | PASS | PASS | `6e95e7a46cb147c3b360db40dc153590a64ecf670b322ec6296366cf07ed19a5` | wayfarer-coupling-deck | Left glove lifts guarded toggle; short loop diagnostic lead now in the panel socket; R4 watching at right; right glove open and clear (thumb + 3 fingers, frame crops the rest). |
| G07 | PASS | PASS | `31aa3810a37c21f0439f45be69f8deb376ad08520f2ddd8b940f73f9c9d42757` | wayfarer-coupling-deck | Right glove holds lamp beside triangular window; witness bar unmoved; diagnostic loop lead still in socket (matches G06). |
| G08 | PASS | PASS | `fd593ba396c7f17a337964c979d2cde6e76f5a2ae078917ae630f488903360e6` | wayfarer-coupling-deck | Left glove (4 fingers, thumb right) poised before slide selector, clear of housings; R4 watching; diagnostic lead present. |
| G09 | PASS | PASS | `d515372170cb0cd3811d6d9a4b417fc60f3bfe46c7ec1ba451be943345a8afe0` | wayfarer-coupling-deck | Index presses square manual contact; green return lamp lit, amber pulse windows dark as prompted; witness bar in controlled position. |
| G10 | PASS | PASS | `65be2062cb5010ed139c3c617592c8c2a9e49b821ecd6071a3ed36270a0fbfcc` | wayfarer-coupling-deck | Two gloves at aft-station shelf, plain card with three unreadable dash marks; distant panel still carries the loop lead (withdrawn only after saving, per prose). See note on pencil. |
| G11 | PASS | PASS | `f4e9c329fe6efe879575deaaaf7f8b2ad9cf41af5db2865a78afa63ea8b8a31a` | wayfarer-coupling-deck | R4 retracts a small side probe; panel socket now empty; window and stripe clear. Three-quarter view hides far outer leg, as on board side view. |
| G12 | PASS | PASS | `ff894afeb4c3b343345c5737544e84460696800cb3fe1c2568431a124416c271` | wayfarer-coupling-deck | Left glove checks guarded toggle; socket empty (standard route never attaches the lead); R4 at right. |
| G13 | PASS | PASS | `066e765353c7583e657022b390f668a6db53e38f0319d052726cc0edd4195ef9` | wayfarer-coupling-deck | Left glove holds board-accurate comlink, right glove flat below panel (thumb left, correct for right hand); R4 out of frame; socket empty. |
| G14 | PASS | PASS | `933394ee2ab99ef2c5ebb4a35b8fb3e19a75abc622ac6684ef8fd5bf1d292f59` | wayfarer-coupling-deck | Yoke over a closed slate pouch with snap; lead fixed at lower vertex, free ferrule end; handle position same as G04. |
| G15 | PASS | PASS | `defb1f4f686ac688a14196fabed6aefaf93427edd829b3d4610f996bb621239c` | wayfarer-coupling-deck | Close view: lamp outside triangular window; witness bar with white mark in controlled position; no cables or extra objects. |
| G16 | **FIX** | FIX | `0cf4acdde059eb262827d867ae5a265772c6cd96aebaeeb7f6b585e2a63e1387` | wayfarer-coupling-deck | See finding G16-1. |
| G17 | PASS | PASS | `7c252dce615b81e70c7faeef685d560a2ee43abdb27ac6208b1ad48c60accd7a` | wayfarer-service-connector | Left glove on hatch frame; empty connector with centred ochre stripe, burgundy overhead rail, amber lamps; no droid following. |
| G18 | PASS | PASS | `cd90f57a2acea667e14e943bde451a2eab0db25900047a369ec8a7fa4145f66e` | wayfarer-service-connector | Same connector as G17 (burgundy rail, vertical amber wall light, ochre stripe, octagonal end door); glove presses flush locker latch. |
| G19 | PASS | PASS | `6927f4c50a5e6c9b433fe1382f08ee1fb8dc200533de5d293d1ab4272dfcf124` | wayfarer-forward-junction | Both gloves on a waist rail; frost-rimmed pane shows blue ice wall and a slatted gate (loading chamber); no figures or battle. |
| G20 | **FIX** | UNCERTAIN | `8ecc74a355ef8c2cf2b5dd501764952617b5c1843efc2c07ce8663d4ae36a93f` | wayfarer-bridge | Bridge matches board (three windows, ochre seat, two amber consoles, burgundy rail); glove on door frame. Windows show open blizzard plain: see BRIDGE-1. |
| H01 | **FIX** | UNCERTAIN | `d946748a59fb1e17ed6dd10cceb8f45b54748db7e7069048aeb7ee2b8d7acfc1` | wayfarer-bridge | Sella matches board (silver curls, burnt-orange scarf, ivory parka, belt, copper badge at her right collar); clipboard in hand, no one else. Window view: see BRIDGE-1. |
| H02 | **FIX** | UNCERTAIN | `6ddcaef70a19a9e5d82f708d424e2a6e24912313134e5fe7ca01c0139d646c93` | wayfarer-bridge | Yoke disconnected above shelf, lead free, right index on black handle (matches prose). Window view: see BRIDGE-1. |
| H03 | **FIX** | UNCERTAIN | `d94406ccd0d75b45e0f2d08733bffba09d2b3c0f09dd6eb050624c230e6b6fab` | wayfarer-bridge | Side console with dark three-window timing display, toggle, three keys; glove waits beside; no yoke. Window view: see BRIDGE-1. |
| H04 | **FIX** | UNCERTAIN | `ee9f377411473ea132a0ab902845126547558eb21892c7a9a9c0648e4ca4c910` | wayfarer-bridge | Comlink board-accurate in right glove beside the same side console. Window view: see BRIDGE-1. |
| H05 | **FIX** | FIX | `4a284034122a113ae4ef138b62d81e1a73969b2fed606d404da9ab2f1f352929` | wayfarer-bridge | Sella board-accurate, finger above blank record screen. See BRIDGE-1 (page text names the ice opening). |
| H06 | **FIX** | UNCERTAIN | `0b6cf4281d7793a170d01fe0aceffa07715ead6d9fd0eaf5791b7abdf9425d32` | wayfarer-bridge | Two closed sleeves (slate, cream), contents hidden, no wafer; gloves correct handedness. Window view: see BRIDGE-1. |
| H07 | **FIX** | UNCERTAIN | `f778772163b44e4a92bae8388915fdde407feaaec134f213ea4dd40dea81df69` | wayfarer-bridge | Sella seals the same slate and cream sleeves as H06; dispatch slot visible; badge and knit scarf match board. Window view: see BRIDGE-1. |
| H08 | **FIX** | UNCERTAIN | `b51edc76cb0a55a6b7662f8555351fc735c2ac79a4907c166f75f8bfb1e8eac7` | wayfarer-bridge | Amber display shows two text-free diagrams (load plate and two silver bars); glove points between them. Window view: see BRIDGE-1. |
| H09 | **FIX** | FIX | `3b4d20e7de19b03c4abc785ecace920f23694d52a194144e9daf2512abc94bad` | wayfarer-bridge | Comlink correct; small dark release indicator on console. See BRIDGE-1 (prompt asks for the blue ice mouth; image shows an exterior ice cliff with a cave). |
| H10 | **FIX** | UNCERTAIN | `126cefe008cee43699ac1bae267b6fcefaee7651828b5b4f27080a64fc87dc41` | wayfarer-bridge | Sella crouched at dispatch slot, board-accurate clothing and badge, slate trousers. Window view: see BRIDGE-1. |
| H11 | **FIX** | FIX | `8fdadc802e6371eec307af0b04d0653a99ed7cad45df94f8aebef31786cac86c` | wayfarer-bridge | Glove beside closed toggle and dispatch slot, nothing optional shown. See BRIDGE-1 (page text: "the ice opening becomes a brighter rectangle"). |
| H12 | **FIX** | UNCERTAIN | `04bca6ed69421ba9946bf868625fcf32983f5eca3ffcb6311df55e4aea693700` | wayfarer-bridge | Plain jump seat at bridge threshold, gloves fasten belt; no companions, valid for aboard true/false arrivals. Window view: see BRIDGE-1. |
| H13 | PASS | PASS | `626a105a05406263fd72d0593a06779e4b9351ce6754a3019b99229d619cc779` | space-above-hoth | Wayfarer alone matches board (single ochre forward stripe, red dorsal blister, gray pods, three aft nacelles) above Hoth's limb; side view hides nozzle glow, rims lit amber. |
| H14 | PASS | PASS | `99c02aa3c5a491b98a8b7d3db81cd02603869b31ca251af3babe62ff920c2ea2` | hoth-surface-western-hatch | Both gloves lift a plain white cloth beside a low ground hatch in blowing daylight snow; no soldiers or weapons. |
| H15 | PASS | PASS | `5da2f62afdc7ea51877bc5e989591b01ae3c9645f3abbf417f2345f3344e1d15` | echo-base-corridor | Blue ice corridor matches corridor board (twin conduits, junction box, yellow triangle markers); sealed thermal door with wheel, glove near but not gripping; distant route lamps dark. |
| H16 | PASS | PASS | `481a580c043a0a6d8f87fae368c2b137dca53fa00b75706e8f989857907696b1` | wayfarer-coupling-deck | R4 alone isolating the guarded panel with its probe; three housings intact, window dark, no player or sparks; valid for both G08 and H02 arrivals. |
| H17 | PASS | PASS | `6b75d2baff3e4b6fb1ebfbfe3357d0571fed350ebc9bc354bc5f870e216e3998` | west-survey-cut | Glove closes the beacon socket cap on the yellow-framed low door with hazard chevrons (identical to C10); lattice mast with orange pennant on middle crossbar above trench; no troops. |
| H18 | PASS | PASS | `dee47afd9a0fc3434a3b837d17d406d974fc15b3796b084c97524a19e3495296` | space-above-hoth | Wayfarer alone from aft three-quarter, three lit engines, ochre stripe, red blister, above Hoth's curve; valid for aboard true/false arrivals. |
| H19 | PASS | PASS | `47c6ffd114bd0fbecd5c5e64f37dda32b6132fd339086d947451ccb4ba69fdf8` | wayfarer-passenger-cabin | Two gloves around a steaming plain cup, gray cabin wall, small star window; no companions or documents. |
| H20 | PASS | PASS | `db20e8107263d746051199a501b1c8f2cda3e167aa555728801c2172f5a4cb9d` | space-above-hoth | Wayfarer alone from aft, three glowing engines, forward ochre stripe, red blister; matches board. |

---

## Jurassic Park · Isla Nublar: After Hours (`stories/isla-nublar-after-hours/`)

Final: PASS 137 · FIX 22 · UNCERTAIN 1 · UNREVIEWED 0 (of 160).

### Findings from Pass 1, with second-review status

#### A01-1 — FIX — images/A01.webp (sha256 a3f172c6267760a75d2df368eec779faed31f3e194d008b0bd6cb83370ee3975)  _(from jurassic-1)_
- **Second review:** CONFIRMED
- Region: centre-right, the opened cream deliveries-door leaf (WebP approx. x 775–920, y 65–780), its two hinge plates at the leaf's right edge (approx. x 915, y 130 and y 690).
- Observation: The leaf stands open, nearly parallel to the outer wall, with its LEFT edge against the frame's right jamb. Both hinge knuckles are drawn on the leaf's RIGHT edge, the edge farthest from the frame. A door cannot swing from that edge. Confirmed on the WebP and the art-src PNG (crops `crops/jurassic-1/A01-webp-door.png`, `A01-door.png`).
- Expected: Hinges on the edge that meets the jamb (leaf's left edge, beside x ≈ 780), with the knob toward the free right edge. The annex doors in A08/A10/A11 draw hinges on the jamb edge correctly. Prose A01: "small cream deliveries door … close the deliveries door with your hand against it".
- Smallest correction: Move the two hinge plates from the leaf's right edge to its left edge where it meets the right jamb; leave the knob, player and interior untouched. Optional: warm the leaf toward the cream used for the same door in P12.
- Confidence: high on the hinge side; low on the colour.

#### A09-1 — FIX — images/A09.webp (sha256 2ad823bfdfa5eb1ae43e4793c3fdfc13e1ef6558612d611626f85ffbdcdc8432)  _(from jurassic-1)_
- **Second review:** CONFIRMED
- Region: Whole foreground glazing, the window frame with two thick vertical mullions (approx. x 290–330 and x 950–1000) and the sill.
- Observation: The view is through a plain three-pane window with no bars. The scene is the barred window at the end of the annex corridor. A08 and A10 draw it with about ten closely spaced vertical steel bars over the glass.
- Expected: Prose A09 [0] "From the barred window…"; [3] "there are bars, glass and a closed door". The bars are one of the barriers the scene depends on. Match A08/A10's vertical bars.
- Smallest correction: Paint A08/A10-style vertical steel bars across the glass in front of the yard view, keeping the Dilophosaurus (head, crests, folded frill and tail behind the wheel) visible between bars. No change to the animal or trailer.
- Confidence: high.

#### B04-1 — FIX — images/B04.webp (sha256 246fbf43108153bf4ae007f9f42205fb0f02893f88c3da20def84962aea14d79)  _(from jurassic-1)_
- **Second review:** CONFIRMED
- Region: Window bars across the whole frame (two horizontal bars at approx. y 120 and y 495; jambs at x ≈ 90 and x ≈ 1150).
- Observation: The hut's sheltered valley window shows only two horizontal bars. There is no centre vertical bar and no binocular bracket, even though the full window height (head to sill) is in frame.
- Expected: B02 (anchor) and B05 show the same long valley window with four evenly spaced horizontal bars, a central vertical bar, and the fixed binocular bracket on the right jamb. Prose B04 [2]: "The binocular bracket creaks when you adjust it… watch through the ordinary window instead", so the bracket is beside this window.
- Smallest correction: Add the two missing horizontal bars at B02's spacing and the central vertical bar, or crop to one pane showing the vertical bar at one side. Add the binocular bracket at the right jamb if that jamb stays in frame. Keep the Brachiosaurus unobstructed through a pane.
- Confidence: medium-high. Viewpoint cannot explain the difference because the window's top and sill are both visible.

#### A13-1 — UNCERTAIN — images/A13.webp (sha256 45b8cc372077afb387390d11687fcde334043827932fe604f46337213df80c69)  _(from jurassic-1)_
- **Second review:** CONFIRMED → FIX
- Region: The inspection-shelter roof on the retaining wall, upper-left quadrant (posts at approx. x 250, 340, 540).
- Observation: Only three steel posts are visible. Front-left and back-left are offset by about 90 px, so a back-right post should appear right of the x ≈ 540 post (around x 600–630) against the dark forest. Nothing is there (crop `crops/jurassic-1/A13-posts.png`).
- Expected: Prose A13 [0]: "a small roof on four steel posts".
- What would settle it: A second view of this shelter. A14 shows only the marker post, so none exists in this chunk. A reviewer could check whether the right post is meant to hide the fourth. If it is not, add a fourth post under the roof's back-right corner.
- Confidence: medium that a post is missing; low reader impact.

#### C08-1 — FIX — images/C08.webp (sha256 575e0cd2b0c7d0c940afcc562032e874381dd5380b51745145b41d674f5f38dc)  _(from jurassic-2)_
- **Second review:** CONFIRMED
- Region: right half of the frame. The cream door is on the right wall at x≈960–1160, and between its left jamb and the inside corner (x≈720) is about 240 px of blank wall. There is no water channel, rail or walkway anywhere in the room.
- Observation: The room is a closed concrete box. The cream door sits about one door-width from an inside corner, and there is no heavy mesh door, wall plan or culvert channel. In C06 (same chamber, same before-dawn beat) the cream door is on a long straight wall beside the railed channel, and the mesh door with the bolted plan sits farther along that same wall in the direction away from the camera, which in C08 is toward the corner. Taking C08 the other way round would put the door wall on the left, so no camera direction reconciles the two.
- Expected: C06 and the C06 prose ("Two doors face the dry platform. The cream one … The heavier mesh one …"; "the small plan bolted to the chamber wall"). The C08 prose also places the slit step so the worker can use it "without climbing the rail", which means the rail is nearby.
- Smallest correction: in C08, paint the heavy mesh door (latch on its right) and the blank plan plate on the right wall between the cream door and the corner, matching C06. Alternatively, reframe so the slit wall is an end wall with the walkway rail edge visible at lower left.
- Confidence: medium. The conflict is clear in a side-by-side, but a reader moving page to page may not notice it.

#### D10-1 — FIX — images/D10.webp (sha256 10b423f77db07211fbc8f605855ae15f1403d6d32680a211943f985f9a66890e)  _(from jurassic-2)_
- **Second review:** CONFIRMED
- Region: left-centre, the lead (largest) Gallimimus at about x 330–550, y 245–465 (WebP). Its tail runs from the hips to the tip at about (330, 250).
- Observation: The lead animal's tail sweeps steeply upward at roughly 40–45° above horizontal, and its back is hunched. The other two animals hold their tails horizontal or slightly lowered.
- Expected: gallimimus-1993 board ("long balancing horizontal tail"); D10 prose ("horizontal tails keep their owners balanced"); the D10 prompt ("long necks and horizontal tails"); and B12, where all three tails are horizontal.
- Smallest correction: lower the lead animal's tail to a near-horizontal line extending back from the hips, level with its back, and leave the rest of the image unchanged.
- Confidence: medium.

#### B18-1 — UNCERTAIN — images/B18.webp (sha256 d2f5acca458085770fe4b96e1644a271505aeb4a63b19c4bec7a31225706286b)  _(from jurassic-2)_
- **Second review:** REJECTED: the art is consistent across A18/B18/M01/M07, and only the prose wording disagrees → B18 PASS
- Region: whole shelter. Four concrete corner posts carry a corrugated roof, with ferns visible through the back and both sides, so there are no walls.
- Observation: The shelter is open on all four sides. The prose says "open on two sides", the page title is "Shelter with Two Exits", and the prompt asks for "two clear exits". The image shows four open sides and no defined pair of exits toward the culvert and ridge routes.
- Expected: the B18 prose, "The junction shelter stands above the last steps, open on two sides." B20 shows only one post and the roof edge, so it neither confirms nor contradicts.
- What would settle it: the author deciding whether "open on two sides" is literal. If it is, add solid back and one side wall (concrete or timber) behind the bench, leaving two open sides facing the steps and the onward paths. Checking M01 and the cross-chunk junction images for the shelter's established form would also help.
- Confidence: medium.

#### D06-1 — UNCERTAIN — images/D06.webp (sha256 75b7600577a3b58c8ac870b494c67a2e8cd1e8979c32168bcd3e43f4aa3eb448)  _(from jurassic-2)_
- **Second review:** tail point CONFIRMED → FIX; bank point REJECTED
- Region (a): the tail tip at lower centre, about x 430–470, y 640–665 (WebP). The art-src crop shows the tip curling down to the puddle surface, with its reflection directly beneath.
- Region (b): the path at left, which is separated from the open grass by a single row of mossy kerb stones at about the same level.
- Observation: (a) The tail descends steeply and its tip appears to touch or nearly touch the ground. The brachiosaurus-1993 board says the "tapering tail [is] held above earth", and D05 has the tail clear of the ground. (b) D05 sets the animal below an elevated stone-lipped path, among shrubs and forest ("below your path, separated by a bank and thick vegetation"). D06 shows a flat open marsh meadow with a long timber fence, with the path at grade and no bank. D06 prose: "with the bank between it and the feeding ground". The "low retaining lip" in D05 [2] may account for the kerb stones, so (b) is ambiguous.
- What would settle it: for (a), a full-size check of whether the tip contacts the water. If it does, raise the tail so it tapers clear of the ground. For (b), the author confirming whether the D06 viewpoint must show a raised bank. If so, drop the meadow below a short bank face under the kerb stones.
- Confidence: medium for (a), low-to-medium for (b).

#### D13-1 — FIX — images/D13.webp (sha256 8bcd8ef7d14b1d4e2b5d4ac9e5261a92ea9bfd0351771360f6f7aca52c2a1f50)  _(from jurassic-3)_
- **Second review:** RESOLVED in the current file (rewritten 20:58; the gate now has 6 bars) → D13 PASS
- Region: upper-left, the barred pedestrian gate between the stone posts (WebP around x 135–310, y 70–400).
- Observation: the gate has 9 closely spaced vertical bars (counted on an art-src crop).
- Expected: D11 and D12 show the same gate from the ridge side with 6 evenly spaced vertical bars inside the frame. Seeing it from the other side cannot change the bar count.
- Smallest correction: repaint the infill as 6 bars with D11's spacing. Keep the hinges on the viewer's right.
- Confidence: high on the count. Severity is low because the gate is a background element.

#### E09-1 — UNCERTAIN — images/E09.webp (sha256 789e0b22dd1c824e1fd3e8b8f0285ee9d9957c6fac40cdd5391b2ba97c7e84)  _(from jurassic-3)_
- **Second review:** CONFIRMED → FIX
- Region: lower centre, Tomas's feet on the landing (WebP around x 520–640, y 560–640).
- Observation: the wrapped right boot (viewer's left; he faces the camera) stands flat on the landing beside the laced left boot, heel and toe down, in an even stance. It reads as bearing weight.
- Expected: E08 says the helpers stand "keeping the injured ankle free of pressure". E10 says his right ankle is "not ... pressed against the wood", and E11 and F09 show the wrapped boot held clear. E09's own text says only that he "shifts the right ankle's position", and D14 says he "can stand briefly".
- What would settle it: an author ruling on whether brief standing weight is acceptable at the threshold. If it is not, lift the right boot slightly, or show a toe-touch, with his weight visibly on the left foot (as in F09).
- Confidence: medium.

#### E10-1 — FIX — images/E10.webp (sha256 a16cae030b5df6280a872838cdc4766e58752fee3fb1c5e68f0ddd086fac6af9)  _(from jurassic-3)_
- **Second review:** CONFIRMED
- Region: lower centre, Tomas's boots on the top tread (WebP around x 550–730, y 600–700).
- Observation: the wrapped right boot (viewer's left) sits sole-down on the tread at the same level as the laced left boot. Both feet are planted.
- Expected: E10 says "Tomas's left foot is on the next tread. His right ankle is supported by how he holds the leg, not by being pressed against the wood." E11, the next page, correctly shows the wrapped boot hovering above the tread.
- Smallest correction: raise the wrapped right boot clear of the wood, held slightly forward as in E11. Leave the left boot planted on the tread.
- Confidence: high.

#### E11-1 — FIX — images/E11.webp (sha256 adce2a82fdd8fc738246288d055b2a914bd7d5536349b35689cce0048b8e9e82)  _(from jurassic-3)_
- **Second review:** CONFIRMED
- Region: bottom band, the two shoring blocks under the bottom tread (WebP around x 180–410 and 780–1000, y 625–750).
- Observation: in this frontal view up the stair, both blocks show end-grain rings on the face toward the camera, so their long axis runs toward the viewer, perpendicular to the treads. The tread's tab sits in a notch drawn into that end-grain face.
- Expected: the stair-shoring board has a single transverse U-notch across the centre of the 40 cm upper face; the end faces are plain, unnotched end grain. E04, E05, E06 and E07 all show the installed blocks with their long faces parallel to the bottom tread/bearer and the end grain at the side. E05 is the same frontal south view, with long faces toward the camera and end grain on the right.
- Smallest correction: repaint both blocks as in E05. Show the long face toward the viewer with long grain, the notch centred in the top edge of that face, and end grain only on the short right-hand ends.
- Confidence: high.

#### E13-1 — FIX — images/E13.webp (sha256 fd6db2080b5a1391944d4f428a97dd3defd6788f459ebaac24baa2718c4ea7e7)  _(from jurassic-3)_
- **Second review:** CONFIRMED
- Region: lower centre, Tomas's boots (WebP around x 540–680, y 600–730), and his left side (viewer's right).
- Observation: Tomas walks in a normal stride. The wrapped right boot is the leading foot, its sole planted in the puddle with the reflection directly beneath, and the left foot trails, so the injured foot carries his weight. His left arm swings free with no helper. Only Lin's hands are on his right arm, so the scene reads as an almost unaided walk.
- Expected: E08 has the helpers keep "the injured ankle free of pressure", with the player supporting his left side. E13 describes a slow "supported walk" with "all three balanced". The parallel F13 image shows the right way to do it: the wrapped boot is lifted and the left foot bears weight. F13's prose says "He uses the good foot".
- Smallest correction: put his weight on the planted left boot, with the wrapped right boot lifted or lightly toe-touching (as in F13). Optionally add a cropped olive cuff or hand at his left elbow at the right edge.
- Confidence: medium.

#### F05-1 — FIX — images/F05.webp (sha256 78a5e7d50b1be14e0eb85dd7063390d4761d69624dc881520ef5f7c86ceb800b)  _(from jurassic-3)_
- **Second review:** lever point RESOLVED in the current file; FIX stands on catwalk length (see F05-1 revised in Pass 2)
- Region: upper right, the red brake lever and linkage on the viewer's-right upright of the U-handle (WebP around x 800–910, y 140–620).
- Observation: the camera stands behind the handle, which is the nearest part, with the flatbed and slots receding. The red lever is on the viewer's right, which is the **pusher's right**.
- Expected: the maintenance-trolley board puts the lever on the pusher's left in every view. In the top plan the handle is at the right end and the lever at the bottom edge; in the front view it is on the viewer's right, and in the rear view on the viewer's left. F03, F04, F07, F08, F09, F11 and F12 all match the board (pusher's left). See TROLLEY-1 for the board-versus-text question.
- Smallest correction: mirror the lever and its linkage to the viewer's-left upright and the left rear wheel. If the author instead rules that "right" means the pusher's right, F05 is the only correct image, and the board and seven scenes need the change.
- Secondary: the platform is drawn as a long walkway, with the station's west face about 10 m or more behind the trolley. The board specifies a 3 m catwalk, and F04 shows a short one. See PLATFORM-1.
- Confidence: high on the side mismatch with the board and siblings.

#### F06-1 — FIX — images/F06.webp (sha256 015d4ad38f27f868adfb0d488a2d6e0c15055733011d79d8fd4c48e8fed67245)  _(from jurassic-3)_
- **Second review:** CONFIRMED
- Region A: whole platform and gate, left half to centre-right (WebP x 0–1010, y 370–580).
- Observation A: the camera faces the west wall (louver left = north, window right = south). The platform runs along that wall and extends past the SW corner to an X-braced gate at its SOUTH end, which opens onto the bank path.
- Expected A: no reading of the station puts the gate at the south end. The board's plan and text have a 3 m catwalk projecting WEST from the west door, with rails on both long edges and the gate at the west bank end (F04, F05, F07 and F12 follow this). The board's 3/4 view and west elevation show the catwalk running north beyond the NW corner (F02, D17, D18 and E12 follow this).
- Region B: the trolley's U-handle at its left end (WebP around x 495–575, y 315–445).
- Observation B: the trolley is seen in side profile (both near-side wheels, long cream slots running left to right). Yet the U-handle is drawn as a full inverted U in the picture plane, so it spans the trolley's length rather than its width. The lever side therefore cannot be determined.
- Expected B: in the board's side view, the U-handle appears edge-on as a single upright at the rear end, with the lever on it.
- Smallest correction: redraw the catwalk to match whichever geometry is chosen in PLATFORM-1, with the gate at the far west end of a short catwalk projecting toward the camera's left-front. Redraw the trolley handle edge-on as a single upright with the lever on the side chosen in TROLLEY-1.
- Confidence: high on the gate end (it contradicts F02 directly); medium-high on the handle.

#### G03-1 — UNCERTAIN — images/G03.webp (sha256 bcabf7b45a7923aa2decf5448bfae88801fd895140b1a981194efbdf6b32fa8e)  _(from jurassic-3)_
- **Second review:** CONFIRMED → FIX (extended in Pass 2)
- Region: centre-right, the curved pawl and ratchet wheel (WebP around x 800–900, y 160–450) and the square counterweight above its cradle (x 990–1100, y 240–360).
- Observation: the square counterweight is raised on its lever, clear of the empty U-shaped cradle, which is correct for operating. But the curved pawl's tip reaches down to the ratchet teeth at about 7 o'clock and appears to sit in a tooth.
- Expected: the inlet-gantry board's operating-states panel links the two. With the weight raised (A, "while turning"), the pawl is clear of the ratchet; with the weight lowered into the cradle (B), the pawl engages. G04 says the weight lever "remains lifted clear of its cradle" during the test turn, and G05's beat depends on the pawl only being "near" a tooth.
- Ambiguity: G03 is the moment before turning, and at the art-src crop scale the tip could be read as resting just beside the tooth. A full-size art-src check by the artist would settle it.
- Smallest correction, if confirmed: rotate the pawl tip a few degrees clear of the teeth, keeping the raised weight.
- Confidence: medium.

#### PLATFORM-1 — UNCERTAIN (set-level; verdict carried on F02) — images/F02.webp (sha256 44e73760d3f0a5c41d7a262352fba51fd35a45bef4bd1fc9acddcc48d4b32e6c)  _(from jurassic-3)_
- **Second review:** still UNCERTAIN, pending the author ruling (decision 5)
- Region: F02 whole platform, centre to left (WebP x 50–1110, y 180–620).
- Observation: F02 views the west wall obliquely from the SW. The platform runs along the wall, with an outer rail only, past the NW corner to the X-braced gate at its NORTH end. F04, F05, F07 and F12 instead show the catwalk projecting perpendicular (west) from the west door, with rails on both edges and the gate at its far end. F06 shows a third version (see F06-1).
- Expected: the south-weather-station board contradicts itself. Its text and top plan say "LEVEL one-metre-wide timber catwalk projecting three metres WEST ... guardrails on BOTH long edges, simple gate at WEST bank end", but its three-quarter view and west elevation draw the catwalk running along the west wall and 3 m beyond its north end. F02 (and D17, D18 and E12 in the background) follow the elevation; F04, F05, F07 and F12 follow the plan.
- What would settle it: an author ruling on one geometry, then a correction of the board image or text and of the minority scenes. Under the plan/text reading, F02 needs its platform redrawn as a short perpendicular catwalk receding from the west door. Under the elevation reading, F04, F05, F07, F12 and F06 need changes.
- Confidence: high that the two geometries both appear; the correct one is the author's decision.

#### TROLLEY-1 — note (board versus spec text; no separate scene verdict)  _(from jurassic-3)_
- **Second review:** assessed: correct the text, not the art (decision 6)
- The maintenance-trolley manifest brief, the stylePrefix-adjacent prompts and the prose (F04 "small red brake lever on the right"; F05 "on its right side") say RIGHT. The approved board draws the lever on the pusher's LEFT in every view, which matches only if "right" means the viewer's right in a front view. Seven scenes follow the board; F05 follows the pusher's-right reading. I judged against the board; the author should confirm the intended convention.

#### G05-1 — FIX — images/G05.webp (sha256 a6c19ac21288eafc3009836aceb3a4095f4f07842d1f7410b2c97752575419e4) and images/Z02.webp (sha256 74091605d65052d0057433cef4591effaf274bc8471050b7882d28cb870e59b8)  _(from jurassic-4)_
- **Second review:** CONFIRMED
- Region: upper-right quadrant, the pawl lever between the ratchet wheel and the counterweight rod.
- Observation: In G05 and Z02 the pawl lever pivots high on the post, about 1.6 ratchet radii above the ratchet centre, on a bare vertical bracket. A long arm runs down-left to the pawl tip, and an elbow link runs right to the weight rod. In G06 and G12 the lever pivots on a square four-bolt mounting plate just above and right of the ratchet, about 0.5–0.7 radii up, with a short curved arm to the tip and a crank up-right to the weight rod. A fixed pivot cannot move between states, so the mechanism changes design between consecutive pages G05→G06 and between G05→Z02 and G12.
- Expected: One pawl-lever geometry in every view. G06 and G12 match the `inlet-gantry` board's "Ratchet & pawl — detail (west post)", where the pawl pivots on a block beside the upper right of the ratchet. Only the weight height should differ between states: raised above the cradle in G05/Z02 per the prose ("weight descends toward the cradle", "the weight had not seated"), and seated in G06/G12.
- Smallest correction: Repaint the lever in G05 and Z02 with G06's bolted pivot plate and curved arm, keeping each image's raised weight position and pawl-tip state (near a tooth in G05; bent tip at a tooth edge in Z02).
- Confidence: medium (close views at different scales, but the pivot height and mounting plate clearly differ).

#### G09-1 — FIX — images/G09.webp (sha256 3d6e1b78e34d08af8d8a15026638ddc266c841a530f6e54d968f61ddb6e8bf88)  _(from jurassic-4)_
- **Second review:** CONFIRMED (costume); handedness sub-point REJECTED
- Region: right half, the hand holding the radio and the sleeve entering from the bottom-right corner.
- Observation: The player's hand is in a dark-brown leather gauntlet glove. The visible sleeve is plain beige/cream canvas with a stitched seam; no olive-green shell is visible anywhere. A secondary point: the thumb lies along the radio's left edge and the fingertips wrap its right edge, which, with the radio's front facing the player, reads as a left hand, yet the forearm enters from the lower right like a right arm.
- Expected: The `player-workwear` board and art.cast specify an olive-green hooded waterproof shell with plain cream cuffs, and the board brief excludes added gloves or accessories. The G09 prompt asks for a "cropped cream-cuffed hand inside olive sleeve".
- Smallest correction: Repaint the sleeve as the olive shell with a narrow cream cuff at the wrist. Remove the gauntlet glove, or keep the hand hidden by the cuff or crop so no skin tone is established. Make the grip match the arm: for a right arm from the lower right, the thumb goes on the radio's right edge (or mirror the arm to the lower left).
- Confidence: high for the costume; medium for handedness.

#### G10-1 — FIX — images/G10.webp (sha256 ba68b3ce0a1ba0773edcbe3767044e20abe82fe3e13ab03ef11541f5eba1dc7e)  _(from jurassic-4)_
- **Second review:** CONFIRMED
- Region: lower-left two-thirds, the launch's aft deck where it meets the pier, under Mara's and Tomas's feet.
- Observation: The green rubrail and near gunwale stop at about x≈590 (WebP). Aft of that, the deck plate runs flush to the pier edge with no near-side gunwale, so the boat has an open side. Mara's left boot is on the pier, but her right boot sits on the deck/pier seam, so she is half aboard.
- Expected: The `maintenance-launch` board shows a continuous dark-green rubrail and gunwales enclosing the low aft deck on both sides, as Z08 and G11 show. G10 prose says "Mara stays beside Tomas on the pier… Mara supports from shore, Lin from the deck", with Tomas stepping aboard on his good foot.
- Smallest correction: Restore the near gunwale and continuous rubrail along the aft deck (Tomas's lifted right foot stays clear above it), and move Mara's right boot onto the pier concrete beside her left.
- Confidence: medium-high.

#### G11-1 — UNCERTAIN — images/G11.webp (sha256 6a4244d80d8dcd25063defd58513dec32c71eb5e7d24970f82ead5c1d2e6655e)  _(from jurassic-4)_
- **Second review:** CONFIRMED → FIX
- Region: right half, the wheelhouse's pier-side wall.
- Observation: G10 and Z08 show the launch bow-right from the pier side, with a cream door (handle and porthole) on the wheelhouse side wall. G11 shows the same bow-right, pier-side view with two large windows and no door. The boat is moored the same way in G10 and G11, so it is the same wall.
- Ambiguity: The `maintenance-launch` board is itself inconsistent. Its two bow-right three-quarter views show one side with a door and two windows, and one with windows only. It does not lock which side carries the door.
- What would settle it: A board decision on the door side. If the door is on the pier side, as G10 and Z08 show, replace G11's two side windows with the door and porthole.
- Confidence: medium.

#### Z03-1 — FIX — images/Z03.webp (sha256 ac37307b158d3e66fb8cf041bc375f1ff4910fc046fc1c1fb60cc1b603ec70ad)  _(from jurassic-4)_
- **Second review:** CONFIRMED
- Region: whole upper half, the tunnel structure.
- Observation: The culvert is a semicircular arched barrel vault with a round outlet, caged wall lamps and conduit, and no wall recesses.
- Expected: The southern culvert is a flat-roofed rectangular box section with a raised walkway, a channel-side pipe rail and square inspection recesses: M02 (entrance), C03 and C04, the scene Z03 follows ("pass beneath the fallen board"). Z03 should be the same tunnel, with the lower shelf by the C04 painted arrow submerged.
- Smallest correction: Repaint the tunnel as the flat-ceilinged box section from C04, with a square inspection recess in the right wall and the same copper pipe rail on the channel side. Keep the surge over the submerged lower shelf and the empty scene. Optionally show the end of C04's fallen board.
- Confidence: high.

#### Z07-1 — FIX — images/Z07.webp (sha256 8cb2b00096435e49e59ac8cfa054add6ea30fd0208d201e2e80e27c9f3ca82af)  _(from jurassic-4)_
- **Second review:** CONFIRMED
- Region: centre, the green mesh screen between the inclined rails and its lower edge at the water.
- Observation: The screen is drawn fully lowered, running down the inclined rails into the water.
- Expected: Z07 is reachable from G01 (margin ≤ 0, before anyone works the gantry) and from G03 (the quick pull at margin ≤ 5, before lowering). On those arrivals the screen is still raised; G04 says "The green frame waits above the narrow flow." Only the G08 arrival has it lowered. Merged endings must be valid on every arrival, and the prompt itself asked for the "screen lower edge obscured by angle".
- Smallest correction: Hide the screen's position. Change the angle or foreground foliage so the channel between the piers and the lower part of the rails is out of view, or crop to the beam, west pier, wheel and empty recess. Keep the gate, the 5-spoke wheel and the empty recess.
- Confidence: high.

### Cross-location pass and second review (Pass 2)

Reviewer: independent Claude (Opus 5.5)

#### Versions and inputs
- I hashed all 160 `images/*.webp` at about 21:10 on 2026-11-07. The full list is in `SCRATCH/crops/jurassic-pass2/hashes.txt`. All judgements here are on these current WebPs. `art-src/*.png` was used for crops, which are in `SCRATCH/crops/jurassic-pass2/`.
- **Nine WebPs changed after the chunk reviewers hashed them.** Their mtimes are 20:58:56–58, and each matches a new art-src PNG: D13, E02, E07, F05, F06, F10, F11, G01 and G04. I re-reviewed all nine. C17's apparent change is a transcription typo in jurassic-2: it wrote `2b41fc2a6055`, but the file is `2b41fc2a605a…` and has not changed.
- Boards used: south-weather-station, inlet-gantry, maintenance-trolley, maintenance-launch, stair-shoring and tomas-reed. Text and arrivals come from `SCRATCH/dumps/isla-nublar-after-hours.txt`, and prompts from `stair.ts` and the other pack sources. Following the brief, I opened nothing in `docs/art-reviews/` except the review prompt.

#### Location groups
Group → anchor; board; scene IDs (bg = background-identifiable).

| Group | Anchor | Board | Scenes |
|---|---|---|---|
| South Stores exterior / bus shelter | P01 | — | P01, P08, P10, P11 |
| South Stores office | P03 | — (Mara, radio boards) | P02, P03, P04, P05, P06, P07, P09, Z01 |
| Stores fork | P12 | — | P12 (bg: annex cream door, hut) |
| Annex (exterior, floor, records, corridor, alcove) | A08 for corridor | inlet-gantry for A04/A07 drawings | A01; A02; A03–A07; A08–A11; A12 |
| Annex inspection shelter (retaining wall) | A13 | — | A13, A14 (separate structure from the junction shelter; see comparisons) |
| Old ridge steps / rest niche | A15 | brachiosaurus-1993 | A15, A16 |
| Maintenance junction and its shelter | M01 (layout), A18 (shelter) | — | A17, A18, A19, A20, B18, B19, B20, M01, M06, M07, M08 |
| Junction ridge stair and inspection platform | M03 | — | M01, M03, M07 (stair); M04, M05 (platform); B20 and D01 bg |
| Observation path and niche | B01 | — | B01, B14, B15, B16, B17 (bg: tour road) |
| Observation hut interior and window views | B02 | inlet-gantry (model) | B02, B03, B04, B05, B06, B09, B10, B11, B12, B13 |
| Hut test drain | B07 | — | B07, B08 |
| Culvert walkway | C04 / C06 | — | M02 (mouth), C01, C02 (escape stair), C03, C04, C05, C06 (foreground), Z03 |
| Culvert inspection chamber | C06 | dilophosaurus-1993 | C06, C07, C08 |
| Inspection yard, gates and far yard | C09 | dilophosaurus-1993 | C09, C10, C11, C12, C13, C14 |
| Service lane (shared bad ending) | — | — | Z04 (also C12/D12 lanes) |
| Relay path, cabinet and ridge vista | R01 | — | C15, C16, C17, C18, D14, D15, D16, D17, D18, R01, R02, R03 |
| Ridge path, footbridge and valley bend | D07 (tree) / D03 (bridge) | brachiosaurus-1993 | D01, D02, D03, D04, D05, D06, D07, D08, D09 |
| Ridge screened bank and pedestrian gate | D11 | gallimimus-1993 | D10, D11, D12, D13 |
| Weather station: south stair, door and shoring | R04 / E05 | south-weather-station, stair-shoring | C17, C18, D17, D18, R01, R04, R10, E02, E03, E04, E05, E06, E07, E09, E10, E11; E12 bg |
| Weather station: west platform and catwalk | F04 / R11 (plan reading); F02 / R04 (elevation reading) | south-weather-station | F02, F03, F04, F05, F06, F08, F09, F10, R05, R11; C17, C18, D17, D18, R01, R04, E12 bg |
| Weather station: north hatch and ladder | R05 | south-weather-station | R05, R06, R07, F07, F12 |
| Weather station upper room | R08 | tomas-reed | R08, R09, R12, R14, E01, E08, F01, Z05 |
| Bank path, bench, turn and equipment bay | E12 / F11 | maintenance-trolley | E12, E13, F07, F11, F12, F13 |
| Inlet-path shelter | E14 / G07 | — | E13 (approach), E14, F13 (approach), F14, G01 (viewpoint), G07, G08 (bench), Z09 |
| Inlet gantry and mechanism | G12 (whole), G06 (mechanism) | inlet-gantry | G01, G02, G03, G04, G05, G06, G08, G12, Z02, Z07; bg E14, F14, G07, R13, Z09 |
| Inlet pier and launch | G10 | maintenance-launch | G09, G10, G11, Z08, Z10 |
| Trolley (prop) | F04 | maintenance-trolley | F03, F04, F05, F06, F07, F08, F09, F10, F11, F12, R05, R11 |
| Upper-bank refuge | Z06 | — | Z06 |
| Dinosaur valleys and paddocks | B04 (Brachiosaurus), B12 (Gallimimus), C11 (Dilophosaurus) | three 1993 creature boards | A09, A15, B03, B04, B12, B13, C07, C11, D05, D06, D10 |

#### Cross-chunk comparisons performed
1. **Station catwalk geometry** (C17, C18, D17, D18, R01, R04, E12 and F02, against F04, F05, F07, F12, R05 and R11, and against F06): two geometries are present, and F06 shows a third. See PLATFORM-1 under Reference-sheet issues. I disagree with jurassic-4 on R01 and R04. Both draw the catwalk running along the west face and past the NW corner, which is the elevation reading, not the plan reading.
2. **South stair tread count** across chunks 2, 3 and 4: every full flight has 5 treads except D18, which has 4 (new finding D18-1). See the table below.
3. **South door** (E05, E09, E10, R04, R10 and the board): it opens outward, hinged on the right jamb, with a hook catch on the wall in E09 and E10. Consistent.
4. **West door** (F02, F04, F09, R11): cream leaf hinged on the right edge, louver to the north and window to the south. Consistent. **North hatch** (R05, R06, F07, F12): hinged on the right, with a 4-rung ladder on rock. Consistent.
5. **Trolley brake lever**: it is on the pusher's left in all ten scenes where it can be identified: F03, F04, F05 (current file), F07, F08, F09, F11, F12, R05 and R11. F06 is indeterminate and F10 is occluded. See TROLLEY-1.
6. **Shoring blocks.** In E02 and E03 they lie loose and notched as on the board. In E04, E05, E06 and E07 they are installed parallel to the bearer, long face to the camera and end grain at the side (I checked E04, E05 and E07 myself). E11 is the outlier, with end grain to the camera and the notch cut into the end face. E11-1 is confirmed.
7. **Tomas's right ankle** across chunks 3 and 4: see the ankle table.
8. **Pawl lever** (G03 from chunk 3, against G05, G06, G12 and Z02 from chunk 4): G03 uses the same high-pivot bare-bracket lever as G05 and Z02. G06, G12 and the board use a bolted square plate beside the upper right of the ratchet. G03 joins the G05-1 group.
9. **Screen state.** G01 and G04 (current files) show the screen raised just clear of the water, which is correct before lowering. G08, G12 and Z09 show it lowered, which is correct for those arrivals. Z07 shows it lowered on every arrival, but its G01 and G03 arrivals come before any lowering. Z07-1 is confirmed.
10. **Launch wheelhouse door.** G10 and Z08 show a cream door on the side facing the pier and camera (starboard, bow right). G11, at the same mooring on the next page, has no door on that wall. Z10 shows a door in the wheelhouse's aft face. G11 → FIX; see Reference-sheet issues.
11. **Launch rubrail and gunwale.** The rubrail is continuous in G11, Z08 and Z10. G10 lacks the near gunwale aft of x≈590, and its deck runs flush into the pier. G10-1 is confirmed.
12. **Junction shelter** (A18, B18, M01, M07): every view shows the same open four-post shelter with a corrugated roof, concrete bench, unlit caged lamp and conduit to a switch box (lamp crop from M07 confirms it is unlit). B18's "open on two sides" is a prose phrase that no image follows. B18-1 is rejected as an art fix.
13. **A13 against the junction shelter.** A13 is a different place by prose (A13 [0], A18 [0]) and is drawn as a different structure, a slab roof on steel posts. The difference is correct. A13 is missing its fourth post (A13-1, now FIX).
14. **Junction ridge stair** (M01, M03, M07): 7 steps up to the first landing, with a brown rail on the right. This matches M03 [0] "seven concrete steps" and D01 (7 risers, per jurassic-2).
15. **Culvert section.** M02, C01, C03, C04 and C06 are a flat-roofed rectangular box. Z03 is an arched barrel vault. Z03-1 is confirmed.
16. **Inspection chamber** (C06 against C08): C06 has the channel and rail on the left and, on the right wall, the cream door, plan plate and mesh door. C08 is a closed box with a slit wall and step on the left and only the cream door near a corner on the right. C08-1 is confirmed.
17. **Yard gates** (C09, C10, C11, C12): the mesh gate is hinged left and latched right in all four, with a single cable drum on chocks. In C12 the pedestrian gate meets the mesh gate at a right-angle pier, which fits C11 [3] "the fence makes a right angle between them" and C10's short return wall. C09 shows a longer blank return wall where the pedestrian gate should begin. That conflict depends on a depth estimate through the slit view, so it is weak and **not flagged**.
18. **Ridge pedestrian gate** (D11, D12, D13): in the current D13 file all three have 6 bars, and the hinge and bolt sides are consistent once mirrored for the far-side view. D13-1 is resolved.
19. **South Stores office** (P03 against Z01): the louvered window, boot shelves, four-space cork board, conduit box, pencil cup and metal box all match. The dead-power state matches as well: a battery lantern, not the desk lamp, in P09 and Z01. Mara's watch is on her left wrist in both.
20. **Observation hut window** (B02 and B05 against B04): B02 has 4 horizontal bars, a central mullion and the binocular bracket at the right. B04 has 2 bars, no mullion and no bracket, although the full window height is in frame. B04-1 is confirmed.
21. **Annex corridor window** (A08 and A10 against A09): A08 and A10 show the window barred. A09 shows a plain three-pane window. A09-1 is confirmed.
22. **Brachiosaurus** (A15, B04, D05, D06): identity is consistent. In D06 the tail tip comes down onto the puddle surface, against the board's "tail held above earth" and D05. D06-1(a) → FIX.
23. **Gallimimus** (B12 against D10): all tails in B12 are horizontal. The lead animal in D10 holds its tail steeply raised. D10-1 is confirmed.
24. **Inlet-path shelter** (E13, E14, F13, F14, G07): same timber posts, corrugated roof and backed bench, with the yellow gantry beam visible to the right through the trees. Consistent.
25. **Relay cabinet** (C17, D18, R01, R02): two hinges on the left, keyed hasp on the right, corrugated hood and two bolted posts. Consistent.

#### Stair tread counts
Weather-station south stair. The board says "exactly FIVE wooden treads", a 0.9 m landing, and the stair initially unshored.

| Scene | View | Full flight visible | Treads below landing | Shoring | Result |
|---|---|---|---|---|---|
| C17 | distant, SW 3/4 | yes | 5 (art-src crop ×4) | none | ✓ |
| C18 | distant, SW 3/4 | yes | 5 (art-src crop ×3) | none | ✓ |
| D17 | distant, SW 3/4 | yes | 5 (WebP crop ×4) | none | ✓ |
| D18 | distant, SW 3/4 | yes | **4** (art-src crop ×3: landing at the sill, then 4 boards to ground) | none | ✗ D18-1 |
| R01 | very distant | yes, but too small to count | — | — | not counted |
| R04 | SW 3/4 | yes | 5 | none; block stack stored under the W side | ✓ |
| R10 | from the SE at the landing | yes | 5 | none (washed E footing) | ✓ |
| E02 | close, W side | yes | 5 | not installed (two loose blocks on rock) | ✓ |
| E03 | close, W side | yes | 5 (top board at the sill = landing) | not installed | ✓ |
| E05 | frontal from S | yes | 5 | installed, parallel to bearer | ✓ |
| E06 / E07 | lower flight only | no | — | installed, parallel | n/a |
| E09 / E10 | from the landing, top treads | no | — | — | n/a |
| E11 | frontal from below; landing above frame | yes, all treads | 5; group on the 3rd (middle) | installed, but notch drawn in end grain | treads ✓; blocks ✗ (E11-1) |
| E12 | distant background | no | — | — | n/a |

Other stairs. Junction ridge stair: M01 7, M03 7 (jurassic-4), M07 7, D01 7 risers (jurassic-2); prose says 7. Culvert escape stair C02: 6 (jurassic-2); prose says 6. B15: 3 short steps (jurassic-2); prose says 3.

#### Tomas ankle table
The board puts the cream wrap outside the cuff on his anatomical **right** ankle, with the right boot unlaced. "Viewer-left" applies when he faces the camera.

| Scene | Pose / facing | Wrap on his right | Cuff wrap | Upper eyelets / laces | Padding or clearance | Result |
|---|---|---|---|---|---|---|
| E01 | seated, faces right (right side to camera) | ✓ near leg | ✓ | open, trailing | heel on folded dark coat on stool | ✓ |
| E08 | seated, faces right | ✓ near leg (right arm on near armrest) | ✓ | open, trailing | on coat on stool | ✓ |
| E09 | standing at threshold, faces camera | ✓ viewer-left | ✓ | open, trailing | **sole flat on landing beside left boot; weight-bearing** | FIX (E09-1) |
| E10 | on top tread, faces camera | ✓ viewer-left | ✓ | open, trailing | **planted on the same tread as the left boot** | FIX (E10-1) |
| E11 | frontal from below | ✓ viewer-left | ✓ | open, laces hang to the tread | held clear above the middle tread | ✓ |
| E12 | on bench, faces camera | ✓ viewer-left | ✓ | open, trailing | heel on folded coat at low rail | ✓ |
| E13 | walking, faces camera | ✓ viewer-left | ✓ | open, trailing | **leading foot planted in a puddle** | FIX (E13-1) |
| E14 | on bench, faces camera | ✓ viewer-left | ✓ | open, trailing | on olive cloth on stool | ✓ |
| F01 | seated, faces right | ✓ near leg | ✓ | open, trailing | on coat on stool | ✓ |
| F09 | standing in west doorway, faces camera | ✓ viewer-left | ✓ | open, trailing | held clear of floor ("hangs clear") | ✓ |
| F10 | on trolley seat, faces camera | ✓ viewer-left | ✓ | open, trailing | along the bed on cream blanket | ✓ |
| F11 | on trolley seat, faces camera | ✓ viewer-left | ✓ | open, trailing | on cream blanket | ✓ |
| F13 | walking, faces right; Lin on near (right) side | ✓ near leg | ✓ | open, trailing | lifted just clear of gravel (crop) | ✓ |
| F14 | on bench, faces camera | ✓ viewer-left | ✓ | open, trailing | on cream blanket on stool | ✓ |
| G07 | standing, faces camera | ✓ viewer-left | ✓ | open, trailing | lifted clear | ✓ |
| G10 | stepping aboard, faces camera | ✓ viewer-left | ✓ | open, trailing | carried clear above deck | ✓ |
| G11 | seated aboard | occluded by gunwale | — | — | blanket beside him on bench | occluded (no defect) |
| R08 | seated, faces camera-right | ✓ viewer-left | ✓ | open, trailing | on coat on stool | ✓ |
| R09 | seated, faces camera | ✓ viewer-left | ✓ | open, trailing | on coat on stool | ✓ |
| R12 | seated, faces right | ✓ near leg | ✓ | open, trailing | on coat on stool | ✓ |
| R14 | seated, faces left (left side to camera) | ✓ wrapped leg passes behind near left thigh | ✓ | open, trailing | on coat on stool | ✓ |
| Z05 | on bench, faces camera | ✓ viewer-left | ✓ | open, trailing | on striped blanket on stool | ✓ |
| Z06 | on bench, faces camera | ✓ viewer-left | ✓ | open, trailing | on striped blanket on stool | ✓ |
| Z08 | seated aboard, faces right | ✓ near leg | ✓ | open, trailing | on blanket on small stand | ✓ |
| Z10 | seated aboard, faces camera | ✓ viewer-left | ✓ | open, trailing | calf over striped blanket | ✓ |

His wrapped side is always the right. Lin is on his right in every supported pose: E09, E10, E13, F09, F13 and G07. Three scenes put weight on the wrapped foot: E09, E10 and E13.

#### Verification of chunk findings

| ID | Original | Mine | Reason |
|---|---|---|---|
| A01-1 | FIX | **CONFIRMED** | The leaf's knob edge (x≈775) abuts the right jamb while both hinge plates sit on the free edge (x≈920, y≈130/690). No swing works from that edge. |
| A09-1 | FIX | **CONFIRMED** | Plain three-pane window with two mullions and no bars. A08 and A10 show the same window barred, and A09 [0] says "From the barred window". |
| B04-1 | FIX | **CONFIRMED** | B04 shows 2 horizontal bars, no central mullion and no bracket. B02 has 4 bars, a mullion at x≈625 and the bracket at x≈790–930. The head and sill are both in frame, and the thick left post rules out a one-pane crop. |
| A13-1 | UNCERTAIN | **CONFIRMED → FIX** | Front-left (x≈250), back-left (x≈340) and front-right (x≈540) posts are visible. The roof's back-right corner reaches x≈605. From this left-front viewpoint the back-right post would stand at about x 600, y 165–390 against dark foliage, and nothing is there. Prose: "four steel posts". Low severity. |
| C08-1 | FIX | **CONFIRMED** | Same right-wall sequence as C06 (cream door near, then farther along), but C08 turns a corner where C06 has the plan plate and mesh door. C08 has no channel or rail, yet C08 [0] needs the rail. |
| D10-1 | FIX | **CONFIRMED** | The lead animal's tail rises about 30–40° from hunched hips. The other two are near horizontal, as in B12 and the board. |
| B18-1 | UNCERTAIN | **REJECTED** (art) | A18, B18, M01 and M07 all draw the same open four-post shelter, so the art is consistent. Only the B18 [0] phrase "open on two sides" disagrees. If anything changes it should be the prose, which needs the story gate. |
| D06-1 | UNCERTAIN | **(a) CONFIRMED → FIX; (b) REJECTED** | (a) The art-src crop shows the tail tip descending to the puddle surface at about x 440–470, y 640–665, against the board's "tail held above earth" and D05. (b) The kerb-stone lip matches D05 [2] "low retaining lip". The bank in D06 [2] is not specific enough to require a raised face. |
| D13-1 | FIX | **REJECTED (resolved in current file)** | D13 changed at 20:58 (`5b4d3f7de419…`). The gate now has 6 bars, hinged on the viewer's right, matching D11 and D12. |
| E09-1 | UNCERTAIN | **CONFIRMED → FIX** | The crop shows the wrapped boot's sole flat on the landing, level with the left boot. E08 [1], the method carried into E09, says to keep "the injured ankle free of pressure". F09, G07 and G10 show the same transfer with the foot held clear. |
| E10-1 | FIX | **CONFIRMED** | Both boots are on the same tread, the wrapped one sole-down. E10 [0] puts the left foot on the next tread and the right ankle "not … pressed against the wood". |
| E11-1 | FIX | **CONFIRMED** | Both blocks show end-grain rings on the camera face with a U cut into that face's top edge. On the board the end faces are plain and the notch shows only in the long-face elevation. E05, from the same south direction, has long faces to the camera; E04, E06 and E07 agree with E05. |
| E13-1 | FIX | **CONFIRMED** | The wrapped boot is the leading foot, planted in the puddle with its reflection beneath (crop). F13 shows the correct version with the foot lifted. |
| F05-1 | FIX | **Lever part REJECTED (resolved); FIX stands on catwalk length** | In the current file (changed 20:58, `90b76caa6fbc…`) the camera stands behind the handle and the red lever is on the viewer's left, which is the pusher's left, matching the board and the other nine scenes. The secondary point still holds: the trolley stands about 15–20 m out on a long railed boardwalk, with the station small at upper left. F04 shows the door a few metres behind the trolley. See the revised F05-1 below. |
| F06-1 | FIX | **CONFIRMED** (re-checked on the current file `488826d56db9…`) | A (high): the camera faces the west wall (louver left = north, window right = south). The deck runs along the wall past the **south** end to an X-braced gate. That matches neither board reading. B (medium): the trolley is in side profile, but its U-handle is drawn in the picture plane with its uprights spread along the trolley's length (crop), so the lever side cannot be read. |
| G03-1 | UNCERTAIN | **CONFIRMED → FIX** | The weight hangs raised above an empty U-cradle while the pawl tip sits in the ratchet teeth at about x 815–835, y 395–445. In G03's own bell-crank, a raised weight swings the tip out of the teeth, and the board's state A ("raised while turning") has the pawl clear. **Cross-chunk:** G03's lever also uses the high-pivot bare-bracket design of G05 and Z02, not the bolted plate of G06, G12 and the board. |
| PLATFORM-1 (F02) | UNCERTAIN | **Still UNCERTAIN** (author ruling) | Both geometries are confirmed. The majority follows the elevation (along-wall) reading: 8 scenes plus the prose, against 6 on the plan reading. See Reference-sheet issues. |
| TROLLEY-1 | note | **Assessed** | All 10 identifiable scenes and every board view put the lever on the pusher's left. Only the text says "right". See Reference-sheet issues. |
| G05-1 (G05, Z02) | FIX | **CONFIRMED** | G05 and Z02 pivot high on a bare bracket with a long arm. G06 and G12 use a square four-bolt plate beside the upper right of the ratchet with a short curved arm, as on the board. **Extend the correction to G03.** |
| G09-1 | FIX | **CONFIRMED (costume); handedness sub-point REJECTED** | A dark-brown leather gauntlet and beige seamed sleeve, where the board and prompt call for the olive shell with a cream cuff. The grip is a valid right hand: the palm is on the radio's back, so the thumb lands on the left edge, and the forearm enters from the lower right. |
| G10-1 | FIX | **CONFIRMED** | The near gunwale and rubrail stop at x≈590, and aft of that the diamond deck runs flush into the pier. Mara's right boot sits on the deck–pier seam. |
| G11-1 | UNCERTAIN | **CONFIRMED → FIX** | Same mooring and side as G10, one page later: G10 has the cream door with porthole and handle on this wheelhouse wall, and G11 shows only windows. Z08 agrees with G10. The board's own inconsistency is noted below. |
| Z03-1 | FIX | **CONFIRMED** | Semicircular barrel vault with a round outlet. C06, C04 and M02 show a flat-roofed box section. The rail on the channel side and the walkway on the right are correct. |
| Z07-1 | FIX | **CONFIRMED** | The screen runs down its rails into the water. G01 and G03 are arrivals from before any lowering, and G04 [1] says "The green frame waits above the narrow flow". Only the G08 arrival matches. |

#### New findings

##### D18-1 — FIX — images/D18.webp (sha256 88476f0cbe48e575b9c57dd4b622c6f7154f16eb037c53e270a5cd88ddad140a)
- Region: right background, the station's south stair below the cream south door (WebP about x 1010–1130, y 455–555).
- Observation: the stair has the landing board at the door sill, then only **4** treads down to the ground. I counted on an art-src crop at (1280, 570), size 190×160, enlarged ×3.
- Expected: the south-weather-station board says "exactly FIVE wooden treads" below a 0.9 m landing. C17, C18 and D17, drawn at the same scale and angle, show 5; so do R04, R10, E02, E03, E05 and E11. R04 [0] says "Five wooden steps".
- Smallest correction: add one tread to the flight, keeping its rails and its unshored state.
- Confidence: medium on the count. Severity is low because the stair is small background detail.

##### F05-1 (revised) — FIX — images/F05.webp (sha256 90b76caa6fbc4b801674ed4c1fb8af8005f28ac20e6f7c798285c1e3e8ddca3f)
- Region: background left half, the railed walkway from the foreground back to the station (WebP about x 0–460, y 50–560).
- Observation: the trolley stands on a long railed boardwalk, and the station's west face (louver, door, window) appears small at its far end, roughly 15–20 m away. The brake lever is now correct.
- Expected: the board's text and plan give a 3 m catwalk. F04, F09 and R11 put the west door a few metres behind the trolley, and F02 and R04 (along-wall reading) give a short deck.
- Smallest correction: shorten the walkway so the station's west wall stands directly behind the trolley, or crop to the trolley and the nearby rails.
- Confidence: medium.

##### G03-1 (extended) — FIX — images/G03.webp (sha256 bcabf7b45a7923aa2decf5448bfae88801fd895140b1a981194efbdf6b32fa8e)
- Region: upper right, the pawl lever from its pivot at about x 885, y 185 down to the tip at about x 820, y 430, and the weight rod at about x 1030–1045.
- Observation: (1) the weight is raised but the pawl tip is in the teeth; (2) the lever pivots high on a bare bracket, the same design as G05 and Z02.
- Expected: G06, G12 and the inlet-gantry board's ratchet detail all use a square four-bolt pivot plate beside the upper right of the ratchet, with a short curved pawl arm. With the weight raised, the pawl is clear.
- Smallest correction: redraw the lever with G06's bolted plate and arm. Keep the raised weight and swing the pawl tip a few degrees clear of the teeth.
- Confidence: medium-high.

#### Final per-scene verdict changes
| Scene | Old → New | Basis |
|---|---|---|
| A13 | UNCERTAIN → FIX | A13-1 confirmed: fourth post missing |
| B18 | UNCERTAIN → PASS | Art consistent with A18, M01 and M07; prose-only phrase |
| D06 | UNCERTAIN → FIX | Tail tip on the water, against the board |
| D13 | FIX → PASS | Current file has the 6-bar gate |
| D18 | PASS → FIX | New D18-1: 4 treads |
| E09 | UNCERTAIN → FIX | Wrapped foot weight-bearing |
| G03 | UNCERTAIN → FIX | Pawl state and lever design |
| G11 | UNCERTAIN → FIX | Wheelhouse door missing against G10 and Z08 |

These keep their verdict but change their reasons: F05 stays FIX for catwalk length after the lever was corrected, and F02 stays UNCERTAIN as the set-level PLATFORM-1 carrier. The other changed files are re-verified as PASS: E02, E07, F10, F11, G01 and G04.

#### Reference-sheet issues
1. **south-weather-station: the plan view and text contradict the 3/4 view and west elevation (PLATFORM-1).** The manifest text and top plan describe a 3 m catwalk projecting west from the west door, railed on both edges, with a gate at the west end. The 3/4 view and west elevation draw the deck along the west wall and 3 m past the NW corner, with the gate at the north end.
   - Along-wall (elevation) reading, **8 scenes**: C17, C18, D17, D18, R01, R04, E12, F02.
   - Perpendicular (plan) reading, **6 scenes**: F04, F05, F07, F12, R05, R11.
   - Neither: F06 (along the wall, but the gate is at the south end).
   - Too close to tell: F03, F08, F09, F10, E03.
   - The prose leans to the along-wall reading. R04 [2] has "a narrow service platform" on the west wall "beneath the round louver". R11 [0] has the platform "beneath the round louver… a guardrail along the outside". F02 [0] has "diagonal supports connect to the station's concrete stilts".
   - **The majority of scenes and the prose follow the elevation reading**, but the author has to rule. If along-wall wins, correct the board's plan and the manifest text, then F04, F05, F07, F12, R05, R11 and F06's gate end. If the plan wins, correct the board's 3/4 view and west elevation, then C17, C18, D17, D18, R01, R04, E12, F02 and F06.
2. **maintenance-trolley: the lever side.** Every board view (3/4, front, rear, top plan, assembled and the detail) puts the lever on the pusher's left. The manifest prompt says "on the RIGHT handle", and the prose says F04 [3] "on the right" and F05 [0] "on its right side". All 10 identifiable scenes follow the board and put it on the **pusher's left**. I recommend correcting the text, not the art. That means the manifest prompt plus F04 and F05 prose, and the prose edit needs the story change gate.
3. **maintenance-launch: the wheelhouse door.** Two board views facing the starboard side with the bow to the right disagree. The lower-left 3/4 view shows a cream door plus two windows; the upper-left 3/4 view and the starboard profile show windows only. The stern view shows the aft face with one window and no door. Scenes: G10 and Z08 show a door on the starboard, pier-facing side, which is the **majority**. G11 shows none (now FIX). Z10 shows a door in the wheelhouse's aft face. No other scene shows that face, so it conflicts only with the board's stern view and is left as PASS pending a board decision. Lock one door position on every board view.
4. **stair-shoring: installed orientation is unlocked.** The board fixes only the block design. The scenes mostly lay the blocks parallel to the bearer, with a tab dropping into the transverse notch: E04, E05, E06, E07. E04 [1] says "a solid contact appears along the notch", which suggests the bearer should lie in the notch, perpendicular to the block. That is a judgement for the author. E11's notch in the end grain is wrong under either orientation.
5. **inlet-gantry.** The board is consistent. The scene split is G03, G05 and Z02 against G06, G12 and the board, handled above. The G01 prompt still says "green sliding mesh screen" (noted by jurassic-3). This is prompt text only, since the image is correct.
6. **Prose and prompt-only items (no art change):** B18 [0] "open on two sides"; the E10 prompt "second helper cropped at left edge", which should be the right edge (jurassic-3).

#### Totals (game, 160 scenes)
PASS 137 · FIX 22 · UNCERTAIN 1 · UNREVIEWED 0

FIX: A01, A09, A13, B04, C08, D06, D10, D18, E09, E10, E11, E13, F05, F06, G03, G05, G09, G10, G11, Z02, Z03, Z07.
UNCERTAIN: F02 (PLATFORM-1, pending the author's ruling on the catwalk geometry). No IDs outstanding.

### Per-scene results

| Scene | Final | Pass 1 | Current WebP SHA-256 | Location | Pass-1 evidence |
|---|---|---|---|---|---|
| A01 | **FIX** | FIX | `a3f172c6267760a75d2df368eec779faed31f3e194d008b0bd6cb83370ee3975` | annex-exterior (deliveries door) | See finding A01-1. Otherwise good: two broken gutters pouring, fruit trays, rubber mat and wedged second door inside. |
| A02 | PASS | PASS | `b325738d297a4fedca4b8be62323d03ca020c82a2f37ab3e73099f7f3af4eabd` | annex-packing-floor | Scale platform raised on two blocks over the flooded pit with yellow stripe under water; trolley handle roped to a wall pipe; railed dry shelf along right wall leads to file-room door. (Rain-style ripples cover the indoor floor; read as ceiling drips, not flagged.) |
| A03 | PASS | PASS | `5f02ab292e7b47d83abc4bc1ca7462c92757c164ff5321e0dba1ee2974fc5d1a` | annex-records-room | Cabinets on left wall, glossy panels on right (park emblem panel has no lettering), high triple louver window, desk with drawing, clipboard and transparent trace. |
| A04 | PASS | PASS | `ac6e72f7c2b115769173dbec2de69f75f69abd7bee8f36212dd58a68cb4debce` | annex-records-desk (gantry sketch) | Pencil gantry sketch: two piers, beam, five-spoke wheel, rack, pawl link and small square weight seated in a U cradle at rack base (crop checked); rust stain; no legible text or hands. |
| A05 | PASS | PASS | `3463fdf40d14c3429108e82fb9f664715fdf36c62d07b991259c196647b635b8` | annex-records-room | Leak falls between desk and flat-file cabinet; wooden chair against back wall; folded rubber mat under desk with papers on it, as prose requires. |
| A06 | PASS | PASS | `98db8d7622591ef88d77bf8679750f916b2c81e4ed88e0b16df6eb268211a4d9` | annex-records-room | Rubber mat laid before open flat-file drawer, drip lands beside it; chair excluded so both careful and quick arrivals work. |
| A07 | PASS | PASS | `0804f8cf09e94f17d3ec1c7f84f7c01b336a0be7772bb226ad0f74e249948af9` | annex-records-desk (inlet-gantry photos) | Photo 1 screen higher with leaf touching rock; photo 2 screen lower with leaf swung clear past rock; gantry layout (west handwheel, gate, beam, inclined rails) matches inlet-gantry board. |
| A08 | PASS | PASS | `442b7c9d4a853c6f7fc58aedb2d5b06137b088c7eb2fedf5a7591cccd2222422` | annex-back-corridor | Heavy service door left (hinges left edge, bolt right), red emblem disc without lettering, cream exit door with high pane and kick plate, barred window with ~10 vertical bars, lit floor drain. |
| A09 | **FIX** | FIX | `2ad823bfdfa5eb1ae43e4793c3fdfc13e1ef6558612d611626f85ffbdcdc8432` | annex-back-corridor (window view of trailer yard) | See finding A09-1. Dilophosaurus itself matches board: twin crests, frill folded against throat, tail continuing behind wheel. |
| A10 | PASS | PASS | `ea28769e30a32f49d3c620a01a4762faa99f1f7117bb1849d5323589f9e72e98` | annex-back-corridor | Same door as A08 (knob left, three hinges right, high pane, louvered shutter above kick plate); barred window shows trailer and storage bin, no animal. |
| A11 | PASS | PASS | `a69bdb45c4cad2eb7949c680b2a1cb5a2843fd87a54f5350b7b056fd69649187` | annex-back-corridor (door inspection shutter) | Shutter slid open above riveted kick plate, hinge on the right edge as in A10; view shows bin, trailer wheel and water trail, no animal. |
| A12 | PASS | PASS | `0770db6b5369c20cf4b98fe68117e0732f6cfc751249de77970f58c1024a3645` | annex-side-alcove | Rear-cropped player, solid wall on left, stacked empty bins on right, chain-link side gate closed ahead (hinges left, latch right). |
| A13 | **FIX** | UNCERTAIN | `45b8cc372077afb387390d11687fcde334043827932fe604f46337213df80c69` | annex-inspection-shelter (retaining wall, valley fence) | See finding A13-1. Notice board has no legible lettering; gravel strip beside stream; low fence and dark valley. |
| A14 | PASS | PASS | `62b31da583ba54db1b1288dff67975a2c94f0a334d4212f9ffc5d7854f753d0d` | annex-inspection-shelter (marker post) | Triangular marker hangs on one remaining screw with the empty screw hole visible above; water-filled boot prints and drain grate below. |
| A15 | PASS | PASS | `2b01e38a7493b50932de6be7e79f349ca974e084fade7acd24e4990b0c91d827` | old-ridge-steps (valley view) | Brachiosaurus beyond valley fence: high shoulders, forelegs longer, four legs traced, tail held clear of ground; player on railed concrete landing (not shown). |
| A16 | PASS | PASS | `d83bdb8a68abd7564324a955f45e161399887b42f3101c022c1f90bf3b017b40` | old-ridge-steps (rest niche) | Plain water bottle and wrapped cracker on niche ledge under overhang; railed steps continue up to the right; no people. |
| A17 | PASS | PASS | `c7301211a17213500e7a68d896b977adf90816768cd07c6cff80665e9bfffa05` | junction-approach | Old stair top ends at fern path; overhead pipe joint drips into gravel; small white triangular marker on bank. |
| A18 | PASS | PASS | `5072edda98b25791fac0141f1f50b3f5e9a2beac7802686c14fbc3d6cee18d8d` | junction-shelter | Four posts, corrugated roof, dark caged lamp with conduit to sealed box, concrete bench clear and branch already on the ground, matching prose. |
| A19 | PASS | PASS | `18a5ef28822465bfd2cca3f3a8036a1b20cb3ee922f19e8b3800402da12aee2d` | junction-shelter (bench) | Radio matches board three-quarter view: aerial top-left, dial top-right, grille, PTT bar on left side, braided loop. |
| A20 | PASS | PASS | `b3915c1b12c18c80bfc88b31aac9974c52cbdb9a6729060f9ab5479cb2090130` | junction-shelter / maintenance-junction | Player rear view leaving corrugated-roof shelter (same post/beam construction as A18), torch beam on forking path. Note: a low louvered building appears ahead-left; prose places the annex behind, but it is not identifiable as the annex — not flagged. |
| B01 | PASS | PASS | `ce7cb6011de6fb29ecde5a2bac4463644c16f5732c633d06a6cb7f9b386329af` | observation-path | Rear-view player under a run of separate metal roofs, low retaining wall between path and cable fence, emblem warning disc (prompted), small raised hut at path end; no animal. |
| B02 | PASS | PASS | `a0ad025b95c8c5c3abac12e1e278d0672d12752456c0057c1068a9044a2be8f7` | observation-hut-interior | Empty hut: long window with four horizontal bars and a centre vertical bar, binocular pivot bracket on right jamb, unlit pendant lamp, torch on desk beam against wall, side window with lower slot and wooden handle. |
| B03 | PASS | PASS | `71cbdccb6c5c119eeb076069041bf368e9d8c7d48468cbbeedfad91d9611ecd4` | observation-hut-interior (log desk) | Log sketches: Brachiosaurus (high shoulders, four legs) and Gallimimus (toothless head, three-toed feet, crop checked); only tally marks, no legible text. |
| B04 | **FIX** | FIX | `246fbf43108153bf4ae007f9f42205fb0f02893f88c3da20def84962aea14d79` | observation-hut-interior (main window view of herbivore valley) | See finding B04-1. Brachiosaurus itself matches board: four legs traced, shoulders above hips, tail held clear, beyond low valley fence. |
| B05 | PASS | PASS | `1d791734fb131750a10d74e2c9054120bb0034b7e791b5530fbb2924a9ec6b54` | observation-hut-interior (side window) | Side window shows path under two fallen fronds and distant white triangular marker; lower slot with wooden handle below; binocular bracket on main-window jamb as in B02; torch light on wall. |
| B06 | PASS | PASS | `edf113686af231ae5ceed4c26b15d8fe2d59c1c061d60a43b32efac6a6790341` | observation-hut-interior (lower slot) | Lower slot open onto gravel, fern frond and pale leaf in water; torch lies on bench facing the interior wall, valid for careful and quick arrivals. |
| B07 | PASS | PASS | `c77222a372031ac0a5c40916a1da6b278cc596216f4c4f92167c134a301336ba` | observation-hut-test-drain | One pale leaf pressed against the landward face of the dark stone (stone has a distinctive pale vein); no human or animal. |
| B08 | PASS | PASS | `54464191bdcbd02fa347d484050489cf3cbb5ba83dcdab05f77e1c0bdb02a330` | observation-hut-test-drain | Same veined stone as B07; one leaf caught on a twig, one clearing the outer edge, a third in front (prompt asks three). |
| B09 | PASS | PASS | `a59f65edafb62673d14f6631847ce59ff22078b4bbe7753027ba5397468cf6ec` | observation-hut-interior | Maintenance wall with two valley photos and a clear box holding a bent-thumb spare pawl. The model has a red five-spoke wheel, yellow beam and inclined green mesh screen, and its counterweight sits on the lever above its U-cradle. |
| B10 | PASS | PASS | `6ce6b82978349774d248fc140f4cf56e9e8bf79bdfaa094d2fcbc471ab34f5cc` | observation-hut-interior | The square counterweight on the lever end hangs clearly above the empty U-cradle, and the pawl hook sits beside the gear teeth, not in them. Matches "a little above its square cradle". |
| B11 | PASS | PASS | `20965af98849492f9d20ce14cad03914d17d9d51d58be01ecdb2249111f96d3b` | observation-hut-interior | The weight is seated in the U-cradle. The art-src crop shows the pawl hook engaged in a gear tooth and a five-spoke wheel. Valid on careful and quick arrivals, since both end seated. |
| B12 | PASS | PASS | `0c32397b933a8f253507b72098033ac5485136ebcc7114ddda837dc5452ae1f6` | observation-hut-interior (view: valley-gap-gate) | Three distant Gallimimus, each with one head, two legs and one horizontal tail (art-src crop), pass a fallen branch beyond the retaining wall and the braced service gate. |
| B13 | PASS | PASS | `22d801f4976450683e5f6c8a7899e6d71e940dea78bf732c5e9dda5210c2258c` | observation-hut-interior (view: valley-gap-gate) | Same retaining wall, square post and diagonally braced gate as B12, now empty. No animal. |
| B14 | PASS | PASS | `334dfbb18a765e8a269e5333b7334952a09fd911f0e2bf8d0f09e7c8f285c16c` | observation-path | Rear view of the olive hooded shell with the face hidden. Gravel shelf beside a low mossy retaining wall on the right, torch pool ahead, no animal or companion. |
| B15 | PASS | PASS | `33def55e4b352d68f5e263e71650da48ee17fb6b2a8f977430d0e05848906a9b` | observation-path | Cream triangle hangs from one remaining screw, with an empty hole and a cleaner patch on the post above. A concrete drain runs beside it, and exactly three short steps rise ahead (prose: "Three short steps"). |
| B16 | PASS | PASS | `1d6014a1bfd4f50f8714e94b329764c4029fa315129a0a40f685c000eaa3dc4d` | observation-niche | Closed red bag matches the board: centred cream cross, one short strap with a single rectangular buckle at bottom centre, long strap on side tabs. A plain unlabelled bottle stands on the niche ledge. |
| B17 | PASS | PASS | `3fdb996f9016ebd5bdd7ea51f4efd4c74203a86a4e6c57a4221b521746df0ee1` | observation-path (view: tour-road) | A distant green-and-yellow Explorer with red stripes stands on the raised road beyond a tall wire fence. The art-src crop shows no occupants. |
| B18 | PASS | UNCERTAIN | `d2f5acca458085770fe4b96e1644a271505aeb4a63b19c4bec7a31225706286b` | junction-shelter | See B18-1. Unlit cage lamp, conduit to a post junction box, intact bench, branch moved to the floor (the post-action state). |
| B19 | PASS | PASS | `45b3676f632726b87f68c6714708134bce12ab65cb2a3755e5166eb041dcd649` | junction-shelter | Radio matches the board: aerial top-left, knurled dial top-right, horizontal grille, side press-to-talk bar, braided wrist loop. It rests on a concrete bench slab with no person. |
| B20 | PASS | PASS | `76e1078d1697bf209f1b3322ca76b80cfbb79a6d1191440532acabd11a7e762e` | junction-shelter (view: ridge-stair) | Hooded figure at the shelter post, face hidden. Corrugated roof and concrete post match B18. The ridge stair ahead rises with its brown rail on the right, as in D01. |
| C01 | PASS | PASS | `f1b49127ec3f018983ff6d58f2475b00226fe8eab472fca5eaf9640f128e6694` | culvert-walkway | Water runs on the left below the rail and rough wall on the right, matching the prose. The nearer recess holds a shut valve cabinet and the farther one is empty, in the order the prose gives. |
| C02 | PASS | PASS | `cd05af18670533d87c3444b43fb45d60bb2652c613b8c6f0258f899d0ffab499` | culvert-escape-stair | The art-src crop counts exactly 6 treads (6 risers) from the narrow bottom landing to the grated ceiling hatch, matching "Six concrete treads". Handrail on the left; release bar at the hatch. |
| C03 | PASS | PASS | `f7e119df6f186ee1866144c44f1f83c62afa2bfb2f712b27a044d517874486b4` | culvert-walkway | Red/yellow/green gauge on the far wall, with water at the lowest band. Walkway and rail are on the right with water on their left, the same side as C01, C04 and C05. Leaves curl in an eddy. |
| C04 | PASS | PASS | `69e22ceb6526e41a5e7f69da91a8e6e4a2f39ce8deb9d344560abdcc2ba18b37` | culvert-walkway | Board lies diagonally from the handrail to the wall beside an empty recess. Faded painted arrow shows on the ankle-deep submerged shelf beyond the rail, with a leaf on the kerb. |
| C05 | PASS | PASS | `5fa799f1968baec8e884bad82a8f0b176ef53a8a6f60de17b74d223adcc0ccf4` | culvert-walkway | End state: board laid flat along the wall base and the walkway clear. Recess empty because the bag has been picked up. Hooded figure at the right edge with the face hidden. |
| C06 | PASS | PASS | `4a8e1289cc53d0b211d6bf808e32d9686050b1188f55b19500430a7ea03aabc0` | culvert-inspection-chamber | Cream door (hinges left, lever right, high pane, low shutter, kick plate) is near. A heavier mesh door farther along the same wall has its latch on the right, with a blank plan plate between them. The pane shows one cable drum (two flanges, art-src crop). |
| C07 | PASS | PASS | `01aa7f2b77232e3d8a7a369a05b2ee4c5bd63df0de2c3e52a90a4d4d20e5c67e` | culvert-inspection-chamber | Inside face of the cream door: hinges left, lever and keyhole right. The low shutter is slid partly open. Art-src crop shows the Dilophosaurus with twin crests and frill folded, rising behind the drum. |
| C08 | **FIX** | FIX | `575e0cd2b0c7d0c940afcc562032e874381dd5380b51745145b41d674f5f38dc` | culvert-inspection-chamber | See C08-1. |
| C09 | PASS | PASS | `40ee5c000f0ca2eb38b6783d3f28bab28f1fbdc7bdd8c9315c410f94df02ea77` | culvert-inspection-yard | High-slit view: one cable drum on chocks at left, mesh far gate (hinges left, latch right) under the overhang edge. No dinosaur, which is valid for both careful and quick arrivals. |
| C10 | PASS | PASS | `e430d1fb05cfd305dfaa028e20acdf5e9960185aa9b8c38f0ea0682467fb4112` | culvert-inspection-yard | Hooded figure beside the shut cream door, cropped at hip so the shell length agrees with the board. Same drum, and the same gate hinge/latch sides as C09. No dinosaur yet, which fits the start of the page. |
| C11 | PASS | PASS | `27a749530b26a6c5367cb15c238e82a2b4cef609698b57a3a62463795de87232` | culvert-inspection-yard | Frill fully deployed (green with rust-red radial webbing) and twin crests. Two legs and two small hands (art-src crop). The closed mesh gate keeps the C09/C10 hinge and latch sides; the solid concrete corner is at left. |
| C12 | PASS | PASS | `2993cb6ae206c5aba0b27fe993c0b27822a201ca0d811195539c6493ed530878` | culvert-yard-corner | Wide mesh gate (same design and sides as C09–C11) looks onto the level service lane. A narrow tubular pedestrian gate beside it opens onto a stair with a fern at its foot. Both are shut and no animal is shown. |
| C13 | PASS | PASS | `560c0806f800633713c48ffed906e936682c164f332ab87f347ffcd906b5b60b` | culvert-pedestrian-stair | Stair rises beside a boundary wall on the left (the service-lane side, matching C12) and a vegetated bank on the right. A fern rests at the bank foot, the cleared state. No player is shown (the prompt asked for a rear view), which is acceptable but noted. |
| C14 | PASS | PASS | `43760ec1c960ffc36ce945b38ecb7940aad3cba12a1a0a68380d46b4605a1242` | far-inspection-yard | Empty concrete pad and a closed grey tubular gate onto a gravel path. Pale blue break in the clouds; no animal or person. |
| C15 | PASS | PASS | `f21783ea522747734d03ce4a409c3a1cd389eb94007a7bc7ff32ea79f326fc22` | relay-path | Branch spans the path from ground to rock. The art-src crop shows its end stopping short of the sealed grey conduit. A tall fence sits on a separate lower alignment, and a hooded grey cabinet is in the distance. |
| C16 | PASS | PASS | `80fc4e23eac07a6bc8c7f3d820a213004be5bb6f959075e9b349180ae7e0e29d` | relay-ridge-vista | A pale band under storm cloud; a small distant visitor-complex roofline among the trees; no people or animals. |
| C17 | PASS | PASS | `2b41fc2a605ae27959aa1fc021176ae2f9d53237229e31b351ec9f86dbd1fb51` | relay-ridge (view: weather-station) | The station matches the board's three-quarter view. The west face (left) has the louver north of the cream door and the window south of it, and the guarded catwalk has its gate at the bank end. The south door's stair has 5 treads below a landing (upscaled crop), with a hipped roof and aerial. No people. The cabinet's hinges are left and its lock right. |
| C18 | PASS | PASS | `0cf9413ef953be240e43797e6e3289fcdd44b6344a2ac3e966b8084e5e8bd350` | relay-ridge (view: weather-station) | Same station orientation as C17. The crop counts 5 treads below the landing; the cream door is shut. The hooded figure at the left edge is seen from the side and back with the face hidden. |
| D01 | PASS | PASS | `3ad06c937b82b6ec6b5ee83e6b513494a9c52aedc62b6d8d03169654360356a2` | ridge-stair | Rear view: olive shell, khaki trousers, two dark brown boots on successive treads. The player keeps to the left edge while water runs down the centre, with the brown rail on the right (7 risers to the first landing). The bag is hidden under the shell. |
| D02 | PASS | PASS | `198bc87f09bc01ca97e23c7596b40a9ab643af516ec06955d73e7a7bf409fe08` | ridge-path | Rock wall inner (left) and copper-brown rail outer (right), as in D01. Roots spread over the outer edge, with a hairline crack beyond the post (art-src crop). Distant fence poles and the stone alcove arch show ahead. See the note on the tree's side. |
| D03 | PASS | PASS | `be9b6365a4e5b4563c20c3937b6c23adbd7b2966a4b7f004f7e1680413c4dbcd` | ridge-footbridge | Stone alcove with a bench at left. The near concrete footing carries a bolted bracket, and one rail runs on the left side of the bridge. Leaves gather on the last board before the far rock shelf, above a brown rapid. |
| D04 | PASS | PASS | `9b8ff7d6f1792d8d478525239ab00e465c9990e94b768d8825086d85c228ba57` | ridge-footbridge | First-person view across the boards with the rail on the left, as in D03. The far footing bracket is on the right, and leaves lie at the rock-shelf edge. No player is visible (the prompt asked for a rear crop), which is acceptable. |
| D05 | PASS | PASS | `326f9e9ec90353e394ff2ebcb87684e1d3e7dae18960d3aaaa2330121a388689` | ridge-valley-bend | Grey-green 1993 Brachiosaurus with four grounded legs (art-src crop), high shoulders and an upright neck, browsing a branch. Its tail is held clear of the ground. The stone-lipped path is at lower right. |
| D06 | **FIX** | UNCERTAIN | `75b7600577a3b58c8ac870b494c67a2e8cd1e8979c32168bcd3e43f4aa3eb448` | ridge-valley-bend | See D06-1. Four legs with one hind foot lifted mid-step, walking away from the path. |
| D07 | PASS | PASS | `57b557b32adf606d46c46bee817255ae6a65ac5cde6b93c3caf91424b27aa704` | ridge-path | The root plate has torn out at the inner (rock) side. The trunk rests on the outer rail and the crown hangs beyond it, leaving a crouch-height arch. The inner rock shelf with its puddle and fern runs around the root end. |
| D08 | PASS | PASS | `7950705d11070c2807d4a815676c3ad498d8c903b53c37516ba8b2876b2dd6ee` | ridge-path | Same tree as D07, viewed closer: roots at the inner wall and the trunk over and on the outer copper rail. Fern and puddle on the inner shelf match D07. |
| D09 | PASS | PASS | `64a910d6b5da39f40544693d82549b3f0c0827399f7e01951404bf1f386a67ff` | ridge-path | Reverse view from beyond the tree: rail now on the left and rock on the right, as expected looking back. The root plate is on the path, and the fern and puddle shelf appear on the far (approach) side. Consistent with D07/D08. |
| D10 | **FIX** | FIX | `10b423f77db07211fbc8f605855ae15f1403d6d32680a211943f985f9a66890e` | ridge-screened-bank | See D10-1. Three Gallimimus below the stone wall with a fence line beyond. |
| D11 | PASS | PASS | `47bc8cb1e6ad868b5003df12182178b143753f63e941d4908892d2e2fe440f53` | ridge-pedestrian-gate | Closed bolt latch on right post, hinges left, 6 vertical bars; leaf trapped under the bottom rail as prose says; stair beyond descends (parapet coping steps down away from gate); no animals or people. |
| D12 | PASS | PASS | `4fd343b47915da58611789d959eddf90d5dbcf0456860ad41828153ea22d9165` | ridge-pedestrian-gate | Narrow barred gate at right (6 bars, hinges left, bolt right, same as D11); broad double service gate at far end of grassy lane; no dinosaur or human. |
| D13 | PASS | FIX | `5b4d3f7de41906da10b43c26b2fe48e18d89a547cc11753a2b4fdeaee6038fcf` | ridge-pedestrian-gate | See D13-1. Otherwise correct: rear-view player in olive hooded shell, khaki trousers and brown boots descending; gate closed above with hinges on viewer's right (correct mirror from the far side); grey gatepost at lower landing. |
| D14 | PASS | PASS | `7ff78a23b76b7ddf2e03c2de50174227c39bc2e50c338371ede14e8a717c762b` | ridge-relay-path | Grey gatepost at left, knee-height sealed conduit along gravel path, separate fence line downslope at right; broken branch already moved to the bank (matches prose). |
| D15 | PASS | PASS | `29a8fbd2316dbe49574c2167ac09baffbec766d0bc7ea1606a4eb5c83a65566a` | ridge-relay-path | Distant pyramidal-roofed visitor complex across rainforest at first light; no people or dinosaurs. |
| D16 | PASS | PASS | `cb66aba35bd047ca0a29c8fa0c65ab83b6ad13518bdb3c7f9667d05fdc149a98` | ridge-overhang | Bag matches board (cream cross, single black strap with one buckle at bottom centre, shoulder strap on side tabs). Radio matches board (aerial top-left, dial top-right, grille, PTT bar on left side, wrist loop). |
| D17 | PASS | PASS | `5c325eefd02a95d7fb89e98d93254abf36d21ea9a5e9f84e2b78aef3e896ab7c` | station-exterior-distant | Station from ridge: west face louver (north), cream west door, window (south), guarded catwalk with X-braced gate. South door with landing + 5 treads (counted on art-src crop). No shoring blocks (correct, unshored). |
| D18 | **FIX** | PASS | `88476f0cbe48e575b9c57dd4b622c6f7154f16eb037c53e270a5cd88ddad140a` | ridge-relay-cabinet; station-exterior-distant | Rear-view hooded player beside grey relay cabinet with corrugated hood. Station below shows louver, west door, window, catwalk, south door and stair on the same faces as D17. |
| E01 | PASS | PASS | `36a7aca44a617e811db3353ea4132f587103505c391b4d82f717b30938723e54` | station-upper-room | Tomas's right leg rests on the stool on a folded dark coat, with cream wrap above the boot and laces loose. It is his near leg: he faces viewer-right, and his right arm is on the near armrest. Left boot laced on floor. Lin points at the stair card, which shows a drawing only, no legible text. |
| E02 | PASS | PASS | `210a204278d29daaabcf5c5a1b6b70eaf8e33b2fa1fac9ce2b78bbeb904f85ad` | station-west-ground; station-south-stair | Lin crouched beside two identical notched blocks on dry rock; stored stack under the building; stair has no installed shoring. Six horizontal boards are visible; the top one, at floor level, is read as the landing edge (landing + 5 treads). |
| E03 | PASS | PASS | `77c093b73c092641f4ec7b3958502b7dd477196af6a0b1cc67730d088c2c57f1` | station-south-stair | Landing + 5 treads (art-src crop). West window and catwalk at left on the correct face. Washed footing with dangling roots at lower right. Two blocks wait off the load, not installed. |
| E04 | PASS | PASS | `8260f23f516d562b71d19f4dc2a65bacecbd817efbedbf90e4e2679d2c202039` | station-south-stair | Two identical blocks side by side on one rock, long axis parallel to the bottom bearer, end grain to viewer's right, bearer tabs seated in the notches. Lin crouches outside the stair; nobody is under it. |
| E05 | PASS | PASS | `466a0e386152e4824e1fd3e8b8f0285ee9d9957c6fac40cdd5391b2ba97c7e84` | station-south-stair | Front (south) view: landing + 5 treads, with the bottom tread/bearer seated on two blocks parallel to it (end grain right, matching E04/E06). Door closed: para 1 has Tomas at the doorway, but para 3 has him step back, and E09 opens the door, so a closed door is acceptable. |
| E06 | PASS | PASS | `e45322b892dde9a38f201106c39b3fc2de40f2cd54c4252ec6115f83fc7861c3` | station-south-stair | Close front view of the bearer in two block notches on rock; block orientation matches E04/E05; no people or tools. |
| E07 | PASS | PASS | `6d1d383da293cd653a00cce16b5aedb4fc5fe6f60091878955cedea9aa316978` | station-south-stair | Lin stands well to the side watching the blocks, which are parallel to the bearer and seated in the notches. Testing worker and Tomas are framed out. |
| E08 | PASS | PASS | `81acbc230167d9e1d850cb557fe541c3175966d13fe3561546b4655d4ed0a679` | station-upper-room | Traced from the near-armrest arm: the near (right) leg rests its heel on the folded coat on the stool, with cream wrap and loose laces. Left boot laced. Red bag on desk matches the board. |
| E09 | **FIX** | UNCERTAIN | `789e0b22dd1cb09c64749c4f5ae13e13d2ba36910d865bb339f74c19954623d7` | station-south-door | See E09-1. Identity is correct, the door hinge side (right) matches E05/E10, and Lin is on Tomas's right as E08 specifies. |
| E10 | **FIX** | FIX | `a16cae030b5df6280a872838cdc4766e58752fee3fb1c5e68f0ddd086fac6af9` | station-south-stair | See E10-1. |
| E11 | **FIX** | FIX | `adce2a82fdd8fc738246288d055b2a914bd7d5536349b35689cce0048b8e9e82` | station-south-stair | See E11-1. Otherwise correct: wrapped right boot held clear above the middle (3rd of 5) tread; Lin on his right. |
| E12 | PASS | PASS | `b75fcab460de7ec7466a38afed3bf70675e1e41a77e2a5741cd5d1a743b637d5` | bank-path-bench; station-exterior-distant | Wrapped right heel (viewer's left; he faces viewer) on low rail on the folded dark coat. Background station shows the SW corner (hip line), the west face's louver, door and window, and the south door open on its catch, as prose says. |
| E13 | **FIX** | FIX | `fd6db2080b5a1391944d4f428a97dd3defd6788f459ebaac24baa2718c4ea7e7` | bank-path; inlet-shelter | See E13-1. |
| E14 | PASS | PASS | `21c1aae22d2c1332b6744af2637d3bdf843e5647ccd1a29ac8b1029239153075` | inlet-shelter; inlet-gantry (background) | Mara matches the board (curls, amber round glasses, rust polo, olive cape, watch) and holds the muster sheet in a clear sleeve, no legible text. Tomas's wrapped right ankle (viewer's left) is raised on a stool. Yellow gantry beam visible through trees; no player, no trolley. Minor: the stool cloth is olive here, where E01/E08/E12's folded coat was dark navy-grey. Not a story contradiction. |
| F01 | PASS | PASS | `40d305254b4fbcd4c033e1c730df84f913ea156a0648751c4733b7ad71014733` | station-upper-room | Tomas's near (right) leg rests on the stool coat with cream wrap and loose laces, his far hand gesturing. Lin takes the card from its wall clip. West door closed. No player face. |
| F02 | **UNCERTAIN** | UNCERTAIN | `44e73760d3f0a5c41d7a262352fba51fd35a45bef4bd1fc9acddcc48d4b32e6c` | station-west-platform | See PLATFORM-1. Otherwise correct: louver north of the cream west door, window south of it, diagonal braces to concrete stilts, collector ring and bent frame leaning at the X-braced bank gate. |
| F03 | PASS | PASS | `d3a0700c1be3e2b669cf7cd36a69f415a2ba48430b7898433d4e54c6070ec115` | station-west-platform | Lin crouched inside the rail pointing at the collector-ring frame, whose near end touches the trolley wheel (matches prose). Trolley: green bed, two cream slots, grey U-handle; red lever on the pusher's left, matching the board (see TROLLEY-1). |
| F04 | PASS | PASS | `c1f1754245a20608ea0cc1315652b151f165476c8779d1eeeba7d064caf41203` | station-west-platform | Lin inside the guardrail rotating the frame. Catwalk projects from the west door (louver north, window south) with rails on both edges and the X-braced gate swung open at the near end. Lever on the pusher's left (board-consistent). |
| F05 | **FIX** | FIX | `90b76caa6fbc4b801674ed4c1fb8af8005f28ac20e6f7c798285c1e3e8ddca3f` | station-west-platform; station-exterior-distant | See F05-1. Otherwise correct: two cream slots, four wheels, no seat, linkage to rear wheel. |
| F06 | **FIX** | FIX | `488826d56db9763ffbb20878c91a3a51fbd3d243807b26d6418f10907b453042` | station-west-platform; station-exterior-distant | See F06-1. Gate is open and the gravel bank turn lies beyond, as prose says; no seat or people. |
| F07 | PASS | PASS | `4fe41c96b7ee5c290a31f0676fec2ef4ee224429bdc2a5dbf046eb7447f1f2a1` | bank-turn; station-exterior-distant | Empty trolley, four wheels grounded, no seat, lever on the pusher's left. Station seen from NW: north cream hatch with a 4-rung ladder (crop), west face louver, door and window, and the catwalk projecting west to a closed X-braced end gate. |
| F08 | PASS | PASS | `60320a30b14ca3b533db2bf3516e64dcd95f8c471980a7486c2ed5b1d1371ea3` | station-west-platform | Lin lowers the grey seat, whose two locating legs enter the two cream slots; a loose bolt lies on the bed; lever on the pusher's left. Fingers and hands are anatomically sound. |
| F09 | PASS | PASS | `2fdd9e66ddfe9a7be5837577052fff8cefcf1b2957d041583b9eb96cdcf1a750` | station-west-door; station-west-platform | Tomas faces viewer; his wrapped right boot (viewer's left) hangs clear above the floor while the left boot is planted ("His right ankle hangs clear"). Lin supports his right arm. Seat is secured. Lever on the pusher's left. |
| F10 | PASS | PASS | `88e2e842a104db990a28b23b04886db0be4461321a37f5461ef99a1fa5cbd12a` | station-west-platform | Tomas faces the direction of travel, with his right leg (viewer's left) along the flatbed on the folded cream blanket, wrap and loose laces visible. Lin walks at the front corner. The open X-braced gate is folded back along the left rail. Brake lever is occluded by Tomas's left knee and arm; both visible upright sections show no lever. |
| F11 | PASS | PASS | `306a9e70e9c23e10fc6cc42669df86edbdeb5193cb286ef4bc457690e50123d2` | bank-path-bench; station-exterior-distant (roof) | Lin stands at the rear handle with her left hand on the red lever (pusher's left, board-consistent). Tomas's wrapped right leg rests on the cream blanket with loose laces; fixed timber bench at left; four wheels. |
| F12 | PASS | PASS | `55b21e6cb9eb19b2a7e4dfb1b694276e1d609a1049ff80a92074a50ca4b3eeb8` | equipment-bay; station-exterior-distant | Trolley with seat at a timber wheel stop, handle beside the wall, lever on the pusher's left. Background station from NW: 4-rung north ladder (crop), louver, west door, window, catwalk and closed end gate. No Tomas or player. |
| F13 | PASS | PASS | `fe4319e76c4ea57bfa1143dc6775999ce64d8a580b258e3de0f7de62bb9e1f12` | bank-path; inlet-shelter | Tomas faces right and Lin is on his near (right) side holding his right arm. His wrapped right boot is lifted clear of the gravel (crop shows a gap and shadow) and the laced left boot bears weight, as "He uses the good foot" says. Shelter with bench ahead; no trolley. |
| F14 | PASS | PASS | `6c4e6531133e925a81d019987e52ac6dbdc9cb713f5bcb366690195247d35894` | inlet-shelter; inlet-gantry (background) | Mara kneels with a checklist that has no legible text. Tomas's wrapped right leg (viewer's left) rests on a stool on the cream blanket. Lin beside him. Yellow gantry beam beyond; no trolley or player. |
| G01 | PASS | PASS | `61c7d2424570eb357f559f65e4339a188057f48b1c4035acb805357b551512ca` | inlet-gantry; inlet-shelter (viewpoint) | From under the shelter roof: two grey piers, single yellow beam with hoist hook, red 5-spoke wheel (crop) on the west/landward-approach pier, and the green mesh screen between two parallel inclined rails, raised above the water. No boat or people. |
| G02 | PASS | PASS | `6d045947a76e7b0ec651e63cb860232cd5923f2db9bcea551635b7904a0944cc` | inlet-gantry | Lin standing on the west pier clear of the screen track. Red 5-spoke wheel and gearbox, green mesh pedestrian gate, timber approach and bollards match the board. Screen raised above water between inclined rails, same as G01. |
| G03 | **FIX** | UNCERTAIN | `bcabf7b45a7923aa2decf5448bfae88801fd895140b1a981194efbdf6b32fa8e` | inlet-gantry | See G03-1. The wheel has 5 spokes, the ratchet wheel and empty U-shaped cradle on the post match the board, and no hands are near the parts. |
| G04 | PASS | PASS | `12ff2eb7f855842a776ef38783cbf47422ce7e0b5785fdf20cb9de206d9f3a6c` | inlet-gantry | Screen poised above the flow with a clear gap at the water (consistent with G01/G02 from a lower eye level). Pale leaf at the dark rock, loose twigs, red wheel on the west pier, no people or boat. |
| G05 | **FIX** | FIX | `a6c19ac21288eafc3009836aceb3a4095f4f07842d1f7410b2c97752575419e4` | inlet-gantry-mechanism | See finding G05-1 (pawl-lever pivot geometry differs from G06/G12). The weight hangs above the U-cradle and the pawl is near the teeth, matching the prose. |
| G06 | PASS | PASS | `131f9f18163d7c37cf0ca03aa5b3ae60606135bfecf3495326228c7ee6bc061c` | inlet-gantry-mechanism | The square weight sits fully in the U-cradle and the pawl tip is in a ratchet tooth. The screen is out of frame, so closure is not implied on either `outward` state. The lever on a bolted pivot plate matches G12. |
| G07 | PASS | PASS | `99437ba06cbe5be30edab1bc8a5def9831892f3b1ac30a068fcb7f50afe57caf` | inlet-shelter | Tomas faces the camera. His right (viewer-left) foot is held clear of the ground, with a cream wrap above the boot, open upper eyelets and trailing laces; the left boot is laced and flat. Lin is on his right and Mara on his left. The yellow beam shows beyond the foliage, with no boat or trolley. |
| G08 | PASS | PASS | `7ab37496728841435a769098ab89292d316361a7606694323d652609c46ecdac` | inlet-gantry / inlet-shelter | Bench at the left edge, empty quay and no people or boat. The red wheel on the west pier has 5 spokes (cropped and counted). The screen sits between the inclined rails, with its lower edge under water, so the debris gap is not contradicted. |
| G09 | **FIX** | FIX | `3d6e1b78e34d08af8d8a15026638ddc266c841a530f6e54d968f61ddb6e8bf88` | inlet-pier | See finding G09-1 (dark leather glove and beige sleeve instead of the olive shell). Radio geometry is correct: aerial top-left, dial top-right, PTT on the left side, wrist loop at the bottom. |
| G10 | **FIX** | FIX | `ba68b3ce0a1ba0773edcbe3767044e20abe82fe3e13ab03ef11541f5eba1dc7e` | inlet-pier | See finding G10-1 (near gunwale and rubrail of the aft deck missing; Mara half aboard). Tomas's handedness is correct: the wrapped right foot is lifted clear and the left boot is on the deck. |
| G11 | **FIX** | UNCERTAIN | `6a4244d80d8dcd25063defd58513dec32c71eb5e7d24970f82ead5c1d2e6655e` | inlet-pier | Three aboard, with the rescue bag in Mara's hands and Tomas's right side on the folded blanket. His ankle is hidden by the gunwale and blanket (occluded). See finding G11-1 (wheelhouse door missing on the side that shows a door in G10/Z08). |
| G12 | PASS | PASS | `ffc58f2ead4dfbef16f9515816c0762ad67224fcaf624e188069fedafc05890c` | inlet-gantry | The 5-spoke red wheel (counted) is on the west pier and the weight is seated in its cradle. The pedestrian gate is on the timber landward approach. The screen's lower edge is cropped by the parapet. No people or boat. |
| M01 | PASS | PASS | `6639d6285b1fa5b33d5ded72ce112fec163aa2e355a709b9fbc029aba3a97500` | junction | Culvert on the left (walkway with handrail and channel), roofed shelter with bench and lamp in the centre, concrete stair on the right: about 7 steps to the first landing, matching M03's "seven concrete steps", with a brown rail on the right. |
| M02 | PASS | PASS | `1aab08f7d2f06b0349ce368bfc6d11b30c825929dc375b02d1b4f92e94bfa1af` | junction-culvert-mouth | Red/yellow/green gauge on the near (channel-side) wall with water at its lowest band. Handrail on the channel side and inspection recesses in the right wall, as the prose describes. |
| M03 | PASS | PASS | `2581ba2d68aa8ec427ceb946b6f125067bf694d8901467e656b4a607eef48e9b` | junction-ridge-stair | About 7 wet concrete steps to a landing, with a stone curb on the left and a brown pipe rail on the right (same sides as M01/M07). Pylons and cables in the distance. |
| M04 | PASS | PASS | `5529746272044681cd2f41a649c5d14a239f557bd2470c1f8c7fc0a76d9c993b` | junction-platform | Two wet boards, the near right board visibly raised or loose at its near end. The upright pipe rail has 3 posts and an elbow at the near corner. Dry concrete approach in the foreground. |
| M05 | PASS | PASS | `7b038a7cc7b4f16f99d62363285cfd1b2517cb5099e33c94f43a5055bc86c8b5` | junction-platform | Split support beam under the boards, seen from the concrete. The rail is bolted to a separate beam, as in the prose. Twigs in the torchlight. The rail layout matches M04. |
| M06 | PASS | PASS | `2c4781a6ab5f857f7e47cf4fa7747a36eb9f7406cfb1ac3f71f3753190050a2a` | junction-shelter | Radio geometry matches the board (aerial top-left, dial top-right, PTT left). Note: the radio lies on the bench with no hand, which deviates from the prompt but not from the story. The background (railed upper ridge stair and reflective wet slab) is plausible but less specific than M07. |
| M07 | PASS | PASS | `38ef5ec8bca52fdd8c102136aa73a276fc565c10514c3f16bea5b8f0321d34a1` | junction-shelter | Empty bench, the same caged lamp and conduit-switch box as M01, the culvert with its gauge on the left and the stair on the right. |
| M08 | PASS | PASS | `88de10f0d1d8b6664fb0f9958b5a13a7263ac8f7795b4b476150a8403edbf998` | junction | The same layout as M01 under a lighter pre-dawn sky. The central slab is empty. |
| P01 | PASS | PASS | `bcd580830ecde5e819910e1e36db497409b0e6ed87c42edee47316674a8c64b0` | bus-shelter / south-stores-exterior | Mara seated on shelter bench, olive cape, rust polo, amber round spectacles, black rubber boots, watch on her left wrist as on board; four-space cork board visible through open stores door. |
| P02 | PASS | PASS | `be8fe989417df8428469ba61a6bef3580cb2a1192182974be13a863fd61905cd` | south-stores-office | Mara arms crossed (hands traced, five fingers, no merge) beside cork board with exactly four blank spaces; boot shelves behind. |
| P03 | PASS | PASS | `7af97b8552a0824616ed9d4d86d52ec0fbbb166746dccbcff2ee22b3191d1def` | south-stores-office | Two matched orange radios on desk, each with aerial top-left, dial top-right, upper grille, PTT bar on left side and wrist loop; Mara's hands both five-fingered, watch on her left wrist. |
| P04 | PASS | PASS | `9ea7e58528ed7ba18f97a59809fb4594e8a2d0a90350a947d1ddbc340239fdf4` | south-stores-office (doorway to yard, fence beyond) | Map held by tins on a crate, no legible words; fence lamps still lit (power fails only at P08). |
| P05 | PASS | PASS | `070c6ba45bf55b22f416a3026eda653a6848f9851a26b6a120c011f0b5d6240f` | south-stores-office | Mara pinches a plain staff key between index fingertip and thumb (crop checked); booklet shows only pictures. |
| P06 | PASS | PASS | `55040e950937a8ac293dc061167d1cfd3f6ca219ec14e7514142a467e93ca141` | south-stores-office | Held radio and counter radio both match board geometry; red bag has one cream cross, one black buckle bottom-centre, one long strap. |
| P07 | PASS | PASS | `38fa01547c6a091e8b77b3116cdf6f98c3e1ae9aac867cdde02eb5cbd1255ffb` | south-stores-office (outer doorway) | Radio in Mara's right hand (no watch on that wrist, consistent with left-wrist watch), aerial top-left, PTT left. |
| P08 | PASS | PASS | `7e8b970ef9718e1eed1a52517efa6adadbf05214038d21dbc038bc5549b58acf` | bus-shelter / south-stores-exterior | Rear-view hooded player; awning lamp and stores exterior lamp dark and fence discs blank, matching "the yard lamp goes out". |
| P09 | PASS | PASS | `f7696386fb6ac9ea5699274332acdede9367f1801219af330b5611a820e73394` | south-stores-office | Battery lantern lit; radio held to ear in right hand; hanging tan cord traced to cape drawcord, not the radio loop. |
| P10 | PASS | PASS | `6bafb706f4dff958f196331764e597544a407efae0302cb8bc4774dc54bec356` | bus-shelter / south-stores-exterior | Mara and rear-view player under awning; fence posts now unlit and only the office battery lantern glows, consistent with P08–P09. |
| P11 | PASS | PASS | `bc5444f8f1d3e5192642e85c0bf8282fbed0a0407763bfb9762462fe16ff9204` | bus-shelter / south-stores-exterior | Mara crouched at muddy road edge; hands traced (five fingers each), watch on far/left wrist; player out of frame as prompted. |
| P12 | PASS | PASS | `9be75877cd0dd5df53915d8727b3a0b97d26aff3f13ef1b9be111f545f2e693b` | south-stores-fork | Lit louvers (Mara's lamp) left, annex with cream door ahead, fern path right toward a raised hut; no bag visible (rear view, worn under shell — same as P08/P10). |
| R01 | PASS | PASS | `e021a72d48e7a8c2082a752f8bb254f7d471f5af2cd5ed3b6ee755704bf87c78` | relay-cabinet / station-exterior (distant) | Closed cabinet with 2 hinges on the left and a keyed hasp on the right, on two posts bolted to rock. The station below matches the board's three-quarter view: louver north of the west door, window south, gated west catwalk, south door with its stair, hipped roof and aerial. |
| R02 | PASS | PASS | `d7a736bd48e455d9598c9d844c4f68cc6d46a1be14340b300f79c223ac8d9368` | relay-cabinet | The door is open on its left hinges (consistent with R01). Handset on its hook, battery box with mechanical indicator, and shore radio under a hinged cover. No legible text. |
| R03 | PASS | PASS | `ad4d260ef274c82d5c6297a963d62d88e6660b6cedac292b20365969db95b85a` | relay-cabinet | Close view of the shore radio under its clear hinged splash cover, with three knobs and a microphone. No people or boat. |
| R04 | PASS | PASS | `a202e2a1c1102e373189d9e088610817616806d7fb57cb472aaf98856881ba7b` | station-exterior-south | 5 treads (counted). Runoff and washout at the lower east (right) footing. Unshored, with a block stack stored under the west side (E02 prose confirms a multi-block stack). Gate at the west catwalk end blocked by the fallen gauge frame. |
| R05 | PASS | PASS | `095cafdb6f4d1261a736a4dc0fbbaa7c6a3ddfa7c39964fdde95113d4d59c195` | station-exterior-northwest | North hatch with a 4-rung ladder (counted) based on rock. On the west face, the louver is north of the door and the window south. The trolley has no seat; its red lever is on the pusher's LEFT (board baseline; the text says right). X-braced gate with the fallen frame. |
| R06 | PASS | PASS | `afd58f9180f356c877d7ebd3a0fbb56f56e4cd93beaadad11544f313f9305509` | station-exterior-north | 4 rungs (counted), base on broad rock. The vine hangs over the upper RIGHT fixing and the upper-left bracket is clear, as the prose requires. Hatch hinges are on the right, matching R05. |
| R07 | PASS | PASS | `f33f601d3491d6b39d39414b289b1362ae4fdbce8c4d315971b6ab4deb64e79f` | station-exterior-north | Close view of the right ladder rail's top fixing: a rung runs off to the left, and the plate with two intact bolts is rust-stained. The vine is pulled aside to the right. Cream hatch frame above. No people or tools. |
| R08 | PASS | PASS | `935b07564da82c83dca0f19bdb4f6a8faf85866ce4d7c56a7965f5cc755d40f2` | station-interior | Tomas's right (viewer-left) leg rests on a folded coat on a stool. Cream wrap at the shin, upper eyelets open, laces trailing (cropped). Lin is by the desk of forms, with bob, earrings, cobalt jacket and black boots. No player or Mara. |
| R09 | PASS | PASS | `bd9ee563535341abd85174b984dbbc45a73ed0b9024a6928be69a92f5b4cc76d` | station-interior | Tomas makes an open-hand gesture with his right hand. His right leg is wrapped, on the coat and stool, with laces loose (cropped). Lin is seated and listening. The cream door at the left gives a clear path. |
| R10 | PASS | PASS | `006c119a56eeaf90cebe9afdf034a58b6ea044e2896f33508cf7f7f4c23dcfcd` | station-exterior-south | Lin stands inside the cream south doorway. The door opens outward on right-side hinges (as in R04). 5 treads (counted) and a washed east footing. No Tomas or player. |
| R11 | PASS | PASS | `335a6a37fe05061c2e47c627fc219bd329ccd1b3444a942cd6eaf5f04ec5300e` | station-catwalk-west | Seen from the bank gate looking east: louver left (north) of the west door, window right (south). The trolley has no seat; its lever is on the pusher's left (baseline). The fallen gauge frame lies against a wheel near the gate, with rails on both catwalk edges. |
| R12 | PASS | PASS | `9300fd44df54cb4f9055d44b0be63c0d5ab27bd63a3013736156de83d3a0f916` | station-interior | Closed red bag with cream cross, single bottom-centre buckle and long strap on side tabs, matching its board. Tomas's right leg is wrapped and unlaced, on the coat and stool. |
| R13 | PASS | PASS | `37f6143e2e77fe3d5a38586d06291d5786db78760972df89fcdc35a8a1c1a7bd` | station-window-view / inlet (distant) | Hooked coast and channel. The yellow beam stands on two posts with the piers mostly hidden. No boat or people, consistent with "cannot yet see the screen's track". |
| R14 | PASS | PASS | `afed06381539a71519a053c01046507b03ae50efaa1835615bf57d02cc35e12a` | station-interior | Tomas faces left in three-quarter view. The wrapped leg passes behind his left thigh, so it is his RIGHT (cropped). Laces trailing, foot on the coat and stool, open-hand signal raised. On the back (west) wall the window is south of the door, matching the board. |
| Z01 | PASS | PASS | `9baaf925f739e71ebabdb8bb674d8221cbf652cdffbad0f4af7ee2701ca49b02` | stores-office | Mara with amber round spectacles, curls, rust polo and olive cape. Watch on her left wrist, battery lamp, louvered window. The muster sleeve shows only checkmarks and scribbles (nothing legible). |
| Z02 | **FIX** | FIX | `74091605d65052d0057433cef4591effaf274bc8471050b7882d28cb870e59b8` | inlet-gantry-mechanism | See finding G05-1 (same high-pivot lever as G05; differs from G06/G12). Otherwise valid: 5-spoke wheel (counted), weight hanging above the cradle, pawl tip resting at a tooth edge rather than engaged. |
| Z03 | **FIX** | FIX | `ac37307b158d3e66fb8cf041bc375f1ff4910fc046fc1c1fb60cc1b603ec70ad` | culvert-interior | See finding Z03-1 (arched barrel vault and round outlet; the culvert is a flat-roofed box section in M02, C03 and C04). |
| Z04 | PASS | PASS | `c0e283d507b83a639a88b1f522832fcbff89817a9ee543b6b7374baf39568fdd` | service-lane-gate | Closed double mesh gate across an empty broad lane, with the pedestrian path behind the fence on the left. No animals or people. Generic enough for both the C12 and D12 arrivals. |
| Z05 | PASS | PASS | `5ee6ba860730f164b3c3278728900e95ea02999e6bd21106e253034267e618a9` | station-interior | Tomas faces the camera. His right (viewer-left) leg is wrapped and unlaced, resting on a folded blanket on a stool. Lin sits by the window. No Mara or boat. |
| Z06 | PASS | PASS | `0067ebe989f8768ceda195d58d085291aba85b33ad803a8b38b0e0ad6e7fea3d` | upper-bank-refuge | Concrete refuge with an open doorway onto wet forest. Mara (watch on left wrist), Lin, and Tomas with his right leg wrapped on the blanket and laces loose. The red bag on the bench matches its board. No boat or trolley. |
| Z07 | **FIX** | FIX | `8cb2b00096435e49e59ac8cfa054add6ea30fd0208d201e2e80e27c9f3ca82af` | inlet-gantry | See finding Z07-1 (the screen is drawn lowered into the water, but the G01 and G03 arrivals come before the screen is lowered). 5-spoke wheel (counted). Empty recess with no boat or people. |
| Z08 | PASS | PASS | `59225e537b9c774201e5dffd6c7bfa0913e6d63c2b9a46abe8112bd1fe91e63c` | launch-underway | Tomas faces right; the near leg carries the cream wrap and unlaced boot on a blanket stand, so it is his right (cropped). Continuous green rubrail, stern outboard, bow amber light and a cream wheelhouse with dark windows. No captain. |
| Z09 | PASS | PASS | `0ce617969eb9e93e920ae2132469c2b51ba7deaa655209fb09d6537d4607be69` | inlet-shelter | Radio leans against the bench leg on wet concrete, with geometry matching the board. The distant gantry screen is lowered, which is valid for the single arrival from G09. No people or boat. |
| Z10 | PASS | PASS | `7d876c18a4537dc21da2988a6730c35a6702caaa6428e582b80e37c2ffabd894` | launch-underway | Tomas's legs splay from a frontal pelvis; the viewer-left leg is wrapped and unlaced on the blanket, so it is his right (cropped). Mara raises the muster with her far (left) arm, watch on her left wrist. The muster shows only checkmarks and scribbles. Clear late-morning light. |

---

## Doctor Who · The Last Broadcast (`stories/the-last-broadcast/`)

Final: PASS 130 · FIX 30 · UNCERTAIN 0 · UNREVIEWED 0 (of 160).

### Findings from Pass 1, with second-review status

#### A01-1 — FIX — images/A01.webp (sha256 7b7f15673017a2ccee657bae9f2c0aeb936d0512c7552895de56e06538c31eba)  _(from doctor-1)_
- **Second review:** CONFIRMED
- Region: centre of frame, the concrete steps below the relay's green service door (about x 540–690, y 370–460 in the 1200×800 WebP).
- Observation: four risers lead up to the door landing.
- Expected: three risers, as on the relay board (hero view and south elevation) and in A12, which shows the same steps up close.
- Smallest correction: remove one tread so three risers lead to the landing; keep the handrails.
- Confidence: medium (distant view, but the treads are clearly separated).

#### A02-1 — FIX — images/A02.webp (sha256 2747de662977bed5c993e7480a8863ffba7745698570c59aa2646895bfab361f)  _(from doctor-1)_
- **Second review:** CONFIRMED
- Region: lower-left scarf end hanging past the Doctor's right cuff by the teaspoon (about x 330–410, y 640–720).
- Observation: just above the plum fringe the stripes read moss, then ochre, with no cream or rust between them. The art-src PNG crop agrees.
- Expected: reading up from a plum-fringed end the order is plum, moss, cream, rust, ochre (art.ts stylePrefix; doctor board scarf diagram). The opposite end, which he holds up in his left hand, is correct.
- Smallest correction: recolour the band above moss to cream and add a rust band before the ochre.
- Confidence: high.

#### A04-1 — FIX — images/A04.webp (sha256 d839f69c5cc12b6184fa041b320f57fb9e44b0de8f1cece9d5b41dd6a83e78ec)  _(from doctor-1)_
- **Second review:** CONFIRMED
- Region: bottom centre, the steps under Arthur's and the Doctor's boots (about x 440–990, y 545–800).
- Observation: two risers rise from the wet yard to the door landing.
- Expected: three risers, matching A12 (same steps from a similar distance) and the relay board.
- Smallest correction: add a third riser at the bottom of the flight.
- Confidence: medium.

#### A08-1 — FIX — images/A08.webp (sha256 cd07971cd9d361ed4494fb1c0c03cd3b6fdbb79eea3ca5830ab211dd0257c53f)  _(from doctor-1)_
- **Second review:** CONFIRMED
- Region: right half, the window blind the Doctor is lowering (about x 820–1180, y 70–480).
- Observation: the blind is a flat woven-fabric roller blind with a bottom bar.
- Expected: horizontal-slat venetian blinds, as in the relay-interior board's "Blind detail (interior)" and in A11, the next control-room scene, where the same windows have slatted blinds with pull cords.
- Smallest correction: redraw the blind as venetian slats, keeping the finger-width gap at the bottom (A08 prose [4]).
- Confidence: medium-high.

#### A09-1 — FIX — images/A09.webp (sha256 20ba83df4ad4bcdb4b0d5b0930b69426849387437cf9b725c7e610afa8238072)  _(from doctor-1)_
- **Second review:** CONFIRMED
- Region: Krail's silver collar under his jaw, on the side facing the camera (about x 470–490, y 445–460).
- Observation: the slotted probic vent is drawn on the front/side of the collar beside his chin.
- Expected: on the krail board the vent is only on the rear of the collar (back view and helmet inset) and the front has a single vertical tab. C11 prose [4] has the vent noticed "behind his collar" when Krail turns away.
- Smallest correction: paint out the slots on the front of the collar. Put them on the rear curve only, or omit them in this view.
- Confidence: medium-high.

#### A11-1 — FIX — images/A11.webp (sha256 fc63ca79889400c9f992b60f2497c3c276b5c849ccaa642876d47d01ef2790e2)  _(from doctor-1)_
- **Second review:** CONFIRMED
- Region: background band behind both men (about x 0–600 and 1100–1200, y 240–440).
- Observation: three free-standing instrument cabinets carry about five extra analogue meters and rows of orange indicator lamps in front of the lowered blinds.
- Expected: the control room holds one green-grey console with exactly two amber meters, the recorder on its stool and a filing cabinet (relay-interior board; console board; A06, A07 and A10 show the same room without these racks).
- Smallest correction: replace the cabinets with plain lowered blinds and brick, or with the back of the single console.
- Confidence: medium.

#### B05-1 — UNCERTAIN — images/B05.webp (sha256 b2e85efa3169a551b4c95ba7be4bec9e086244d9800d57a1241b80c847a37e4d)  _(from doctor-1)_
- **Second review:** REJECTED: no lettering rule in the art direction → B05 PASS (decision 15)
- Region: upper-right wall sign (about x 1025–1145, y 25–205).
- Observation: a legible sign reads "BRIAR END TELEPHONE EXCHANGE (FORMER METHODIST CHAPEL)", which is the exchange reference board's title caption, parentheses included.
- Expected: art.ts does not explicitly forbid lettering, but this is reference-board annotation copied into the scene rather than in-world signage.
- What would settle it: a decision on whether in-world signage is acceptable in this pack. If not, blank the sign or reduce it to illegible marks.
- Confidence: medium.

#### B06-1 — FIX — images/B06.webp (sha256 aa9fa3cd29b01b4a2153c0a1399f0064e340fd68d68d4b15e0995815b91d5364)  _(from doctor-1)_
- **Second review:** RESOLVED in the current file (7a06f5764e5e) → B06 PASS
- Region: far end of the nave aisle, the entrance door (about x 345–465, y 265–495).
- Observation: a wide rectangular green plank door stands under a separate glazed pointed-arch fanlight.
- Expected: a single narrow door whose own top is a pointed arch, bottle green, with no glazed transom (exchange board front, door detail and interior; B01 shows it from inside, B02 from the same aisle view).
- Smallest correction: repaint it as the narrow arched green door seen in B02.
- Confidence: high.

#### B06-2 — UNCERTAIN — images/B06.webp (same hash)  _(from doctor-1)_
- **Second review:** REJECTED: same reasoning as B05-1
- Region: wall sign beside the clock (about x 840–950, y 40–265).
- Observation: the same board-caption sign as in B05-1: "BRIAR END TELEPHONE EXCHANGE (FORMER METHODIST CHAPEL)".
- What would settle it: the same decision as B05-1.

#### B11-1 — FIX — images/B11.webp (sha256 b719a443eeef578577d2ed56c4e8acb412692d376bb5d5cacc02f0c6077f0372)  _(from doctor-1)_
- **Second review:** CONFIRMED
- Region: the survey printer's three indicators behind the guard (about x 195–290, y 510–535).
- Observation: all three indicators are lit, including the third (green), which is the authorisation lamp.
- Expected: authorisation stays dark. B07 prose [1]: "Authorisation remains dark". B10 [1]: it lights "for less than a second, then goes dark". C11: "Officer authorisation pending". B07 shows the third lamp dark.
- Smallest correction: render the third (right-hand) lamp unlit, dark grey-green.
- Confidence: medium.

#### B13-1 — FIX — images/B13.webp (sha256 4293f2b52f5cb24a79aeb67b04055aeb473482cccc5cbea2ae8ac84d6c010bb7)  _(from doctor-1)_
- **Second review:** CONFIRMED
- Region: lower end of the scarf strand on the Doctor's left side, screen right (about x 365–455, y 560–710).
- Observation: reading up from the plum fringe: moss, cream, ochre, plum. Rust is missing between cream and ochre.
- Expected: plum, moss, cream, rust, ochre (scarf rule in art.ts). The other strand is correct.
- Smallest correction: add a rust band between the cream and ochre bands.
- Confidence: high.

#### B14-1 — FIX — images/B14.webp (sha256 c22cc529af2a784e8483d69c36cabd7f3fd7358bcb13bfd14cd8cbee3ceff7af)  _(from doctor-1)_
- **Second review:** RESOLVED in the current file (7aeb916017ac) → B14 PASS
- Region: upper-left building wall around the lit window and downpipe (about x 0–380, y 0–280).
- Observation: the quarry office wall is grey-violet rubble stone.
- Expected: red common-bond brick (quarry board "QUARRY OFFICE (RED BRICK)"; B14 prose [0] "Old Clee's little brick office"; C04 and C09 show it as red brick).
- Smallest correction: repaint the visible office wall as red brick and keep the window and downpipe.
- Confidence: high.

#### C02-1 — FIX — images/C02.webp (sha256 eda2353d95aad10b8c8357afe62b0a4917120dee584cca5fef1019817f24c7d0)  _(from doctor-1)_
- **Second review:** CONFIRMED
- Region: left half of the weighbridge parapet top (about x 140–380, y 415–540).
- Observation: only the Doctor's brown hat is visible, sitting behind the coping's front edge with no head, hair or hands. It reads as an abandoned hat. If he is under it, he is crouched on the ship side of the wall.
- Expected: C02 prose [4]: "The Doctor keeps you below the weighbridge parapet". He is on the viewer's side, partly visible, as in B14 and C08. The prompt also asks for the Doctor crouching behind the parapet.
- Smallest correction: show the Doctor on the near side: hat brim, curls, eyes and fingertips over the coping. Remove the lone hat.
- Confidence: medium.

#### C03-1 — FIX — images/C03.webp (sha256 112bbe862b191831f5b4434b8f1ef669281b1d770ab05f98adf9e181d7693a3b)  _(from doctor-1)_
- **Second review:** CONFIRMED
- Region: whole composition. The barred door and high window face the camera while the scout sphere sits behind the hut (upper right, about x 935–1105, y 295–450).
- Observation: the door and window face away from the ship.
- Expected: the door faces the scout (quarry board, "front door facing the scout"; B14 prose [3]: "The shelter's door faces the ship"). C06 shows the barred front angled toward the sphere.
- Smallest correction: remove the sphere from behind the hut and replace it with quarry wall, or place the blurred sphere at the camera side of the frame.
- Confidence: medium.

#### C04-1 — FIX — images/C04.webp (sha256 02741bedf362c9e4ec1be5d2b3065b604d0051fd04492df0bf83083cfb53d972)  _(from doctor-1)_
- **Second review:** CONFIRMED; the wall-finish issue is added under OFFICE-1
- Region: the view through the open rear doorway behind the Doctor (about x 210–810, y 0–480).
- Observation: the doorway looks onto the flooded slate cutting with two pit-head winding-tower headframes on the rim.
- Expected: the rear door is on the office's blind side, facing the walled inspection path and ash trees (quarry board office rear/route plan; C04 prose [0]; C13 prompt "retreats through ... rear door ... into wet ash shadows"). The quarry board allows no extra structures, and headframes are not on it.
- Smallest correction: repaint the doorway view as wet ash trees and the stone inspection-path wall, with no headframes and no cutting.
- Confidence: medium-high.

#### C07-1 — FIX — images/C07.webp (sha256 d39c8557961a159fac934bd2b7823118a4dedc5c1b9724cc85b4e41d148f6efc)  _(from doctor-1)_
- **Second review:** CONFIRMED
- Region: the three square indicators on the panel at right (about x 880–1140, y 300–420).
- Observation: all three are lit (amber, coral, cream). The third (authorisation) is clearly illuminated.
- Expected: C06 prose [2]: "The first indicator pulses ... The second produces a zero. The third stays dark." C11 confirms authorisation pending. Secondary: prose C06 [1] calls it "a little panel"; here it is a large machine. That is a scale note only.
- Smallest correction: render the third indicator dark.
- Confidence: medium.

#### D08-1 — FIX — images/D08.webp (sha256 617033adc1c393fd8d49a9e269e5cf2dec7c323dd0540bb41ee24995d54df43d)  _(from doctor-2)_
- **Second review:** CONFIRMED; the wall-finish issue is added under CABLE-1
- Region: lower-left, the Doctor's scarf strand on the viewer's left (his right side), the last stripes above the fringe. In the WebP that is about x 130–220, y 610–800. In art-src/D08.png it is about x 170–280, y 780–1024.
- Observation: from the bottom up, the strand reads (fringe) PLUM, RUST, OCHRE, PLUM, MOSS, CREAM… Going down, the sequence runs …cream, moss, plum, ochre, rust, then jumps straight to the plum fringe band, skipping cream and moss. Confirmed in both the WebP and the PNG. The other strand is correct.
- Expected: every strand repeats ochre, rust, cream, moss, plum unchanged and ends on plum with fringe (doctor.webp swatch strip and front/back figures; art.ts cast `doctor` and the stylePrefix rule). C16, D01, D18 and D20 show correct ends.
- Smallest correction: on that strand only, either (a) insert a cream stripe and a moss stripe between the final rust stripe and the plum fringe band, or (b) shorten the strand so it ends at the previous plum band, with the fringe moved there (removing the trailing ochre and rust). Leave the other strand, the figure and the background unchanged.
- Confidence: high

#### F08-1 — FIX — images/F08.webp (sha256 62245003708aab34633d094db168cbbdf5012d4bce86f579d484551b8cc80dc4)  _(from doctor-3)_
- **Second review:** CONFIRMED
- Region: centre-left, the open ledger under Miriam's pencil (rows under the CONTACTED / ARRIVED headings).
- Observation: the legible row labels read "milk, coal, bread, gas, laundry, rent, repair, post", a household chores or bills list, not a list of households.
- Expected: per F08[0] and F01[4], the ledger lists households as contacted vs arrived. Rows should be illegible scribbles or neutral house/line numbers, consistent with the unreadable checklist sheets in F12/F14.
- Smallest correction: repaint the eight row labels as illegible handwriting squiggles (or house numbers). Keep the headings, the tick columns, the three ARRIVED ticks and the School Confirmation sheet.
- Confidence: medium. The text is clearly legible, but it is diegetic; whether it misleads a reader is a judgement call.

#### G12-1 — FIX — images/G12.webp (sha256 3dc4602bc2b08b1214b8ed7afde2bbe126fe0b9d1957b727a8fd505a9af628a0)  _(from doctor-3)_
- **Second review:** CONFIRMED
- Region: left half, the survey shelter behind Arthur.
- Observation: the shelter is drawn as an open-fronted shed. Its whole front wall is missing, showing the inner back wall and roof framing, with a hinged door panel standing beside the open bay. The high opaque window is gone. The storm bar hangs diagonally from a bracket on the door panel.
- Expected: per the quarry board ("Survey shelter" and "Door — bar open"), G03, G07 and G08, the shelter is a closed rectangular corrugated hut. It has a front wall, ONE high opaque window beside a single hinged door, and the bar in its empty side bracket. G12[4] has the player close that door afterwards, which needs a real doorway in a wall.
- Smallest correction: repaint the shelter front as the board's corrugated wall with the high window and a single open door, showing an empty interior through the doorway only. Keep the bar in its side bracket, the copper contact under the catch, and Arthur at the junction box unchanged.
- Confidence: high

#### OFFICE-1 — FIX — images/G06.webp (sha256 1b4b2e7004387f35b7a290b97883c897967831184324108b5a8d4ea8806ab22a) and images/G14.webp (sha256 fa59335c554235f6e4ed50dc902f5d389cac264f79d130e662407121a580c143)  _(from doctor-3)_
- **Second review:** CONFIRMED on the current files; extended to C04 and C09 in Pass 2
- Region: background walls of the quarry-office interior (G06: wall behind Arthur and around the cable plan; G14: left and right walls framing the rear door).
- Observation: the interior walls are bare red brick. In G08 and G13, the scenes between them, the same office interior is dark vertical timber boarding, as on the quarry board's "Office — Interior" panel. The wall finish switches brick, timber, timber, brick across four consecutive pages.
- Expected: the quarry board's interior (timber-boarded walls with the cable plan pinned up), matching G08 and G13. The exterior stays red brick.
- Smallest correction: repaint only the visible interior wall surfaces in G06 and G14 as the same vertical timber boarding. Keep the cable plan, green rear door, phone, tester and figures.
- Confidence: medium. It is a material continuity difference on one location, but each image is internally plausible on its own.

#### G09-1 — UNCERTAIN — images/G09.webp (sha256 01cd26a1ca5a21deb0b204016b73d482aae67ea5b38adb05c5e49faecee52360)  _(from doctor-3)_
- **Second review:** CONFIRMED → FIX
- Region: left third, the green planked gate leaf behind Arthur under the overhang.
- Observation: the leaf sits flat in the wall plane and fills the stone-framed opening, with its strap hinge at the upper-left edge. It reads as a closed gate. The path visible at right runs beside the wall, not through this gate.
- Expected: per G05[0]/[5] and G14[4], the gate is hooked fully open from G05 until all three pass through in G14. In G09 the workers drink at the gate before the climb, so it should read open, as in G05 and in G14's background.
- Ambiguity: the leaf could be read as swung back against the wall with the opening to its right. The hinge on the left edge argues against that, but the perspective is not conclusive.
- What would settle it: a second reviewer's reading. If it is closed, the smallest correction is to show the leaf swung open on its hook with a visible gap and the path continuing through the gateway.
- Confidence: medium

#### H09-1 — FIX — images/H09.webp (sha256 7c3d057f878cc50de230b5f62bd27ffc448313e4ae8c521d1a2609553cb4eae2)  _(from doctor-4)_
- **Second review:** CONFIRMED
- Region: right half. Arthur is seated and leaning back in a chair (chair back at the right edge, thighs horizontal), with his right forearm laid along the desk edge.
- Observation: The pose contradicts the beat. H09 text [3]: "Now he stands with one hand resting beside the controls, listening." Text [4] also has the player and Arthur comparing toggle positions at the desk, which suggests he is working, not lounging.
- Expected: Arthur standing at the desk with one hand resting beside the controls, as in J04/J19, where he is upright at the same desk.
- Smallest correction: Repaint Arthur standing beside the right end of the desk, one hand flat on the desktop next to the toggle row, and remove the chair. Keep the console exactly as it is: two meters, six toggles, no-dial phone, empty TEST socket, dark pilot.
- Confidence: medium (the desk hardware is correct; only the pose is wrong).

#### H11-1 — FIX — images/H11.webp (sha256 845d557e47c6c3ec3cbda96d98142728dcead33c9032407c2efca71a9abef857)  _(from doctor-4)_
- **Second review:** CONFIRMED
- Region: centre-left, the small Doctor figure seen through the open control-room doorway, at about x 380–420, y 380–530 in the 1200×800 WebP. His scarf hangs from the near shoulder to a plum fringe.
- Observation: Reading from the neck down, the stripes are ochre, rust, cream, moss, **rust**, cream, moss, plum, **cream**, moss, plum, then the fringe. Ochre appears only once, rust and moss are out of sequence, and the run plum-moss-cream-plum near the fringe skips rust and ochre.
- Expected: The doctor reference board and stylePrefix require ochre, rust, cream, moss, plum, repeated unchanged from either end. Reading up from the fringe: plum, moss, cream, rust, ochre, plum, moss, cream, rust, ochre. H19 and J28 show it correctly.
- Smallest correction: Recolour the hanging strand in place to ochre, rust, cream, moss, plum, ochre, rust, cream, moss, plum, ending at the fringe on plum. Do not change the figure, pose or anything else.
- Confidence: high.

#### H20-1 — FIX — images/H20.webp (sha256 99affe3191607bd8ce94cffaecebcee15b5d56105e2981b3f27c2376db5ec271)  _(from doctor-4)_
- **Second review:** CONFIRMED
- Region: left third, the Doctor in the doorway. Both scarf strands hang from his neck down his chest.
- Observation: Each strand is exactly one repeat long (ochre, rust, cream, moss, plum) and stops flat at the waistcoat hem, with no fringe and nothing below it. His hands are in his coat pockets and nothing occludes the strands. The scarf reads as a short stole rather than the long knitted scarf. The stripe order itself is correct.
- Expected: The doctor board and cast text call for a long knitted scarf. In H19, J18, J23 and J28 the strands carry two or more repeats to knee level and end in a fringe.
- Smallest correction: Extend both strands down past the coat pockets to knee height, continuing ochre, rust, cream, moss, plum, and end each in a fringe. Leave the rest of the image untouched.
- Confidence: medium-high.

#### J23-1 — UNCERTAIN — images/J23.webp (sha256 4a9937447dce991bd26265e754d6d87e3c787f0ea2a3f609078d8c33b5b5d3f4)  _(from doctor-4)_
- **Second review:** CONFIRMED → FIX
- Region: background through the doorway, behind Krail and the Doctor. The brick wall and its pipe rail sweep in a continuous arc from upper left to right.
- Observation: The north service corridor is drawn with a curved wall, like a rotunda or the round scout interior. In H17, J18, J26 and the relay-interior board ("Service corridor (north) — windowless"), the same corridor seen through the same green door is a straight run with ceiling lights converging on a far door.
- Expected: A straight, windowless red-brick corridor with a straight pipe rail and evenly receding ceiling lights (relay-interior board; H17/J18/J26).
- Why uncertain: The camera here looks across the doorway at the far corridor wall, so some wide-angle bending is possible. The rail's arc is too strong to read as perspective alone. Comparing the J23 rail with J18's straight rail at full size, or getting an art-director ruling on stylisation, would settle it.
- Smallest correction (if confirmed): Redraw the background wall and rail as straight lines converging toward the left, leaving the figures, doorframe and door untouched.
- Confidence: medium.

### Cross-location pass and second review (Pass 2)

Reviewer: independent Claude (Opus 5.5)

Inputs: working-tree `stories/the-last-broadcast/images/*.webp` (judged), `art-src/*.png` for close crops, all 15 boards plus `references/manifest.json`, `art.ts` (stylePrefix and cast), the scene modules' `imagePrompt` fields, and `SCRATCH/dumps/the-last-broadcast.txt`. I read doctor-1…4. I did not open anything else in `docs/art-reviews/` apart from the prompt. Crops are in `SCRATCH/crops/doctor-pass2/`.

**Versions.** The art was being edited while this pass ran. I judged every changed file at the hash given below.

| Scene | Chunk hash | Judged hash | Effect |
|---|---|---|---|
| A10 | 3b4161b64460 | 4ea6a502fa35 | still PASS (re-checked) |
| B01 | b86c1aee85e5 | 42c9b8c4d8a5 | still PASS (re-checked) |
| B04 | f4d734cd37ff | b7aa8957abe1 | still PASS (re-checked) |
| B06 | aa9fa3cd29b0 | 7a06f5764e5e | B06-1 fixed in the new file |
| B13 | 4293f2b52f5c | fb4248b3b5e8 | B13-1 still present |
| B14 | c22cc529af2a | 7aeb916017ac | B14-1 fixed in the new file |
| B16 | b62d12650750 | c887c62314b8 | still PASS (re-checked) |
| C03 | 112bbe862b19 | a1e875a0c9f5 | C03-1 still present |
| C05 | 4b7b936d9c9d | 410dda3af748 | still PASS (re-checked) |
| C06 | e045f36804d2 | 1c1851543a54 | still PASS (re-checked) |
| C08 | 76f4cbd25103 | 9bf643f65d55 (rewritten 21:43) | still PASS. An intermediate version, 550ef5e80272, had the copper lead ending loose on the parapet; the current file is correct. |
| C10 | af85d2df4208 | 0012be49961a | still PASS (re-checked) |
| C11 | 04d9d87e301e | 3f9200e2d86e (rewritten 21:43) | still PASS (re-checked) |
| C12 | 856e63d197d5 | 48c5f6eede9b | still PASS (re-checked) |
| D10 | 030284ca9919 | 030284ca99b3 | not changed: modified 18:29, before Pass 1, so the chunk table's hash is a typo |
| D15 | 0698efc364fc | d397311c79f6 | still PASS (re-checked) |
| D18 | 17e0cfb7a664 | 51086fd92fcf | still PASS (re-checked) |
| G06 | 1b4b2e700438 | fc3f832457f2 | OFFICE-1 still present |
| G14 | fa59335c5542 | 859b825f09a1 (rewritten 21:43) | OFFICE-1 still present |
| H11 | 845d557e47c6 | a2bef7b4ab20 | H11-1 still present; the cable room is now grey block |
| H12 | 6f41c6264d2b | 8af173588112 | still PASS (re-checked) |
| J11 | 6da9f61edfa6 | a346d9344c58 (rewritten 21:34) | still PASS (re-checked) |
| J19 | 5adf5db0c126 | 2d4c889b491e (rewritten after 21:49) | still PASS: two meters, six toggles, plug seated in TEST, Arthur's hand flat on the desk. The pilot glows amber, and neither the prompt nor the prose fixes its state. |
| J24 | a9e8bca564fb | ea5a71933bc7 (rewritten after 21:49) | still PASS: the Doctor's finger is on the case front edge, the lid's round aperture is on the hinge side, the body seal is upper right and the scarf order is correct. |

Twenty-four WebPs differ from the chunk tables (23 real changes plus the D10 typo). A final hash pass found no further changes after J19 and J24.

#### Location groups

| Group | Anchor | Board | Scene IDs |
|---|---|---|---|
| relay-exterior-south (one south service door, steps, louvre, east glass, west masts) | A12 (close, full flight); E10 for the elevation | relay | A01, A04, A12, B16, C16, D18, E04 (distant), E10, E16 (distant), F16, G16, H18, J06, C12 (masts only), C14 (mast only) |
| relay-service-door, interior side | D20 | relay (plan), relay-interior | D09, D20 |
| relay-west-yard / cable-room exterior door (level, no steps) | A09 | relay (west elevation) | A09, E11 (level doorway, probably this door) |
| relay-cable-aperture (exterior) | J07 | relay-interior (rain-shield and aperture details) | J07 |
| relay-north-corridor (windowless brick) | J18 | relay-interior (service corridor) | A05, D01, D02 (corridor side), D03, H08, H11, H17, J18, J23; also seen through doors in D15, H20, J26 |
| relay-cable-room (west) | H11 | relay-interior (cable room: grey block, isolation panel) | D02 (through the door), D05, D08, H11 |
| relay-control-room (desk, blinds, recorder) | A06 (console); A10 and H19 (blinds) | relay-interior, console, recorder | A06, A07, A08, A10, A11, D04, D06, D07, D10–D17, D19, E02, E05, E07, E08, E09, E13, E15, H01–H07, H09, H10, H12–H16, H19, H20, J01–J05, J08–J17, J19–J22, J24–J28 |
| exchange-exterior (front, side, bellcote) | E06 | exchange | A12 (distant), E06, E14, F01 (distant) |
| exchange-interior (nave, racks, switchboard, clock, front arched door) | B02 | exchange | B01–B12, F02, F06, F07, F08, F10, F11 |
| exchange-rear-door / service yard | F11 (inside), B13 (outside) | exchange (rear elevation, yard detail) | B13, F06, F11 |
| quarry-cutting / scout exterior | C10 (hatch open), C12 (hatch closed) | scout | B14, B15, C02, C03 (distant), C06, C08, C10, C11 (distant), C12, E03, G02, G10 |
| quarry-weighbridge parapet | C08 | quarry (weighbridge detail) | B14, C02, C08, G04 |
| quarry-shelter | C06 | quarry (shelter, bar closed/open) | C03, C06, G03, G07, G08 (through window), G12 |
| quarry-office-exterior | G04 | quarry (office front and rear) | B14, C13 (rear door), G04 |
| quarry-office-interior | G13 | quarry (office interior: timber boarding) | C04, C05, C07, C09, G06, G08, G13, G14 |
| quarry-rear-gate / inspection path | G05 (open on hook) | quarry (rear gate) | G04, G05, G09, G14 (background), B16 (path), C01 |
| scout interior (seen only through the hatch) | C10 | scout (round wall with recessed panels) | B15, C10, E03, G02, G10 |
| TARDIS / village green | E12 | tardis | A02, E01, E04, E12, E16 |
| school porch | F12 | none | F12, F13, F14, F15 (G15 shows the school at a distance) |
| single-location scenes (no cross-chunk partner) | n/a | none | A03 grocer, C01 footpath, C14 moor wall, C15 bus shelter, F03 and F05 surgery, F04 lane fork, F09 cottage, G01 ash path, G11 drain, G15 phone point |

#### Cross-chunk comparisons performed

1. **Relay steps, board.** The hero view and the south elevation both show three risers, the top tread forming the door landing, with twin rails. There is only one south door (the service door), and the plan shows no other south opening. The west cable-room door is a separate level opening with no steps (west elevation, manifest brief, A09). Doctor-1's "3 steps" and doctors 2 and 4's "landing plus 2 steps" describe the same three-riser flight, so the reviewers agreed in substance.
2. **Relay steps, scenes.** A12 = 3, E10 = 3, H18 = 3, F16 = 3 (small). A01 = 4 (FIX, confirmed). A04 = 2 (FIX, confirmed). G16 = 2 on the unobstructed left side (**new FIX**). C16 and D18 crop the flight, so they can't be counted. B16 is too distant to count.
3. **Relay service door: hinge and swing.** In D09 and D20 (inside) the leaf is hinged on the inside-left, which is the east jamb, and swings inward. D18 (outside) shows the leaf inside the reveal on the east jamb. A04 hinges on the same east jamb but swings outward, standing proud of the wall over the glass-extension corner (**new FIX**).
4. **Relay south elevation.** A01, A04, A12, C16, D18, E04, E10, F16 and H18 all run, west to east: strip windows, louvre, door, glass extension. The masts are behind the west end with the red lamp on the nearer mast. J06 shows strip windows and a louvre with both masts above the roof, which is consistent from its low viewpoint.
5. **Cable-room walls.** The board's cable room is grey concrete block with a grey-steel isolation panel. The current H11 matches: grey block and grey frame. D02, D05 and D08 show red brick, and D05's panel frame is green (**new FIX** on D02, D05 and D08; see CABLE-1).
6. **North corridor.** D01, D03, D15, H08, H11, H17, J18 and J26 all show a straight, windowless brick corridor with ceiling lights converging on a far door. J23's far wall and pipe rail arc like a cylinder (J23-1 confirmed).
7. **Control-room console** (A06 against D04, D07, D13, H02, H09, H14, J01, J05, J13 and J28). Two amber meters (A 0–100, V 0–250), a cream no-dial phone on the left, six toggles, TEST plus pilot on the right: consistent. The pilot is lit at A06, A07, A10, D04, D07, D13, D16, E02 and J13, and dark at D19, E15, H02, H09, J01–J10, J14 and J28, matching the prompts. The plug is absent until J09, on the desk at J09, seated at J10–J26, and removed at J28, matching the prose.
8. **Control-room blinds.** Venetian slats in A10, A11, H07, H19 and J01, matching the board's blind detail. A08's fabric roller blind is the only outlier (A08-1 confirmed).
9. **Control-room shell.** One console, a recorder on a stool and a filing cabinet in every view. A11's three extra meter racks are the only exception (A11-1 confirmed).
10. **Control-room door to the corridor.** The leaf hinges on the left of the opening and swings into the control room in D15, H17, H20, J18 and J23: consistent.
11. **Exchange front door.** Narrow pointed-arch bottle-green leaf in B01, B02, B04, B06 (current), F02 and F08. The current B06 now matches, so B06-1 is resolved.
12. **Exchange rear door.** A plain rectangular green leaf in B13 (outside), F06 and F11 (inside), opening onto the walled yard: consistent with the board.
13. **Exchange exterior.** In E06, E14, F01 and the A12 background: square brick bellcote with no bell, arched door, three arched windows on the long side. Consistent.
14. **Survey printer indicators.** B07 shows authorisation dark, which is correct. In B11 the third (green) lamp is lit, although the prose has it light only briefly at B10 and stay pending (B11-1 confirmed). In the quarry office, C07 shows all three lit, while C06[2] says "The third stays dark" (C07-1 confirmed).
15. **Scout hull** (C10 and C12 against B14, B15, C02, C06, C08, E03, G02 and G10). Every view has one seam, the hatch straddling the seam and three steps, folded or unfolded as each page needs. The beam recess sits left of the hatch, above the seam, in C06 and C08.
16. **Scout copper lead.** A socket right of the hatch at seam level, with a lead down to a floor plate, appears in B14, C02, C06, C08 (current), C10 and C12. B15, E03, G02 and G10 show that hull area with no socket and no lead (**new FIX**; see LEAD-1). The prose places the lead on those pages: B14[1] just before B15, E03[2], G02[0], and G11[0]/G14[0] after G10.
17. **Shelter orientation.** The board's route plan and elevation sketch put the scout, then the shelter, then the office in a row, with the shelter's door facing the scout. C06 agrees: the beam reaches the window from the sphere side. The current C03 puts the sphere far behind the hut's front plane, so the door faces away from it (C03-1 confirmed).
18. **Shelter fabric.** C03, C06, G03 and G07 show a closed corrugated hut with one high frosted window left of the door. G12's open-fronted shed is the only outlier (G12-1 confirmed). The bar is across the door in C03, C06 and G03, lifted in G07, and in its side bracket in G12, which follows the story.
19. **Quarry office exterior.** B14 (current), C02's background and G04 all show red brick, one multi-pane quarry-facing window and an end chimney. Consistent; B14-1 is resolved.
20. **Quarry office interior walls.** The board is vertical timber boarding. C05, C07, G08 and G13 are timber. C04, C09, G06 and G14 are red brick. The material alternates across consecutive pages in both chunks (C04 brick, C05 and C07 timber, C09 brick; G06 brick, G08 and G13 timber, G14 brick). Settled as FIX on all four brick scenes (OFFICE-1 extended to C04 and C09).
21. **Quarry office rear door.** A green plank leaf hinged on the left as seen from inside, swinging inward, in C04, G06 and G14; C13 shows the same door from outside. Consistent. The view through it in G06 and G14 is the walled inspection path; C04 alone shows the cutting with headframes (C04-1 confirmed).
22. **Rear gate.** The board shows the gate closed in stone piers with an iron hook. In G05 it is hooked open against the wall, and in G14's background it is open under its overhang. In G09 the leaf sits flat inside its frame with the strap hinge on its left edge, so it is closed (G09-1 confirmed as FIX).
23. **TARDIS.** A02, E04 and E12 match the board: notice on the left door, knob and keyhole at the meeting stile, plain sides, "POLICE PUBLIC CALL BOX" header. The village-green furniture differs between A02 (bus shelter, drain, paving) and E04/E12 (chained bollards). No board fixes the green and the viewpoints differ, so I have not raised a finding.
24. **Doctor's scarf**, against the doctor board's exact order (ochre, rust, cream, moss, plum, ending on plum with fringe). Confirmed wrong in A02, B13 (current), D08 and H11 (current). H20 has the right order but is too short. Correct in A04 (checked in this pass), B01 (current), B16 (current), D15 (current), D18 (current) and G14 (current).
25. **Krail handedness.** The disc is on his anatomical left in every scene view checked in this pass: B15, C10, C11, D02, D15, G02, G10, H12 and J23. In A09 he faces right, so the near shoulder is his right and correctly has no disc. The board's side view is wrong (see Reference-sheet issues).

#### Verification of chunk findings

| ID | Original | Pass 2 | Reason |
|---|---|---|---|
| A01-1 | FIX | CONFIRMED | Crop shows four risers (landing plus three treads). The board's hero view and south elevation both show three, as do A12, E10, H18 and F16. |
| A02-1 | FIX | CONFIRMED | art-src crop of the teaspoon-side end reads plum fringe, moss, ochre: cream and rust are missing. The held end is correct. |
| A04-1 | FIX | CONFIRMED | Two risers: the landing Arthur stands on, plus one tread. Board shows three. A new swing issue is added as A04-2. |
| A08-1 | FIX | CONFIRMED | Flat fabric roller blind with a bottom bar. The board's blind detail and A10, A11, H07, H19 and J01 all show venetian slats. |
| A09-1 | FIX | CONFIRMED | art-src crop shows four vertical vent slots on the collar, forward of the ear beside the jaw. The board puts the vent at the rear, and C11[4] has it "behind his collar". |
| A11-1 | FIX | CONFIRMED | Three free-standing meter racks with extra dials and lamps in front of the blinds. No other control-room view has them. |
| B05-1 | UNCERTAIN | REJECTED → PASS | The stylePrefix, cast and B05 prompt contain no lettering rule. The only text rules are "no Earth lettering" on the survey case and "no readable alien prose required" for the B07 printer. The sign's text is accurate (prose B01[0]: "former Methodist chapel"). It is copied from the board's caption, which is polish, not an error under the stated rules. |
| B06-1 | FIX | RESOLVED in the current file → PASS | The current B06 (7a06f5764e5e) shows a narrow pointed-arch green door matching B01, B02 and the board. |
| B06-2 | UNCERTAIN | REJECTED | Same reasoning as B05-1. The sign is still present in the current B06. |
| B11-1 | FIX | CONFIRMED | Third (green, authorisation) lamp lit. B07[1] says "Authorisation remains dark", B10[1] says it lit "for less than a second, then goes dark", and C11[1] says "pending". The printer board shows all three lit only as an identification view (see Reference-sheet issues). |
| B13-1 | FIX | CONFIRMED on current fb4248b3b5e8 | Right strand read up from the plum fringe: moss, cream, ochre. Rust is still missing. |
| B14-1 | FIX | RESOLVED in the current file → PASS | The current B14 (7aeb916017ac) shows a red common-bond brick wall with a multi-pane window and downpipe, matching G04 and the board. |
| C02-1 | FIX | CONFIRMED | Only the hat is visible, resting on the ship side of the coping with no head or hands, so it reads as an abandoned hat. C02[4] and the prompt put the Doctor crouched on the near side. |
| C03-1 | FIX | CONFIRMED on current a1e875a0c9f5 | Window and barred door face the camera, and the sphere sits far beyond the hut at x 935–1105, y 300–450. The board's route plan and elevation sketch have the door facing the scout. The prompt itself asked for the sphere "blurred behind", which caused this. |
| C04-1 | FIX | CONFIRMED (wall finish added; see OFFICE-1) | The doorway shows the flooded cutting with two headframes. G06 and G14 show the walled inspection path through the same door. The board has no headframes. |
| C07-1 | FIX | CONFIRMED | All three indicators lit. C06[2]: "The third stays dark." |
| D08-1 | FIX | CONFIRMED (wall finish added; see CABLE-1) | Crop of the left strand reads …ochre, rust, then the plum fringe band: cream and moss are skipped. |
| F08-1 | FIX | CONFIRMED (medium) | The legible ledger rows read milk, coal, bread, gas, laundry, rent, repair, post. F08[0] says the column records households answering. This readable text contradicts the prose. |
| G06 / OFFICE-1 | FIX | CONFIRMED on current fc3f832457f2 | Red-brick interior walls around the cable plan. Extended to C04 and C09 (cross-chunk 20). |
| G09-1 | UNCERTAIN | CONFIRMED → FIX (medium) | The leaf fills its stone frame under the overhang, with the strap hinge on its left (hinge-side) edge, the same as the board's closed gate. In G05 it is swung against the wall on its hook, and in G14 it is open. G05[5] and G14[4] keep it hooked open throughout. |
| G12-1 | FIX | CONFIRMED | The whole front wall is missing (open bay), with a door panel standing beside it. G03, G07, C06 and the board show a closed hut with one window and one door. |
| G14 / OFFICE-1 | FIX | CONFIRMED on current 859b825f09a1 | Brick walls frame the rear door. The gate is open beyond, and the scarf order is correct. |
| H09-1 | FIX | CONFIRMED | Arthur leans back in a chair with his forearm on the desk. H09[3]: "Now he stands with one hand resting beside the controls." |
| H11-1 | FIX | CONFIRMED on current a2bef7b4ab20 | Crop of the Doctor's strand through the doorway reads ochre, rust, cream, moss, rust, cream, moss, plum, cream, moss, plum, then the fringe. The order is broken. |
| H20-1 | FIX | CONFIRMED | Each strand is a single five-stripe repeat ending flat at the waistcoat hem, with no fringe. |
| J23-1 | UNCERTAIN | CONFIRMED → FIX (medium) | Background crop: the far brick wall bulges toward the viewer and the pipe rail arcs from about (40,180) to (360,70) in the crop while the lights recede left. That is a curved wall, not perspective. J18, H17 and D15 show the same corridor straight. |

#### New findings

##### A04-2 — FIX — images/A04.webp (sha256 d839f69c5cc12b6184fa041b320f57fb9e44b0de8f1cece9d5b41dd6a83e78ec)
- Region: right of the doorway, the green door leaf (about x 985–1045, y 100–640). It stands in front of the wall plane and overlaps the glass-extension corner.
- Observation: the service door swings outward onto the landing.
- Expected: the leaf hinges on the east jamb and swings inward. D09 and D20 show it from inside, hinged on the inside-left and opening inward. D18 shows it from outside, inside the reveal on the east jamb. The hinge side in A04 is consistent; only the swing is reversed.
- Smallest correction: repaint the leaf as opened inward, a narrow green edge inside the reveal on the right, as in D18. Fill the area it vacates with brick and glass-extension corner. Leave Arthur, the lamp, the phone cord and the rails unchanged. Combine with A04-1, the third riser.
- Confidence: medium.

##### G16-1 — FIX — images/G16.webp (sha256 0703d61512c526b8e47e61cb18a4ebd416dd90f5d7753d030225908c4779c4cf)
- Region: the steps left of Miriam below the green service door (about x 385–550, y 585–720).
- Observation: on the unobstructed left part of the flight there are two risers: the threshold landing at about y 590, one tread at about y 655, then the wet yard.
- Expected: three risers, as on the relay board (hero and south elevation) and in A12, E10, H18 and F16.
- Smallest correction: add one more riser and tread at the bottom of the flight, extending the left handrail post to meet it. Keep the three figures unchanged.
- Confidence: medium. Miriam hides the right half of the flight, but the left edge is clear.

##### CABLE-1 — FIX — images/D02.webp (sha256 386727d7a8018bf6dbbeee7c979d32bf3fc24390bfd5a5cf2b64bebde46d800d), images/D05.webp (sha256 727641753f199b3f023f025653daac45a97d5d8c5c11fbfd26a18ee9f942a159), images/D08.webp (sha256 617033adc1c393fd8d49a9e269e5cf2dec7c323dd0540bb41ee24995d54df43d)
- Region:
  - D02: the cable-room walls seen through the doorway behind Krail (about x 580–1040, y 80–610).
  - D05: every wall surface around the isolation panel and the back wall (whole frame except the door and corridor at the left).
  - D08: the back wall behind the two mesh guards (about x 300–1200, y 60–700).
- Observation: the west cable room is red brick in all three. D05's isolation-panel frame is painted green.
- Expected: the relay-interior board's "Cable room (west)" panel shows grey concrete block walls and a grey-steel isolation panel frame. The current H11 (a2bef7b4ab20) shows the same room that way, so the room changes from brick to block between D05/D08 and H11. Prose places all of these in the west cable room: D01[1], D02[0], D05[0], D08[0] and H11.
- Smallest correction: repaint only the cable-room wall surfaces in D02, D05 and D08 as grey concrete block. In D05, also repaint the panel frame grey steel. Keep the corridor outside the door red brick, and keep the panels, cables, figures and scarf as they are. The D08 scarf fix (D08-1) is separate. If the art director prefers brick, the cheaper alternative is to repaint H11's cable room as brick and update the board. One or the other is needed.
- Confidence: medium.

##### OFFICE-1 (extended) — FIX — images/C04.webp (sha256 02741bedf362c9e4ec1be5d2b3065b604d0051fd04492df0bf83083cfb53d972), images/C09.webp (sha256 c7eaf7732e69fbb3e79f5a6757063bc7688d794774a72a3a1f57ec1e81376a7e), plus G06 (fc3f832457f2a4eaaf5552e23cee3b3afde9115368a4c5dde2891ff6589f456b) and G14 (859b825f09a1422d0241afa5d0691c3eb924cdf9382911c662330485f3f4e4a2)
- Region:
  - C04: interior walls either side of the rear door.
  - C09: the wall carrying the cable plan and socket.
  - G06 and G14: as in doctor-3's finding.
- Observation: red-brick interior walls in four scenes. The other four interior scenes (C05, C07, G08, G13) are vertical timber boarding.
- Expected: the quarry board's "Office — Interior" panel shows timber-boarded walls with the cable plan pinned up. The exterior stays red brick.
- Smallest correction: repaint only the visible interior wall surfaces in C04, C09, G06 and G14 as the same dark vertical boarding seen in G13. Keep the cable plan, socket, phone, thermos, rear door and figures. C04 also needs C04-1, the doorway view.
- Confidence: medium.

##### LEAD-1 — FIX — images/B15.webp (sha256 bd5b30d4c35512eec9ce09dba9b85bfd499ba2e977742ffe0bc871cd9023462d), images/E03.webp (sha256 ff13249adb979f449ef18c895d2af8178c3476eeffc392158fa9ecc07f9fa11c), images/G02.webp (sha256 1378dc42127f01844e25b98dc0570d805e12611aaa4192191d9a383fbc1b9c88), images/G10.webp (sha256 c76c7a4551122d6c697a3b0a9eafec8b727ac95a0d4414d20317d432ad04d91f)
- Region: the hull immediately right of the hatch frame at seam level, and the ground below it.
  - B15: about x 470–540, y 270–560.
  - E03: about x 740–820, y 310–600.
  - G02: about x 1025–1100, y 300–600.
  - G10: about x 1110–1200, y 180–560, partly cropped.
- Observation: no socket and no copper lead in any of the four. The steps and hatch are otherwise correct.
- Expected: in B14, C02, C06, C08, C10 and C12 a round socket sits just right of the hatch at the seam, with a copper lead curving down to a floor plate or duct box. The lead stays in place all night:
  - B14[1]: "A copper cable trails from the sphere toward the buried relay duct", the page before B15.
  - E03[2]: "you can see the copper lead pulse against the wet slate".
  - G02[0]: the Doctor "does not approach the steps or the copper lead".
  - G11[0]: "Krail's copper lead lies above it on a temporary support".
  - G14[0]: the lead "must not be handled until its owner has removed it".
- Smallest correction: add the same round socket and curving copper lead to a small floor plate, copied from C10. Change nothing else. In G10 the socket and the upper lead are enough if the lower run falls behind the steps.
- Confidence: medium-high for E03 and G02, where the page prose names the lead. Medium for B15 and G10.

#### Final per-scene verdict changes

| Scene | Old | New | Reason |
|---|---|---|---|
| B05 | UNCERTAIN | PASS | B05-1 rejected: no lettering rule. |
| B06 | FIX | PASS | B06-1 fixed in the current file; B06-2 rejected. |
| B14 | FIX | PASS | B14-1 fixed in the current file. |
| G09 | UNCERTAIN | FIX | Gate closed, against G05/G14. |
| J23 | UNCERTAIN | FIX | Curved corridor wall. |
| B15 | PASS | FIX | LEAD-1 |
| C09 | PASS | FIX | OFFICE-1 |
| D02 | PASS | FIX | CABLE-1 |
| D05 | PASS | FIX | CABLE-1 |
| E03 | PASS | FIX | LEAD-1 |
| G02 | PASS | FIX | LEAD-1 |
| G10 | PASS | FIX | LEAD-1 |
| G16 | PASS | FIX | G16-1 |

Already FIX, with findings added: A04 (A04-2), C04 (OFFICE-1) and D08 (CABLE-1).

Final FIX list (30): A01, A02, A04, A08, A09, A11, B11, B13, B15, C02, C03, C04, C07, C09, D02, D05, D08, E03, F08, G02, G06, G09, G10, G12, G14, G16, H09, H11, H20, J23.

#### Reference-sheet issues
1. **krail.webp, side view.** The right-facing profile, top centre, shows the maroon disc on the near shoulder. A figure facing screen-right shows its right side, so the board has the disc on his **right** shoulder. That contradicts the cast text, the manifest brief ("one maroon disc on LEFT shoulder") and the board's own front and back views. The scenes follow the rule, including A09, where he faces right and correctly has no visible disc. The board is a hazard for regeneration: mirror the side view's disc to the far shoulder, or replace that view with a left-facing profile.
2. **surveyprinter.webp** shows all three indicators lit. It is an identification view, but it probably led to B11 and C07 lighting the authorisation lamp. Add an "authorisation dark (normal tonight)" state callout, or put "third indicator dark" in the B11 and C07 prompts.
3. **scout.webp and the `scout` cast text** do not include the hatch-side socket, the copper lead or the beam recess. These are recurring story props, and their absence from the sheet and the prompts explains LEAD-1. Add a lead/socket callout, or name the lead in the prompts for every scout-exterior page while it is attached.
4. **quarry.webp** shows the rear gate only closed. G05–G14 need it hooked open, and G09 drifted back to closed. An "open on hook" variant would prevent this.
5. **The C03 imagePrompt** asks for the "scout sphere blurred behind" the shelter's door and window. That contradicts the board's "door facing scout", so fix the prompt before regenerating C03.
6. **Board captions can leak into scenes.** The exchange board's title, "BRIAR END TELEPHONE EXCHANGE (FORMER METHODIST CHAPEL)", appears as a wall sign in B05 and B06. No rule forbids it, but if in-world text should be avoided, add a lettering rule to the stylePrefix.
7. **relay.webp** does not show the service door's swing. A04's outward swing is the only conflict, but an inward-swing callout on the plan would lock it.
8. **relay-interior.webp** is correct and decisive on both conflicts: grey block in the cable room and venetian blinds in the control room. No change needed.

#### Final totals (160 scenes)
PASS 130 · FIX 30 · UNCERTAIN 0 · UNREVIEWED 0

### Per-scene results

| Scene | Final | Pass 1 | Current WebP SHA-256 | Location | Pass-1 evidence |
|---|---|---|---|---|---|
| A01 | **FIX** | FIX | `7b7f15673017a2ccee657bae9f2c0aeb936d0512c7552895de56e06538c31eba` | relay-exterior-south | See finding A01-1 (step count). Otherwise matches the relay board: aerials behind the west (left) end, red lamp on the right mast, glass extension at the east (right), louvre left of the green door. |
| A02 | **FIX** | FIX | `2747de662977bed5c993e7480a8863ffba7745698570c59aa2646895bfab361f` | village-green | See finding A02-1 (scarf stripe order at lower-left end). TARDIS closed, notice/handle on front face only; teaspoon in hand at drain. |
| A03 | PASS | PASS | `5947c351eb61bc97ee3103e805f3e5db20c213e921c70010450d1760073ba94a` | village-grocer | Doctor's raised hand on the glass shows four fingers, thumb hidden; small radio on shelf behind the rain-streaked shop window; scarf order correct on both strands. |
| A04 | **FIX** | FIX | `d839f69c5cc12b6184fa041b320f57fb9e44b0de8f1cece9d5b41dd6a83e78ec` | relay-exterior-south | See finding A04-1 (step count). Arthur holds the lamp in one hand and the receiver in the other, as the prose states; mustard jacket over navy overalls matches his board. |
| A05 | PASS | PASS | `0dc760f3b9b11a6d2c8b899b1d59610d3a88911817d241ea46d92ff640f952ca` | relay-service-corridor | Windowless red-brick corridor, ceiling stain, shut panelled door at rear; pinboard of simple plans; no extra people. |
| A06 | PASS | PASS | `5363961c786c2fcc0c73d15adec81d5dadbc7fbab3e6cf373848a1e551ae8c97` | relay-control-room | Console matches board: two amber meters, cream no-dial phone left, six toggles in one row, empty twin-pin TEST socket and lit pilot lamp right. |
| A07 | PASS | PASS | `64be9c2f8d9937e172555729c44fc25dd5aa7304f1b47dee0b17f0edb54fd013` | relay-control-room | Two amber meters, six toggles, empty TEST socket, lit pilot lamp; Doctor holds coiled-cord handset away from toggles. |
| A08 | **FIX** | FIX | `cd07971cd9d361ed4494fb1c0c03cd3b6fdbb79eea3ca5830ab211dd0257c53f` | relay-control-room | See finding A08-1 (blind type). Recorder matches board: cream/brown body, two brown reels, one red knob front-right, on wooden stool. |
| A09 | **FIX** | FIX | `20ba83df4ad4bcdb4b0d5b0930b69426849387437cf9b725c7e610afa8238072` | relay-west-yard | See finding A09-1 (probic vent on front of collar). Helmetless Krail in right-facing profile, so the left-shoulder disc is correctly out of view; west door at yard level with louvre to its right, as on the west elevation. |
| A10 | PASS | PASS | `4ea6a502fa355b1556aa0fbcc585b2217810e050d35c938424008ff6e7255301` | relay-control-room | Close console view: six toggles, cream no-dial phone left, empty TEST socket and pilot lamp right; notice paper has no legible text. |
| A11 | **FIX** | FIX | `fc63ca79889400c9f992b60f2497c3c276b5c849ccaa642876d47d01ef2790e2` | relay-control-room | See finding A11-1 (extra instrument racks). Arthur on the cream no-dial phone, Doctor points at the valley map; venetian blinds lowered. |
| A12 | PASS | PASS | `ea5697d835065cd600466b8d7ca53e1fae3910c18b4db6d66cacecb098d78781` | relay-exterior-south | Doctor points left to the chapel (bellcote, green arched door) and right to the slate cutting; three risers to landing, matching the relay board. |
| B01 | PASS | PASS | `42c9b8c4d8a51df2595309b039e35f7c37df7c2d3998c478170b23989684e510` | exchange-interior | Miriam opens the narrow arched green door on its chain; her outfit matches the board (teal cardigan, cream blouse, brass round spectacles, brown-grey trousers, black lace-ups); scarf reads ochre-rust-cream-moss-plum three times to the fringe. |
| B02 | PASS | PASS | `c0cf7b8ca506d37272fc34dda8391f24731310f5ce2702cbe4b4e8c27c7125c5` | exchange-interior | Ledger shows blue and red pencil entries (illegible); left hand on pencil case; far end has narrow pointed-arch green door; cream enamel clock. |
| B03 | PASS | PASS | `270638d481722ad26b9a50402bf40122bb9a423383e1cdcfb7d47dec9e2b4143` | exchange-interior | Doctor holds roll at its top edge; the long number appears three times with rising durations (0:46, 1:23, 2:57) inside Miriam's red box, as the prose describes. |
| B04 | PASS | PASS | `b7aa8957abe11e4ebe3106a8915e81bfb34109513ee4b1b683e57c2695403abf` | exchange-interior | Lamp above the open rack is unlit (prose: Miriam switches it off); labelled MONITOR and PUBLIC TRUNK bays, no inserted cable; hand has four fingers and a thumb. |
| B05 | PASS | UNCERTAIN | `b2e85efa3169a551b4c95ba7be4bec9e086244d9800d57a1241b80c847a37e4d` | exchange-interior | See finding B05-1 (wall sign copies the board caption). Otherwise correct: Miriam holds earpiece, Doctor leans in clear of the panel, scarf order correct. |
| B06 | PASS | FIX | `7a06f5764e5e03cd99038145da2c771be2bd97208ee03feee0c74f5c73745e64` | exchange-interior | See findings B06-1 (entrance door shape) and B06-2 (same board-caption sign). Miriam at the board with the directory; lit line lamps. |
| B07 | PASS | PASS | `6cbaa80220dc54aea04eec80082786ae9dd4fed45fe9b1b0cfab1bea3a3e2b43` | exchange-interior | Biscuit-tin printer behind a screwed clear guard; first two indicators lit, third dark (prose: authorisation remains dark); strip with simple blocks; scarf correct. |
| B08 | PASS | PASS | `df6f590a8e30e45cb01146e28008b3417a532d750e0f46e1fa4ed09b5ac64063` | exchange-interior | Miriam at a black desk microphone, green lamp lit on board; Doctor holds the checklist with both hands, all fingers present. |
| B09 | PASS | PASS | `c713eb2bfae78c1c7cff5daff40af6a8aa3e3cb2eb3edd02ae2e7c31d26618f1` | exchange-interior | Plug matches board: black body, two equal silver pins, yellow collar across both, lifted by black fabric loop; separate compartment from the patch leads. |
| B10 | PASS | PASS | `717877361a36f0d13a24960a5b2ff3d88b249d058a10e4bbe3cb8faeb66328bb` | exchange-interior | Tracing paper shows tick intervals with two dots inside one broad gap; clock behind; both scarf strands correct. |
| B11 | **FIX** | FIX | `b719a443eeef578577d2ed56c4e8acb412692d376bb5d5cacc02f0c6077f0372` | exchange-interior | See finding B11-1 (authorisation indicator lit). Miriam holds sprocket-fed record with small round mark; printer behind clear guard. |
| B12 | PASS | PASS | `b5a0a7dfb26e0d37b1ce7f67abcf049e94b6231ede13ed775ee5dca0facfa632` | exchange-interior | Red-handled breaker and U-shaped copper bridge intact behind glass; Miriam's two hands on the desk have four fingers each; scarf correct. |
| B13 | **FIX** | FIX | `fb4248b3b5e86e129b1ea600f1b271ad4ca0ec2f87790403d453f64eb237d29b` | exchange-rear-yard | See finding B13-1 (rust stripe missing near lower right end). Rectangular green rear door in a windowless gable; three arched windows on the long side; shallow culvert with covers beside the path. |
| B14 | PASS | FIX | `7aeb916017acce41001f2febf713734280b96edd0f41a749987fedaf39dbdced` | quarry-weighbridge | See finding B14-1 (office wall is stone, not red brick). Sphere matches board: closed rectangular hatch, three folded steps, one equatorial seam, copper lead to duct box. |
| B15 | **FIX** | PASS | `bd5b30d4c35512eec9ce09dba9b85bfd499ba2e977742ffe0bc871cd9023462d` | quarry-cutting | Helmetless Krail, maroon disc on his left (screen-right) shoulder; upper hand on case shows two fingers and a thumb; closed case has three lid apertures and copper seal at upper right; hatch open with three steps. |
| B16 | PASS | PASS | `c887c62314b8f8fd1e5aa4861420d5dade4442d8aae678125cf77cdb223aafda` | inspection-path | Both scarf strands read ochre-rust-cream-moss-plum to plum fringe; relay ahead with two lattice masts (red lamp on right), glass extension at east/right, green door with steps. |
| C01 | PASS | PASS | `554a009074cdfa46344f2fd11bb170ef5d03d05af41569768e15979ddaa967f4` | quarry-footpath | Doctor under leaning ash with slate cutting beyond; flying scarf end reads plum-moss-cream-rust-ochre from the fringe (correct reverse order); no companions. |
| C02 | **FIX** | FIX | `eda2353d95aad10b8c8357afe62b0a4917120dee584cca5fef1019817f24c7d0` | quarry-weighbridge | See finding C02-1 (Doctor reduced to a hat, apparently on the far side of the parapet). Sphere, closed hatch, three folded steps, seam and copper lead match the scout board. |
| C03 | **FIX** | FIX | `a1e875a0c9f573e4eaf067985e88c8f54c03b36e945efbffd04bcf1521bfa0b7` | quarry-shelter | See finding C03-1 (shelter door faces away from the ship). Corrugated hut, one high frosted window, steel storm bar across door; scout blurred behind with hatch closed. |
| C04 | **FIX** | FIX | `02741bedf362c9e4ec1be5d2b3065b604d0051fd04492df0bf83083cfb53d972` | quarry-office-interior | See finding C04-1 (rear doorway shows cutting with mine headframes). Green wooden rear door, red-brick interior, black phone with two separate round line buttons, no lettering. |
| C05 | PASS | PASS | `410dda3af74822bd34e995835782733cb41a0cee12e22935bbd0328493342ea6` | quarry-office-interior | Handset lies off-hook on desk; Doctor stands back from the window, hands in pockets; corrugated shelter visible through window; nobody else. |
| C06 | PASS | PASS | `1c1851543a542e7c622ddaeb8ae0cff4bcdd01736eabe8a44fb97c8ae84f2c66` | quarry-cutting | Narrow white beam from a small recess left of the closed hatch crosses to the shelter window; lit houses on the rim; no people; steps folded. |
| C07 | **FIX** | FIX | `d39c8557961a159fac934bd2b7823118a4dedc5c1b9724cc85b4e41d148f6efc` | quarry-office-interior | See finding C07-1 (third/authorisation indicator lit). Doctor's left hand on the paper strip, right hand at chin; scarf order correct. |
| C08 | PASS | PASS | `9bf643f65d554d26e23b6c311cfb82ea5de80cfdc1f73cab99266edb69953797` | quarry-weighbridge | Doctor holds clipboard by its string loop, hand above the beam; beam comes from the same recess left of the hatch as in C06; hatch closed. |
| C09 | **FIX** | PASS | `c7eaf7732e69fbb3e79f5a6757063bc7688d794774a72a3a1f57ec1e81376a7e` | quarry-office-interior | Simple box-and-line plan on red-brick wall, empty two-pin wall socket, no plug present; quarry through window at left. |
| C10 | PASS | PASS | `0012be49961a37d3ec65537eccd033cf49a56a59e0fdd5900a475f30fbf3d691` | quarry-cutting | Helmetless Krail in open hatch, under a quarter of the sphere's diameter tall; maroon disc on his left (screen-right) shoulder; three unfolded steps; no weapons. |
| C11 | PASS | PASS | `3f9200e2d86e47ed6edf362d66b207d549206674a6f11b1c0963d71fbcde7d0b` | quarry-cutting | Open case: three body windows and a copper seal at the body's upper right, matching lid apertures above, round lid aperture on the hinge-side right; both hands have three digits. |
| C12 | PASS | PASS | `48c5f6eede9b9628595133dba2ab914ebd53b4c57c5eeeebec5e0b57b7383f80` | quarry-cutting | Closed hatch and folded steps; copper cable from hatch-side socket to wall duct plate; two lattice aerials with single red lamp far above the rim. |
| C13 | PASS | PASS | `8c2094ff3d06ccbb821ca16e4b04a6418f0d415e9857cb671a7077c524934703` | quarry-office-rear | Doctor steps out of the green plank rear door of the red-brick office (same weathered door and knob as C04), folded sheet in hand, no window beside the door; both strands O-R-C-M-P to plum fringe. |
| C14 | PASS | PASS | `4893f870e3e3f3ecf466b4d15bf8465481acf4eda15eaaf5ee8142b3bb45395d` | moor-quarry-wall | Three water-filled parallel compressions in grass beside a mossy stone wall; one lamp-topped mast in the distance; reaching hand thumb + 4 fingers; both strands O-R-C-M-P ×2 to plum fringe. |
| C15 | PASS | PASS | `fa67e1014f4fa0ea783972f0281af7f5e12e61e2e9562924eb1813ccd5624452` | moor-bus-shelter | Doctor alone under a rusted bus-shelter roof with a folded sheet; village lights and spire below; both strands O-R-C-M-P ×2 to plum fringe. |
| C16 | PASS | PASS | `cf96c64b5eab4277483621617ea5d79aab09999f0e184e7b0edb0dec0bf0b92b` | relay-exterior-south | Arthur holds a lantern in the green service doorway, Doctor on the railed steps; louvre west of the door and brick, then glass extension, to the east, as on the relay board; front strand O-R-C-M-P ×3 to plum fringe (crop). |
| D01 | PASS | PASS | `f3d7e61d17f19d139937b744d0d3ccc801558b923179c5c05796a2492719dd65` | relay-north-corridor | Windowless brick corridor ending at a closed green cable-room door (hinges right, lever left); Doctor's hand on the door has thumb + 4 fingers; both strands correct (crop). Wet bootprints on the floor stand in for "rain under the threshold"; they read as the party's damp tracks, so not flagged. |
| D02 | **FIX** | PASS | `386727d7a8018bf6dbbeee7c979d32bf3fc24390bfd5a5cf2b64bebde46d800d` | relay-north-corridor; relay-cable-room | Doctor bareheaded, hat held low, other hand open with 5 digits; helmetless Krail in the cable room with the disc on his left shoulder; door leaf matches D01's hinge side; Krail's hands thumb + 2 fingers (upscaled crops); scarf correct (crop). |
| D03 | PASS | PASS | `761b578b8cef43077b69625af8b2145ac8473509d202648339ab5a24d9f96ac7` | relay-north-corridor | Doctor points at an ordinary village map with a red circle, a red dashed route and two red pencils; Krail's bench hand is thumb + 2 fingers (upscaled crop); he faces right, so his disc-free right shoulder shows, which is correct; scarf correct. |
| D04 | PASS | PASS | `a16a2368d0b5486ebb3e43a7a1b48f30e92a6d5da51d0b47020c160a95744e63` | relay-control-room | Console matches the board: A/V amber meters, phone at left, 6 toggles, empty TEST socket, lit pilot; Krail stands beyond a yellow/black safety strip with the disc on his left shoulder and curled 3-digit hands. |
| D05 | **FIX** | PASS | `727641753f199b3f023f025653daac45a97d5d8c5c11fbfd26a18ee9f942a159` | relay-cable-room | Arthur points to the green mesh isolation panel with its red handle, as in the relay-interior board's cable-room inset; open green door to the lit corridor. Its legible "CABLE ISOLATION (WEST)" / "ISOLATE" text is copied from the board, and the stylePrefix does not forbid text. |
| D06 | PASS | PASS | `9e9b74ed674b1d2f08bb9c7c08daca00447ef1bebd87a7c279a28c7d88726382` | relay-control-room | East-facing view like the board's: brick wall with green door at left, console against the glazing, recorder (2 reels, red knob front-right) on its own stool; Doctor offers a stool, Krail standing with 3-digit hands (crop) and the disc on his left; both strands correct. |
| D07 | PASS | PASS | `d125937b68537f3faa09a5b8339867caeba2cc009f95f72ba8b99c48fd438481` | relay-control-room | Arthur on the cream handset; desk shows 2 meters, 6 toggles, empty socket, lit pilot; recorder cropped out as the prompt asks; fence and village lights beyond the glass. |
| D08 | **FIX** | FIX | `617033adc1c393fd8d49a9e269e5cf2dec7c323dd0540bb41ee24995d54df43d` | relay-cable-room | See finding D08-1 (scarf stripe order break on the viewer-left strand). |
| D09 | PASS | PASS | `b205f00c5349371c9c76c4da9440d42cb5cb63c49baec4c3f9d921925ad16d30` | relay-service-door-south | Plug in cloth: matt black body, exactly 2 equal silver pins, yellow collar across both, black fabric loop; Miriam in teal cardigan and round brass spectacles; no Doctor; camera inside looking out the open green door. |
| D10 | PASS | PASS | `030284ca99b38cea76e947b31623471786d222be131b9741d83481da1ef6e4d6` | relay-control-room | Miriam, Arthur and the Doctor over one plan with separate red (quarry) and blue (school) dashed routes; Doctor's strands O-R-C-M-P to plum. |
| D11 | PASS | PASS | `efd45e78921ecfb9d5b8a7a382b86b6179d550ffbe8f39bc1f5bcc21d53e16fd` | relay-control-room | Doctor and Krail across an empty wooden stool, green console edge in the foreground; Krail's arms behind his back, disc on his left shoulder; both strands correct. |
| D12 | PASS | PASS | `d2d4acc399239667b07d2cd04a3b643f2d257819c4bbc8ba921695bd1dc90002` | relay-control-room | Doctor's small silver tool on a corner screw of a green-grey cover; Arthur holds an "ISOLATE" tag; scarf order correct on the visible strand. |
| D13 | PASS | PASS | `3697471dcc88353ee02f8a55548192fe524332ac1a1c5ccc201ef6a2596864ab` | relay-control-room | Arthur seated; both needles settled mid-scale, 6 toggles untouched, TEST socket empty, pilot lit; brick wall and green door at left. |
| D14 | PASS | PASS | `0c40661b216123eae996b640271a19035d76d6c0d27191df1db09a5588d1a766` | relay-control-room | Opened case: the body plane holds 3 windows and the copper seal upper right; the lid has 3 apertures and a round aperture on its hinge-side right, as on the surveycase board; both Krail hands thumb + 2 fingers (upscaled crops). |
| D15 | PASS | PASS | `d397311c79f69b82a5ba652c86b617a21354d51f48eecc9cf13b75a9980eded9` | relay-control-room; relay-north-corridor | West-facing view like the board's: glazing at left, open green door to the windowless lit corridor; Krail's disc on his left; both strands O-R-C-M-P ×2 to plum. |
| D16 | PASS | PASS | `1c4a163d76db74a89fabe9bd403a5c532a92a6a48e0e36c48c158e384d7991b5` | relay-control-room | Recorder (2 brown reels, single red knob front-right) under a closed transparent reel guard, as the prose states; TEST socket empty beside the lit pilot; Arthur's hand on the first of 6 toggles. |
| D17 | PASS | PASS | `70552ab43568cef5b026aebb4a92695ca0678021730bf0c9e6288b34c66b634c` | relay-control-room | Closed case with 3 windows, copper seal upper right, open underside catch at the front edge (as in the D17 prose); Krail's palm-down hand has its thumb toward the viewer, which makes it his left, matching the maroon disc above; 3 digits. |
| D18 | PASS | PASS | `51086fd92fcf6d2067511df21157e524fa6ea3da62cc2dc0146b87ad6182ad0c` | relay-exterior-south | South front matches the board: strip windows and louvre west of the green door, railed steps, glass extension east, two lattice aerials behind the west end with the red lamp on the nearer; case strap over Krail, seal upper right; Doctor's strands O-R-C-M-P ×3 (crop). |
| D19 | PASS | PASS | `d051db59520534b95219421ad93795fe46467cc6183056a49ed9556e0a2008d9` | relay-control-room | No-dial cream phone with the handset off the hook; pilot unlit; 6 toggles; empty TEST socket; nobody in frame. |
| D20 | PASS | PASS | `9280795242eb05ce732218df7186e7cedd6046241a30cc050433b949d334074b` | relay-service-door-south | Miriam and Arthur each hold a folded plan; Doctor waits in the open green service doorway (leaf hinged left, opening inward, as in D09); both strands O-R-C-M-P ×3 to plum (crop). |
| E01 | PASS | PASS | `17e6d9ee2180cdb3e2e85b8213b2f54d0c938822196b2ed426fc4d3908980376` | village-green-tardis | Closed TARDIS matching the board (notice on the left door, knob and keyhole on the right, plain side with six-pane windows); morning teal sky; both strands correct. Setting reads as a walled field edge rather than the built-up green of A02/E04/E12, but the prose does not fix the exact spot. |
| E02 | PASS | PASS | `32bc8be8f40b0ffcf74521955dfcd7ceacb1415f9e536e97dab18fc73d46141d` | relay-control-room | Krail alone at the desk under a red lamp; handset off the hook; fourth toggle flipped; disc on his left; hands thumb + 2 fingers (crop). |
| E03 | **FIX** | PASS | `ff13249adb979f449ef18c895d2af8178c3476eeffc392158fa9ecc07f9fa11c` | quarry-scout | Sphere with an equatorial seam, rectangular hatch straddling the seam, exactly 3 fold-down steps, panelled interior, as on the scout board; Krail alone in the hatch; no prisoners. |
| E04 | PASS | PASS | `02dc3c62f7fbef2b937a92cbca0a65a536a3a2620c8457119ebc43cc5747db8c` | village-green-tardis; relay-exterior-south (distant) | Doctor beside the closed TARDIS on the green with chained bollards; distant relay seen from the south with louvre, strip windows, door and steps, east glass and two west aerials; both strands correct (crop). |
| E05 | PASS | PASS | `3f8517301c4c3771ad7996a425e697fd81c87676b08e2d8431c2c3025a5263a3` | relay-control-room | Opened case on a bench with 3 dark body windows and an intact copper seal upper right; lid has 3 apertures and a round aperture on its hinge-side right; no people. |
| E06 | PASS | PASS | `1598432f41a7c5a0b1ef859d4522692c5f35d464e0cf38bcd1bbc75937731cfe` | exchange-front | Chapel exchange matches the board: arched green door, two flanking arched windows and a small upper arch, square bellcote with no bell, 3 arched windows on the long side; notice inside the glass ("TEMPORARY HILL ACCESS RESTRICTED", matching the prose). |
| E07 | PASS | PASS | `4abd8b6574a1ab386849d70228f208c18e76ac30315f196d017900ded842e680` | relay-control-room | Arthur at the console with both needles near zero; TEST socket area cropped as the prompt asks (4 toggles visible); right hand on a toggle with 5 digits. |
| E08 | PASS | PASS | `f036b9048dc4f5a223d45147d7423633d60e3a2c564c1f0ec3da7b51723c5056` | relay-control-room | Cradled cream phone, needles near zero; paper arrival grid with tallies in rows 1–5, a blank row 6 and a tally in row 7; no people. |
| E09 | PASS | PASS | `92e0eb01b152490e488ced84f5c94acddd37726c12614f1285ea5bebbd7cc8a5` | relay-control-room | Recorder (2 reels, red knob front-right) on a stool beside the console; coral monitor lamp on the brick wall; socket cropped; no people. |
| E10 | PASS | PASS | `997cf67e85d4af352f1d6a0b6439c3e710eb88f4f761faab384c9561cee2e1e5` | relay-exterior-south | Matches the relay board's south view almost exactly: lit door, landing plus 2 steps with rails, warm east glazing, nearer west mast's red lamp lit; no people. |
| E11 | PASS | PASS | `7f24832cb9a44527c63a3afbbd890a762608e26832b11818991054edbdd04728` | relay-doorway (service or west cable-room; level threshold, no steps visible) | Krail in the doorway holds the closed case (3 windows, seal upper right); disc on his left; case hand thumb + 2 fingers (upscaled crop). |
| E12 | PASS | PASS | `b5ae582a47998b65e62ce9259184b5e08c85e36efe6f5a6a3d00c0466251163f` | village-green-tardis | Before-dawn green with chained bollards and the closed TARDIS; one distant vehicle's headlight pair; both strands O-R-C-M-P ×3 to plum (crop). |
| E13 | PASS | PASS | `f2faec23e42d759707b34d8be80a53f2a27ab5ab34d170972af1c1f752570f79` | relay-control-room | Arthur at the 6 toggles; plug lying removed on the desk (2 pins, yellow collar, loop); Miriam labels the reel "APPROVAL ON HOLD"; recorder on a stool; brick wall and green door at left. |
| E14 | PASS | PASS | `10ce0dde91f1bf9e999367e07b70b2725656329415a8dedb4a0ff74dbb1e324d` | exchange-front | Doctor outside the exchange at dawn; front and side match E06 and the board; both strands O-R-C-M-P ×2 to plum. |
| E15 | PASS | PASS | `987270dd5e260e56e848b8a14414084900970866d7b31450d291f762620c5589` | relay-control-room | Stopped recorder on a stool; pilot dark; plug removed on the desk; empty TEST socket; no people. |
| E16 | PASS | PASS | `7c2e5a9124a859f6d883877a2c22b5a15b63963b248a2ed3003a6312370cc32f` | village-green-tardis (gravel edge) | Wide low view across wet gravel: small Doctor beside the closed TARDIS at right, two tiny aerials with a red lamp on the distant hill, teal sky with a coral horizon; scarf reads correctly at this scale. |
| F01 | PASS | PASS | `2932787a7d5a8753e464478b68a5dfca9308d0a2183a482db0721b1ce0b7f03e` | village-allotments (bg: exchange-exterior) | Scarf on both back strands reads ochre-rust-cream-moss-plum, plum fringe; chapel has square open bellcote, green arched door, 3 arched side windows as on exchange board. |
| F02 | PASS | PASS | `0de526a0a838cafefee31fbe8f4b1cd0b54df11d894d4332cc715196b2399c8f` | exchange-interior | Miriam (brass round specs, teal cardigan, cream blouse) points at directory by wooden cord switchboard; green arched entrance door and green racks behind match board. |
| F03 | PASS | PASS | `0f764a6e603ba7f9aade0836cb0bca6021fc26f9f40ce505d91d576ce6c38f2d` | village-surgery-front | Doctor alone; scarf both strands correct order (crop); red post box set in brick recess beside the green surgery door. "SURGERY" plaque is legible but diegetic. |
| F04 | PASS | PASS | `6607df63b55c264d824eea31cd5a492beafc712ef09d221acd1f822eed120d0e` | village-lane-fork | Doctor from behind at fork: open market-yard gate left, stone bridge right with overhead cable; no vehicles; scarf order correct. |
| F05 | PASS | PASS | `87504b81dd0d4af952dfc6d15dc1a9f02d2308e7a0f88b6d091877e8ed917358` | village-surgery-rear | Doctor steadies the gatepost (prose F05[1]); empty crates under covered recess; scarf order correct in 2x crop. |
| F06 | PASS | PASS | `4fec41451730c85548789b1dc9e0410fffc8bfdd6f88269b1d109d187aaba84c` | exchange-interior | Miriam inserts one red patch lead; cream enamel clock upper left; Doctor by the rectangular rear service door; scarf order correct. |
| F07 | PASS | PASS | `988e78711df9e4838da3b584d3f3adf779d2c1d7642e1f4299e7a018bc06b2d4` | exchange-interior | Handwritten notice says avoid bridge / school hall / market lane, matching F07[0]; microphone lies with free unplugged jack; scarf order correct. |
| F08 | **FIX** | FIX | `62245003708aab34633d094db168cbbdf5012d4bce86f579d484551b8cc80dc4` | exchange-interior | See finding F08-1. |
| F09 | PASS | PASS | `516a8f78d746b282a982e799eba5e1348b2da02ef58e37bda754ccd809fbf3eb` | village-cottage-market-lane | Doctor alone on cottage steps under a lit upstairs window; no residents; market awnings in lane at left; scarf order correct. |
| F10 | PASS | PASS | `2a43e9965491959f7788703bc10ab786a82b87c91287ecb138752c9eb9c26ce8` | exchange-interior | Paper relay diagram shows 2 meters, phone left, exactly 6 toggles, TEST twin socket and round lamp right (crop); physical console not shown. |
| F11 | PASS | PASS | `e17071dffddef37cd31475fe3e386f9c893093b5b5cbed8700456db1231c86a1` | exchange-interior (rear door to service yard) | Empty chair in foreground; Doctor holds rectangular green rear door open onto walled yard; scarf order correct on both strands. |
| F12 | PASS | PASS | `3942ec8c4124d055b70d178119e9a8034db309bda7a725e4c5a6acf712661d42` | school-porch | Miriam and Doctor compare two checkbox lists under timber porch; no other people; scarf order correct (crop). |
| F13 | PASS | PASS | `5969282356f034654e6030b115ae01e88b98ffc97e9c7b15182bc9f8a154cb2b` | school-porch | Miriam kneels beside empty bench, closed dark two-buckle duty bag beneath; thin folder edge on floor at lower left; black lace-ups. |
| F14 | PASS | PASS | `ce5efab4360e287b99137cf097b3d04b3bf4e568eefc89a58ebb32a8e5c725bf` | school-porch | Miriam hands a sheet through the doorway toward an off-frame recipient; Doctor waits on porch; scarf order correct. |
| F15 | PASS | PASS | `c835b06f8586caf50bf36ef34b5cee3638a83cd71602b4241ad1f12153104db5` | school-porch | Miriam on black wall telephone; Doctor arms folded looking at the moor; scarf strands correct above and below the arms. |
| F16 | PASS | PASS | `a3cb9ab505d72512a61377e750178721f081e47066cb1d936d5193417b22f749` | allotments-to-relay (bg: relay-exterior-south) | Relay south face: glass extension east, two lattice masts behind west end with red lamp, green door with 3 concrete steps (crop) and handrails; scarf correct. |
| G01 | PASS | PASS | `378ff4bc0a81c52611e75aa49abd9d851b63a011a28468654cb89f7eccb0733b` | ash-tree-path (bg: quarry-rim) | Arthur (mustard hooded jacket, navy overalls, brown boots) carries two red-capped flasks beside the Doctor; scarf order correct (crop). |
| G02 | **FIX** | PASS | `1378dc42127f01844e25b98dc0570d805e12611aaa4192191d9a383fbc1b9c88` | quarry-floor-scout | Krail helmetless at open rectangular hatch with 3 fold-down steps; maroon disc on his left shoulder; Doctor across clear wet strip; scarf correct. |
| G03 | PASS | PASS | `f996ff00581bd07647d1b10362b025a409cd4098762fe82a72bd08215db62642` | quarry-shelter | Bar still across the corrugated door (pre-release state); copper line runs to a round contact beneath it; high frosted window left of door; Arthur's hands on knees, 5 digits each. |
| G04 | PASS | PASS | `715d96a244d06a1906d2fb2afcca09a1ee231ffc4e18e5dc33fc60d3a0a95378` | quarry-office-exterior + rear-gate | Arthur alone, no Doctor; red-brick office with one window and end chimney; low masonry weighbridge parapet; green rear gate with iron hook under small overhang; wet slope at left. |
| G05 | PASS | PASS | `e99a90223436e5664f996ba85016386b9849447c40c87cfa4d9bdd52b8d93db7` | quarry-rear-gate-path | Arthur crouches, sets gate open against wall with iron hook; strap hinge visible; walled inspection path clear; no other people. |
| G06 | **FIX** | FIX | `fc3f832457f2a4eaaf5552e23cee3b3afde9115368a4c5dde2891ff6589f456b` | quarry-office-interior | See finding OFFICE-1. Otherwise correct: phone with LOCAL / OUTSIDE LINE buttons, cable plan, tester, Doctor in green rear door; scarf order correct. |
| G07 | PASS | PASS | `3caaabb4b979c74526bb91dfebe19caa3f57ea254393387bed1683ce0e471af9` | quarry-shelter | Bar lifted toward its side bracket; copper contact beneath the lower catch. Upper hand is a single grip (fingers hooked over the bar top, thumb beneath, checked in a 2x crop); lower hand holds the latch tool. No occupants drawn. |
| G08 | PASS | PASS | `d58d24bcda1df5c2ab6c46c533c8e5a6cd4934371b892b6ddab48e1d9179a0e6` | quarry-office-interior (bg: quarry-shelter) | Sheet shows SHELTER LEFT ticked, ESCORT MET / SCHOOL ARRIVED blank, matching G08[2]; shelter through window has its single door open and a high window. |
| G09 | **FIX** | UNCERTAIN | `01cd26a1ca5a21deb0b204016b73d482aae67ea5b38adb05c5e49faecee52360` | quarry-rear-gate-path | See finding G09-1. Two red-capped flasks on the low wall under the overhang, Arthur alone, matching G05[2]. |
| G10 | **FIX** | PASS | `c76c7a4551122d6c697a3b0a9eafec8b727ac95a0d4414d20317d432ad04d91f` | quarry-floor-scout | Krail helmetless with maroon disc on his left shoulder; hands two fingers + thumb (crops); 3 hatch steps; no case or tools; scarf correct. |
| G11 | PASS | PASS | `93805e863448b72888510df674248ed8a08e9c2f801d93b8fcb90b8366d1f420` | quarry-drain | Insulated cable on a wooden support above a stone drain; nobody touches it; scarf order correct. |
| G12 | **FIX** | FIX | `3dc4602bc2b08b1214b8ed7afde2bbe126fe0b9d1957b727a8fd505a9af628a0` | quarry-shelter | See finding G12-1. |
| G13 | PASS | PASS | `94995b6b7ea3ae988cf0435d0f43b6305265bdb1d125a2170fad2a304760fdae` | quarry-office-interior | Timber-boarded office as on the board: thermos, LOCAL / OUTSIDE LINE phone, cable plan; folder dated 14 OCT 1975 (legible on purpose, per G13[5]). |
| G14 | **FIX** | FIX | `859b825f09a1422d0241afa5d0691c3eb924cdf9382911c662330485f3f4e4a2` | quarry-office-interior (bg: quarry-rear-gate) | See finding OFFICE-1. Otherwise correct: the notice text matches G14[0]; rear gate under its overhang stands open beyond the door; scarf order correct (crop). |
| G15 | PASS | PASS | `e49466c16efdd7936b9c1f5300cefc7f992be11e2ac60a47f0f488f152472a21` | moor-inspection-phone-point | Arthur on a sheltered wall phone; Doctor looks to lit school on the hill; no extra people; scarf order correct. |
| G16 | **FIX** | PASS | `0703d61512c526b8e47e61cb18a4ebd416dd90f5d7753d030225908c4779c4cf` | relay-exterior-green-door | Green service door with concrete steps and a steel handrail; glass extension at right; Miriam, Arthur and the Doctor match their boards; no tools or bags shown. Lower steps partly hidden by Miriam (count not verifiable). |
| H01 | PASS | PASS | `827621bf826661bee5ae1b72d7b045e93297e7167c054127066a727d2251b3d8` | relay-control-room | Three separate unreadable papers on the bench; no plug, recorder or case shown; Doctor's scarf correct (crop). |
| H02 | PASS | PASS | `fda28fa1d2bb376a9e42ddc50adc499d93e0b0545b905fad63b1cd42a0bacb75` | relay-control-room | Console: 2 amber meters with 1 needle each, cream no-dial phone at left, exactly 6 toggles, empty TEST twin socket, unlit round pilot at right. |
| H03 | PASS | PASS | `7a644cc8a069ee40ab44c0017507a3d75e6a570dc60e1efeb7a58951b0d4cb7f` | relay-control-room | Krail's near (left) shoulder carries the disc; closed case with 3 windows and upper-right seal under his arm; two unreadable count sheets; green NW door behind Miriam. |
| H04 | PASS | PASS | `dbdf9972da94278d11449fd17c4c40542a890b4f616e0c37e2e75340c5bc9713` | relay-control-room | Case opened: lid with 3 glazed apertures and a small round aperture at the hinge-side right; body windows glow teal; copper seal upper right untouched. |
| H05 | PASS | PASS | `b6b583b7b7b79ef5d7b2316b1e70fbb7bb199c49d9ac71b9eee6fc9a48c783f7` | relay-control-room | Arthur plugs a lead into the case's side port; case closed, seal upper right; Krail supervises, disc on left shoulder; no loopback plug. |
| H06 | PASS | PASS | `bcf77ca5af7c082d0401c25fedcb8d0b76fde1fc43eceeeb802723ed1daa3e92` | relay-control-room | Cream/brown recorder on wooden stool, 2 brown reels, one red knob front-right; microphone unplugged with free connector. |
| H07 | PASS | PASS | `8dc3d295954696329f9a900778fa072283932c55cdfe6c715526fa825d9d04b2` | relay-control-room | Slatted venetian blind lowered behind; CLAIM / SUPPORTING RECORD / SOURCE sheet matches H07[1]; scarf order correct. |
| H08 | PASS | PASS | `f6ed86bb8a9c598af6002baff3a7455e204820f0760c7a092bcdf6cfa41ddc71` | relay-north-corridor (bg: relay-control-room) | Windowless brick corridor with wall phone; Krail phones with a 3-digit hand, disc on his left shoulder, plain front collar tab as on board; Doctor in control-room doorway, scarf correct (crop). |
| H09 | **FIX** | FIX | `7c3d057f878cc50de230b5f62bd27ffc448313e4ae8c521d1a2609553cb4eae2` | relay-control-room | See H09-1. Desk itself correct: 2 meters, 6 toggles, no-dial phone, empty TEST, dark pilot. |
| H10 | PASS | PASS | `bca9914ee2237fe7ea4a2951c497d5601913899381ba0ce1600639d08f832294` | relay-control-room | Recorder on stool has 2 brown reels, single red knob front-right, handle behind; Miriam's index has only squiggle lines. |
| H11 | **FIX** | FIX | `a2bef7b4ab200387ad6698910e7d327f9898a27ace9e01dbe6e1113563a1e467` | relay-north-corridor | See H11-1 (scarf order). |
| H12 | PASS | PASS | `8af1735881128bbe1502eeb0405e97581f2cbe30419b4c0e5841e43d0fac8ae7` | relay-control-room | Case closed with 3 windows + copper seal upper right, side port flap with arrow marking; Krail's maroon disc on his left shoulder; visible hand shows two thick fingers. |
| H13 | PASS | PASS | `9e91db073e738224cb02608368b2c23700d07c88800f39a2d121f3771f888a1b` | relay-control-room | Open case: lid apertures + hinge-side round aperture over body seal; both scarf strands keep cyclic ochre-rust-cream-moss-plum order. |
| H14 | PASS | PASS | `3d680ebc35116cc60c607b5f519cda913a4f014d09634e97a7fb82b743bf2c90` | relay-control-room | Desk: 2 meters, 6 toggles, empty TEST, unlit amber pilot; guarded two-key selector with abstract marks only. |
| H15 | PASS | PASS | `ab756a372aabd9d1fc3c8260d1af306cf47d4a0a65e4d9c9f45e34bcf808e8ab` | relay-control-room | Blank tag on lead in Arthur's five-digit hands; Miriam's ledger lines carry no legible text. |
| H16 | PASS | PASS | `f34613d02ba78e5f9b14c98dcff2bb7100a7590aed8e074260ee49a81f478927` | relay-control-room | Two reels banded with paper strips, single red knob front-right, handle behind; both Arthur hands anatomically sound. |
| H17 | PASS | PASS | `c034b6195313e0361ad20feb40fe50c3e3850129174ed7bc0c6611c37f7d06df` | relay-control-room-threshold | Open corridor behind Krail; Krail's visible hand has two fingers + thumb; disc shoulder (his left) turned away and occluded; scarf order correct. |
| H18 | PASS | PASS | `58f992107ad4891be6a2b1c07769333efdbec99425fa2031decd8a4d6f8c2a32` | relay-exterior | Two lattice masts at west end, red lamp on one; glass extension east; landing + 2 steps matches relay board. Note: exterior establishing view although prose has player at doorway; rain heavy while prose says easing (minor, not flagged). |
| H19 | PASS | PASS | `6ac36aadb399394281ed07e32b44fce0f863697e76515dbf64d25454c0b81a90` | relay-control-room | Both scarf strands read ochre-rust-cream-moss-plum ×3 to fringe; venetian blind slats; 6 toggles; TEST empty. |
| H20 | **FIX** | FIX | `99affe3191607bd8ce94cffaecebcee15b5d56105e2981b3f27c2376db5ec271` | relay-control-room | See H20-1 (scarf truncated). |
| J01 | PASS | PASS | `8f67755b5eb0197a9888658291e5d172ac0233de82826d7da5dcfb3f38adf37b` | relay-control-room | Lowered venetian blind behind desk; 6 toggles, empty TEST, unlit pilot; visible scarf strand ochre-rust-cream-moss-plum-ochre-rust-cream-moss. |
| J02 | PASS | PASS | `529f50ccf07cd693e718bb4e43d17ecf0597f43307563e2001bc8d5098d7ef4a` | relay-control-room | Miriam on the no-dial cream handset at desk's left wing, Arthur over meters; 6 toggles, empty TEST; ledger text is illegible squiggle. |
| J03 | PASS | PASS | `b6da18902a0cbc740701768770eddd37b16792cdbdc0f9b5127fabf9cab47456` | relay-control-room | Open case: plain third window, seal upper right, lid round aperture hinge-side right; Krail faces left so his left-shoulder disc is near side, correctly shown. |
| J04 | PASS | PASS | `f1220b86213f3aef4b304dc59d20ea345645cee6f9f254f20ae1673a60b1ec08` | relay-control-room | Guarded isolation handle on desk side, lever up (not pulled); pilot an unlit amber lens; 6 toggles, empty TEST. Labels "ISOLATE"/"OFF" are in-world equipment labels (cf. TEST), not board captions. |
| J05 | PASS | PASS | `2497243b6020b3eadd0a296dbf481958efba1b9ce780a4d719922db7f2feca7c` | relay-control-room | Both amber meters settled together mid-scale; 6 toggles; TEST empty; pilot dark. |
| J06 | PASS | PASS | `6cbc96ea4efd446beb0bdcb8731d15278ccedd065b86e9c234b877dba1e7f74f` | relay-exterior | Two lattice masts, red lamp on the right-hand mast as on relay board; south face window-window-vent order; no beam. |
| J07 | PASS | PASS | `b872c713cc884c6ddb39607349d588caede65c652366ecacbc79c20bb49327f0` | relay-exterior-cable-aperture | Doctor holds shield (five-digit hand) while Arthur turns a wing nut; scarf not visible, consistent with prose "tucked well out of the water". |
| J08 | PASS | PASS | `d08350743a156d3323c04c88c2c1f99cc4e4a0a70169b48eb558ff4adb3453b5` | relay-control-room | Third body window shows three teal blocks, others dark; Krail's disc on his left shoulder (viewer right); scarf order correct. |
| J09 | PASS | PASS | `dfa964fb07187493f00b61e327851e362074a7ea2e0fff1461e99d53d359e117` | relay-control-room | Loopback plug lies on desk: two equal pins, yellow collar across both, fabric loop; TEST empty, pilot unlit, 6 toggles untouched. |
| J10 | PASS | PASS | `c675b93ceff7ca3380c45dac1bf5620a5725aeaa41743e6426ab75eef0eff50d` | relay-control-room | Plug seated in TEST with yellow collar at socket face, loop hanging clear of lamp and toggles; pilot still unlit (lights at J13). Valid for both mistake states. |
| J11 | PASS | PASS | `a346d9344c58f4e5d224deb39d3f8ccc425c002496ea61f20c19e5f08b8d8555` | relay-control-room | Arthur holds a blank tag (no wording) away from controls; open case with seal upper right and lid aperture at hinge side. |
| J12 | PASS | PASS | `185725f2c6f003023c76dfa5fed845c8ddb76e7ea90d529aa456f4afd24caef3` | relay-control-room | Krail in profile facing right (disc shoulder away); Doctor hands folded, five-digit hand; scarf order ochre-rust-cream-moss-plum-ochre; no text on case windows. |
| J13 | PASS | PASS | `cbc2c3bccb5139bbc17493a2185742cffcbeed5750183b0f952cc03cd6609743` | relay-control-room | Pilot lamp lit yellow-white beside inserted plug, light pooling on steel; meters steady; 6 toggles. |
| J14 | PASS | PASS | `409783303b6e0231a41b6ee411483a237a551614f8194f90c2e97ab7ecf30121` | relay-control-room | Pilot back to unlit amber, plug unchanged in TEST; Doctor cups ear with five-digit hand; both scarf strands ordered correctly. |
| J15 | PASS | PASS | `dc2bded6aa971ff7c94d4273d30470ee8d99fa9fc5c42d1944acae58077e2b50` | relay-control-room | Arthur holds a separate single-pin recording jack (not the loopback plug); recorder 2 reels, one red knob front-right. |
| J16 | PASS | PASS | `3fbdeeb5c92ebfea24919e005c3276744d6e3d515a422c8521dc8a1db1fdfcea` | relay-control-room | Krail faces left so his left-shoulder disc is near side, shown; gaze downward; Doctor scarf correct; no machinery or text. |
| J17 | PASS | PASS | `3c0cecb36168bc5541a9c83488f6284eed4708c06065afe5388fcfbac345eb5d` | relay-control-room | Third body window shows coral pattern, others dark; seal intact upper right; Krail faces right, disc shoulder away. |
| J18 | PASS | PASS | `c95c7d14b304b89e54e73e4ff0ee2bcb2493baa6d14891513bff608e4394d61f` | relay-control-room-threshold | Krail's open hand has exactly two fingers + thumb; disc shoulder occluded by turn; open corridor behind; scarf order correct. |
| J19 | PASS | PASS | `2d4c889b491e440ffe2e7f884600490def9421d05ce92c98629d28bce71c7aa0` | relay-control-room | Plug in TEST, meters steady, Arthur's hand resting flat (not pulling anything). Isolation handle itself is below frame (J04 places it low on the desk front), so not contradicted. |
| J20 | PASS | PASS | `b6a5d096ade5954f4756f78e2165295df630c06bc0d01b7afdf34205857668bc` | relay-control-room | Miriam's index sheet illegible; Doctor's hand behind back; scarf runs moss-plum-ochre-rust-cream-moss-plum-ochre correctly. |
| J21 | PASS | PASS | `773a389fd28db250411a5f5832e43607317deae78719aee17682c1786aac6f64` | relay-control-room | Recorder on stool (2 reels, one red knob front-right) linked by a lead to the open case on the bench; seal upper right; no people. |
| J22 | PASS | PASS | `326bd37a07b7d3099d0267ec1407d013908ec16abdaa1dcab1d938c19b1c26d5` | relay-control-room | Window shows only scattered drops (rain easing per prose); plug still seated in TEST; Miriam's fresh page is blank. |
| J23 | **FIX** | UNCERTAIN | `4a9937447dce991bd26265e754d6d87e3c787f0ea2a3f609078d8c33b5b5d3f4` | relay-control-room-threshold | See J23-1 (corridor wall drawn curved). Krail's disc on his left shoulder (viewer right); both hands three-digit; scarf order correct. |
| J24 | PASS | PASS | `ea5a71933bc771679a43d5a4467b9b66a8e62506d1222254b6de86ec10108447` | relay-control-room | Doctor's finger rests on the case's front edge beside the third window, not on the display; windows show abstract blocks only. |
| J25 | PASS | PASS | `411a68ca595d39858f4fc83af681f4232aef60ba8f0bdf0e7d6217a37ecf3ebd` | relay-control-room | Miriam alone, round brass spectacles, one five-digit hand on the cream no-dial handset, cord leading down; closed ledger in foreground. |
| J26 | PASS | PASS | `492dfc5f87ceca5ef15836ee828af82c3eb4b6d38f922f5bf44ed8b34650c2ea` | relay-control-room | Plug in TEST; pilot a faintly glowing amber (dimming); recorder 2 reels, one red knob; straight corridor seen through the open door. Valid for all three signed/complete/power arrivals (no outcome shown). |
| J27 | PASS | PASS | `2c4be2480d3cf271d76eedc21e19d32c127e190cd5e41940addf1fcad0e87d36` | relay-control-room | Neutral expressions (no celebration), valid for all three J27 outcomes; ledger and index illegible; scarf ochre-rust-cream-moss-plum. |
| J28 | PASS | PASS | `39e3ad814a9d1b2c7f17dc806fdea94a73e6d6f9560e5825a6ba0739c54ee4e4` | relay-control-room | Plug removed, lying beside TEST (two equal pins, yellow collar, loop); TEST empty; Krail omitted, which is acceptable for a static image; scarf order correct on both strands. |
