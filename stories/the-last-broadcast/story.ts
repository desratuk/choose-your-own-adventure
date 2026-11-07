import type { Choice, Cond, Page, Story } from '../../src/engine/types';
import { stylePrefix, cast } from './art';
import { arrival } from './arrival';
import { exchangeRoute } from './exchange-route';
import { quarryRoute } from './quarry-route';
import { assessment } from './assessment';
import { villageOperation } from './village-operation';
import { quarryOperation } from './quarry-operation';
import { evidence } from './evidence';
import { finalOperation } from './final-operation';
import { endings } from './endings';

const is = (flag: string, value = true): Cond => ({ flag, is: value });
const not = (condition: Cond): Cond => ({ not: condition });
const all = (...conditions: Cond[]): Cond => ({ all: conditions });
const any = (...conditions: Cond[]): Cond => ({ any: conditions });
const ge = (n: number): Cond => ({ flag: 'power', gte: n });
const le = (n: number): Cond => ({ flag: 'power', lte: n });
const pages: Page[] = [];
function chain(scenes: Page[], next?: string) {
  scenes.forEach((scene, i) => pages.push({
    ...scene,
    text: [...scene.text],
    choices: i < scenes.length - 1 ? [{ text: 'Continue', to: scenes[i + 1].id }] : next ? [{ text: 'Continue', to: next }] : undefined,
  }));
}
chain(arrival);
chain(exchangeRoute, 'D01');
chain(quarryRoute, 'D01');
chain(assessment);
chain(villageOperation, 'H01');
chain(quarryOperation, 'H01');
chain(evidence);
chain(finalOperation);
chain(endings);
const page = (id: string) => pages.find((p) => p.id === id)!;
const setChoices = (id: string, choices: Choice[]) => { page(id).choices = choices; };
const choose = (text: string, to: string): Choice => ({ text, to });

