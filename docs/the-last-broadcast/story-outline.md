# The Last Broadcast

Original personal-use Doctor Who fan adventure, 6 November 1976, Briar End and Briar Fell, northern England. Unnamed ungendered original local relay assistant is the player; no age, gender, name or visual identity is assigned. The Fourth Doctor is visiting alone between unplaced television adventures. No actor likeness is used. Canon characters and concepts retain their established meanings; the village, station, Krail, Miriam Vale, Arthur Bell and events are invented for this episode.

## Premise and causal rules

A strange interruption at a terrestrial relay masks Field-Major Krail's covert military assessment. The Sontaran intends to send an authenticated survey claiming that the inhabited valley is empty and suitable as a concealed depot in the war against the Rutans. He needs the relay's tall aerials to lift his scout's weak signal beyond the valley; the Earth equipment is ordinary electrical machinery, not reality-changing technology. Disabling the aerials prevents tonight's report but leaves a survey to be retried. The best resolution preserves his signed raw observations, sends those observations through his own authenticated return channel, and obtains the receiving fleet's explicit rejection of an unreliable assessment. The fleet withdraws its approval for this particular depot; this is not peace with all Sontarans or permanent planetary immunity.

Krail's tampering has isolated telephone trunks and trapped two night maintenance workers in the quarry survey shelter. Miriam is the exchange supervisor; Arthur the relay engineer. The Doctor avoids causing injury, treats the surveyor as a person, refuses to let civilians become bait, and asks the player to reason from local knowledge. His sonic screwdriver loosens a plain jammed fastener at D12. The optional failed-probe choice at D12→D13 uses it once more to test the foreign lead, triggers a protection reset and costs fifteen units; it yields no decoded information. The tool never controls the Sontarans or replaces the final human procedure. The TARDIS is a space/time ship with an impossible interior, parked by the village green; leaving in it abandons the current emergency. No travel to undo decisions.

## Canon sources (primary)

