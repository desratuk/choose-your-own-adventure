# Echoes of Hoth validation

Replayed on 12 December 2026 after the shared assignments and earlier handovers were added. The independent reviewer approved the revised story. The [continuity stamp](../../stories/echoes-of-hoth/.continuity-review) and the checks against the reviewed artwork both pass.

- 160 pages; eight reachable endings (four good including one best, four bad).
- 35,787 narrative words counting the primary text of each conditional passage, or 36,176 including alternative passages. This excludes titles, choices, image prompts and art descriptions.
- Smallest primary page: 202 words. Every page is a substantial scene, not a one-line transit stop.
- `npm run check` found 32,836 reachable states across all difficulties and 21,347,160 distinct paths to the eight endings, with no errors or warnings.
- Each row counts the pages and words rendered by the engine, including the ending.

| Route | Ending | Pages read | Rendered words | Reserve left |
|---|---|---:|---:|---:|
| Easy | H20 | 110 | 23,876 | 35 |
| Medium | H20 | 110 | 23,876 | 20 |
| Hard | H20 | 110 | 23,876 | 10 |
| Medium, one correction | H20 | 110 | 23,887 | 10 |
| Hard, one correction | H19 | 111 | 24,103 | 5 |
| Medium, alternate jobs | H18 | 108 | 23,441 | 55 |
| Hard, shared assignments | H20 | 100 | 22,190 | 10 |
| Hard, scheduled lift and early handover | H18 | 81 | 17,563 | 25 |

## Clean route decisions

Default to the first visible choice, except the following destination selections. These destination selections identify real choices; they do not bypass conditions or effects.

`A06→A07; B04→B05; C03→C04; C10→C11; D05→D06; E05→E06; F04→F05; G05→G06; H02→H03; H03→H04; H04→H05; H06→H07; H08→H09; H11→H20`.

B08, D08 and G08 each have multiple choices sharing a destination; select the first one for a clean route. In particular B08's short interval call, D08's physical witness first and G08's isolated supply each avoid a ten-point correction.

Clean route in full:

`A01 → A02 → A03 → A04 → A05 → A06 → A07 → A08 → A09 → A10 → A11 → A18 → A19 → A20 → B01 → B02 → B03 → B04 → B05 → B06 → B07 → B08 → B09 → B10 → B11 → B18 → B19 → B20 → C01 → C02 → C03 → C04 → C05 → C06 → C07 → C08 → C09 → C10 → C11 → C18 → C19 → C20 → D01 → D02 → D03 → D04 → D05 → D06 → D07 → D08 → D09 → D10 → D11 → D18 → D19 → D20 → E01 → E02 → E03 → E04 → E05 → E06 → E07 → E08 → E09 → E10 → E11 → E18 → E19 → E20 → F01 → F02 → F03 → F04 → F05 → F06 → F07 → F08 → F09 → F10 → F11 → F18 → F19 → F20 → G01 → G02 → G03 → G04 → G05 → G06 → G07 → G08 → G09 → G10 → G11 → G18 → G19 → G20 → H01 → H02 → H03 → H04 → H05 → H06 → H07 → H08 → H09 → H10 → H11 → H20`

## Shorter routes

For the shorter complete rescue, follow the clean route with nine changes. Take the second choice at A09, A18, B18, C06, C18, D18, E08, E18 and F07. These skip ten pages. The work still costs the same reserve.

For the early handover, follow the clean route to F02. Take the scheduled lift to F12, then give the crew your account at F18 and take your seat. The route ends through H12 at H18. The missing shift remains unconfirmed.

## Recovery and ordinary routes

For the ten-point recovery, take the second B08→B09 choice (hold a continuous test tone), whose actual effect is `reserve: -10` and local `recovery: tone`. B09 renders that mistake and its supervised repair. B10 resets the local marker. Medium can still follow the complete route to H20 with ten reserve. Hard reaches G05 with five reserve, takes G12's standard check, then H11→H12→H19; all twelve workers still escape, the record admits the omitted full aft test, and five reserve remains.

For the representative ordinary route, choose `A06→A12; B04→B12; C03→C12; D05→D12; E05→E12; F04→F12; G05→G12`, choose the correct manual call/source/witness decisions, then H11→H12→H18. This run deliberately performs the alternative practical jobs and does not claim the missing twelve received aboard.

The meter starts 100/85/75. Six routine access handovers cost thirty; seven complete investigation/escort/test branches cost thirty-five. Clean total sixty-five leaves 35/20/10. A ten-point correction is sustainable once on Medium for best, none on Hard. Low reserve offers a qualified ordinary handover on F04/F20/G05; it does not force an already-boarded player off a safe ship. H15 instead follows an explicit late return to the archive when its source was not recovered earlier.

## Original writer handover · 6 November 2026

The writer corrected three findings. F20 leaves the handover unstarted at five reserve, H19 distinguishes voluntary certification from a limit on evidence, testing or reserve, and H16 shows R4 isolating the aft panel with the player out of frame. The original handover left illustration production and independent certification to the coordinating team.
