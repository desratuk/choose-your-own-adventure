import assert from 'node:assert/strict';
import { test } from 'node:test';
import { stories } from '../stories';
import type { Story } from '../src/engine/types';

const ids = ['echoes-of-hoth', 'isla-nublar-after-hours', 'the-last-broadcast'];
const extended = ids.map((id) => {
  const story = stories.find((story) => story.id === id);
  assert.ok(story, `The picker must register ${id}`);
  return story;
});
// Sizes of the eight installed games when the extended adventures were requested.
const baseline = { smallestPages: 44, largestPages: 51, longestWords: 10_641 };
const words = (story: Story) => story.pages.flatMap((page) => page.text.map((passage) =>
  typeof passage === 'string' ? passage : passage.text + ' ' + (passage.else ?? ''),
)).join(' ').trim().split(/\s+/).length;

for (const story of extended) {
  test(`${story.id}: the extended game has three to four times the original content`, () => {
    assert.ok(story.pages.length >= baseline.largestPages * 3);
    assert.ok(story.pages.length <= baseline.smallestPages * 4);
    const longest = baseline.longestWords;
    assert.ok(words(story) >= longest * 3, `${words(story)} narrative words is below three times ${longest}`);
    assert.ok(words(story) <= longest * 4);
    assert.equal(story.pages.filter((page) => page.ending?.best).length, 1);
    assert.ok(story.pages.some((page) => page.ending?.kind === 'bad'));
    assert.ok(story.pages.some((page) => page.ending?.kind === 'good' && !page.ending.best));
  });
}

test('the three franchises use distinct art directions', () => {
  assert.equal(new Set(extended.map((story) => story.art.stylePrefix)).size, 3);
});
