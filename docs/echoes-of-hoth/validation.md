# Echoes of Hoth validation

Writer validation, 6 November 2026. Independent continuity review and the separate art-production checks remain required; this document is not a continuity stamp.

- 160 pages; eight reachable endings (four good including one best, four bad).
- 34,724 narrative words counting one primary text per conditional passage; 35,113 including the separately written alternative passages. Titles, choices, image prompts and art descriptions excluded.
- Smallest primary page: 202 words. Every page is a substantial scene, not a one-line transit stop.
- `npm run typecheck`: passed.
- Direct `checkStory` import on this pack: zero errors and zero warnings; 25,242 reachable states across all difficulties, 9,944 distinct start-to-ending paths. All eight endings reachable, no expired non-ending meter, no unseen choice or redundant conditional.
- Direct engine route assertions passed for all rows below. The same checks confirmed the selected ending and exact remaining reserve, rather than only walking page IDs.

| Route | Ending | Pages read | Rendered words | Reserve left |
|---|---|---:|---:|---:|
| easy | H20 | 110 | 23,862 | 35 |
| medium | H20 | 110 | 23,862 | 20 |
| hard | H20 | 110 | 23,862 | 10 |
| mediumRecovery | H20 | 110 | 23,873 | 10 |
| hardRecovery | H19 | 111 | 24,089 | 5 |
| ordinary | H18 | 108 | 23,438 | 55 |

## Clean route decisions

Default to the first visible choice, except the following destination selections. These destination selections identify real choices; they do not bypass conditions or effects.

`A06→A07; B04→B05; C03→C04; C10→C11; D05→D06; E05→E06; F04→F05; G05→G06; H02→H03; H03→H04; H04→H05; H06→H07; H08→H09; H11→H20`.

B08, D08 and G08 each have multiple choices sharing a destination; select the first one for a clean route. In particular B08's short interval call, D08's physical witness first and G08's isolated supply each avoid a ten-point correction.

Clean route in full:

`A01 → A02 → A03 → A04 → A05 → A06 → A07 → A08 → A09 → A10 → A11 → A18 → A19 → A20 → B01 → B02 → B03 → B04 → B05 → B06 → B07 → B08 → B09 → B10 → B11 → B18 → B19 → B20 → C01 → C02 → C03 → C04 → C05 → C06 → C07 → C08 → C09 → C10 → C11 → C18 → C19 → C20 → D01 → D02 → D03 → D04 → D05 → D06 → D07 → D08 → D09 → D10 → D11 → D18 → D19 → D20 → E01 → E02 → E03 → E04 → E05 → E06 → E07 → E08 → E09 → E10 → E11 → E18 → E19 → E20 → F01 → F02 → F03 → F04 → F05 → F06 → F07 → F08 → F09 → F10 → F11 → F18 → F19 → F20 → G01 → G02 → G03 → G04 → G05 → G06 → G07 → G08 → G09 → G10 → G11 → G18 → G19 → G20 → H01 → H02 → H03 → H04 → H05 → H06 → H07 → H08 → H09 → H10 → H11 → H20`

## Recovery and ordinary routes

For the ten-point recovery, take the second B08→B09 choice (hold a continuous test tone), whose actual effect is `reserve: -10` and local `recovery: tone`. B09 renders that mistake and its supervised repair. B10 resets the local marker. Medium can still follow the complete route to H20 with ten reserve. Hard reaches G05 with five reserve, takes G12's standard check, then H11→H12→H19; all twelve workers still escape, the record admits the omitted full aft test, and five reserve remains.

For the representative ordinary route, choose `A06→A12; B04→B12; C03→C12; D05→D12; E05→E12; F04→F12; G05→G12`, choose the correct manual call/source/witness decisions, then H11→H12→H18. This run deliberately performs the alternative practical jobs and does not claim the missing twelve received aboard.

The meter starts 100/85/75. Six routine access handovers cost thirty; seven complete investigation/escort/test branches cost thirty-five. Clean total sixty-five leaves 35/20/10. A ten-point correction is sustainable once on Medium for best, none on Hard. Low reserve offers a qualified ordinary handover on F04/F20/G05; it does not force an already-boarded player off a safe ship. H15 instead follows an explicit late return to the archive when its source was not recovered earlier.

## Independent editorial round-one corrections

The writer addressed only the three required findings: F20 now renders an unstarted handover with no claimed draw on its reachable five-reserve fallback; H19 distinguishes voluntary ordinary certification from actual evidence/test/reserve limits; H16 shows R4 isolating the aft panel with the player entirely outside the image. Typecheck, exhaustive structural validation, clean/recovery route assertions and direct assertions for those three cases passed after the changes. No continuity stamp was made; a new independent review remains required.

## Delivery boundaries

All narrative, page prompts, cast, art direction, scoped theme and reference inventory are present. Every page declares its visible cast. Optional sources, companions and rescued crowds are omitted from fixed merged illustrations. Reference WebPs, visual review hashes, scene generation, full application integration and independent editorial certification are owned by the coordinating agent. No commit, push or self-stamp was made by this writer.
