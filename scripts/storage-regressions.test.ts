import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import type { Story } from '../src/engine/types';
import { circuits } from '../src/reader/circuits';
import { changedRun, hasTemporaryProgress, loadEndings, loadEndingText, loadRun, loadTextSize, recordEnding, saveRun, saveTextSize, type Run } from '../src/reader/storage';

const one: Story = {
  id: 'one', title: '', subtitle: '', blurb: '', start: 'A01', flags: {},
  eras: { base: { label: 'Base' } }, art: { cast: {}, stylePrefix: '' },
  pages: [
    { id: 'A01', title: 'Start', era: 'base', text: [], imagePrompt: '', choices: [{ to: 'E01', text: 'Go' }] },
    { id: 'E01', title: 'End', era: 'base', text: [], imagePrompt: '', ending: { kind: 'good' } },
  ],
};
const two = { ...one, id: 'two' };
const run: Run = {
  difficulty: 'medium',
  current: { pageId: 'A01', state: {}, era: 'base', time: '', lastDeparted: null },
  history: [],
};

function storage(t: TestContext) {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else Reflect.deleteProperty(globalThis, 'localStorage');
  });
  const data = new Map<string, string>();
  const store = { data, blocked: false };
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get() {
      if (store.blocked) throw new Error('Storage blocked');
      return {
        getItem: (key: string) => data.get(key),
        setItem: (key: string, value: string) => data.set(key, value),
        removeItem: (key: string) => data.delete(key),
      };
    },
  });

  return store;
}

test('blocked saves survive story switches and return to normal when storage recovers', (t) => {
  const store = storage(t);
  const { data } = store;
  store.blocked = true;
  saveRun('one', run);
  recordEnding('one', 'E01', ['One']);
  assert.equal(hasTemporaryProgress('one'), true);
  assert.equal(loadRun(two).run, null);
  assert.deepEqual(loadRun(one).run?.current, run.current);
  assert.deepEqual(loadEndings('one'), ['E01']);

  store.blocked = false;
  saveRun('one', run);
  assert.equal(hasTemporaryProgress('one'), false);
  assert.deepEqual(loadEndingText('one', one.pages[1]), ['One']);
  recordEnding('one', 'E02', ['Two']);
  assert.equal(hasTemporaryProgress('one'), false);
  assert.deepEqual(loadEndings('one'), ['E01', 'E02']);
  assert.deepEqual(loadRun(one).run?.current, run.current);
  saveRun('one', null);
  assert.equal(loadRun(one).run, null);

  data.set('cyoa:two:run', '{}');
  data.set('cyoa:two:endings', 'false');
  assert.equal(loadRun(two).run, null);
  assert.deepEqual(loadEndings('two'), []);
});

test('compatible saves receive new flags, canonical page data and bounded undo history', (t) => {
  storage(t);
  const story = { ...one, flags: { key: { default: false } } };
  const history = [run.current, run.current, run.current];
  for (const [difficulty, expected] of [['easy', 3], ['medium', 2], ['hard', 0]] as const) {
    saveRun('one', { ...run, difficulty, current: { ...run.current, era: 'old' }, history });
    const loaded = loadRun(story).run!;
    assert.ok(loaded.savedAt);
    assert.equal(loaded.current.era, 'base');
    assert.equal(loaded.current.state.key, false);
    assert.equal(loaded.history.length, expected);
    assert.ok(loaded.history.every(snap => snap.state.key === false));
  }
});

test('corrupt entries cannot crash undo or skip across a gap in the history', (t) => {
  const { data } = storage(t);
  data.set('cyoa:one:run', JSON.stringify({
    ...run, difficulty: 'easy', history: [run.current, null, run.current],
  }));
  assert.deepEqual(loadRun(one).run?.history, [run.current]);
});

test('an invalid current scene falls back to the last playable page without overwriting storage', (t) => {
  const { data } = storage(t);
  const story = { ...one, flags: { route: { default: 'east', values: ['east', 'west'] }, minutes: { default: 3 } } };
  for (const current of [null, { ...run.current, pageId: 'removed' }, { ...run.current, state: { route: 'bad' } },
    { ...run.current, state: { minutes: 'NaN' } }]) {
    const raw = JSON.stringify({ ...run, current, history: [run.current] });
    data.set('cyoa:one:run', raw);
    const loaded = loadRun(story);
    assert.equal(loaded.run?.current.pageId, 'A01');
    assert.deepEqual(loaded.run?.history, []);
    assert.ok(loaded.notice);
    assert.equal(data.get('cyoa:one:run'), raw);
  }
});

