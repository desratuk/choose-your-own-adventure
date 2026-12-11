import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkStory } from '../src/engine/check';
import type { Page, Story } from '../src/engine/types';

function story(...pages: (Pick<Page, 'id'> & Partial<Page>)[]): Story {
  return {
    id: 'test', title: 'Test', subtitle: '', blurb: '', start: 'A',
    eras: { here: { label: 'Here' } }, flags: {}, art: { stylePrefix: '', cast: {} },
    pages: pages.map(p => ({ title: p.id, era: 'here', text: ['Test'], imagePrompt: 'Test', ...p })),
  };
}

const end: Pick<Page, 'id' | 'ending'> = { id: 'E', ending: { kind: 'good', best: true } };
const go = (to: string) => ({ text: 'Go to ' + to, to });

test('counts each choice into a shared state and each distinct difficulty start once', () => {
  const s = story(
    { id: 'A', choices: [go('B'), { ...go('B'), text: 'Also go to B' }, go('E')] },
    { id: 'B', onEnter: { set: { light: true } }, choices: [go('E')] }, end,
  );
  s.flags.light = { default: false };
  s.difficulties = { easy: { set: { light: true } } };
  const report = checkStory(s);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.stats, { pages: 3, endings: 1, endingsReached: 1, states: 5, paths: 6 });
  assert.deepEqual(report.arrivals.E.light, [true, false]);
});

test('a cycle with an exit is finishable even when it loops through the start', () => {
  const report = checkStory(story({ id: 'A', choices: [go('B')] }, { id: 'B', choices: [go('A'), go('E')] }, end));
  assert.equal(report.stats.paths, null);
  assert.deepEqual(report.sampleRoutes.E, ['A', 'B', 'E']);
  assert.deepEqual(report.errors, []);
});

test('only states in a closed branch are trapped', () => {
  const report = checkStory(story({ id: 'A', choices: [go('B'), go('E')] }, { id: 'B', choices: [go('B')] }, end));
  assert.equal(report.stats.paths, null);
  assert.deepEqual(report.errors, ['Trapped: B with {} can never reach an ending']);
});

test('flag values containing punctuation keep distinct states and conditional passages', () => {
  const s = story({ id: 'A', choices: [
    { ...go('E'), set: { x: 'a,b', y: 'c' } },
    { ...go('E'), set: { x: 'a', y: 'b,c' } },
  ] }, { ...end, text: [{ if: { flag: 'x', is: 'a,b' }, text: 'One', else: 'Two' }] });
  s.flags = { x: { default: '' }, y: { default: '' } };
  const report = checkStory(s);
  assert.equal(report.stats.states, 3);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);
});

test('a missing destination is reported before graph traversal', () => {
  const report = checkStory(story({ id: 'A', choices: [go('missing')] }));
  assert.equal(report.stats.states, 0);
  assert.match(report.errors[0], /goes to missing page missing/);
});

test('a preview route keeps the state-changing detour even when two paths merge', () => {
  const s = story(
    { id: 'A', choices: [go('B'), go('C')] },
    { id: 'B', choices: [{ ...go('E'), if: { flag: 'key' } }, go('F')] },
    { id: 'C', choices: [{ ...go('B'), set: { key: true } }] },
    end, { ...end, id: 'F' },
  );
  s.flags.key = { default: false };
  const report = checkStory(s);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.sampleRoutes.B, ['A', 'B']);
  assert.deepEqual(report.sampleRoutes.E, ['A', 'C', 'B', 'E']);
  assert.equal(report.samples.E.key, true);
});

test('a blocked choice is diagnosed and does not count as an ending', () => {
  const s = story({ id: 'A', choices: [go('E'), go('B')] },
    { id: 'B', choices: [{ ...go('E'), if: { flag: 'key' } }] }, end);
  s.flags.key = { default: false };
  const report = checkStory(s);
  assert.equal(report.stats.paths, 1);
  assert.ok(report.errors.some(error => error.includes('Dead end: no choices on B')));
  assert.ok(report.errors.some(error => error.includes('Trapped: B')));
});

test('a long finite countdown reaches an ending without recursive path counting', () => {
  const s = story({ id: 'A', choices: [
    { ...go('A'), if: { flag: 'left', gte: 1 }, add: { left: -1 } },
    { ...go('E'), if: { flag: 'left', is: 0 } },
  ] }, end);
  s.flags.left = { default: 10000 };
  const report = checkStory(s);
  assert.deepEqual(report.errors, []);
  assert.equal(report.stats.paths, 1);
  assert.equal(report.stats.states, 10002);
});
