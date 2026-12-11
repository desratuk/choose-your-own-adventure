import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hasTemporaryProgress, loadEndings, loadRun, recordEnding, saveRun, type Run } from '../src/reader/storage';

const run: Run = {
  difficulty: 'medium',
  current: { pageId: 'A01', state: {}, era: 'base', time: '', lastDeparted: null },
  history: [],
};

test('blocked saves survive story switches and return to normal when storage recovers', (t) => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else Reflect.deleteProperty(globalThis, 'localStorage');
  });
  const data = new Map<string, string>();
  let blocked = true;
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get() {
      if (blocked) throw new Error('Storage blocked');
      return {
        getItem: (key: string) => data.get(key),
        setItem: (key: string, value: string) => data.set(key, value),
        removeItem: (key: string) => data.delete(key),
      };
    },
  });

  saveRun('one', run);
  recordEnding('one', 'E01');
  assert.equal(hasTemporaryProgress('one'), true);
  assert.equal(loadRun('two'), null);
  assert.deepEqual(loadRun('one'), run);
  assert.deepEqual(loadEndings('one'), ['E01']);

  blocked = false;
  saveRun('one', run);
  assert.equal(hasTemporaryProgress('one'), true);
  recordEnding('one', 'E02');
  assert.equal(hasTemporaryProgress('one'), false);
  assert.deepEqual(loadEndings('one'), ['E01', 'E02']);
  assert.deepEqual(loadRun('one'), run);
  saveRun('one', null);
  assert.equal(loadRun('one'), null);

  data.set('cyoa:two:run', '{}');
  data.set('cyoa:two:endings', 'false');
  assert.equal(loadRun('two'), null);
  assert.deepEqual(loadEndings('two'), []);
});
