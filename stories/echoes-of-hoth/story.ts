import type { Story } from '../../src/engine/types';
import { art } from './art';
import { A } from './act-a';
import { B } from './act-b';
import { C } from './act-c';
import { D } from './act-d';
import { E } from './act-e';
import { F } from './act-f';
import { G } from './act-g';
import { H } from './act-h';

const story: Story = {
  id: 'echoes-of-hoth', revision: 1, title: 'Echoes of Hoth',
  subtitle: 'A Star Wars evacuation adventure',
  blurb: 'Echo Base is lost. Its people are not. Follow a missing work shift through the ice, unravel a reassuring green signal and help one Rebel transport carry a complete account of the living into the stars.',
  start: 'A01',
  eras: { base: { label: 'Echo Base' }, surface: { label: 'The western ice' }, transport: { label: 'Transport Wayfarer' }, space: { label: 'Beyond Hoth' } },
  flags: { alternate: { default: false }, reserve: { default: 85 }, aboard: { default: false }, recovery: { default: 'none', values: ['none', 'tone', 'latch', 'load', 'call', 'receipt', 'record', 'witness'] }, ledger: { default: false }, pulse: { default: false }, survey: { default: false }, cargo: { default: false }, relay: { default: false }, crew: { default: false }, tested: { default: false } },
  difficulties: { easy: { set: { reserve: 100 } }, medium: { set: { reserve: 85 } }, hard: { set: { reserve: 75 } } },
  difficultyNotes: { easy: 'A generous support allocation and unlimited undo.', medium: 'A careful complete route allows one corrected electrical mistake. Undo two steps.', hard: 'The complete rescue needs a clean electrical procedure. No undo.' },
  clock: { flag: 'reserve', label: 'SUPPORT RESERVE', format: 'number', unit: '%', visibleWhen: { flag: 'reserve', gte: 0 }, allowExpiredOn: [] },
  ui: { header: 'basic', transition: 'fade', eraBadges: true }, art,
  pages: [...A, ...B, ...C, ...D, ...E, ...F, ...G, ...H],
};

// A short route must account for the work and the journey it replaces.
// The extra paragraph belongs only to the arrival immediately after the choice.
function alternate(from: string, to: string, text: string, arrival: string) {
  const source = story.pages.find(p => p.id === from)!;
  const target = story.pages.find(p => p.id === to)!;
  source.choices!.push({ text, to, set: { alternate: true } });
  target.text.unshift({ if: { flag: 'alternate' }, text: arrival });
  for (const choice of target.choices!) choice.set = { ...choice.set, alternate: false };
}

alternate('A09', 'A11', 'Ask Sella to chase the refuge call while you pack the archive',
  'Sella keeps both entries and takes the lower refuge call herself. Only a scrap of sound comes back. While she tries again, you wait for the reader to go dark, slip the original wafer into its insulated sleeve and tuck it inside your parka. You disconnect the supply and shut the drawer.');
alternate('A14', 'A17', 'Have the supervisor report the names while you clear the lane',
  'The supervisor reads the names directly to Sella, carefully separating the people she remembers from the ones she saw today. You sweep the side recess, return a stray mug to her and walk the last passengers to the door. The heater falls silent as you take the western connector.');
alternate('A18', 'A20', 'Have Sella watch the returns during the heater test',
  'You link the yoke to the local service socket and turn it to the stop. As heat reaches the passage, Sella spots a carrier return at her desk. You have an excellent view of the empty rail. She marks the time for the pump team while you disconnect and stow the yoke, latch the panel and head for the gallery.');

alternate('B14', 'B17', 'Give the attendant the cargo call and take the last carrier out',
  'You guide the last carrier clear and hang up the chock. The attendant calls the cargo desk herself. Kesh agrees to hold room for twelve pending an actual count. Below you, R4 calls for the freight lift. The attendant takes her tag and waves you towards the stair.');
alternate('B18', 'B20', 'Ask Kesh to check the far end as you work the pressure door',
  'At the pressure station you ring the cradle desk. Kesh is there now. He can check the lower markings from his end, but his copy of the route board predates the crosswind. You agree to work from what you can each see. You test the inner seal and check the allocation for the access heater and lamps.');

