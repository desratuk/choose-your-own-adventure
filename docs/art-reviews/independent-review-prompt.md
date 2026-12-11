# Independent illustration review

Act as an independent visual continuity reviewer for a branching adventure game. Use your highest available reasoning and your image-viewing tools. This is a read-only review. Work from the current artwork and its sources before reading earlier reviewers’ findings.

Review all 480 scene illustrations across the three games in the `create-your-own-adventure-opus` workspace on branch `codex/three-franchise-adventures`. Use all 49 reference sheets as applicable.

| Game | Pack directory | Scenes |
| --- | --- | --- |
| Star Wars · Echoes of Hoth | `stories/echoes-of-hoth/` | 160 |
| Jurassic Park · Isla Nublar: After Hours | `stories/isla-nublar-after-hours/` | 160 |
| Doctor Who · The Last Broadcast | `stories/the-last-broadcast/` | 160 |

The illustrations players see are `images/<scene-id>.webp` in each pack. Use `references/` and its manifest for character, prop and location boards. Read each scene’s prose and the relevant arrivals in the story source. Use `art-src/<scene-id>.png` for close detail where available. If you have attachments only, use the provided scene IDs, images, reference sheets and excerpts. List any missing inputs explicitly. Track work separately by game and report the exact versions you opened, since exports can change during production.

## Pass 1 — Inspect each scene

1. Inventory the assigned IDs. Open every final image individually at readable resolution. A contact sheet can orient you. Use the full image and close crops to decide findings.
2. Inspect anatomy and physical contact. Count limbs and visible fingers where ambiguous. Trace each limb to its owner and through the joints. Check grips, feet, load-bearing surfaces, overlaps, reflections, and objects that float, merge or duplicate.
3. Check identity, clothing, props and the depicted beat against their boards and the scene’s reachable arrivals. Check colors, markings, side-specific details, scale, component counts, attachment points and operating state. Where prose or a choice requires one state, inspect that state. Where arrivals differ, look for an illustration that works on all applicable routes.
4. Trace handedness from the character’s torso and hips, accounting for pose and camera direction. In Jurassic Park, Tomas Reed’s wrapped injury is on his anatomical **right** ankle. Check the wrapped cuff, upper eyelets and loose lace ends when visible, and whether the right leg rests on the specified padding or stays clear of the ground. If you cannot see a detail, record its occlusion.

## Pass 2 — Compare locations side by side

Group every assigned image by the physical places it shows, including background locations that can be identified. Choose a clear anchor image and the location board for each group. Compare every group member directly with the anchor and with nearby views that show the same hardware or structure. Track viewpoints and which side of each object the camera sees.

Check fixed geometry first. Count stair treads and risers where the full flight is visible. Compare landings, stringers, guardrails, door swings, hinges, latch sides, windows, support posts, mechanisms, route landmarks and prop positions. Then check story-driven changes such as installed shoring, an opened gate, a moved control or a powered-down lamp. Cite the matching scene and the prose when a change is intentional. Treat viewpoint, perspective and occlusion as evidence when deciding whether a difference is real.

## Return evidence

Give each assigned scene one row marked **PASS**, **FIX**, **UNCERTAIN** or **UNREVIEWED**. For a fix, state the scene ID and file, the exact visible region, the observation, the expected state with the reference or comparison scene ID, and the smallest art correction that would resolve it. Include the current WebP SHA-256 if you have repo access. For a pass, give one concrete observation from the image. Mark inaccessible images unreviewed and ambiguous evidence uncertain.

End with the location groups and their scene IDs, the scene totals by result, and any IDs still outstanding. If time runs out, return the verified rows and remaining IDs so the next reviewer can resume. Keep each finding specific enough for an artist to reproduce and a second reviewer to verify.
