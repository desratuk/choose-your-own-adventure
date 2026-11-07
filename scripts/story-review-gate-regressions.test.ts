import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

function fixture(run: (root: string, gate: (...args: string[]) => ReturnType<typeof spawnSync>) => void) {
  const root = mkdtempSync(join(tmpdir(), 'adventure-review-gate-'));
  mkdirSync(join(root, 'scripts'));
  mkdirSync(join(root, 'stories', 'sample'), { recursive: true });
  const script = join(root, 'scripts', 'story-review-gate.mjs');
  copyFileSync(new URL('./story-review-gate.mjs', import.meta.url), script);
  try {
    run(root, (...args) => spawnSync(process.execPath, [script, ...args], { input: '{}', encoding: 'utf8' }));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test('continuity approvals retain the original single-file hash', () => fixture((root, gate) => {
  const text = 'export default { pages: [] };\n';
  writeFileSync(join(root, 'stories/sample/story.ts'), text);
  writeFileSync(join(root, 'stories/sample/.continuity-review'), createHash('sha256').update(text).digest('hex') + '\n');
  assert.equal(gate().status, 0);
}));

test('editing or adding a scene module invalidates a split story approval', () => fixture((root, gate) => {
  const dir = join(root, 'stories/sample');
  writeFileSync(join(dir, 'story.ts'), "import { pages } from './opening';\nexport default { pages };\n");
  writeFileSync(join(dir, 'opening.ts'), 'export const pages = [];\n');
  assert.equal(gate('--stamp', 'sample').status, 0);
  assert.equal(gate().status, 0);
  writeFileSync(join(dir, 'opening.ts'), 'export const pages = [{ id: "changed" }];\n');
  assert.equal(gate().status, 2);
  assert.equal(gate('--stamp', 'sample').status, 0);
  writeFileSync(join(dir, 'finale.ts'), 'export const finale = [];\n');
  assert.equal(gate().status, 2);
}));