- [Fourth Doctor, official character profile](https://www.doctorwho.tv/characters/fourth-doctor): adventurous, morally driven Time Lord; this story applies his curiosity and refusal to accept a military definition of people.
- [Sontarans, official character profile](https://www.doctorwho.tv/characters/sontarans): clone warriors from Sontar, spherical ships, longstanding war with Rutans.
- [The Sontaran Experiment, official story synopsis](https://www.doctorwho.tv/stories/the-sontaran-experiment): Fourth Doctor confronts covert Sontaran tests of human survivors. This episode's broadcast-survey operation is invented, not a retelling.
- [A brief history of the Sontarans, official feature](https://www.doctorwho.tv/news-and-features/a-brief-history-of-the-sontarans): military scouting of human weaknesses motivates Krail's operation.
- [Everything you need to know about the Sontarans, official feature](https://www.doctorwho.tv/news-and-features/everything-you-need-to-know-about-the-sontarans): clone identity and rear probic vent; no invented mind-control, omniscience or supernatural rules. The vent is not used as a puzzle weapon.
- [The TARDIS, official profile](https://www.doctorwho.tv/characters/the-tardis): space/time machine, blue box, larger inside. It remains parked throughout the adventure.

Specific survey fields, authentication rules, uplink pauses and relay wiring are invented episode details, demonstrated materially in the story before their use; they are not universal Sontaran lore. There are no Rutans onstage, clones of the local cast, hidden time loops or reality erasure.

## Structure and clue chain

160 substantial illustrated pages, minimum 32,000 narrative words. A01–A12 introduce the interruption and Doctor. Mutually exclusive B01–B16 (exchange investigation) and C01–C16 (quarry observation) provide different long investigations of the same operation. D01–D20 unite the evidence, identify the scout, and negotiate access. Mutually exclusive F01–F16 (valley evacuation) and G01–G16 (quarry rescue) let the player undertake one major operation while trusted adults handle the other. H01–H20 bring those operations together and recover the signed survey. J01–J28 are the relay confrontation and meaningful technical/moral choices. E01–E16 are distinct good and bad conclusions. A complete clean best route is 113 pages including its ending, within the requested 90–115; recoverable corrections use the same substantial scenes, while distinct early endings give shorter routes.

The best solution requires linking: the return path accepts the sender's signed raw records; the carrier lamp lights before the receiving channel is listening; the quiet interval is a receiving slot rather than failure; an Earth loopback plug sends a copy through the TEST socket without overwriting the raw archive; a full signed record makes Krail's claim falsifiable. Decisions never recap all relevant clues immediately before the final answers. Ordinary good endings include physical shutdown and evacuation, even without the full evidence solution.

## Meter and arrival invariants

The visible HOLDING POWER is relay battery headroom in units, not minutes; travel itself is not converted into fictitious clock arithmetic. Tampered mains power is unsafe, the battery supports the control and emergency line, and substantial operations spend fixed headroom. Starting power 200/180/165 on Easy/Medium/Hard, clean best cost145, final evidence reserve20: Easy leaves55, Medium35, Hard20. One15-point correction preserves best on Medium; Hard needs clean choices. Every charge is accounted for at operation boundaries; every non-ending arrival has positive power. No cycles or charge restoration. Local decision flags reset after their dependent scene so the exhaustive state graph stays finite and practical.

The Doctor remains with the player except explicitly delegated scenes, returning by an explicit bridge. Miriam supervises the exchange through the first investigation, makes a supervised relay visit at D09 after arranging cover for the board, and remains for the D20 assignments. She then leads the village operation while Arthur leads the quarry release; the player and Doctor choose which team to join. Arthur puts the relay in its protected hold before the ground work, and both teams explicitly reconvene there after their completion reports. Merged art uses only guaranteed present people and no optional carried object. No ending assumes a prisoner rescue, evacuation or transmitted evidence unless its path establishes it. An ordinary good ending can save local people while leaving the wider investigation to UNIT; military forces do not appear instantaneously or solve the player’s tasks.

## Art lock

Distinct Doctor Who style: 1970s British science-fiction paperback/book-cover illustration; expressive black ink contours and flat gouache; bold slightly offset screenprint-like shapes; eerie violet/teal/coral palette; paper grain; stylized invented faces, NO real actor likeness. 3:2, 1536×1024. This replaces the earlier shared visual-style idea. No cinematic oil-poster rendering or natural-history pencil/watercolour.

`stories/the-last-broadcast/art.ts` contains the exact cast/clothing/prop geometry. Each cast subject has its own sheet in `references/manifest.json`, with tightly related Krail helmet variants grouped. The Doctor's scarf repeats broad horizontal stripes in EXACT order ochre, rust, cream, moss, plum; never change the order or colours. The player is an unpictured first-person viewpoint. No approved review hashes are fabricated. Main orchestration generates, inspects, hashes and integrates reference and scene art; independent continuity review is required after story implementation.

## Implemented meter ledger

All costs are in holding-power **units**. Starting power: Easy 200, Medium 180, Hard 165. A charged scene's incoming choice applies its cost before that scene renders, so every displayed meter reading agrees with its narrated ledger. Branch-departure allowances apply on departure. Local mistake corrections each cost 15, with the local `mistake` flag consumed and reset on the following scene.

| Operation | Charged arrival/departure | Cost |
|---|---|---:|
| First investigation allowance | A12→B01 or C01 |10|
| Known sample | B08 or C08 |5|
| Investigation return | B16 or C16 |10|
| Protected alignment demonstration | D04 |10|
| Field-plan circuit check | D10 |10|
| Controlled return test | D16 |10|
| Ground-operation allowance | D20→F01 or G01 |10|
| Local/field connection | F06 or G06 |5|
| Shelter confirmation/branch change | F12 or G12 |10|
| Completed ground trace | F16 or G16 |10|
| Read-only source proof | H05 |10|
| Mains protection check | H11 |10|
| Secure local source copy | H16 |5|
| Hearing preparation | H20→J01 |10|
| Final protected test | J05 |5|
| Source transfer | J15 |5|
| Final constraints passage | J21 |10|
| **Clean full route** | |**145**|

D16 explicitly establishes the twenty-unit minimum operating buffer required to obtain a complete authenticated reply. Clean final reserve 55/35/20. One fifteen-unit correction leaves 40/20/5: best remains possible on Easy/Medium, while Hard obtains ordinary good E15 if all evidence choices are correct. Inadequate power for a further operation leads to E07; every non-ending arrival retains positive power. No recharge, cycles, accumulating counters or hidden new deadline.

`power`, `running`, `mistake`, `signed` and `complete` govern the hearing. A one-scene `delegated` flag records how the player shares an assignment. H01, H09, J01, J06 and J24 allow a shorter account of parallel work with the usual power costs. H17 offers the UNIT handover and J22 allows the player to stop on the recorded approval hold. `signed` records H14's complete read-only source versus edited working package; J11 can re-prepare the original for 15 units. `complete` records J20's full constraints record versus reassuring summary. The best result is `signed && complete && power >= 20`. No flag requires doing both mutually exclusive investigations or both player-led ground operations.

## Endings and exact scope

| Id | Kind | Result |
|---|---|---|
|E01|Good|Player gives an accurate report and safely delegates; Doctor and staff handle local shutdown/release.|
|E02|Bad|Premature programme assurance becomes unrequested depot certification.|
|E03|Bad|Exposed quarry challenge lets Krail contain witnesses before evidence is gathered.|
|E04|Good|Early controlled shutdown, negotiated release, human investigation; survey may be attempted elsewhere.|
|E05|Bad|Clearing the store destroys the strongest comparison and leaves a future hostile-assessment claim.|
|E06|Bad|Conditional protected status trades village consent for military discretion.|
|E07|Bad|Insufficient control reserve loses supervision while Krail sends his abbreviated assessment; people already safe.|
|E08|Bad|False ground-operation all-clear breaks coordination and lets the survey travel before the challenge.|
|E09|Bad|Public accusation uses the wrong audience/route and loses the controlled hearing.|
|E10|Good|Late safe stop preserves people/evidence and prevents tonight's accepted survey.|
|E11|Bad|Calling temporary evacuation depot consent supplies the officer's missing authorisation.|
|E12|Good|Prepared human handover to UNIT, with local evidence and tonight's uplink stopped.|
|E13|Good|Stop with receiving authority's documented approval hold; no complete withdrawal.|
|E14|Good|Source/claim insufficient for full archival standard, but meaningful inquiry/approval hold obtained.|
|E15|Good|Full evidence delivered, control buffer insufficient for final authenticated close; outcome requires follow-up.|
|E16|Best good|Full sealed evidence and constraints accepted; depot approval explicitly withdrawn, scout ordered out.|

## Validation

`npm run typecheck` passed. The structural check reached all 16 endings across 160 pages, 1,768 reachable states and 1,167,386 distinct paths with no errors or warnings. `npx tsx docs/the-last-broadcast/validate-routes.ts` asserts all four investigation/ground-operation combinations on all three difficulties, the Medium/Hard one-slip distinction, edited-source repair, and incomplete-constraint outcomes. The four full investigations each visit 113 pages. Sharing all five shorter assignments brings that down to 108. All 160 pages contain at least 221 narrative words before counting alternative rendered paths; total narrative exceeds 40,000 words, excluding art prompts, cast, choices and bible. The executable validation prints current exact counts.

Independent continuity review and finished illustration integration belong to main orchestration. This document records implementation checks, not an independent editorial stamp. Never self-stamp `.continuity-review`.

## Focused late-scene creative pass

H03/H09 and J07/J12/J16/J17/J23/J25 give the final hearing its local scale: Miriam insists on names, Arthur restores a programme people actually use, a leaking aperture interrupts the confrontation, and the raw archive carries the workers' imperfect voices. Krail's fear of losing command remains a motive rather than an excuse. E16 returns the result to an ordinary morning after the exact withdrawal order is checked. The Doctor's wit presses the contradiction in Krail's report and leaves the player responsible for the final choices. Eight corresponding image prompts vary scale, silhouette, focal detail and negative space within the existing cast and geometry. No new narrative mechanism or choice was added. This is a writing change awaiting independent continuity review, not a review stamp.