// Every charged non-ending operation keeps positive control power on arrival.
function paid(text: string, to: string, n: number, set?: Choice['set']): Choice[] {
  return [
    { text, to, if: ge(n + 1), add: { power: -n }, ...(set ? { set } : {}) },
    { text, to: 'E07', if: le(n) },
  ];
}
function charge(id: string, n: number) {
  for (const scene of pages) {
    scene.choices = scene.choices?.flatMap((choice) => choice.to === id
      ? paid(choice.text, choice.to, n, choice.set)
      : [choice]);
  }
}
function localChoice(id: string, to: string, careful: string, hasty: string) {
  setChoices(id, [
    { text: careful, to, set: { mistake: false } },
    ...paid(hasty, to, 15, { mistake: true }),
  ]);
}
function correction(id: string, text: string, clean: string) {
  page(id).text.push({ if: is('mistake'), text, else: clean });
  page(id).choices = page(id).choices!.map((choice) => ({ ...choice, set: { mistake: false } }));
}
page('A08').onEnter = { set: { running: true } };
setChoices('A05', [choose('Help Arthur and the Doctor investigate', 'A06'), choose('Give your report and return safely home', 'E01')]);
setChoices('A10', [choose('Leave the programme switches alone', 'A11'), choose('Read the requested reassurance on PROGRAMME RETURN', 'E02')]);
setChoices('A12', [...paid('Investigate the village exchange with the Doctor', 'B01', 10), ...paid('Observe the quarry with the Doctor', 'C01', 10)]);
localChoice('B04', 'B05', 'Use the isolated monitoring socket', 'Try the public trunk under supervision');
correction('B05', 'The public patch fed the foreign bridge back into the trunk. Miriam removed it before any conversation left the board, but restoring the protected monitor required a fifteen-unit reset. The extra deduction is in Arthur’s ledger. You are now listening safely through the isolated socket.', 'The isolated socket has given you the signal without feeding a new command into the trunk. Miriam leaves the public patch unconnected.');
localChoice('C04', 'C05', 'Call the exchange on the local button', 'Try the outside-line button first');
correction('C05', 'The outside-line attempt returned a feedback tone instead of a distant operator. Arthur had to spend a fifteen-unit protection reset at Briar Fell before the local call could be restored. You have reached Miriam, but the reserve has paid for the unsuccessful test.', 'The local button reached Miriam without opening the uncertain public trunk. Arthur confirms that no protection reset was needed.');
for (const id of ['B12', 'C12']) {
  const next = id === 'B12' ? 'B13' : 'C13';
  setChoices(id, [choose('Keep the supervised circuit and continue investigating', next), choose('Authorise Arthur’s controlled shutdown', 'E04')]);
}
setChoices('C10', [choose('Stay concealed and record what Krail says', 'C11'), choose('Step out and challenge Krail here', 'E03')]);
setChoices('D05', [choose('Keep working toward release and an authenticated hearing', 'D06'), choose('Use the safe shutdown and arrange a human investigation', 'E04')]);
localChoice('D12', 'D13', 'Follow Arthur’s numbered isolation procedure', 'Ask the sonic tool to probe the foreign lead directly');
correction('D13', 'The unfamiliar probe triggered the foreign lead’s protection response. The Doctor stopped it immediately, and Arthur completed the ordinary spacer repair after a fifteen-unit reset. The tool did not decode the survey; its unnecessary test has simply cost reserve.', 'The isolated spacer repair needed no foreign probe and no reset. Arthur records the safe procedure as completed.');
setChoices('D17', [choose('Leave the original store intact', 'D18'), choose('Release the catch and clear the survey store', 'E05')]);
setChoices('D19', [choose('Refuse to certify a depot the village has not agreed to', 'D20'), choose('Accept protected status and certify the site uncontested', 'E06')]);
setChoices('D20', [...paid('Join Miriam’s village operation with the Doctor', 'F01', 10), ...paid('Join Arthur’s quarry release with the Doctor', 'G01', 10)]);
localChoice('F04', 'F05', 'Use the inspected market-yard route', 'Send the utility vehicle by the straight bridge route');
correction('F05', 'At the bridge, a hot junction smell made the driver stop before entering the crossing. Reopening the protected field patch and turning the vehicle back cost fifteen units. The passengers are safe, and the vehicle has now completed the slower market-yard approach.', 'The vehicle used the cleared yard as planned. Its slow turn cost no additional field operation, and the bridge remained outside the passenger route.');
localChoice('G04', 'G05', 'Prepare the sheltered rear-gate route', 'Use the direct open slope to shorten the release');
correction('G05', 'The wet slope proved too slippery for a controlled walk. Arthur stopped before anyone fell, reopened the protected field patch and arranged the rear route instead. The extra supervised change cost fifteen units. The safer gate is now ready.', 'The rear gate was prepared before the shelter opened. No emergency route change or extra field draw was needed.');
for (const id of ['F08', 'G08']) {
  setChoices(id, [choose('Report the operation in progress and verify the last arrivals', id === 'F08' ? 'F09' : 'G09'), choose('Report the operation complete and release its field connection', 'E08')]);
}
localChoice('F13', 'F14', 'Compare the folder’s date with the recorded inventory', 'Order an urgent recall to search for the supposed missing file');
localChoice('G13', 'G14', 'Compare the folder’s date with the recorded inventory', 'Order an urgent recall to search for the supposed missing file');
for (const id of ['F14', 'G14']) correction(id, 'The urgent search confirmed that no original was missing. Reopening the protected circuit cost fifteen units before the duplicate folder was identified. The inventory is now reconciled, with the unnecessary operation left honestly in the account.', 'The dates and inventory identified the folder as a duplicate. The actual originals were already accounted for, so no emergency field recall was needed.');
setChoices('H06', [choose('Keep the recording for the requested authenticated return', 'H07'), choose('Broadcast the accusation over the ordinary programme now', 'E09')]);
setChoices('H14', [
  { text: 'Prepare a read-only copy of the complete sealed archive', to: 'H15', set: { signed: true } },
  { text: 'Prepare a clean working version with the clearest voices and index', to: 'H15', set: { signed: false } },
]);
page('H15').text.push({ if: is('signed'), text: 'Your tag identifies the complete read-only source. Its command seal can be compared with the original store.', else: 'Your tag identifies the edited working package. It may be clear to a human listener, but it is a new version without the original archive’s matching seal.' });
setChoices('H20', [...paid('Attempt the controlled hearing with the receiving command', 'J01', 10), choose('Shut down safely and hand the evidence to UNIT', 'E12')]);
setChoices('J04', [choose('Continue the protected final procedure', 'J05'), choose('Use the physical safe stop and keep the evidence on Earth', 'E10')]);
localChoice('J09', 'J10', 'Insert the loopback plug in TEST', 'Select PROGRAMME RETURN');
correction('J10', 'The programme route returned a chirp to the ordinary monitor instead of the receiving office. Arthur isolated it before any source package left the station, then restored TEST through a fifteen-unit protection reset. The protected route is now correct, with the loss recorded.', 'The TEST branch returned the route identification directly to the protected channel. No programme correction or protection reset was required.');
setChoices('J11', [
  choose('Keep the package named on the source tag', 'J12'),
  ...paid('Prepare a fresh read-only package from the complete original store', 'J12', 15, { signed: true }),
]);
localChoice('J13', 'J14', 'Hold through the outgoing tones and release in the quiet interval', 'Release the output as soon as the pilot lamp lights');
correction('J14', 'The early release collided with the outgoing address tones. The receiver rejected that start, and Arthur spent fifteen units restoring a clean protected interval. The Doctor then identified the actual answer slot. The retry has succeeded, without changing the source.', 'You waited for the listening interval. The first return was accepted without a collision or reset.');
page('J16').text.push({ if: is('signed'), text: 'The receipt identifies the package as a matching read-only archive. Krail’s own command seal has survived the journey.', else: 'The receipt identifies an edited working version. The voices have arrived, but the receiving office cannot treat this package as the requested sealed original.' });
setChoices('J18', [choose('Refuse: tonight’s evacuation is not permission for a depot', 'J19'), choose('Certify the depot site clear because the local movement succeeded', 'E11')]);
setChoices('J19', [choose('Continue and provide the final constraints record', 'J20'), choose('Stop with the approval hold preserved for UNIT', 'E13')]);
setChoices('J20', [
  { text: 'Send the full constraints, linked to the preserved raw observations', to: 'J21', set: { complete: true } },
  { text: 'Send a concise summary of the successful local movement', to: 'J21', set: { complete: false } },
]);
const full = all(is('signed'), is('complete'));
const best = all(full, ge(20));
const partial = all(full, le(19));
const unsupported = any(not(is('signed')), not(is('complete')));
page('J27').text.push({ if: best, text: 'The complete closing order is recorded: the unsupported assessment is rejected, and approval for the Briar depot is withdrawn. The receiving office’s identifying mark follows it intact.' });
page('J27').text.push({ if: partial, text: 'The complete evidence reached the office, and the reply began to challenge the site. Reserve forced the return to end before its authenticated closing order. No one can honestly claim a final withdrawal from that unfinished record.' });
page('J27').text.push({ if: unsupported, text: 'The receiving office has put approval on hold for further inquiry. The selected source or final summary did not satisfy the complete archival request, so a final withdrawal has not been issued.' });
setChoices('J28', [
  { text: 'Record the result and return the village to ordinary use', to: 'E16', if: best },
  { text: 'Record the result and return the village to ordinary use', to: 'E15', if: partial },
  { text: 'Record the result and return the village to ordinary use', to: 'E14', if: unsupported },
]);
for (const [id, n] of [
  ['B08', 5], ['C08', 5], ['B16', 10], ['C16', 10],
  ['D04', 10], ['D10', 10], ['D16', 10],
  ['F06', 5], ['G06', 5], ['F12', 10], ['G12', 10], ['F16', 10], ['G16', 10],
  ['H05', 10], ['H11', 10], ['H16', 5], ['J05', 5], ['J15', 5], ['J21', 10],
] as const) charge(id, n);