alternate('C06', 'C08', 'Follow the rail by touch and test it for a gloved grip',
  'You keep your eyes on your boots and let one hand find the way. At the bend your cuff snags on a curled strip of binding. You press it flat. A dozen people could pass this way in blowing snow, and every one of them would have needed that hand free.');
alternate('C14', 'C17', 'Let the attendant guide the carrier in while you watch the rear wheels',
  'At the yellow stripe you call the receiving attendant forward. She guides the load through while you watch the rear wheels clear the doorway. At the desk she signs for the three bins and the floor crossing. You send Sella the freight receipt with the personnel question still open. The attendant points out the stair.');
alternate('C18', 'C20', 'Call Kesh for a gap in the freight traffic',
  'Kesh stops the next load at his desk. You descend the stairs, cross the grated bridge in the sudden quiet and wave the carrier through behind you. At the panel the fans and lamps check out. The green occupancy light tells you nothing about the latches hidden under the cradle.');

alternate('D14', 'D17', 'Let the supervisor count the stores while you guard the aisle',
  'From the bridge you hold the aisle clear through the last transfer. The supervisor adds three late thermal liners to the card and obtains a signed receipt. You give Sella the stores report, leaving the personnel latch to its own inspection. The supervisor directs you towards the relay room.');
alternate('D18', 'D20', 'Have Sella witness the disconnection over the comlink',
  'At the access panel you read Sella the service connection and use the yoke to start the relay ventilation. She waits on the line until you disconnect the lead, pocket the yoke and close the cover. The latch clicks. As you open the door, something inside clicks twice in reply.');

alternate('E08', 'E11', 'Give Sella the live record and seal the paper original for dispatch',
  'Sella takes custody of the live correction alongside the old returns. You roll the original strip into the dispatch sleeve and leave the automatic lead isolated. A test on the amber repeater reaches Drav. He agrees to meet you at the lower stair after the medical handover. You pocket the repeater and set the desk to standby.');
alternate('E14', 'E17', 'Take the rear of the medical group while Drav manages the call',
  'Drav takes the call box. You walk the last group to the receiver and wait for her count before doubling back. You put the box on standby while Drav sweeps the empty treatment area and ties back the screen. Sella sends you both to the lower stair. Drav goes to fetch the shelter key. You check the repeater in your pouch and take the connector.');
alternate('E18', 'E20', 'Ask Drav to check the draught from below',
  'Drav calls from the landing. He can feel the air down there, but the guard is buzzing loud enough to drown the call. You tighten a loose fixing at the stair head. The guard falls quiet, and this time you hear him breathe.');

alternate('F02', 'F12', 'Leave the repair call with Drav and take the scheduled lift now',
  'You close the service port and walk back to the junction with Drav. Sella calls as she leaves the ledger alcove with the live list. She can still hear you on the main personnel route. Drav puts in the request for a ventilation repair.');
alternate('F07', 'F09', 'Pair the workers for the walk and have each pair check in',
  'Six pairs file out. Drav sweeps the refuge and takes the rear. You shut down the fan, leaving the repaired connection guarded, and lead off at the pace of the slowest pair. At the low hatch six voices answer for six pairs. You count all twelve yourself before calling the receiver for clearance. She gives it.');
alternate('F14', 'F17', 'Transfer control and ask the receiver to trace the receipt',
  'The receiver accepts control and tracks the receipt to Kesh while you secure the station and climb the service stair. He confirms it before leaving his desk. Sella calls from aboard with the live list. Drav is still on the lower channel. At the top of the stair an attendant checks your tag and opens the gate.');
alternate('G14', 'G17', 'Let R4 dictate the witness reading for your departure note',
  'You compare the bar in the triangular window with the position R4 reports. They agree. You record both operators, the disconnected yoke and the limits of the standard check. The flight operator takes supervision. You clip the note in place, take its transmitted copy and duck towards the hatch.');

for (const id of ['F18', 'G18']) {
  story.pages.find(p => p.id === id)!.choices!.push({
    text: 'Give the crew your account and take your assigned seat', to: 'H12',
  });
}

export default story;
