import assert from 'node:assert/strict';
import { test } from 'node:test';
import { choose, getPage, renderText, startState, visibleChoices } from '../src/engine/engine';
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

function play(story: Story, decisions: Record<string, number>) {
  let page = getPage(story, story.start);
  let state = startState(story, 'hard');
  const visited = [page.id];
  while (!page.ending) {
    const choice = visibleChoices(page, state)[decisions[page.id] ?? 0];
    assert.ok(choice, `Expected a choice on ${page.id}`);
    state = choose(story, state, choice);
    page = getPage(story, choice.to);
    visited.push(page.id);
  }
  return { visited, ending: page.id, state };
}

test('Hoth preserves the full rescue and distinguishes taking the scheduled lift early', () => {
  const evidence = { H03: 2, H08: 1 };
  const full = play(extended[0], evidence);
  assert.equal(full.ending, 'H20');
  assert.equal(full.visited.length, 110);
  assert.equal(full.state.reserve, 10);
  const shared = play(extended[0], {
    ...evidence, A09: 1, A18: 1, B18: 1, C06: 1, C18: 1, D18: 1, E08: 1, E18: 1, F07: 1,
  });
  assert.equal(shared.ending, full.ending);
  assert.equal(shared.visited.length, 100);
  assert.equal(shared.state.reserve, full.state.reserve);
  const lift = play(extended[0], { ...evidence, F02: 1, F18: 1 });
  assert.ok(lift.visited.includes('F12') && !lift.visited.includes('F03'));
  assert.equal(lift.ending, 'H18');
  assert.equal(lift.visited.length, 81);
  assert.equal(lift.state.reserve, 25);
  assert.equal(lift.state.crew, false);
});

test('Isla allows one rehearsal at either location and honours its later stop signal', () => {
  for (const route of [0, 1]) {
    const choices = { R14: route, G04: 1, G05: 1, G09: 1 };
    assert.equal(play(extended[1], choices).ending, 'Z09');
    const early = play(extended[1], { ...choices, R12: 1 });
    const late = play(extended[1], { ...choices, [route ? 'F12' : 'E12']: 1 });
    assert.equal(late.ending, 'Z08');
    assert.equal(late.state.margin, 15);
    assert.equal(late.state.margin, early.state.margin);
    assert.equal(late.ending, early.ending);
  }
});

test('Isla recalls where the transfer stopped and which shore work remains', () => {
  const story = extended[1];
  function endingText(decisions: Record<string, number>, ending: string) {
    const run = play(story, decisions);
    assert.equal(run.ending, ending);
    return renderText(story, getPage(story, ending), run.state).join(' ');
  }

  const slips = { P10: 1, A05: 1, A10: 1, A13: 1 };
  const wheel = /wheel gives under your hard pull/;
  assert.doesNotMatch(endingText({ ...slips, M04: 1, C08: 1 }, 'Z07'), wheel);
  assert.match(endingText({ ...slips, M04: 1, G03: 1 }, 'Z07'), wheel);
  assert.doesNotMatch(endingText({ ...slips, G04: 1, G05: 1 }, 'Z07'), wheel);

  const blocked = endingText({ G05: 1 }, 'Z08');
  const seated = endingText({ G04: 1, G05: 1, G12: 1 }, 'Z08');
  assert.match(blocked, /Debris caught under the screen/);
  assert.doesNotMatch(blocked, /against the sill/);
  assert.match(seated, /against the sill/);
  assert.doesNotMatch(seated, /Debris caught/);
});

test('Broadcast shared duties preserve the hearing costs and let the operator stop on a hold', () => {
  const duties = { H01: 1, H09: 1, J01: 1, J06: 1, J24: 1 };
  const hearing = play(extended[2], duties);
  assert.equal(hearing.ending, 'E16');
  assert.equal(hearing.state.power, 20);
  assert.equal(hearing.visited.length, 108);
  assert.equal(play(extended[2], { ...duties, J22: 1 }).ending, 'E13');
  assert.equal(play(extended[2], { ...duties, H17: 1 }).ending, 'E12');
});

test('Broadcast names each missing piece of evidence and reports the remaining power', () => {
  const story = extended[2];
  for (const edited of [0, 1]) {
    for (const summary of [0, 1]) {
      const run = play(story, { H14: edited, J20: summary });
      assert.equal(run.ending, edited || summary ? 'E14' : 'E16');
      const text = renderText(story, getPage(story, run.ending), run.state).join(' ');
      assert.equal(text.includes('edited recording'), Boolean(edited));
      assert.equal(text.includes('summary of the evacuation'), Boolean(summary));
    }
  }
  const partial = play(story, { B04: 1 });
  assert.equal(partial.ending, 'E15');
  assert.equal(partial.state.power, 5);
  assert.match(renderText(story, getPage(story, 'E15'), partial.state).join(' '), /5 units/);
});