const good = new Set(['E01', 'E04', 'E10', 'E12', 'E13', 'E14', 'E15', 'E16']);
const endingTimes: Record<string, string> = {
  E01: '7 NOV 1976 · MORNING', E04: '7 NOV 1976 · MORNING',
  E10: '7 NOV 1976 · AFTER MIDNIGHT', E12: '7 NOV 1976 · BEFORE DAWN',
  E14: '7 NOV 1976 · DAWN', E16: '7 NOV 1976 · DAWN',
};
for (const ending of endings) {
  page(ending.id).choices = undefined;
  page(ending.id).ending = { kind: good.has(ending.id) ? 'good' : 'bad', ...(ending.id === 'E16' ? { best: true } : {}) };
  page(ending.id).time = endingTimes[ending.id] ?? '6–7 NOV 1976 · NIGHT';
}

// Before H10 even the costliest earlier route retains enough power for every offered charge.
const noExhaustionYet = new Set(pages.slice(0, pages.findIndex((p) => p.id === 'H10')).map((p) => p.id));
for (const scene of pages) if (noExhaustionYet.has(scene.id) || scene.id === 'H15' || scene.id === 'J04') scene.choices = scene.choices?.filter((choice) => choice.to !== 'E07');

const story: Story = {
  id: 'the-last-broadcast', revision: 1,
  title: 'The Last Broadcast', subtitle: 'A Doctor Who adventure',
  blurb: 'A wet English valley. A missing voice. A Sontaran survey that calls your village empty. Join the Fourth Doctor and make the right listener hear the truth.',
  start: 'A01',
  eras: {
    village: { label: 'Briar End' }, moor: { label: 'Briar Fell' },
    relay: { label: 'Briar Fell Relay' }, exchange: { label: 'The Chapel Exchange' }, quarry: { label: 'Old Clee Quarry' },
  },
  flags: { power: { default: 180 }, running: { default: false }, mistake: { default: false }, signed: { default: true }, complete: { default: false } },
  difficulties: { easy: { set: { power: 200 } }, medium: { set: { power: 180 } }, hard: { set: { power: 165 } } },
  difficultyNotes: {
    easy: '200 holding-power units and unlimited undo. Room for several careful recoveries.',
    medium: '180 holding-power units and two undo steps. One fifteen-unit correction still permits the complete result.',
    hard: '165 holding-power units and no undo. The complete result requires a clean procedure.',
  },
  ui: { header: 'basic', transition: 'fade', eraBadges: true },
  clock: { flag: 'power', label: 'HOLDING POWER', format: 'number', unit: ' units', visibleWhen: is('running'), allowExpiredOn: [] },
  art: { stylePrefix, cast }, pages,
};
export default story;