test('a stale tab recognises a changed save even at the same scene, without overwriting it', (t) => {
  const { data } = storage(t);
  const here = saveRun('one', run)!;
  assert.equal(changedRun(one, here), null);
  assert.equal(changedRun(two, here), null);
  assert.deepEqual(changedRun(one, null), here);

  const other = { ...here, history: [run.current], savedAt: here.savedAt + 1 };
  data.set('cyoa:one:run', JSON.stringify(other));
  const resumed = changedRun(one, here);
  assert.deepEqual(resumed, other);
  assert.equal(changedRun(one, resumed), null);
  assert.equal(data.get('cyoa:one:run'), JSON.stringify(other));
  assert.deepEqual(here.history, []);
  data.set('cyoa:one:run', JSON.stringify({ ...other, revision: 2 }));
  assert.equal(changedRun(one, here), null);
});

test('a reader with blocked storage recognises its own pending save', (t) => {
  const store = storage(t);
  store.blocked = true;
  const pending = saveRun('one', run);
  assert.equal(changedRun(one, pending), null);
  store.blocked = false;
  saveTextSize('Large');
  assert.equal(changedRun(one, pending), null);
  assert.deepEqual(loadRun(one).run, pending);
});

test('a changed revision and a state without playable choices both prevent a broken resume', (t) => {
  storage(t);
  saveRun('one', { ...run, history: [run.current] });
  assert.equal(loadRun({ ...one, revision: 2 }).run, null);
  const blocked = { ...one.pages[0], choices: [{ to: 'E01', text: 'Go', if: { flag: 'key' } }] };
  assert.equal(loadRun({ ...one, pages: [blocked], flags: { key: { default: false } } }).run, null);
});

test('time circuits expose a single accessible label and escape restored readings', () => {
  const header = circuits({ destination: null, present: 'NOV 12 1985 10:04 PM', last: '"<extra>' });
  assert.match(header, /role="group" aria-label="Present time: NOV 12 1985 10:04 PM"/);
  assert.doesNotMatch(header, /<extra>/);
});

test('text size persists independently from saves and falls back for invalid settings', (t) => {
  const { data } = storage(t);
  assert.equal(loadTextSize(), 'Standard');
  saveTextSize('Extra large');
  saveRun('one', run);
  assert.equal(loadTextSize(), 'Extra large');
  data.set('cyoa:text-size', '"unsupported"');
  assert.equal(loadTextSize(), 'Standard');
  assert.deepEqual(loadRun(one).run?.current, run.current);
});

test('the gallery keeps the latest earned wording without changing progress or duplicating an ending', (t) => {
  storage(t);
  saveRun('one', run);
  const end = one.pages[1];
  recordEnding('one', end.id, ['With your companion.', '3:20 left.']);
  assert.deepEqual(loadEndingText('one', end), ['With your companion.', '3:20 left.']);
  recordEnding('one', end.id, ['On your own.', '1:20 left.']);
  assert.deepEqual(loadEndings('one'), [end.id]);
  assert.deepEqual(loadEndingText('one', end), ['On your own.', '1:20 left.']);
  assert.deepEqual(loadRun(one).run?.current, run.current);
  assert.equal(loadEndingText('two', { ...end, text: ['{{clock}}'] }), null);
});

test('older or damaged gallery entries never invent conditional text or meter readings', (t) => {
  const { data } = storage(t);
  const end = one.pages[1];
  data.set('cyoa:one:endings', '["E01", "E01", null]');
  assert.deepEqual(loadEndings('one'), ['E01']);
  assert.deepEqual(loadEndingText('one', { ...end, text: ['Home at last.'] }), ['Home at last.']);
  assert.equal(loadEndingText('one', { ...end, text: ['{{clock}} left.'] }), null);
  data.set('cyoa:one:ending:E01', '["Saved text", 42]');
  assert.equal(loadEndingText('one', { ...end, text: [{ if: { flag: 'won' }, text: 'Won' }] }), null);
});

test('progress saved in memory merges with the earlier collection when access returns', (t) => {
  const store = storage(t);
  recordEnding('one', 'E01', ['Original ending']);
  store.blocked = true;
  recordEnding('one', 'E02', ['New ending']);
  assert.equal(hasTemporaryProgress('one'), true);
  store.blocked = false;
  saveRun('one', run);
  assert.equal(hasTemporaryProgress('one'), false);
  assert.deepEqual(loadEndings('one'), ['E01', 'E02']);
  assert.deepEqual(loadEndingText('one', one.pages[1]), ['Original ending']);
  assert.deepEqual(loadEndingText('one', { ...one.pages[1], id: 'E02' }), ['New ending']);
});
